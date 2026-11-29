"""Open both entry points in Chrome and exercise the river tour."""

import functools
import http.server
import json
import math
import os
import struct
import sys
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright


BASE = Path(__file__).resolve().parents[1]
ROOT = BASE.parent
QA = BASE / "qa"


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_args):
        pass

    def copyfile(self, source, output):
        try:
            super().copyfile(source, output)
        except (BrokenPipeError, ConnectionResetError):
            pass


def ready(page, address):
    issues = []
    page.on("pageerror", lambda exc: issues.append(str(exc)))
    page.on("console", lambda message: issues.append(message.text) if message.type == "error" else None)
    page.on("requestfailed", lambda request: issues.append(f"{request.url}: {request.failure}")
            if request.resource_type != "media" else None)
    page.goto(address, wait_until="load")
    page.wait_for_function("window.riverNight?.frame().ready")
    return issues


def check_desktop(browser, address, name, play_film):
    page = browser.new_page(viewport={"width": 1440, "height": 810}, accept_downloads=True)
    issues = ready(page, address)
    read_frame = lambda: page.evaluate("riverNight.frame()")
    before = read_frame()
    pier = page.locator('button[data-mode="pier"]')
    south = page.locator('button[data-mode="south"]')
    assert pier.is_hidden() and south.is_hidden()
    assert before["bridge"] == {
        "towers": [-348, 0, 348], "span": 936, "spans": [120, 348, 348, 120], "width": 23,
        "rises": [76.2, 93, 76.2], "cables": 236, "byTower": [72, 92, 72],
        "auxiliaryPiers": [-430, -391.5, 391.5, 430], "boxDepth": 3, "boxBottomWidth": 5,
    }
    page.screenshot(path=QA / f"{name}-home.jpg", type="jpeg", quality=93)
    skyline = page.locator('button[data-mode="aerial"]')
    skyline.click()
    page.wait_for_function("riverNight.frame().mode === 'aerial' && riverNight.frame().direction[1] > -.26")
    page.screenshot(path=QA / f"{name}-skyline.jpg", type="jpeg", quality=93)
    skyline.click()
    page.wait_for_function("riverNight.frame().mode === 'route' && riverNight.frame().camera[1] < 20")
    page.mouse.move(670, 410)
    page.mouse.down()
    page.mouse.move(770, 436, steps=5)
    page.mouse.up()
    page.wait_for_function("(before)=>Math.abs(riverNight.frame().direction[0]-before)>.1", arg=before["direction"][0])
    page.locator('[data-stop="3"]').click()
    assert page.locator("#place").inner_text() == "夷陵长江大桥"
    pier.click()
    page.wait_for_function("riverNight.frame().mode === 'pier' && riverNight.frame().camera[1] < 16")
    page.screenshot(path=QA / f"{name}-pier.jpg", type="jpeg", quality=93)
    page.locator('button[data-mode="aerial"]').click()
    page.wait_for_function("riverNight.frame().camera[1] > 120")
    south.click()
    page.wait_for_function("riverNight.frame().mode==='south' && riverNight.frame().camera[2]>850")
    assert page.locator("#place").inner_text() == "点军南岸"
    page.screenshot(path=QA / f"{name}-south.jpg", type="jpeg", quality=93)
    page.locator("#lights").click()
    assert page.locator("#lights").inner_text() == "黄昏"
    page.locator("#lights").click()

    page.locator('[data-stop="0"]').click()
    page.locator('button[data-mode="walk"]').click()
    x = read_frame()["camera"][0]
    button = page.locator("#forward")
    button.hover()
    page.mouse.down()
    page.wait_for_function("(x)=>riverNight.frame().camera[0]>x+.30", arg=x)
    page.mouse.up()
    page.locator("#progress").evaluate("(el)=>{el.value=645;el.dispatchEvent(new Event('input',{bubbles:true}));}")
    assert page.locator("#place").inner_text() == "长江夜航"
    page.locator('button[data-mode="boat"]').click()
    boat = read_frame()["boat"][0]
    page.wait_for_function("(x)=>riverNight.frame().boat[0]>x+.45", arg=boat)
    with page.expect_download() as downloaded:
        page.locator("#photo").click()
    data = Path(downloaded.value.path()).read_bytes()
    assert data[:8] == b"\x89PNG\r\n\x1a\n"
    assert struct.unpack(">II", data[16:24]) == tuple(read_frame()["size"])
    page.locator("#sound").click()
    page.wait_for_function("document.querySelector('#sound').getAttribute('aria-pressed')==='true'")
    page.locator("#sound").click()
    page.wait_for_function("document.querySelector('#sound').getAttribute('aria-pressed')==='false'")

    def camera_at(progress):
        page.locator("#progress").evaluate("(el,p)=>{el.value=p;el.dispatchEvent(new Event('input',{bubbles:true}));}", progress)
        return page.evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(riverNight.frame().camera))))")

    for mark in (240, 510, 780):
        assert math.dist(camera_at(mark-1),camera_at(mark+1)) < 2.0
    assert camera_at(906)[1] < 18

    page.locator('[data-stop="0"]').click()
    page.locator("#play").click()
    page.wait_for_function("riverNight.frame().progress>.002")
    page.locator("#play").click()
    assert page.locator("#play").get_attribute("aria-pressed") == "false"
    page.locator("#sources").click()
    assert page.locator("#source-dialog").is_visible()
    page.locator("#source-dialog .close").click()
    if play_film:
        page.locator("#watch").click()
        page.wait_for_function("document.querySelector('#film-player').currentTime>.5", timeout=13_000)
        page.locator("#film-dialog .close").click()
        page.wait_for_function("document.querySelector('#film-player').paused")
    assert not issues, issues
    page.close()
    return name


