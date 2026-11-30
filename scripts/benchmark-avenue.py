"""Exercise every avenue stop in Chrome and record frame intervals and first-visit costs."""
import argparse
import asyncio
import json
import math
import os
import statistics
import time
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.async_api import async_playwright


ROOT = Path(__file__).resolve().parents[1]
MONITOR = """(() => {
  let frames, last = 0, bytes = 0, links = 0, click, target;
  const lastEvents = [];
  const gl = WebGL2RenderingContext.prototype;
  const bufferData = gl.bufferData, linkProgram = gl.linkProgram;
  gl.bufferData = function(target, data, ...args) {
    bytes += typeof data === 'number' ? data : data?.byteLength ?? 0;
    return bufferData.call(this, target, data, ...args);
  };
  gl.linkProgram = function(program) { links++; return linkProgram.call(this, program); };
  function tick(t) {
    if (frames) frames.push(t - last);
    last = t;
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  for (const type of ['pointerdown', 'pointerup', 'pointercancel', 'click']) {
    document.addEventListener(type, event => {
      const el = event.target;
      lastEvents.push(type + ' ' + (el.closest('button')?.textContent || el.id || el.tagName));
      if (lastEvents.length > 6) lastEvents.shift();
    }, true);
  }
  document.addEventListener('click', event => {
    if (!click || event.target.closest('button') !== target) return;
    const resolve = click;
    click = null;
    const start = event.timeStamp;
    requestAnimationFrame(() => requestAnimationFrame(() => resolve(performance.now() - start)));
  }, true);
  window.routeBench = {
    startDrag() { frames = []; },
    finishDrag() { const result = frames; frames = null; return result; },
    armClick(button) { target = button; this.clicked = new Promise(resolve => { click = resolve; }); },
    lastEvents,
    counters() { return {bytes, links}; }
  };
})();"""


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


