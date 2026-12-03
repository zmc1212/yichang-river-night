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
  const lastEvents = [], slowFrames = [];
  const gl = WebGL2RenderingContext.prototype;
  const bufferData = gl.bufferData, linkProgram = gl.linkProgram;
  gl.bufferData = function(target, data, ...args) {
    bytes += typeof data === 'number' ? data : data?.byteLength ?? 0;
    return bufferData.call(this, target, data, ...args);
  };
  gl.linkProgram = function(program) { links++; return linkProgram.call(this, program); };
  function tick() {
    const now = performance.now();
    if (frames && last) {
      const interval=now - last;
      frames.push(interval);
      if (interval>100) {
        const view=window.riverNight?.frame();
        slowFrames.push({time_ms:Math.round(now),ms:Math.round(interval*10)/10, distance:view?.walkDistance,
          side:view?.avenueSide, direction:view?.direction, bytes, links});
      }
    }
    last = now;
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
    lastEvents, slowFrames,
    counters() { return {bytes, links}; }
  };
})();"""


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


async def wake(page, mobile):
    if await page.locator("#stage").get_attribute("data-controls") == "hidden":
        x, y = (page.viewport_size[key] // 2 for key in ("width", "height"))
        if mobile:
            await page.touchscreen.tap(x, y)
        else:
            await page.mouse.move(x - 1, y)
            await page.mouse.move(x, y)
        await page.locator("#walk-dock").wait_for()


async def timed_click(page, button, mobile):
    await wake(page, mobile)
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
    return frame_summary(await page.evaluate("routeBench.finishDrag()"))


def frame_summary(intervals):
    values = sorted(intervals)
    return {"frames": len(values), "fps": round(1000 / statistics.mean(values), 1),
            "p95_ms": round(values[math.ceil(.95 * len(values)) - 1], 1),
            "p99_ms": round(values[math.ceil(.99 * len(values)) - 1], 1),
            "max_ms": round(values[-1], 1), "over_100_ms": sum(v > 100 for v in values)}


async def hold_walk_control(page, touch_session, end):
    start = await page.evaluate("riverNight.frame().walkDistance")
    forward = end > start
    await wake(page, bool(touch_session))
    control = page.locator("#forward" if forward else "#back")
    rect = await control.bounding_box()
    point = {"x": rect["x"] + rect["width"]/2, "y": rect["y"] + rect["height"]/2}
    await page.evaluate("routeBench.startDrag()")
    if touch_session:
        await touch_session.send("Input.dispatchTouchEvent", {"type":"touchStart", "touchPoints":[point]})
    else:
        await page.mouse.move(point["x"], point["y"])
        await page.mouse.down()
    try:
        await page.wait_for_function("""([end,forward]) => forward
            ? riverNight.frame().walkDistance >= end : riverNight.frame().walkDistance <= end""",
            arg=[end,forward], timeout=150000)
    finally:
        if touch_session:
            await touch_session.send("Input.dispatchTouchEvent", {"type":"touchEnd", "touchPoints":[]})
        else:
            await page.mouse.up()
    return frame_summary(await page.evaluate("routeBench.finishDrag()"))


async def yiling_bridge(browser, url, mobile, walk=False):
    size = {"width": 390, "height": 844} if mobile else {"width": 1280, "height": 720}
    page = await browser.new_page(viewport=size, has_touch=mobile, is_mobile=mobile, device_scale_factor=2 if mobile else 1)
    session = await page.context.new_cdp_session(page)
    await session.send("Network.enable")
    await session.send("Network.setCacheDisabled", {"cacheDisabled": True})
    await page.add_init_script(MONITOR)
    await page.add_init_script("""new MutationObserver((changes, observer) => {
      if (document.body?.dataset.ready) { window.readyAt=performance.now(); observer.disconnect(); }
    }).observe(document,{subtree:true,attributes:true,attributeFilter:['data-ready']});""")
    issues = []
    page.on("pageerror", lambda error: issues.append(str(error)))
    page.on("console", lambda msg: issues.append(msg.text) if msg.type == "error" else None)
    await page.goto(url + "&stop=yiling")
    await page.wait_for_function("window.riverNight?.frame().ready", timeout=120000)
    report = {"ready_s": round(await page.evaluate("readyAt") / 1000, 2), "viewport": size, "chrome": browser.version}
    report["gpu"] = await page.evaluate("""() => {
      const gl=document.querySelector('#view').getContext('webgl2'), ext=gl.getExtension('WEBGL_debug_renderer_info');
      return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    }""")
    await page.evaluate("""() => {
      window.yilingTimeline=[];
      if(!PerformanceObserver.supportedEntryTypes.includes('long-animation-frame'))return;
      new PerformanceObserver(list=>{
        for(const entry of list.getEntries()) if(entry.duration>100) yilingTimeline.push(entry.toJSON());
      }).observe({type:'long-animation-frame'});
    }""")
    requests = []
    page.on("request", lambda req: requests.append(req.url))
    before = await page.evaluate("routeBench.counters()")
    slider = page.locator("#walk-progress")
    if walk:
        report["first_walk"] = await hold_walk_control(page, session if mobile else None, 5825)
        await slider.fill("5820")
    detail = page.locator("#walk-detail")
    report["deck_ready_ms"] = await timed_click(page, detail, mobile)
    assert await page.evaluate("riverNight.frame().walkDetail") == "stays"
    report["deck_drag"] = await drag(page, session if mobile else None)
    for name, key in (("deck_anchor","deck-anchor"),("tower_socket","tower-sockets")):
        tab = page.locator(f'[data-stay-view="{key}"]')
        report[f"{name}_ready_ms"] = await timed_click(page, tab, mobile)
        assert await page.evaluate("riverNight.frame().walkDetail") == key
        report[f"{name}_drag"] = await drag(page, session if mobile else None)
    chooser=page.get_by_role("combobox",name="塔端观察位置")
    for key in ("middle-sockets","north-sockets","south-sockets"):
        await wake(page,mobile)
        await chooser.evaluate("""select => {
          window.towerPaint=new Promise(done=>select.addEventListener('change',event=>{
            const start=event.timeStamp;
            requestAnimationFrame(()=>requestAnimationFrame(()=>done(performance.now()-start)));
          },{once:true}));
        }""")
        await chooser.select_option(key)
        report[f"{key}_ready_ms"]=round(await asyncio.wait_for(page.evaluate("towerPaint"),timeout=5))
        assert await page.evaluate("riverNight.frame().walkDetail")==key
        report[f"{key}_drag"]=await drag(page,session if mobile else None)
    await timed_click(page, detail, mobile)
    await timed_click(page, page.locator('[data-avenue-side="river"]'), mobile)
    report["pier_ready_ms"] = await timed_click(page, detail, mobile)
    assert await page.evaluate("riverNight.frame().walkDetail === 'pier'")
    report["pier_drag"] = await drag(page, session if mobile else None)
    await timed_click(page, detail, mobile)
    await slider.fill("5480")
    for name, end in [("approach",5820),("pass",6180),("return",5820)]:
        if walk:
            report[name] = await hold_walk_control(page, session if mobile else None, end)
            continue
        intervals = await slider.evaluate("""(slider,end) => new Promise(done => {
          const start=slider.valueAsNumber, steps=120;
          let step=0;
          routeBench.startDrag();
          function advance() {
            slider.value=start+(end-start)*++step/steps;
            slider.dispatchEvent(new Event('input',{bubbles:true}));
            if(step<steps)requestAnimationFrame(advance);
            else requestAnimationFrame(()=>done(routeBench.finishDrag()));
          }
          requestAnimationFrame(advance);
        })""", end)
        report[name] = frame_summary(intervals)
        assert await page.evaluate("riverNight.frame().walkDistance") == end
    after = await page.evaluate("routeBench.counters()")
    report["new_programs"] = after["links"] - before["links"]
    report["requests_after_ready"] = len(requests)
    report["slow_frames"] = await page.evaluate("routeBench.slowFrames")
    report["long_animation_frames"] = await page.evaluate("yilingTimeline")
    assert not issues and not requests and report["new_programs"] == 0, (issues, requests, report)
    await page.close()
    print(json.dumps(report, ensure_ascii=False), flush=True)
    return report


async def landmarks(browser, url, mobile):
    size = {"width": 390, "height": 844} if mobile else {"width": 1280, "height": 720}
    page = await browser.new_page(viewport=size, has_touch=mobile, is_mobile=mobile, device_scale_factor=2 if mobile else 1)
    session = await page.context.new_cdp_session(page)
    await session.send("Network.enable")
    await session.send("Network.setCacheDisabled", {"cacheDisabled": True})
    await page.add_init_script(MONITOR)
    await page.add_init_script("""let watch = new MutationObserver(() => {
        if (document.body?.dataset.ready) { window.firstControl = performance.now(); watch.disconnect(); }
      }); watch.observe(document, {childList:true,subtree:true,attributes:true,attributeFilter:['data-ready']});
      function detailPaint(t) {
        if (window.riverNight?.frame().pagodaDetail === 'ready') window.firstDetail=t;
        else requestAnimationFrame(detailPaint);
      }
      requestAnimationFrame(detailPaint);""")
    issues = []
    page.on("pageerror", lambda exc: issues.append(str(exc)))
    page.on("console", lambda msg: issues.append(msg.text) if msg.type == "error" else None)
    photos = []
    page.on("request", lambda req: photos.append(req.url) if "/tianran-" in req.url else None)
    await page.goto(url + "&stop=crane")
    await page.wait_for_function("window.riverNight?.frame().ready || document.querySelector('#loading')?.dataset.state==='error'", timeout=120000)
    assert await page.evaluate("Boolean(window.riverNight?.frame().ready)"), issues
    assert not photos and await page.evaluate("riverNight.frame().pagodaDetail") == "base"
    gpu = await page.evaluate("""() => {
      const gl=document.querySelector('#stage canvas').getContext('webgl2');
      const ext=gl.getExtension('WEBGL_debug_renderer_info');
      return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    }""")
    slider = page.locator("#walk-progress")
    stops = page.locator("#walk-stops")
    wait_frames = """n=>new Promise(done=>{function frame(){if(--n>0)requestAnimationFrame(frame);else done()}requestAnimationFrame(frame)})"""
    report = {"ready_s": round(await page.evaluate("firstControl") / 1000, 2),
              "viewport": size, "chrome": browser.version, "gpu": gpu}
    all_intervals = []

    async def finish(segment, frames):
        await page.evaluate(wait_frames, frames)
        intervals = await page.evaluate("routeBench.finishDrag()")
        all_intervals.extend(intervals)
        report[segment] = frame_summary(intervals)

    # The crane is outside the prefetch range. Walk across the boundary using the real forward control.
    await wake(page, mobile)
    await slider.fill("8167")
    button = page.locator("#forward")
    rect = await button.bounding_box()
    point = {"x": rect["x"]+rect["width"]/2, "y": rect["y"]+rect["height"]/2}
    before = await page.evaluate("routeBench.counters()")
    await page.evaluate("routeBench.startDrag()")
    if mobile:
        await session.send("Input.dispatchTouchEvent", {"type":"touchStart","touchPoints":[point]})
    else:
        await page.mouse.move(point["x"], point["y"])
        await page.mouse.down()
    await page.wait_for_function("riverNight.frame().walkDistance >= 8171")
    await page.wait_for_function("riverNight.frame().pagodaDetail === 'ready'")
    if mobile:
        await session.send("Input.dispatchTouchEvent", {"type":"touchEnd","touchPoints":[]})
    else:
        await page.mouse.up()
    assert len(photos) == 2, photos
    await page.wait_for_function("Number.isFinite(window.firstDetail)")
    report["detail_ms"] = await page.evaluate("""() => Math.round(firstDetail-
        Math.min(...performance.getEntriesByType('resource').filter(r=>r.name.includes('/tianran-')).map(r=>r.startTime)))""")
    await finish("walk", 55)
    await page.evaluate("routeBench.startDrag()")
    await timed_click(page, stops.get_by_role("button",name="天然塔",exact=True), mobile)
    await timed_click(page, page.locator('[data-avenue-side="aerial"]'), mobile)
    await timed_click(page, stops.get_by_role("button",name="铁路桥",exact=True), mobile)
    for distance in (11000,12000,13000,14000,15144,15986):
        await slider.fill(str(distance))
        await page.evaluate(wait_frames, 5)
    await timed_click(page, page.locator('[data-avenue-side="river"]'), mobile)
    await finish("cross", 60)
    await page.evaluate("routeBench.startDrag()")
    await timed_click(page, stops.get_by_role("button",name="天然塔",exact=True), mobile)
    await timed_click(page, page.locator('[data-avenue-side="land"]'), mobile)
    await finish("return", 75)
    assert await page.evaluate("riverNight.frame().pagodaDetail") == "ready" and len(photos) == 2
    report["tour"] = frame_summary(all_intervals)
    after = await page.evaluate("routeBench.counters()")
    report["new_programs"] = after["links"] - before["links"]
    report["buffer_upload_mb"] = round((after["bytes"] - before["bytes"]) / 1048576, 2)
    report["slow_frames"] = await page.evaluate("routeBench.slowFrames")
    assert not issues and report["new_programs"] == 0, (issues,report)
    await session.detach()
    await page.close()
    print(json.dumps(report, ensure_ascii=False), flush=True)
    return report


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
    assert len(labels) == (8 if section == "reach" else 13)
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
                flags = ["--use-angle=d3d11"] if os.name == "nt" else []
                url = f"http://127.0.0.1:{http.server_port}/index.html?view=avenue"
                result = {}
                if args.landmarks or args.yiling:
                    measure = partial(yiling_bridge,walk=args.yiling=="walk") if args.yiling else landmarks
                    for mobile in (False,True):
                        browser = await pw.chromium.launch(channel="chrome", args=flags)
                        result["touch" if mobile else "desktop"] = await measure(browser, url, mobile)
                        await browser.close()
                else:
                    browser = await pw.chromium.launch(channel="chrome", args=flags)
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
    selection = parser.add_mutually_exclusive_group()
    selection.add_argument("--landmarks", action="store_true", help="Measure cold entry, pagoda prefetch and round trip on desktop and touch")
    selection.add_argument("--yiling", dest="yiling", action="store_const", const="slider", help="Measure Yiling close-ups and a round trip using the distance slider")
    selection.add_argument("--yiling-walk", dest="yiling", action="store_const", const="walk", help="Measure the same Yiling route holding the forward and back controls at normal speed")
    parser.add_argument("--site", type=Path, default=ROOT, help="Built site directory to serve")
    parser.add_argument("--output", type=Path, default=ROOT / "qa" / "avenue-performance.json")
    asyncio.run(run(parser.parse_args()))