def check_mobile(browser, address):
    page = browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True, device_scale_factor=2)
    issues = ready(page, address)
    assert page.locator("#play").is_visible()
    page.locator('button[data-mode="aerial"]').tap()
    page.wait_for_function("riverNight.frame().mode === 'aerial' && riverNight.frame().direction[1] > -.26")
    page.screenshot(path=QA / "mobile-skyline.jpg", type="jpeg", quality=91)
    page.locator('[data-stop="3"]').tap()
    page.wait_for_function("riverNight.frame().camera[0]>2050")
    page.screenshot(path=QA / "mobile-bridge.jpg", type="jpeg", quality=91)
    page.locator('button[data-mode="pier"]').tap()
    page.wait_for_function("riverNight.frame().mode === 'pier' && riverNight.frame().camera[1] < 16")
    page.screenshot(path=QA / "mobile-pier.jpg", type="jpeg", quality=91)
    page.locator('button[data-mode="aerial"]').tap()
    page.wait_for_function("riverNight.frame().mode === 'aerial' && riverNight.frame().camera[1] > 120")
    page.screenshot(path=QA / "mobile-bridge-aerial.jpg", type="jpeg", quality=91)
    south = page.locator('button[data-mode="south"]')
    south.tap()
    page.wait_for_function("riverNight.frame().mode==='south' && riverNight.frame().camera[2]>850")
    assert south.get_attribute("aria-pressed") == "true"
    page.screenshot(path=QA / "mobile-south.jpg", type="jpeg", quality=91)
    mode = page.locator('button[data-mode="boat"]')
    mode.tap()
    assert mode.get_attribute("aria-pressed") == "true"
    location = page.locator("#place").bounding_box()
    assert location and 0 < location["y"] < 844
    assert page.evaluate("document.documentElement.scrollWidth") == 390
    page.goto(address + "?view=south", wait_until="load")
    page.wait_for_function("window.riverNight?.frame().ready && riverNight.frame().mode==='south'")
    assert south.get_attribute("aria-pressed") == "true"
    assert not issues, issues
    page.close()


def main():
    QA.mkdir(exist_ok=True)
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(QuietHandler, directory=str(ROOT)))
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    web = f"http://127.0.0.1:{server.server_port}/"
    entry = web + "yichang-river-night/index.html"
    flags = ["--enable-unsafe-swiftshader"]
    if os.name == "nt":
        flags.append("--use-angle=d3d11")
    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(channel="chrome",headless=True,args=flags)
            results = [check_desktop(browser, (BASE / "index.html").as_uri(), "file", "--film" in sys.argv),
                       check_desktop(browser, entry, "http", "--film" in sys.argv)]
            check_mobile(browser, entry)
            results.append("mobile-390")
            if "--film" in sys.argv:
                for address in (web, (ROOT / "index.html").as_uri()):
                    hub = browser.new_page()
                    hub.goto(address)
                    card = hub.locator('a.card[href="yichang-river-night/index.html"]')
                    assert card.count() == 1
                    card.locator(".watch").click()
                    hub.wait_for_function("Array.from(document.querySelectorAll('video')).some(v=>v.currentTime>.5)")
                    hub.close()
                results.append("hub-film")
            print(json.dumps(results,ensure_ascii=False))
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=5)


if __name__ == "__main__":
    main()