async def timed_click(page, button, mobile):
    if await page.locator("#stage").get_attribute("data-controls") == "hidden":
        x, y = (page.viewport_size[key] // 2 for key in ("width", "height"))
        if mobile:
            await page.touchscreen.tap(x, y)
        else:
            await page.mouse.move(x - 1, y)
            await page.mouse.move(x, y)
        await page.locator("#walk-dock").wait_for()
    await button.evaluate("button => routeBench.armClick(button)")
    await (button.tap() if mobile else button.click())
    try:
        return round(await asyncio.wait_for(page.evaluate("routeBench.clicked"), timeout=5))
    except asyncio.TimeoutError as error:
        state = await page.evaluate("""() => ({events: routeBench.lastEvents, visibility: document.visibilityState,
            ready: riverNight.frame().ready, selected: document.querySelector('#walk-stops [aria-current]')?.textContent})""")
        raise AssertionError(f"No painted click on {await button.inner_text()}: {state}") from error


async def drag(page, touch_session):
    size = page.viewport_size
    x, y = round(size["width"] * .52), round(size["height"] * .49)
    width, height = size["width"] * .225, size["height"] * .041

    async def touch(kind, points):
        await touch_session.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": points})

    if touch_session:
        await touch("touchStart", [{"x": x, "y": y}])
    else:
        await page.mouse.move(x, y)
        await page.mouse.down()
    initial = await page.evaluate("riverNight.frame().direction")
    await page.evaluate("routeBench.startDrag()")
    for i in range(1, 49):
        phase = math.tau * i / 48
        px, py = round(x + width * math.sin(phase)), round(y + height * math.sin(phase * 2))
        if touch_session:
            await touch("touchMove", [{"x": px, "y": py}])
        else:
            await page.mouse.move(px, py)
        await asyncio.sleep(.012)
        if i == 12:
            turned = await page.evaluate("riverNight.frame().direction")
            assert math.dist(initial, turned) > .15, (initial, turned)
    if touch_session:
        await touch("touchEnd", [])
    else:
        await page.mouse.up()
    values = sorted(await page.evaluate("routeBench.finishDrag()"))
    return {"frames": len(values), "fps": round(1000 / statistics.mean(values), 1),
            "p95_ms": round(values[math.ceil(.95 * len(values)) - 1], 1), "max_ms": round(values[-1], 1)}


async def route(browser, url, section, mobile):
    size = {"width": 390, "height": 844} if mobile else {"width": 1280, "height": 720}
    page = await browser.new_page(viewport=size, has_touch=mobile, is_mobile=mobile, device_scale_factor=2 if mobile else 1)
    issues = []
    page.on("pageerror", lambda exc: issues.append(str(exc)))
    page.on("console", lambda msg: issues.append(msg.text) if msg.type == "error" else None)
    await page.add_init_script(MONITOR)
    start = time.perf_counter()
    await page.goto(url + ("&section=wanda-zhongnan" if section == "reach" else ""))
    await page.wait_for_function("window.riverNight?.frame().ready", timeout=120000)
    load = round(time.perf_counter() - start, 2)
    labels = await page.locator("#walk-stops button").all_text_contents()
    assert len(labels) == (7 if section == "reach" else 12)
    touch_session = await page.context.new_cdp_session(page) if mobile else None
    start_counters = await page.evaluate("routeBench.counters()")
    stops = page.locator("#walk-stops")
    results = []
    for label in labels:
        row = {"stop": label, "station_ms": await timed_click(page, stops.get_by_role("button", name=label, exact=True), mobile)}
        for side in ("land", "river"):
            if side == "river":
                row["to_river_ms"] = await timed_click(page, page.locator('[data-avenue-side="river"]'), mobile)
            assert await stops.locator("[aria-current=location]").inner_text() == label
            assert await page.evaluate("riverNight.frame().avenueRiver") == (side == "river")
            try:
                row[side] = await asyncio.wait_for(drag(page, touch_session), timeout=20)
            except asyncio.TimeoutError as error:
                raise AssertionError(f"Drag did not finish on {section}/{label}/{side}") from error
        row["to_land_ms"] = await timed_click(page, page.locator('[data-avenue-side="land"]'), mobile)
        counters = await page.evaluate("routeBench.counters()")
        row["uploaded_mb"] = round((counters["bytes"] - start_counters["bytes"]) / 1048576, 1)
        row["new_programs"] = counters["links"] - start_counters["links"]
        start_counters = counters
        results.append(row)
        print(section, label, "switch ms", [row[k] for k in ("station_ms", "to_river_ms", "to_land_ms")],
              "land/river p95,max", [(row[s]["p95_ms"], row[s]["max_ms"]) for s in ("land", "river")],
              "uploaded MB", row["uploaded_mb"], flush=True)
    # Alternate between opposite ends, returning to locations already visited.
    revisits = {}
    for i in range(len(labels)):
        label = labels[i // 2] if i % 2 == 0 else labels[-(i // 2 + 1)]
        revisits[label] = await timed_click(page, stops.get_by_role("button", name=label, exact=True), mobile)
        assert await stops.locator("[aria-current=location]").inner_text() == label
    if touch_session:
        await touch_session.detach()
    await page.close()
    assert not issues, issues
    return {"ready_s": load, "stops": results, "return_ms": revisits}


async def run(args):
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=str(args.site))) as http:
        Thread(target=http.serve_forever, daemon=True).start()
        try:
            async with async_playwright() as pw:
                browser = await pw.chromium.launch(channel="chrome", args=["--use-angle=d3d11"] if os.name == "nt" else [])
                url = f"http://127.0.0.1:{http.server_port}/index.html?view=avenue"
                result = {}
                for section in ("full", "reach"):
                    result[section] = await route(browser, url, section, args.mobile)
                await browser.close()
        finally:
            http.shutdown()
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(result, indent=2, ensure_ascii=False), encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--mobile", action="store_true", help="Use a 390px touch viewport")
    parser.add_argument("--site", type=Path, default=ROOT, help="Built site directory to serve")
    parser.add_argument("--output", type=Path, default=ROOT / "qa" / "avenue-performance.json")
    asyncio.run(run(parser.parse_args()))
