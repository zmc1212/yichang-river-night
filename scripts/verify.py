"""Open both entry points in Chrome and exercise the river tour."""

import base64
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
MAP = json.loads((BASE / "src" / "map.json").read_text(encoding="utf-8"))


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
    page.add_init_script("""(() => {
      const samples = window.loadSamples = [];
      function paint() {
        const bar = document.getElementById('loadProgress');
        if (bar && !document.getElementById('loading').hidden) {
          const sample = [bar.getAttribute('value'), document.getElementById('loadStatus').textContent,
                          document.getElementById('loadDetail').textContent];
          samples.push(sample);
        }
        if (!document.body?.dataset.ready) requestAnimationFrame(paint);
      }
      requestAnimationFrame(paint);
    })()""")
    page.goto(address, wait_until="load")
    page.wait_for_function("window.riverNight?.frame().ready", timeout=90000)
    samples = page.evaluate("loadSamples")
    values = [int(value) for value, _, _ in samples if value is not None]
    assert values == sorted(values) and len(set(values)) >= 10 and values[-1] == 100, samples
    assert any(label == "搭建两岸楼群和窗灯" for _, label, _ in samples)
    assert any("63 / 63 个视角" in detail for _, _, detail in samples), samples[-10:]
    assert page.locator("#loading").is_hidden()
    assert page.locator("#stage").get_attribute("aria-busy") == "false"
    assert not page.locator("#stage").evaluate("stage => stage.inert")
    return issues


def check_load_recovery(browser, address):
    page = browser.new_page(viewport={"width": 1100, "height": 720})
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    bundle = "**/assets/night.js*"
    page.route(bundle, lambda route: route.abort())
    page.goto(address + "?view=avenue&stop=xiling&from=river")
    retry = page.get_by_role("button", name="重新加载")
    retry.wait_for()
    assert page.locator("#loadProgress").is_hidden()
    page.unroute(bundle)
    retry.click()
    page.wait_for_function("window.riverNight?.frame().ready", timeout=90000)
    before = page.evaluate("riverNight.frame()")
    assert before["avenueRiver"] and before["walkDistance"] == 2948
    page.evaluate("""() => {
      window.testDevice = document.getElementById('view').getContext('webgl2').getExtension('WEBGL_lose_context');
      testDevice.loseContext();
    }""")
    retry.wait_for()
    assert not page.evaluate("riverNight.frame().ready")
    page.evaluate("testDevice.restoreContext()")
    page.wait_for_function("riverNight.frame().ready", timeout=90000)
    after = page.evaluate("riverNight.frame()")
    assert after["avenueRiver"] and after["walkDistance"] == before["walkDistance"]
    assert math.dist(before["camera"], after["camera"]) < .02 and page.locator("#loading").is_hidden()
    assert page.locator("#loadProgress").get_attribute("value") == "100"
    assert not errors, errors
    page.close()


def screen_point(frame, viewport, point):
    eye = frame["camera"]
    fx, fy, fz = forward = frame["direction"]
    horizontal = math.hypot(fx, fz)
    right = (-fz / horizontal, 0, fx / horizontal)
    up = (-fx * fy / horizontal, horizontal, -fz * fy / horizontal)
    relative = [value - origin for value, origin in zip(point, eye)]

    def dot(axis):
        return sum(a * b for a, b in zip(axis, relative))

    half_height = math.tan(math.radians(frame["verticalFov"]) / 2)
    scale = dot(forward) * half_height
    aspect = viewport["width"] / viewport["height"]
    return (0.5 + dot(right) / (2 * scale * aspect),
            0.5 - dot(up) / (2 * scale))


def check_pagoda_recovery(browser, address):
    page = browser.new_page(viewport={"width": 1100, "height": 720})
    page.add_init_script("""const fetchImage=window.fetch.bind(window);
      window.photoTrial={mode:'hold',calls:0,cancelled:0};
      window.fetch=(url,opts)=>{
        if (!String(url).includes('/tianran-')) return fetchImage(url,opts);
        const trial=window.photoTrial;
        trial.calls++;
        if (trial.mode==='hold') return new Promise((_,reject)=>{
          opts.signal.addEventListener('abort',()=>{trial.cancelled++;reject(opts.signal.reason)}, {once:true});
        });
        if (trial.mode==='offline') return Promise.resolve(new Response(null,{status:503}));
        return fetchImage(url,opts);
      };""")
    page.goto(address+"?view=avenue&stop=crane")
    page.wait_for_function("window.riverNight?.frame().ready", timeout=90000)
    assert page.evaluate("photoTrial.calls") == 0
    slider=page.locator("#walk-progress")
    wake_controls(page)
    slider.fill("9569")
    page.wait_for_function("photoTrial.calls===2 && riverNight.frame().pagodaDetail==='loading'")
    slider.fill("15986")
    page.wait_for_function("photoTrial.cancelled===2 && riverNight.frame().pagodaDetail==='base'")
    page.evaluate("photoTrial.mode='offline'")
    slider.fill("9569")
    page.wait_for_function("photoTrial.calls>=4 && riverNight.frame().pagodaDetail==='base'")
    wake_controls(page)
    page.locator("#forward").click()
    assert page.evaluate("riverNight.frame().walkDistance") > 9569
    page.evaluate("photoTrial.mode='online'")
    page.wait_for_function("riverNight.frame().pagodaDetail==='ready'", timeout=12000)
    count=page.evaluate("photoTrial.calls")
    wake_controls(page)
    slider.fill("15986")
    slider.fill("9569")
    assert page.evaluate("riverNight.frame().pagodaDetail==='ready' && photoTrial.calls===%d" % count)
    slider.fill("15986")
    page.wait_for_function("riverNight.frame().pagodaDetail==='base'", timeout=40000)
    wake_controls(page)
    slider.fill("9569")
    page.wait_for_function("riverNight.frame().pagodaDetail==='ready'")
    assert page.evaluate("photoTrial.calls") == count+2
    page.close()


def render_patch(page, x, y, width, height):
    shot = page.screenshot(type="png", clip={"x": x, "y": y, "width": width, "height": height},
                           style="#hud { visibility: hidden !important; }")
    return page.evaluate("""async encoded => {
        const image = new Image();
        image.src = 'data:image/png;base64,' + encoded;
        await image.decode();
        const canvas = document.createElement('canvas');
        canvas.width = image.width;
        canvas.height = image.height;
        const context = canvas.getContext('2d');
        context.drawImage(image, 0, 0);
        const values = context.getImageData(0, 0, image.width, image.height).data;
        const sum = [0, 0, 0];
        let lit = 0;
        for (let i = 0; i < values.length; i += 4) {
            for (let channel = 0; channel < 3; channel++) sum[channel] += values[i+channel];
            if (.2126*values[i] + .7152*values[i+1] + .0722*values[i+2] > 78) lit++;
        }
        return {rgb: sum.map(value => value * 4 / values.length), litFraction: lit * 4 / values.length};
    }""", base64.b64encode(shot).decode("ascii"))


def render_sample(page, x, y, size=1):
    return render_patch(page, x, y, size, size)["rgb"]


def bank_z(side, x):
    points = MAP[side]
    step = points[1][0] - points[0][0]
    sample = (x - points[0][0]) / step
    index = math.floor(sample)
    assert 0 <= index < len(points) - 1
    return points[index][1] + (sample - index) * (points[index + 1][1] - points[index][1])


def wake_controls(page):
    if page.locator("#stage").get_attribute("data-controls") != "hidden":
        return
    width, height = (page.viewport_size[key] for key in ("width", "height"))
    if page.evaluate("matchMedia('(pointer: coarse)').matches"):
        page.touchscreen.tap(width // 2, height // 2)
    else:
        page.mouse.move(width // 2 - 1, height // 2)
        page.mouse.move(width // 2, height // 2)
    page.locator("#return-home").wait_for()


def select_viewpoint(page, mode, touch=False):
    wake_controls(page)

    def activate(selector):
        control = page.locator(selector)
        control.tap() if touch else control.click()

    if page.locator("#viewpoint-menu").is_hidden():
        trigger = "#home-viewpoint-trigger" if page.locator("#stage").get_attribute("data-page") == "home" else "#viewpoint-trigger"
        activate(trigger)
    activate(f'[data-viewpoint="{mode}"]')


def shore_frame(page, mode):
    page.wait_for_function("mode => window.riverNight?.frame().mode === mode && riverNight.frame().ready", arg=mode)
    wake_controls(page)
    return page.evaluate("new Promise(resolve => requestAnimationFrame(() => "
                         "requestAnimationFrame(() => resolve(riverNight.frame()))))")


def observe_scenes(page):
    page.add_init_script("""window.qaScenes = [];
        window.__THREE_DEVTOOLS__ = new EventTarget();
        __THREE_DEVTOOLS__.addEventListener('observe', ({detail}) => {
          if (detail.isScene) qaScenes.push(detail);
        });""")


def check_stay_connections(page):
    report = page.evaluate("""async () => {
        const {Matrix4,Raycaster,Vector3} = await import('./node_modules/three/build/three.module.js');
        const name='中央索面 · 236根成对斜拉索';
        const world=qaScenes.find(s=>s.getObjectByName(name)), rope=world.getObjectByName(name), bridge=rope.parent;
        bridge.updateWorldMatrix(true,true);
        const concrete=bridge.children.filter(n=>n.geometry?.hasAttribute('towerPoint'));
        const paving=bridge.children.filter(n=>n.material?.name?.includes('"surface":"pavers"'));
        const matrix=(mesh,i)=>{
          const m=new Matrix4();
          mesh.getMatrixAt(i,m);
          return m.premultiply(mesh.matrixWorld);
        };
        function placements(name,far,part=0) {
          const ends=[];
          for(const group of bridge.children.filter(n=>n.isLOD&&n.name===name)) {
            const mesh=far?group.levels[1].object:group.levels[0].object.children[part];
            for(let i=0;i<mesh.count;i++) {
              const m=matrix(mesh,i);
              ends.push({m,centre:new Vector3().setFromMatrixPosition(m)});
            }
          }
          return ends;
        }
        const levels=[false,true].map(far=>[
          placements('塔面双列索口',far),placements('桥面锚头与银灰护套',far)
        ]);
        const seats=placements('塔面双列索口',false,1);
        const fans={},failures=[],ray=new Raycaster(),down=new Vector3(0,-1,0);
        for(let i=0;i<rope.count;i++) {
          const line=matrix(rope,i);
          const head=new Vector3(0,-.5,0).applyMatrix4(line), foot=new Vector3(0,.5,0).applyMatrix4(line);
          const outward=foot.clone().sub(head).normalize();
          const localHead=bridge.worldToLocal(head.clone()), localFoot=bridge.worldToLocal(foot.clone());
          const tower=Math.round(localHead.x/348)*348, face=Math.sign(localFoot.x-tower);
          const fan=fans[tower+','+face]??=[];
          ray.set(foot,outward.clone().negate());
          const hit=ray.intersectObjects(concrete,false)[0];
          if(!hit||hit.point.distanceTo(head)>.001) failures.push([i,'tower face']);
          if(hit) {
            const normal=hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
            const seatPoint=hit.point.clone().addScaledVector(normal,.008);
            const seat=seats.find(e=>e.centre.distanceToSquared(seatPoint)<.000001);
            if(!seat||new Vector3(0,0,1).transformDirection(seat.m).dot(normal)<.9999)
              failures.push([i,'tower seat']);
          }
          fan.push([localHead.y,localHead.z,Math.abs(localFoot.x-tower),Math.asin(-outward.y)*180/Math.PI,
            hit?.face.normal.y,Math.abs(localHead.x-tower)]);
          for(const [towerEnds,deckEnds] of levels) {
            for(const [ends,point,sign] of [[towerEnds,head,1],[deckEnds,foot,-1]]) {
              const joint=ends.find(e=>e.centre.distanceToSquared(point)<.000001);
              if(!joint||new Vector3(0,1,0).transformDirection(joint.m).dot(outward)*sign<.99999)
                failures.push([i,'axis',sign]);
            }
          }
          const shoe=levels[0][1].find(e=>e.centre.distanceToSquared(foot)<.000001);
          if(!shoe)continue;
          for(const angle of [0,Math.PI/2,Math.PI,3*Math.PI/2]) {
            const bottom=new Vector3(.216*Math.cos(angle),-2.32,.216*Math.sin(angle)).applyMatrix4(shoe.m);
            ray.set(new Vector3(bottom.x,foot.y+3,bottom.z),down);
            const tile=ray.intersectObjects(paving,false)[0];
            if(!tile||bottom.y>=tile.point.y||foot.y<=tile.point.y)failures.push([i,'paving']);
          }
        }
        return {count:rope.count,ends:levels.map(pair=>pair.map(ends=>ends.length)),fans,failures:failures.slice(0,12)};
    }""")
    fans=report.pop("fans")
    assert report == {"count":236,"ends":[[236,236],[236,236]],"failures":[]}, report
    longest_tilts={}
    face_gaps={}
    for tower in (-348,0,348):
        for face in (-1,1):
            cables=fans[f"{tower},{face}"]
            left=sorted((c for c in cables if c[1]<0),key=lambda c:c[2])
            right=sorted((c for c in cables if c[1]>0),key=lambda c:c[2])
            assert len(left)==len(right)==(23 if tower==0 else 18)
            for row,((h,z,station,tilt,normal,depth),(h2,z2,station2,tilt2,normal2,depth2)) in enumerate(zip(left,right)):
                assert max(abs(z2-z-1.2),abs(station-station2),abs(tilt-tilt2))<.001
                # The paired rays meet separate triangles of the bevelled concrete.
                assert max(abs(h-h2),abs(depth-depth2))<.035
                if row==0:
                    assert max(normal,normal2)<-.85
                else:
                    assert max(abs(normal),abs(normal2))<.15
            assert left[1][5]-left[0][5]>.7 and right[1][5]-right[0][5]>.7
            face_gaps[tower,face]=left[2][0]-left[1][0]
            assert face_gaps[tower,face] > (3.7 if tower==0 else 2.5)
            assert left[-1][0]-left[-2][0] < 2
            assert abs(left[0][2]-14)<.001
            assert 73<left[0][3]<75
            shoreward=tower*face>0
            for i in range(1,len(left)):
                expected=5.5 if shoreward and i>3 else 8
                assert abs(left[i][2]-left[i-1][2]-expected)<.001
            longest_tilts[tower,face]=left[-1][3]
            lower,upper=(32,34) if shoreward else (24,26)
            assert lower<longest_tilts[tower,face]<upper
    assert abs(longest_tilts[0,-1]-longest_tilts[0,1])<.01
    assert longest_tilts[-348,-1]>longest_tilts[-348,1]+5
    assert longest_tilts[348,1]>longest_tilts[348,-1]+5
    for face in (-1,1):
        assert face_gaps[0,face]>face_gaps[348,face]+1
        assert abs(face_gaps[348,face]-face_gaps[-348,-face])<.001


def check_wharf_steps(page):
    # Left/right sample lines in scene coordinates, inset from the handrails. The first
    # four flights lead to the pontoons, the last three descend from the plaza.
    flights = [
        (3288, 1.91, -494.04, -495.01, -469.11, -470.21),
        (3416, 1.91, -508.39, -509.40, -503.84, -504.91),
        (3460, 1.91, -520.01, -521.02, -516.14, -517.15),
        (3568, 1.91, -549.46, -551.15, -545.40, -547.20),
        (3460, 3.63, -539.01, -540.94, -527.82, -529.74),
        (3568, 3.91, -567.81, -571.51, -556.92, -560.34),
        (3703, 4.17, -606.20, -608.03, -594.90, -596.89),
    ]
    failures = page.evaluate("""async flights => {
        const {Raycaster, Vector3} = await import('./node_modules/three/build/three.module.js');
        const world = qaScenes.find(s => s.getObjectByName('三峡游客中心及九码头'));
        const tread = '港站广场和踏步磨面花岗岩', surfaces = [], blocked = [];
        for (const name of ['滨江公园防洪岸线和沿江大道','万达至镇江阁滨江绿道','三峡游客中心及九码头']) {
          world.getObjectByName(name).traverseVisible(m => {
            if (m.isMesh && !m.isInstancedMesh && !m.material.transparent) surfaces.push(m);
          });
        }
        const ray = new Raycaster(new Vector3(), new Vector3(0,-1,0), 0, 16);
        const firstHit = (x,z) => {
          ray.ray.origin.set(x,13,z);
          return ray.intersectObjects(surfaces,false)[0];
        };
        const deck = '码头引桥防滑钢板和浮桥面';
        for (const [x,half,topL,topR,toeL,toeR] of flights) {
          for (const u of [0,.5,1]) {
            const top = topL + (topR-topL)*u, toe = toeL + (toeR-toeL)*u;
            for (const t of [.04,.15,.28,.41,.54,.67,.80,.94]) {
              const hit = firstHit(x+(2*u-1)*half,top+(toe-top)*t);
              if (hit?.object.material.name !== tread)
                blocked.push([x,u,t,hit?.object.material.name]);
            }
          }
          if (half < 2) {
            const toe = (toeL+toeR)/2, last = firstHit(x,toe-.08), bridge = firstHit(x,toe+.08);
            if (last?.object.material.name !== tread || bridge?.object.material.name !== deck ||
                Math.abs(last.point.y-bridge.point.y) > .025) blocked.push([x,'岸端接缝']);
          }
        }
        for (const [x,z] of [[3287.371,-445.127],[3413.526,-471.738],[3459.397,-491.794],[3565.900,-512.453]]) {
          const a = firstHit(x,z-.08), b = firstHit(x,z+.08);
          if (a?.object.material.name !== deck || b?.object.material.name !== deck ||
              Math.abs(a.point.y-b.point.y) > .015) blocked.push([x,'趸船接缝']);
        }
        return blocked;
    }""", flights)
    assert not failures, failures


def check_lighthouse_steps(page):
    blocked = page.evaluate("""async () => {
        const {Raycaster, Vector3} = await import('./node_modules/three/build/three.module.js');
        const name = '磨盘港 · 灯塔广场';
        const world = qaScenes.find(s => s.getObjectByName(name)), square = world.getObjectByName(name);
        const surfaces = [], errors = [];
        for (const group of [square, world.getObjectByName('码头与游园入口铺装')]) {
          group.traverseVisible(m => {
            if (m.isMesh && !m.isInstancedMesh && !m.material.transparent) surfaces.push(m);
          });
        }
        const ray = new Raycaster(new Vector3(), new Vector3(0,-1,0), 0, 12);
        for (let i = 0; i < 12; i++) {
          const radius = 44 + (i + .5)*1.525, tread = .13 + (i + 1)*.19;
          for (const x of [-3,0,3]) {
            ray.ray.origin.copy(square.localToWorld(new Vector3(x,10,-Math.sqrt(radius**2-x**2))));
            const hit = ray.intersectObjects(surfaces,false)[0];
            if (hit?.object.material.name !== '磨盘港浅灰石铺分带' ||
                Math.abs(square.worldToLocal(hit.point).y - tread) > .035) errors.push([i,x,hit?.object.material.name]);
          }
        }
        return errors;
    }""")
    assert not blocked, blocked


def check_pavilion_greenway(page):
    blocked = page.evaluate("""async () => {
        const {Raycaster, Vector3} = await import('./node_modules/three/build/three.module.js');
        const world = qaScenes.find(s => s.getObjectByName('镇江阁旁临江休憩观景台'));
        const terrace = world.getObjectByName('镇江阁旁临江休憩观景台');
        const chairs = world.getObjectByName('屈原广场石座官帽椅');
        const fixtures = [
          [terrace,'临江木趴台',4], [terrace,'临江木趴凳',12], [chairs,'石座上的四出头官帽椅',7],
        ];
        for (const [root,name,count] of fixtures) {
          if (root.getObjectsByProperty('name',name).length !== count) return [['场景设施数量',name,count]];
        }
        const surfaces = [];
        for (const name of ['滨江公园防洪岸线和沿江大道','万达至镇江阁滨江绿道','滨江步道与下江台阶']) {
          world.getObjectByName(name).traverse(m => {
            if (m.isMesh && !m.isInstancedMesh && !m.material.transparent) surfaces.push(m);
          });
        }
        world.updateMatrixWorld(true);
        const ray = new Raycaster(new Vector3(), new Vector3(0,-1,0), 0, 12);
        const firstHit = (x,z) => {
          ray.ray.origin.set(x,17,z);
          return ray.intersectObjects(surfaces,false)[0]?.object.material.name;
        };
        const green = '镇江阁段墨绿步道', red = '滨江绿道暗砖红铺面';
        const samples = [[33,40.82,'滨江广场'], [38,43.6,green], [56.5,51.5,green],
          [80,61.9,red], [88,70.8,green], [91,71.55,green], [95,73.3,green],
          [103.5,72.56,'绿道浅石分隔条'], [127,83.3,green],
          [147,85.65,red], [155,92.7,green], [197,99.2,red]];
        return samples.map(([x,z,expected]) => [x,z,expected,firstHit(x,z)])
          .filter(([, , expected, actual]) => expected !== actual);
    }""")
    assert not blocked, blocked


def check_wanda_gate(page, touch=False):
    button = page.locator("#walk-detail")
    assert button.inner_text() == "看临江 1 号门"
    activate = button.tap if touch else button.click
    activate()
    front = shore_frame(page, "walktour")
    assert front["walkDetail"] == "front" and front["walkDistance"] == 0, front
    assert page.locator("#place").inner_text() == "万达广场 · 临江 1 号门"
    corners = [(3539.7,24.45,-681.85),(3566.6,10.26,-685.55)]
    projected = [screen_point(front,page.viewport_size,point) for point in corners]
    assert all(.04<x<.96 and .18<y<.85 for x,y in projected),projected
    activate()
    back = shore_frame(page, "walktour")
    assert back["walkDetail"] is None and back["walkDistance"] == 0 and back["camera"][0] == 3728


def check_waterfront_walk(page, name):
    stage = page.locator("#walk-dock")
    slider = page.locator("#walk-progress")
    stops = stage.get_by_role("navigation").get_by_role("button")
    start = shore_frame(page, "walktour")
    assert stage.is_visible() and page.locator("#night-dock").is_hidden()
    assert 3800 < float(slider.get_attribute("max")) < 3850
    assert start["walkDistance"] == 0 and start["camera"][0] == 3728, start
    assert page.locator("#place").inner_text() == "万达广场"
    assert stops.all_text_contents() == ["万达", "九码头", "和平公园", "夷陵桥", "纪念园", "胜利四路",
                                         "一马路", "二马路", "双亭广场", "学院街", "屈原广场", "镇江阁"]
    check_wanda_gate(page)
    page.keyboard.press("ArrowRight")
    next_stop = shore_frame(page, "walktour")
    assert 130 < next_stop["walkDistance"] < 210 and page.locator("#place").inner_text() == "九码头"
    if name == "http":
        check_stay_connections(page)
        check_wharf_steps(page)
        check_pavilion_greenway(page)
    page.keyboard.down("w")
    page.wait_for_function("x => riverNight.frame().camera[0] < x-.35", arg=next_stop["camera"][0])
    page.keyboard.up("w")
    page.keyboard.down("s")
    page.wait_for_function("x => riverNight.frame().camera[0] >= x", arg=next_stop["camera"][0])
    page.keyboard.up("s")
    quay_heights = []
    for distance in (200, 216, 233):
        slider.fill(str(distance))
        quay_heights.append(shore_frame(page, "walktour")["camera"][1])
    assert max(quay_heights)-min(quay_heights) < .30, quay_heights
    slider.fill("1045")
    under = shore_frame(page, "walktour")
    slider.fill("1080")
    past = shore_frame(page, "walktour")
    assert 2660 < past["camera"][0] < under["camera"][0] < 2750, (under, past)
    assert abs(under["camera"][1] - past["camera"][1]) < .12, (under, past)
    stops.get_by_text("胜利四路").click()
    hotel = shore_frame(page, "walktour")
    assert abs(hotel["camera"][0] - 2282) < .02 and hotel["direction"][1] > .21, hotel
    assert stage.locator('[aria-current="location"]').inner_text() == "胜利四路"
    page.screenshot(path=QA / f"{name}-walk-hotel.jpg", type="jpeg", quality=93)
    detail = page.locator("#walk-detail")
    assert detail.inner_text() == "看门厅"
    detail.click()
    entry = shore_frame(page, "walktour")
    assert entry["walkDetail"] == "entry" and entry["camera"][2] < hotel["camera"][2]-48, entry
    assert page.locator("#place").inner_text() == "国酒门厅"
    page.keyboard.press("Escape")
    back = shore_frame(page, "walktour")
    assert back["walkDetail"] is None and back["walkDistance"] == hotel["walkDistance"], back
    stops.get_by_text("双亭广场").click()
    detail.click()
    orange = shore_frame(page, "walktour")
    assert orange["walkDetail"] == "orange" and page.locator("#place").inner_text() == "橘 · 元宇宙", orange
    page.keyboard.down("w")
    page.wait_for_function("x => riverNight.frame().walkDistance > x+.14", arg=orange["walkDistance"])
    page.keyboard.up("w")
    assert shore_frame(page, "walktour")["walkDetail"] is None
    stops.get_by_text("屈原广场").click()
    quyuan = shore_frame(page, "walktour")
    assert abs(quyuan["camera"][0]-88) < .02 and 3700 < quyuan["walkDistance"] < 3810, quyuan
    left, up = screen_point(quyuan, page.viewport_size, (72.7, 14.5, 39))
    assert .41 < left < .59 and .37 < up < .61, (quyuan, left, up)
    stops.last.click()
    end = shore_frame(page, "walktour")
    assert end["camera"][0] == 48 and 3800 < end["walkDistance"] < 3850, end
    page.screenshot(path=QA / f"{name}-walk-pavilion.jpg", type="jpeg", quality=93)
    page.locator("#lights").click()
    assert page.locator("#lights").get_attribute("aria-pressed") == "true"
    detail.click()
    check_pavilion_plaza(page)
    assert page.locator("#lights").get_attribute("aria-pressed") == "false"
    page.screenshot(path=QA / f"{name}-pavilion-plaza.jpg", type="jpeg", quality=93)
    page.keyboard.press("Escape")
    back = shore_frame(page, "walktour")
    assert back["walkDetail"] is None and back["walkDistance"] == end["walkDistance"]
    stage.get_by_role("button", name="返回夜游").click()
    check_north_view(page)
    page.locator("#open-north-walk").click()
    assert shore_frame(page, "walktour")["walkDistance"] == 0


def check_yiling_stop(page, touch):
    def activate(control):
        wake_controls(page)
        control.tap() if touch else control.click()

    (bx,bz),yaw = MAP["bridge"]
    viewport = page.viewport_size
    def project(frame, along, height, offset=0):
        world = (bx+math.cos(yaw)*along+math.sin(yaw)*offset, height,
                 bz-math.sin(yaw)*along+math.cos(yaw)*offset)
        return screen_point(frame, viewport, world)

    activate(page.locator('[data-avenue-side="land"]'))
    activate(page.locator("#walk-stops").get_by_role("button",name="夷陵大桥",exact=True))
    land = shore_frame(page,"walktour")
    assert land["walkDistance"] == 5820 and land["camera"][1] < 13
    towers = [project(land, along, height) for along,height in [(348,97),(0,117)]]
    assert all(.02 < x < .98 and .045 < y < .77 for x,y in towers) and towers[0][0] < towers[1][0], towers
    activate(page.get_by_role("button",name="从桥面看拉索"))
    deck = shore_frame(page,"walktour")
    assert deck["walkDetail"] == "stays" and deck["walkDistance"] == 5820
    crown = project(deck,348,97)
    feet = [project(deck,214,23.4,offset) for offset in [-.60,.60]]
    assert .48 < crown[0] < .52 and .10 < crown[1] < .43, crown
    assert feet[0][0] < crown[0]-.016 < crown[0]+.016 < feet[1][0] and .52 < feet[0][1] < .93, feet
    group=page.get_by_role("group",name="拉索观察位置")
    for label,key,marks in [
        ("桥面锚头","deck-anchor",[(310.2,22.4,z) for z in [-.6,.6]]),
        ("塔端索口","tower-sockets",[(351.2,85.1,z) for z in [-.6,.6]]),
    ]:
        button=group.get_by_role("button",name=label,exact=True)
        activate(button)
        close=shore_frame(page,"walktour")
        assert close["walkDetail"]==key and close["walkDistance"]==5820
        assert button.get_attribute("aria-pressed")=="true"
        targets=[project(close,*mark) for mark in marks]
        assert all(.06<u<.94 and .16<v<.86 for u,v in targets) and math.dist(*targets)>.045, targets
    chooser=page.get_by_role("combobox",name="塔端观察位置")
    for key,mouths in [("middle-sockets",[(2.65,63.76),(4.06,64.46)]),
                       ("north-sockets",[(350.78,60.22),(351.62,61.04)]),
                       ("south-sockets",[(-350.78,60.22),(-351.62,61.04)])]:
        wake_controls(page)
        chooser.select_option(key)
        frame=shore_frame(page,"walktour")
        assert frame["walkDetail"]==key and frame["walkDistance"]==5820
        assert page.locator("#place-note").is_visible(), key
        for along,level in mouths:
            pair=[project(frame,along,level,z) for z in (-.6,.6)]
            assert all(.15<u<.85 and .20<v<.80 for u,v in pair) and math.dist(*pair)>.014, (key,pair)
        assert group.get_by_role("button",name="塔端索口").get_attribute("aria-pressed")=="true"
    activate(page.get_by_role("button",name="回到岸上"))
    assert shore_frame(page,"walktour")["camera"] == land["camera"]
    assert group.is_hidden() and chooser.is_hidden()
    activate(page.locator('[data-avenue-side="river"]'))
    water = shore_frame(page,"walktour")
    assert water["walkDistance"] == 5820 and 5 < water["camera"][1] < 9
    middle,south = [project(water,along,height) for along,height in [(0,117),(-348,97)]]
    assert .06 < middle[0] < south[0]-.28 and south[0] < .96 and middle[1] < south[1], (middle,south)
    colors=[]
    for along,height in [(0,14),(-348,12)]:
        u,v=project(water,along,height)
        colors.append(render_sample(page,round(u*viewport["width"])-1,round(v*viewport["height"])-1,3))
    blue,red=colors
    assert blue[2] > blue[0]+25 and red[0] > red[2]+25, colors
    activate(page.get_by_role("button",name="近看中墩"))
    pier = shore_frame(page,"walktour")
    assert pier["walkDetail"] == "pier" and pier["avenueRiver"] and pier["walkDistance"] == water["walkDistance"]
    lamps = project(pier,-6.4,15.2,-6)
    rim = project(pier,-8.3,9.4,-6)
    belt = project(pier,-9.7,.55,-6)
    assert all(.05 < x < .95 for x,_ in [lamps,rim,belt]) and .12 < lamps[1] < rim[1] < belt[1] < .95
    def pier_sample(uv):
        return render_sample(page,round(uv[0]*viewport["width"])-1,round(uv[1]*viewport["height"])-1,3)
    lit = pier_sample(lamps)
    guard = pier_sample(project(pier,-8.3,6,-6))
    assert lit[2] > lit[0]+18 and lit[1] > guard[1]+25, (lit,guard)
    activate(page.locator("#lights"))
    assert page.locator("#lights").get_attribute("aria-pressed") == "true"
    dusk = pier_sample(lamps)
    assert lit[1] > dusk[1]+20, (lit,dusk)
    activate(page.locator("#lights"))
    activate(page.get_by_role("button",name="回到江面"))
    resumed = shore_frame(page,"walktour")
    assert resumed["walkDetail"] is None and resumed["camera"] == water["camera"] and resumed["direction"] == water["direction"]
    slider=page.locator("#walk-progress")
    for distance in (5999,6001,5820):
        slider.fill(str(distance))
        frame=shore_frame(page,"walktour")
        if distance==6001:
            assert math.dist(previous["camera"],frame["camera"]) < 7
            assert math.dist(previous["direction"],frame["direction"]) < .06
        previous=frame
    assert frame["camera"] == water["camera"]


def check_avenue(page, address, name, touch=False):
    page.goto(address + ("?view=banks" if touch else ""), wait_until="load")
    nav = page.get_by_role("navigation", name="场景切换")
    full = nav.get_by_role("button", name="沿江大道全线")

    def activate(control):
        wake_controls(page)
        control.tap() if touch else control.click()

    def check_resume(original, side, entry=full):
        activate(entry)
        resumed = shore_frame(page, "walktour")
        assert resumed["avenue"] and resumed["walkDistance"] == original["walkDistance"], resumed
        assert resumed["avenueSide"] == original["avenueSide"] and resumed["camera"] == original["camera"], resumed
        assert side.get_attribute("aria-pressed") == "true"

    if not touch:
        page.locator('#night-dock [data-stop="2"]').click()
        assert page.locator(".intro").is_hidden()
    night_mode = "banks" if touch else "route"
    night = shore_frame(page, night_mode)
    assert [label.strip() for label in nav.locator('[data-scene]').all_text_contents()] == ["长江夜游", "沿江大道全线", "万达至镇江阁", "万达至中南路"]
    activate(full)
    start = shore_frame(page, "walktour")
    assert start["avenue"] and start["walkDistance"] == 0 and start["avenueRiver"] == touch, start
    assert nav.locator('[aria-current="true"]').inner_text() == "沿江大道全线"
    slider = page.locator("#walk-progress")
    stops = page.locator("#walk-stops button")
    assert stops.all_text_contents() == ["葛洲坝", "至喜桥", "西陵一路", "夷陵大桥", "和平公园", "九码头", "宜港吊机",
                                         "天然塔", "铁路桥", "柏临河口", "伍家岗桥", "灯塔广场", "公路大桥"]
    track_shader_links(page)
    length = float(slider.get_attribute("max"))
    assert 22800 < length < 22860 and "22.82" in page.locator("#walk-distance").inner_text()
    if touch:
        page.locator("#forward").tap()
        page.wait_for_function("riverNight.frame().walkDistance>.15")
        assert page.locator("#walk-dock").bounding_box()["width"] < 390
        assert page.evaluate("document.documentElement.scrollWidth") == 390
    else:
        page.keyboard.press("ArrowRight")
        assert shore_frame(page, "walktour")["walkDistance"] == 1600
        page.keyboard.down("w")
        page.wait_for_function("riverNight.frame().walkDistance>1600.15")
        page.keyboard.up("w")
    marks = json.loads((BASE / "src/avenue.json").read_text(encoding="utf-8"))["marks"]
    for label in ("公路大桥", "西陵一路", "葛洲坝", "西陵一路"):
        button = stops.get_by_text(label, exact=True)
        button.tap() if touch else button.click()
    assert shore_frame(page, "walktour")["walkDistance"] == 2948
    assert page.evaluate("window.stationShaderLinks") == 0
    check_yiling_stop(page,touch)
    page.locator('[data-avenue-side="land"]').click()
    for label, (x,z), height in [("宜港吊机", (4833,-803), 20), ("天然塔", marks["1058306288"], 29),
                                 ("灯塔广场", marks["9776555283"], 22)]:
        landmark = stops.get_by_text(label, exact=True)
        landmark.tap() if touch else landmark.click()
        frame = shore_frame(page, "walktour")
        left, top = screen_point(frame, page.viewport_size, (x, height, z))
        assert .35 < left < .65 and .34 < top < .66, (label, frame, left, top)
        assert page.locator("#walk-stops [aria-current=location]").inner_text() == label
    page.locator('[data-avenue-side="river"]').click()
    river = shore_frame(page, "walktour")
    assert river["avenueRiver"] and river["walkDistance"] == frame["walkDistance"]
    assert math.dist(river["camera"], frame["camera"]) > 95 and river["camera"][1] < 9
    assert page.locator('[data-avenue-side="river"]').get_attribute("aria-pressed") == "true"
    slider.fill("7980")
    river = shore_frame(page, "walktour")
    assert river["avenueRiver"] and river["walkDistance"] == 7980
    left,top = screen_point(river,page.viewport_size,(4833,20,-803))
    assert .38 < left < .62 and .36 < top < .64
    page.screenshot(path=QA / f"{name}-avenue-crane-river.jpg",type="jpeg",quality=93)
    # Distinguish the single row of stays, the two railway arches and the two suspension portals.
    for label, features in [
        ("至喜桥", [(-1038,94,-831), (-852,76,-928)]),
        ("铁路桥", [(7408,105.4,-632), (7409,49.7,-500), (7410,105.4,-357)]),
        ("伍家岗桥", [(12805,157,-738), (12805,20,-738)]),
        ("公路大桥", [(19005,117,687), (19005,43,687)]),
    ]:
        stops.get_by_text(label, exact=True).click()
        frame = shore_frame(page, "walktour")
        visible = [screen_point(frame, page.viewport_size, feature) for feature in features]
        assert all(.045 < x < .955 and .045 < y < .82 for x,y in visible), (label,visible)
        if label in ("至喜桥","铁路桥"):
            assert abs(visible[0][0]-visible[-1][0]) > .29, (label,visible)
    page.locator('[data-avenue-side="land"]').click()
    stops.get_by_text("天然塔",exact=True).click()
    frame = shore_frame(page,"walktour")
    crown,base = [screen_point(frame,page.viewport_size,(6418,y,-815.5))[1] for y in (52.83,10)]
    assert .055 < crown < base < .83 and base-crown > .42, (crown,base)
    for label,key in (("天然塔","portal"),("伍家岗桥","deck")):
        wake_controls(page)
        stops.get_by_text(label,exact=True).click()
        overview=shore_frame(page,"walktour")
        page.locator("#walk-detail").click()
        near=shore_frame(page,"walktour")
        assert near["walkDetail"]==key and near["walkDistance"]==overview["walkDistance"]
        assert math.dist(near["camera"],overview["camera"])>20
        if key=="portal":
            page.wait_for_function("riverNight.frame().pagodaDetail==='ready'")
        wake_controls(page)
        page.locator("#walk-detail").click()
        assert shore_frame(page,"walktour")["camera"]==overview["camera"]
    stops.get_by_text("灯塔广场", exact=True).click()
    page.locator("#lights").click()
    assert page.locator("#lights").get_attribute("aria-pressed") == "true"
    page.screenshot(path=QA / f"{name}-avenue-lighthouse-dusk.jpg", type="jpeg", quality=92)
    if name == "http":
        check_lighthouse_steps(page)
    for distance in [13480, length, 0, 15144.5]:
        slider.fill(str(distance))
        frame = shore_frame(page, "walktour")
        assert abs(frame["walkDistance"] - distance) < .02
        assert all(math.isfinite(v) for v in frame["camera"] + frame["direction"])
    river_side = page.locator('[data-avenue-side="river"]')
    land_side = page.locator('[data-avenue-side="land"]')
    activate(river_side)
    last_river = shore_frame(page, "walktour")
    activate(nav.get_by_role("button", name="长江夜游"))
    restored = shore_frame(page, night_mode)
    assert not restored["avenue"] and restored["progress"] == night["progress"]
    assert restored["camera"] == night["camera"]
    check_resume(last_river, river_side)
    activate(land_side)
    last_land = shore_frame(page, "walktour")
    activate(nav.get_by_role("button", name="万达至镇江阁"))
    assert not shore_frame(page, "walktour")["avenue"] and float(slider.get_attribute("max")) < 3850
    activate(nav.get_by_role("button", name="万达至中南路"))
    assert shore_frame(page, "walktour")["walkDistance"] == 6900 and slider.get_attribute("min") == "6900"
    assert nav.locator('[aria-current="true"]').inner_text() == "万达至中南路"
    activate(river_side)
    check_resume(last_land, land_side)
    trigger = page.get_by_role("button", name="机位直达")
    menu = page.get_by_role("group", name="特色机位")
    if not touch:
        trigger.press("Enter")
        assert menu.is_visible()
        page.keyboard.press("Escape")
        assert menu.is_hidden()
    activate(trigger)
    activate(menu.get_by_role("button", name="磨基山"))
    assert shore_frame(page, "moji")["progress"] == night["progress"]
    assert menu.is_hidden() and nav.locator('[aria-current="true"]').inner_text() == "长江夜游"
    activate(trigger)
    activate(menu.get_by_role("button", name="江心两岸"))
    shore_frame(page, "banks")
    check_resume(last_land, land_side, page.locator('#riverbanks [data-open-avenue]'))
    page.goto(address + "?view=avenue&stop=tower&from=river", wait_until="load")
    direct = shore_frame(page, "walktour")
    assert direct["avenueRiver"] and direct["walkDistance"] == 9569 and "天然塔" in page.locator("#place").inner_text()
    activate(page.locator("#leave-walk"))
    check_resume(direct, river_side)

    aerial_side = page.locator('[data-avenue-side="aerial"]')
    track_shader_links(page)
    activate(stops.get_by_text("九码头", exact=True))
    activate(aerial_side)
    aerial = shore_frame(page, "walktour")
    assert aerial["walkDistance"] == 6680 and aerial["avenueSide"] == "aerial", aerial
    check_wharf_and_wanda(page, slider, aerial)
    # Keep the crane's girder and trough, the full pagoda, and the three parts
    # of the old Mopan port in frame on both landscape and portrait screens.
    for label, features in [
        ("宜港吊机", [(4839.3,35.8,-794.5), (4831,30,-817), (4837,9.8,-802)]),
        ("天然塔", [(6418,52.83,-815.5), (6418,10,-815.5)]),
        ("铁路桥", [(7408,105.4,-634), (7410,49.7,-497), (7411,105.4,-359)]),
        ("灯塔广场", [(17072,16,-505), (17164.5,39.5,-458.8), (17296,21,-470)]),
    ]:
        activate(stops.get_by_text(label, exact=True))
        flight = shore_frame(page, "walktour")
        points = [screen_point(flight, page.viewport_size, p) for p in features]
        assert all(.08 < x < .92 and .10 < y < .80 for x,y in points), (label,points)
        if label == "铁路桥":
            width, height = (page.viewport_size[key] for key in ("width","height"))
            samples=[]
            for point in ((7403.9,19,-496.8), (7402.7,45,-525.8)):
                x,y=screen_point(flight,page.viewport_size,point)
                samples.append(render_sample(page,round(x*width)-1,round(y*height)-1,3))
            pier,girder=samples
            assert pier[0] > 100 and pier[0] > pier[1]+8, samples
            assert girder[2] > 80 and girder[2] > girder[0]+15, samples
        if label == "灯塔广场":
            hall, tower, conveyor = [x for x,_ in points]
            assert hall + .09 < tower < conveyor - .18, points
    check_upper_avenue(page, slider)
    check_lower_flight(page, slider)
    check_flight_playback(page, slider, touch)
    check_aerial_shore_join(page, slider)
    if not touch:
        check_lower_avenue_lights(page,slider)
    activate(stops.get_by_text("九码头", exact=True))
    activate(river_side)
    surface = shore_frame(page, "walktour")
    assert surface["avenueRiver"] and surface["camera"][1] < 9 and surface["walkDistance"] == 6680, surface
    activate(aerial_side)
    assert shore_frame(page, "walktour")["camera"] == aerial["camera"]
    activate(page.locator("#reach-link"))
    assert shore_frame(page, "walktour")["avenueSide"] == "aerial" and float(slider.input_value()) == 6900
    check_flight_playback(page, slider, touch, short=True)
    activate(stops.get_by_text("福江铭座", exact=True))
    selected = shore_frame(page, "walktour")
    slider.fill("7810")
    moved = shore_frame(page, "walktour")
    assert moved["walkDistance"] == 7810 and 8 < math.dist(moved["camera"], selected["camera"]) < 140, moved
    activate(page.locator("#lights"))
    assert page.locator("#lights").get_attribute("aria-pressed") == "true"
    activate(page.locator("#reach-link"))
    assert shore_frame(page, "walktour")["camera"] == moved["camera"] and float(slider.input_value()) == 7810
    activate(nav.get_by_role("button", name="长江夜游"))
    check_resume(moved, aerial_side)
    for before, after in [(15265, 15270), (17655, 17660)]:
        slider.fill(str(before))
        near_inlet = shore_frame(page, "walktour")["camera"]
        slider.fill(str(after))
        assert math.dist(near_inlet, shore_frame(page, "walktour")["camera"]) < 24
    assert page.evaluate("window.stationShaderLinks") == 0
    if touch:
        assert page.evaluate("document.documentElement.scrollWidth") == 390
    check_zhongnan(page,address,touch)
    if name == "http":
        activate(stops.get_by_text("太平桥", exact=True))
        activate(river_side)
        frame = shore_frame(page, "walktour")
        assert frame["avenueRiver"] and frame["walkDistance"] == 7667
        check_fujiang_podium(page)
    page.goto(address, wait_until="load")
    shore_frame(page, "home")
    activate(page.get_by_role("button", name="从桥面看拉索"))
    opened = shore_frame(page, "walktour")
    assert opened["avenue"] and opened["walkDistance"] == 5820 and opened["walkDetail"] == "stays"
    for query, is_avenue, back_label in [("view=avenue&stop=yiling", True, "回到岸上"),
                                        ("view=walk&stop=bridge", False, "回到江边")]:
        page.goto(f"{address}?{query}&detail=stays", wait_until="load")
        direct = shore_frame(page, "walktour")
        assert direct["avenue"] == is_avenue and direct["walkDetail"] == "stays"
        assert direct["camera"] == opened["camera"]
        activate(page.get_by_role("button", name=back_label))
        bank = shore_frame(page, "walktour")
        assert bank["walkDetail"] is None and bank["walkDistance"] == direct["walkDistance"]
        if is_avenue:
            assert bank["walkDistance"] == 5820
        else:
            assert bank["camera"][0] == 2643

    page.goto(f"{address}?view=avenue&stop=yiling&from=river&detail=pier", wait_until="load")
    direct = shore_frame(page,"walktour")
    assert direct["walkDetail"] == "pier" and direct["avenueRiver"] and direct["walkDistance"] == 5820
    if touch:
        activate(page.get_by_role("button",name="回到江面"))
    else:
        page.keyboard.press("Escape")
    river = shore_frame(page,"walktour")
    assert river["walkDetail"] is None and river["avenueRiver"] and river["walkDistance"] == 5820
    assert math.dist(direct["camera"],river["camera"]) > 200
    page.goto(f"{address}?view=avenue&stop=yiling&from=aerial&detail=tower-sockets", wait_until="load")
    tower=shore_frame(page,"walktour")
    assert tower["walkDetail"]=="tower-sockets" and tower["avenueSide"]=="aerial"
    activate(page.get_by_role("button",name="回到航拍"))
    survey=shore_frame(page,"walktour")
    assert survey["walkDistance"]==tower["walkDistance"] and survey["walkDetail"] is None
    activate(page.get_by_role("button",name="近看塔端索口"))
    assert shore_frame(page,"walktour")["camera"]==tower["camera"]


def check_flight_playback(page, slider, touch, short=False):
    play = page.locator("#flight-play")
    stops = page.locator("#walk-stops")
    activate = lambda button: button.tap() if touch else button.click()
    viewport = page.viewport_size
    start, end = (float(slider.get_attribute(key)) for key in ("min", "max"))
    assert play.is_visible() and play.get_attribute("aria-pressed") == "false"
    assert stops.get_by_role("button").count() == (8 if short else 13)
    if not short:
        for label, features in [
            ("西陵一路", [(-1038,100,-831),(-93,128,-170),(-6,35.5,13)]),
            ("伍家岗桥", [(12736,157,419),(12804,157,-738),(12804,49,-738)]),
        ]:
            activate(stops.get_by_text(label, exact=True))
            frame = shore_frame(page, "walktour")
            a,b,c = [screen_point(frame, viewport, p) for p in features]
            assert all(.015 < x < .985 and .03 < y < .87 for x,y in [a,b,c]), (label,a,b,c)
            if label == "西陵一路":
                assert a[0] < b[0] < c[0] and b[1] < c[1]-.09, (a,b,c)
            else:
                assert b[0]-a[0] > .40 and c[1] > b[1]+.09, (a,b,c)
        activate(stops.get_by_text("夷陵大桥", exact=True))
        frame = shore_frame(page, "walktour")
        assert frame["walkDistance"] == 5820 and abs(frame["camera"][1]-87) < .01
    initial = float(slider.input_value())
    activate(play)
    page.wait_for_function("s => riverNight.frame().walkDistance > s+2", arg=initial)
    activate(play)
    paused = shore_frame(page, "walktour")
    assert not paused["flightPlaying"] and paused["walkDistance"] == shore_frame(page,"walktour")["walkDistance"]
    activate(play)
    slider.fill(str(int(end)-1))
    assert not shore_frame(page, "walktour")["flightPlaying"]
    activate(play)
    page.wait_for_function("end => !riverNight.frame().flightPlaying && riverNight.frame().walkDistance === end", arg=end)
    activate(play)
    page.wait_for_function("start => riverNight.frame().walkDistance > start+1 && riverNight.frame().walkDistance < start+500", arg=start)
    activate(page.locator('[data-avenue-side="river"]'))
    assert play.is_hidden() and not shore_frame(page, "walktour")["flightPlaying"]
    activate(page.locator('[data-avenue-side="aerial"]'))
    slider.fill(format(initial,".12g"))


def check_wharf_and_wanda(page, slider, wharf):
    viewport = page.viewport_size
    width, height = viewport["width"], viewport["height"]

    def colors(frame, points):
        radius = 3 if width < 500 else 7
        result = []
        for point in points:
            x, y = screen_point(frame, viewport, point)
            result.append(render_sample(page, round(x*width)-radius, round(y*height)-radius, 2*radius+1))
        return result

    def skyline(frame, heights, eye_range):
        x, y, z = frame["camera"]
        assert eye_range[0] < y < eye_range[1] and bank_z("north",x) < z < bank_z("south",x), frame
        projected = [screen_point(frame, viewport, point) for point in heights]
        assert all(.035 < a < .96 and .035 < b < .79 for a,b in projected), projected
        assert all(a[0] < b[0] for a,b in zip(projected,projected[1:])), projected
        return projected

    # Published upstream oblique. The three housing blocks, directory tower, offices
    # and IFC must all fit, with the berths in front of the terminal.
    roof = skyline(wharf, [(3328,107,-643),(3385,110,-660),(3447,115,-680),(3488,45,-580),
                           (3585,123,-706),(3826,118,-730),(3915,239,-754),(4045,180,-789)], (32,45))
    assert roof[6][1] < roof[0][1] < roof[3][1] < screen_point(wharf,viewport,(3484,3,-493))[1]
    crown, balcony, cold_berth, warm_berth = colors(wharf, [(3330,100,-613),(3330,59,-613),
                                                             (3484,7,-493),(3553,7,-503)])
    assert crown[2] > crown[1]+10 and balcony[0] > balcony[2]+24, (crown,balcony)
    assert cold_berth[2] > cold_berth[0]+15 and warm_berth[0] > warm_berth[2]+15, (cold_berth,warm_berth)

    slider.fill("6790")
    mid = shore_frame(page,"walktour")
    slider.fill("6793")
    near = shore_frame(page,"walktour")
    assert math.dist(mid["camera"],near["camera"]) < 18 and math.dist(mid["direction"],near["direction"]) < .03
    slider.fill("6900")
    wanda = shore_frame(page,"walktour")
    top = skyline(wanda,[(3585,123,-706),(3657,125,-715),(3724,129,-723),(3826,118,-730),
                         (3915,239,-754),(3993,180,-784),(4045,180,-789)], (43,54))
    assert top[4][1] < top[5][1] < top[0][1], top
    if width >= 1000:
        nav = page.locator(".scene-nav").bounding_box()
        assert top[4][1]*height > nav["y"]+nav["height"], (top[4],nav)
    teal, coral, lavender, hotel = colors(wanda,[(3585,98,-687),(3575,51,-687),
                                                (3720,103,-705),(3828,91,-718)])
    assert teal[1] > teal[0]+12 and coral[0] > coral[1]+16, (teal,coral)
    assert lavender[2] > lavender[1]+22 and hotel[2] > hotel[1]+25, (lavender,hotel)
    if page.evaluate("Array.isArray(window.qaScenes)"):
        hull = page.evaluate("""() => {
            const ship = qaScenes.map(s => s.getObjectByName('长江三峡1')).find(Boolean);
            if (!ship?.visible) return [];
            return [-27.1,27.62].map(x => ship.localToWorld(ship.position.clone().set(x,0,0)).toArray());
        }""")
        assert len(hull) == 2 and abs(math.dist(*hull)-100) < .03, hull
        ends = [screen_point(wanda,viewport,p) for p in hull]
        span = abs(ends[1][0]-ends[0][0])
        slider_y = slider.bounding_box()["y"]/height
        assert .33 < span < .53 and all(.69 < y < slider_y for _,y in ends), (ends,slider_y)


def check_upper_avenue(page, slider):
    viewport = page.viewport_size
    width, height = viewport["width"], viewport["height"]
    wake_controls(page)
    slider.fill("0")
    frame = shore_frame(page, "walktour")
    assert frame["avenueSide"] == "aerial" and frame["walkDistance"] == 0
    colors = []
    for point in [(-1727,4,-3387), (-1855,15,-3258)]:
        x, y = screen_point(frame, viewport, point)
        assert .02 < x < .98 and .1 < y < .86, (point,x,y)
        colors.append(render_sample(page, round(x*width)-1, round(y*height)-1, 3))
    warm, blue = colors
    assert warm[0] > warm[2]+26 and blue[2] > blue[0]+18, colors

    # The two bearings pass through opposition here. Scrubbing across the seam
    # should keep the lock in view on the same side of the river.
    slider.fill("147")
    first = shore_frame(page, "walktour")
    slider.fill("150")
    second = shore_frame(page, "walktour")
    assert math.dist(first["camera"],second["camera"]) < 16
    assert math.dist(first["direction"],second["direction"]) < .045

    slider.fill("1600")
    bridge = shore_frame(page, "walktour")
    near, far, ramp = [screen_point(bridge,viewport,p) for p in
                       [(-852,78,-928),(-1038,100,-831),(-645,20,-1091)]]
    assert .07 < near[0] < far[0]-.03 and far[0] < .94, (near,far)
    assert .05 < far[1] < near[1] < ramp[1] < .95, (near,far,ramp)
    # This lamp pool used to sit inside a clipped terrain triangle on Xiba Road.
    x, y = screen_point(bridge, viewport, (-899.4,6.54,-968.5))
    red, _, blue = render_sample(page, round(x*width)-1, round(y*height)-1, 3)
    assert red > 95 and red > blue+30, (red,blue)


def check_lower_flight(page, slider):
    viewport = page.viewport_size
    slider.fill("15144")
    mouth = shore_frame(page, "walktour")
    channel = [screen_point(mouth, viewport, p) for p in
               [(11903,0,-703), (11909,9.4,-768), (11942,0,-953)]]
    assert all(.18 < x < .81 for x, _ in channel), channel
    assert .25 < channel[2][1] < channel[1][1]-.018 < channel[0][1]-.035 < .83, channel

    # Both crowns stay inside the frame during the crossing. The north crown
    # is taller in the first photograph and the south crown in the last.
    crowns = [(19009.9,117,690.5), (18521.1,117,1517)]
    angles = []
    for distance in ("22250", "22400", "22500", "22600", "22700", slider.get_attribute("max")):
        slider.fill(distance)
        view = shore_frame(page, "walktour")
        north, south = [screen_point(view, viewport, p) for p in crowns]
        assert .055 < north[0] < .26 and .74 < south[0] < .945, (distance, north, south)
        assert all(.22 < y < .63 for _, y in (north,south)), (distance,north,south)
        angles.append(north[1]-south[1])
    assert angles[0] < -.007 and angles[-1] > .013, angles


def check_lower_avenue_lights(page,slider):
    # Measure lit pixels in the back streets, clear of the road and water.
    width,height = (page.viewport_size[key] for key in ("width","height"))
    fractions = []
    for distance in (13700,15144,18300,20469):
        slider.fill(str(distance))
        frame = shore_frame(page,"walktour")
        assert frame["avenueSide"] == "aerial" and frame["walkDistance"] == distance
        x,y,w,h = (.20,.12,.60,.17) if distance == 20469 else (.09,.34,.42,.15)
        sample = render_patch(page,round(x*width),round(y*height),round(w*width),round(h*height))
        fractions.append(sample["litFraction"])
    urban,mouth,lower,forest = fractions
    assert min(urban,mouth) > .012 and .0004 < lower < min(urban,mouth)*.55, fractions
    assert forest < .001, fractions


def check_aerial_shore_join(page, slider):
    # The same pools and the darker opposite lanes must survive the old park boundary.
    width, height = (page.viewport_size[key] for key in ("width", "height"))
    for distance in (2400, 2470):
        slider.fill(str(distance))
        frame = shore_frame(page, "walktour")
        lit, dark = [], []
        for along, centre in [(-252, -276.58), (-190, -200.06), (-142, -144.56), (-106, -107.69)]:
            for offset, samples in [(5, lit), (-6, dark)]:
                point = (along, 9.16, centre + offset)
                x, y = screen_point(frame, page.viewport_size, point)
                assert .025 < x < .975 and .025 < y < .975, (distance, point, x, y)
                samples.append(render_sample(page, round(x * width) - 2, round(y * height) - 2, 4))
        assert sum(red for red, _, _ in lit) / len(lit) > 64, (distance, lit)
        assert sum(red for red, _, _ in dark) / len(dark) < 59, (distance, dark)
        assert sum(red - blue for red, _, blue in lit) / len(lit) < 37, (distance, lit)


def check_fujiang_podium(page):
    # Inspect the actual batched roofs and facade from the river side. The
    # enclosing OSM way used to add an extra roof and wall through the tower.
    samples = page.evaluate("""async () => {
        const {Raycaster,Vector3}=await import('./node_modules/three/build/three.module.js');
        const district='沿江建筑街区', meshes=[];
        const world=qaScenes.find(scene=>scene.getObjectByName(district));
        world.traverseVisible(m=>{
            if(m.isMesh && m.parent.name===district && !m.material.transparent)meshes.push(m);
        });
        const cast=(origin,direction,far)=>new Raycaster(new Vector3(...origin),new Vector3(...direction),0,far)
            .intersectObjects(meshes,false);
        return {
            roofs:[[4542,-865],[4599,-899],[4577,-864]].map(([x,z])=>
                cast([x,210,z],[0,-1,0],210).map(hit=>hit.point.y)),
            walls:[29,40,74].map(y=>cast([4577,y,-825],[0,0,-1],36).map(hit=>hit.distance))
        };
    }""")
    west, east, tower = samples["roofs"]
    assert len(west) == len(east) == 1 and abs(west[0]-east[0]) < .05, samples
    assert 22.7 < west[0] < 23.2 and 167.7 < tower[0] < 168.3, samples
    assert all(y < west[0]+.05 for y in tower[1:]), samples
    for depths in samples["walls"]:
        assert depths and abs(depths[0]-28.44) < .09, samples
        assert all(b-a > .08 for a,b in zip(depths,depths[1:])), samples


def check_zhongnan(page,address,touch):
    page.goto(address+"?view=walk&stop=wanda",wait_until="load")
    shore_frame(page,"walktour")
    page.locator("#reach-link").click()
    slider=page.locator("#walk-progress")
    stops=page.locator("#walk-stops button")
    assert shore_frame(page,"walktour")["walkDistance"] == 6900
    assert slider.get_attribute("min")=="6900" and slider.get_attribute("max")=="9092"
    assert page.locator("#walk-distance").inner_text()=="0.00 / 2.19 公里"
    assert stops.all_text_contents()==["万达","港窑路","太平桥","福江铭座","江豚乐园","宜港吊机","杨岔路","中南路"]
    page.locator('[data-avenue-side="river"]').click()
    river_view = shore_frame(page,"walktour")
    assert river_view["avenueRiver"] and river_view["walkDistance"] == 6900
    wanda_front = [(3553,28.9,-683.7),(3586,122,-687),(3657,124,-697),(3727,128,-705),(3828,117,-719)]
    landmarks = [screen_point(river_view,page.viewport_size,point) for point in wanda_front]
    assert all(.035<x<.965 and .075<y<.79 for x,y in landmarks),landmarks
    page.locator('[data-avenue-side="land"]').click()
    if touch:
        page.locator("#forward").tap()
        page.wait_for_function("riverNight.frame().walkDistance>6900.15")
        assert page.evaluate("document.documentElement.scrollWidth")==390
    else:
        page.keyboard.press("ArrowRight")
        assert shore_frame(page,"walktour")["walkDistance"]==7536
    for label,point in [("太平桥",(4509,13,-752)),("江豚乐园",(4722,13,-778)),("宜港吊机",(4833,20,-803))]:
        stops.get_by_text(label,exact=True).click()
        frame=shore_frame(page,"walktour")
        x,y=screen_point(frame,page.viewport_size,point)
        assert .26<x<.73 and .29<y<.71,(label,x,y)
        if label=="江豚乐园":
            for feature in [(4713.3,16.6,-780.0),(4726.2,10.15,-771.2)]:
                x,y=screen_point(frame,page.viewport_size,feature)
                assert .025<x<.975 and .10<y<.82,(feature,x,y)
    stops.get_by_text("福江铭座", exact=True).click()
    page.locator('[data-avenue-side="river"]').click()
    frontage=shore_frame(page,"walktour")
    assert frontage["avenueRiver"] and frontage["walkDistance"] == 7760
    assert "廊桥水岸" in page.locator("#place").inner_text()
    for feature in [(4579.5,167,-869.2),(4745.3,104,-897.9),(4866.7,103,-896.8)]:
        x,y=screen_point(frontage,page.viewport_size,feature)
        assert .035<x<.97 and .06<y<.85,(feature,x,y)
    page.locator('[data-avenue-side="land"]').click()
    slider.fill("8315")
    page.locator('[data-avenue-side="river"]').click()
    water=shore_frame(page,"walktour")
    assert water["avenueRiver"] and water["walkDistance"]==8315 and water["camera"][1]<9
    page.locator('[data-scene="avenue"]').click()
    assert len(stops.all_text_contents())==13 and shore_frame(page,"walktour")["walkDistance"]==8315
    page.locator('[data-scene="reach"]').click()
    assert shore_frame(page,"walktour")["avenueRiver"] and float(slider.input_value())==8315
    slider.fill("8360")
    page.locator('[data-avenue-side="land"]').click()
    page.locator("#reach-link").click()
    continued=shore_frame(page,"walktour")
    assert len(stops.all_text_contents())==13 and continued["walkDistance"]==8360 and not continued["avenueRiver"]
    page.goto(address+"?view=avenue&section=wanda-zhongnan&stop=zhongnan&from=river",wait_until="load")
    endpoint=shore_frame(page,"walktour")
    assert endpoint["avenueRiver"] and endpoint["walkDistance"]==9092
    assert page.locator("#walk-distance").inner_text()=="2.19 / 2.19 公里"
    assert page.locator("#walk-stops [aria-current=location]").inner_text()=="中南路"
    for feature in [(5684,80,-849),(5753,98,-862),(5829,85,-883),(5898.1,6,-760)]:
        x,y=screen_point(endpoint,page.viewport_size,feature)
        assert .015<x<.99 and .06<y<.82,(feature,x,y)
    page.locator('[data-avenue-side="land"]').click()
    shore=shore_frame(page,"walktour")
    assert math.dist(shore["camera"],endpoint["camera"])>120 and shore["camera"][1]>10
    stops.get_by_text("杨岔路",exact=True).click()
    frame=shore_frame(page,"walktour")
    ring=[screen_point(frame,page.viewport_size,(x,9.62,-793)) for x in (5265,5279)]
    assert all(.08<x<.92 and .43<y<.76 for x,y in ring) and abs(ring[1][0]-ring[0][0])>.18,ring
    page.locator('[data-avenue-side="river"]').click()
    frame=shore_frame(page,"walktour")
    # Both ends of each gangway must fit beside the old quay even on a narrow screen.
    ends=[screen_point(frame,page.viewport_size,point) for point in
          [(5016,3,-685),(5137,3,-689),(5015,10,-728),(5132,10,-739)]]
    assert all(.02<x<.98 and .30<y<.78 for x,y in ends),ends
    assert ends[1][0]-ends[0][0]>.52,ends
    page.locator('[data-avenue-side="land"]').click()
    page.locator("#lights").click()
    assert page.locator("#lights").get_attribute("aria-pressed") == "true"
    check_yangcha_interaction(page,touch)


def track_shader_links(page):
    page.evaluate("""() => {
        const gl = document.querySelector('#view').getContext('webgl2');
        const link = gl.linkProgram.bind(gl);
        window.stationShaderLinks = 0;
        gl.linkProgram = program => { window.stationShaderLinks++; return link(program); };
    }""")


def check_yangcha_interaction(page, touch):
    track_shader_links(page)
    stops = page.locator("#walk-stops")
    for label in ("江豚乐园", "杨岔路"):
        button = stops.get_by_role("button", name=label, exact=True)
        button.tap() if touch else button.click()
        shore_frame(page, "walktour")
    assert page.locator("#walk-stops [aria-current=location]").inner_text() == "杨岔路"
    page.locator('[data-avenue-side="river"]').click()
    start = shore_frame(page, "walktour")
    x, y = page.viewport_size["width"] * .45, page.viewport_size["height"] * .48
    if touch:
        session = page.context.new_cdp_session(page)
        for kind, at in [("touchStart", x), ("touchMove", x+65), ("touchEnd", None)]:
            points = [] if at is None else [{"x": at, "y": y}]
            session.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": points})
        session.detach()
    else:
        page.mouse.move(x, y)
        page.mouse.down()
        page.mouse.move(x+65, y, steps=8)
        page.mouse.up()
    end = shore_frame(page, "walktour")
    assert end["avenueRiver"] and end["walkDistance"] == 8476
    assert math.dist(start["direction"], end["direction"]) > .15
    assert page.evaluate("window.stationShaderLinks") == 0


def check_pavilion_view(page):
    frame = shore_frame(page, "pavilion")
    assert page.locator('[data-viewpoint="pavilion"]').get_attribute("aria-current") == "true"
    assert page.locator("#place").inner_text() == "镇江阁 · 楼体光影"
    x, _, z = frame["camera"]
    assert bank_z("north", x) < z < bank_z("south", x)
    viewport = page.viewport_size
    roof = screen_point(frame, viewport, (-6, 35.5, 13))
    base = screen_point(frame, viewport, (-6, 9.32, 13))
    reflected = screen_point(frame, viewport, (-6, -13, 13))
    dock = page.locator("#night-dock").bounding_box()
    assert .16 < roof[1] < base[1] - .16 and .4 < roof[0] < .79, (roof, base)
    assert base[1] + .13 < reflected[1] < dock["y"] / viewport["height"], reflected


def check_pavilion_plaza(page):
    frame = shore_frame(page, "walktour")
    assert frame["walkDetail"] == "show" and page.locator("#place").inner_text() == "镇江阁前广场"
    assert page.locator("#walk-stops [aria-current=location]").inner_text() == "镇江阁"
    roof = screen_point(frame, page.viewport_size, (-6, 35.5, 13))
    base = screen_point(frame, page.viewport_size, (-6, 9.32, 13))
    assert .12 < roof[1] < base[1] - .27 and base[1] < .82, (roof, base)


def check_north_view(page):
    frame = shore_frame(page, "north")
    x, _, z = frame["camera"]
    assert bank_z("north", x) < z < bank_z("south", x) and frame["direction"][2] < -.35, frame
    assert page.locator("#place").inner_text() == "江北主城"
    viewport = page.viewport_size
    assert viewport

    # Nine Wharf, the Crowne Plaza office frontage and the IFC need room together.
    key_points = [(3427, 24, -563), (3826, 110, -730), (3915, 232, -753), (4045, 177, -789)]
    landmarks = [screen_point(frame, viewport, point) for point in key_points]
    assert all(.07 < sx < .96 and .08 < sy < .69 for sx, sy in landmarks), landmarks
    assert landmarks[2][1] + .025 < landmarks[1][1], landmarks
    waterline = screen_point(frame, viewport, (3724, 0, -723))[1]
    reflection = screen_point(frame, viewport, (3724, -53, -723))[1]
    dock = page.locator("#night-dock").bounding_box()
    assert dock and waterline + .025 < reflection < dock["y"] / viewport["height"], (waterline, reflection, dock)
    assert page.locator('[data-viewpoint="north"]').get_attribute("aria-current") == "true"


def check_riverbanks(page, name):
    north = shore_frame(page, "banks")
    eye = north["camera"]
    assert bank_z("north", eye[0]) < eye[2] < bank_z("south", eye[0])
    assert 8 < eye[1] < 20 and north["direction"][2] < -.9
    viewport = page.viewport_size
    dock = page.locator("#night-dock").bounding_box()
    top, water, reflection = [screen_point(north, viewport, (3915, h, -753))
                              for h in (236, 0, -64)]
    assert .52 < top[0] < .88 and .07 < top[1] < water[1], (top, water)
    assert water[1] + .025 < reflection[1] < dock["y"] / viewport["height"], reflection
    page.screenshot(path=QA / f"{name}-banks-north.jpg", type="jpeg", quality=93)

    south_button = page.locator('#riverbanks [data-bank="south"]')
    if name == "mobile":
        south_button.tap()
    else:
        south_button.click()
    # Both desktop and portrait turn upstream towards the same group of apartment roofs.
    page.wait_for_function("() => riverNight.frame().direction[2] > .598")
    south = shore_frame(page, "banks")
    assert south["camera"] == eye and south_button.get_attribute("aria-pressed") == "true"
    roofs = [screen_point(south, viewport, point) for point in [(2081,111,1135), (2326,110,1243)]]
    assert all(.04 < x < .85 and .15 < y < .55 for x, y in roofs), roofs
    assert abs(roofs[0][0] - roofs[1][0]) > .16
    page.screenshot(path=QA / f"{name}-banks-south.jpg", type="jpeg", quality=93)
    page.locator("#lights").click()
    assert page.locator("#lights").get_attribute("aria-pressed") == "true"
    page.locator('#riverbanks [data-bank="north"]').click()
    page.wait_for_function("() => riverNight.frame().direction[2] < -.96")
    assert page.locator("#lights").get_attribute("aria-pressed") == "true"
    page.locator("#lights").click()


def check_south_view(page):
    frame = shore_frame(page, "south")
    x, _, z = frame["camera"]
    assert z < bank_z("north", x) - 5 and frame["direction"][2] > .40, frame
    assert page.locator("#place").inner_text() == "点军南岸"
    viewport = page.viewport_size
    assert viewport

    # The tall row can remain in frame at wide angles while reading as a few distant lights.
    ridge = [screen_point(frame, viewport, point) for point in [(2081,111,1135), (2326,110,1243)]]
    assert abs(ridge[0][0] - ridge[1][0]) > .13, ridge
    assert all(.10 < sx < .80 and .12 < sy < .52 for sx, sy in ridge), ridge

    (bx, bz), yaw = MAP["bridge"]
    towers = [screen_point(frame, viewport, (bx + math.cos(yaw) * along, height,
                                             bz - math.sin(yaw) * along))
              for along, height in [(348, 97), (0, 117), (-348, 97)]]
    assert all(.07 < sx < .94 and .24 < sy < .70 for sx, sy in towers), towers
    assert max(sy for _, sy in ridge) < min(sy for _, sy in towers) - .02, (ridge, towers)

    waterline = screen_point(frame, viewport, (bx, 0, bz))[1]
    reflection = screen_point(frame, viewport, (bx, -55, bz))[1]
    dock = page.locator("#night-dock").bounding_box()
    assert dock and waterline + .03 < reflection < dock["y"] / viewport["height"], (waterline, reflection, dock)
    assert page.locator(".location").is_hidden()

    nav = page.locator(".scene-nav").bounding_box()
    pixel = render_sample(page, viewport["width"] // 2, math.ceil(nav["y"] + nav["height"]) + 8)
    assert max(pixel) > 12, pixel


def check_moji_view(page):
    frame = shore_frame(page, "moji")
    x, _, z = frame["camera"]
    assert bank_z("north", x) < z < bank_z("south", x) and frame["direction"][2] > .70, frame
    assert page.locator("#place").inner_text() == "磨基山"
    viewport = page.viewport_size
    assert viewport
    summit = screen_point(frame, viewport, (2112,187,735))
    lookout = screen_point(frame, viewport, (2358,28,536))
    assert all(.06 < sx < .95 and .13 < sy < .74 for sx, sy in (summit,lookout)), (summit,lookout)
    assert summit[1] < lookout[1] - .06, (summit,lookout)
    shore = screen_point(frame, viewport, (2112,0,bank_z("south",2112)))[1]
    reflection = screen_point(frame, viewport, (2112,-68,735))[1]
    dock = page.locator("#night-dock").bounding_box()
    assert dock and shore + .022 < reflection < dock["y"] / viewport["height"], (shore,reflection,dock)
    assert page.locator('[data-viewpoint="moji"]').get_attribute("aria-current") == "true"
    assert page.locator("#moji-colors").is_visible()
    assert page.evaluate("document.documentElement.scrollWidth") == viewport["width"]


def check_moji_colors(page, touch=False):
    controls = page.locator("#moji-colors")
    active = controls.locator('button[aria-pressed="true"]')
    lights = page.locator("#lights")
    assert active.text_content() == "青金"
    wake_controls(page)
    (lights.tap if touch else lights.click)()
    assert lights.get_attribute("aria-pressed") == "true"
    for label in ("冰蓝", "金红", "青金"):
        button = controls.get_by_role("button", name=label, exact=True)
        (button.tap if touch else button.click)()
        assert active.inner_text() == label
        assert lights.get_attribute("aria-pressed") == "false"
    assert page.evaluate("riverNight.frame().mode") == "moji"


def check_home_aerial(page):
    frame = shore_frame(page, "home")
    viewport = page.viewport_size
    width, height = viewport["width"], viewport["height"]
    x, altitude, z = frame["camera"]
    assert bank_z("north", x) < z < bank_z("south", x) and 55 < altitude < 120
    assert frame["direction"][2] < -.75 and page.locator("#place").inner_text() == "夷陵长江大桥"
    assert page.locator("[data-viewpoint][aria-current]").count() == 0

    (bx, bz), yaw = MAP["bridge"]
    def on_bridge(along, level):
        return screen_point(frame, viewport, (bx + math.cos(yaw)*along, level, bz - math.sin(yaw)*along))

    middle = on_bridge(0, 117)
    north = on_bridge(348, 97)
    deck = on_bridge(0, 24)
    far_deck = on_bridge(348, 21)
    assert .32 < middle[0] < .61 and .16 < middle[1] < .49, middle
    assert middle[0] + .10 < north[0] < .86 and middle[1] < north[1] < .60, (middle, north)
    assert deck[1] > far_deck[1] + .05 and deck[1] - middle[1] > .18, (deck, far_deck)
    for overlay in (".intro", "#viewpoint-menu"):
        box = page.locator(overlay).bounding_box()
        if box:
            for sx, sy in (middle, north):
                assert not (box["x"] < sx*width < box["x"]+box["width"] and
                            box["y"] < sy*height < box["y"]+box["height"]), (overlay, sx, sy)

    # Sample the open channel and a fixed elevation in the sky. The same row on
    # a portrait screen would sample much nearer the zenith than on desktop.
    water_xy = (int(width*.89), int(height*.77))
    fx, _, fz = frame["direction"]
    distance = 1000 / math.hypot(fx, fz)
    sx, sy = screen_point(frame, viewport, (x + distance*fx, altitude + 165, z + distance*fz))
    sky_xy = (int(width*sx), int(height*sy))
    def gray(rgb):
        r, g, b = rgb
        return .299*r + .587*g + .114*b

    water = render_sample(page, *water_xy, 16)
    sky = render_sample(page, *sky_xy, 16)
    # In the source aerial these two regions measure about 21 and 23 on an 8-bit scale.
    for patch in (water, sky):
        assert 8 < gray(patch) < 38 and max(patch)-min(patch) < 16, patch
    tx, ty = on_bridge(0, 91)
    tower = render_sample(page, round(tx*width)-2, round(ty*height)-2, 5)
    assert gray(tower) > max(gray(water), gray(sky)) + 60, (tower, sky, water)

    # Positions on mapped facades, shared by the landscape and portrait cameras.
    def lamp_xy(point):
        u, v = screen_point(frame, viewport, point)
        return round(u*width)-1, round(v*height)-1

    gold_xy = lamp_xy((2345.9, 49.5, -409.8))
    gold = render_sample(page, *gold_xy, 3)
    blue = render_sample(page, *lamp_xy((2238.15, 51.6, -613.39)), 3)
    assert min(gold[:2]) > 140 and min(gold[:2])-gold[2] > 35, gold
    assert blue[2] > max(blue[:2])+34, blue
    red_x, red_y = lamp_xy((2082.6, 23.3, -267.5))
    if 0 <= red_x < width-3:
        red = render_sample(page, red_x, red_y, 3)
        assert red[0] > 125 and red[0]-max(red[1:]) > 55, red

    lights = page.locator("#lights")
    lights.click()
    shore_frame(page, "home")
    for xy, night_sample in ((water_xy, water), (sky_xy, sky)):
        twilight = render_sample(page, *xy, 16)
        assert gray(twilight) > gray(night_sample) + 22 and twilight[2] > twilight[0], (twilight, night_sample)
    dusk_gold = render_sample(page, *gold_xy, 3)
    assert gray(gold)-gray(dusk_gold) > 32, (gold, dusk_gold)
    lights.click()
    shore_frame(page, "home")
    restored_sky = render_sample(page, *sky_xy, 16)
    assert abs(gray(restored_sky)-gray(sky)) < 4, (restored_sky, sky)


def check_immersive_controls(page, touch=False):
    stage = page.locator("#stage")
    hud = page.locator("#hud")
    menu = page.locator("#viewpoint-menu")

    def activate(selector):
        control = page.locator(selector)
        control.tap() if touch else control.click()

    assert stage.get_attribute("data-page") == "home"
    if touch:
        assert menu.is_hidden()
        activate("#home-viewpoint-trigger")
    assert menu.is_visible()
    assert menu.locator('[data-viewpoint]').count() == 6
    activate("#home-viewpoint-close")
    assert menu.is_hidden() and page.locator("#home-viewpoint-trigger").is_visible()
    activate("#home-viewpoint-trigger")
    activate('[data-viewpoint="south"]')
    hud.wait_for(state="hidden")
    assert stage.get_attribute("data-page") == "scene" and page.locator(".intro").is_hidden()
    wake_controls(page)
    activate("#viewpoint-trigger")
    assert menu.is_visible() and page.locator("#scene-viewpoint-close").is_visible()
    if not touch:
        page.wait_for_timeout(3150)
        assert menu.is_visible()
    activate("#scene-viewpoint-close")
    assert menu.is_hidden()
    if not touch:
        page.mouse.move(600, 405)
        hud.wait_for(state="hidden", timeout=6000)
        page.keyboard.press("Tab")
        page.locator("#return-home").wait_for()
    activate("#return-home")
    assert stage.get_attribute("data-page") == "home" and menu.is_visible()
    assert shore_frame(page, "home")["camera"][1] < 120


def check_desktop(browser, address, name, play_film):
    page = browser.new_page(viewport={"width": 1440, "height": 810}, accept_downloads=True)
    issues = ready(page, address)
    read_frame = lambda: page.evaluate("riverNight.frame()")
    before = read_frame()
    check_home_aerial(page)
    assert before["bridge"] == {
        "towers": [-348, 0, 348], "span": 936, "spans": [120, 348, 348, 120], "width": 23,
        "rises": [76.2, 93, 76.2], "cables": 236, "byTower": [72, 92, 72],
        "auxiliaryPiers": [-430, -391.5, 391.5, 430], "boxDepth": 3, "boxBottomWidth": 5,
    }
    page.screenshot(path=QA / f"{name}-home.jpg", type="jpeg", quality=93)
    if name == "http":
        check_immersive_controls(page)
    page.locator("#lights").click()
    select_viewpoint(page, "pavilion")
    check_pavilion_view(page)
    assert page.locator("#lights").get_attribute("aria-pressed") == "false"
    page.screenshot(path=QA / f"{name}-pavilion-light.jpg", type="jpeg", quality=93)
    page.locator("#lights").click()
    assert page.locator("#lights").get_attribute("aria-pressed") == "true"
    page.locator("#lights").click()
    page.locator('[data-stop="0"]').click()
    before = shore_frame(page, "route")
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
    select_viewpoint(page, "pier")
    page.wait_for_function("riverNight.frame().mode === 'pier' && riverNight.frame().camera[1] < 16")
    page.screenshot(path=QA / f"{name}-pier.jpg", type="jpeg", quality=93)
    wake_controls(page)
    page.locator('button[data-mode="aerial"]').click()
    page.wait_for_function("riverNight.frame().camera[1] > 120")
    select_viewpoint(page, "north")
    check_north_view(page)
    page.screenshot(path=QA / f"{name}-north.jpg", type="jpeg", quality=93)
    select_viewpoint(page, "south")
    check_south_view(page)
    page.screenshot(path=QA / f"{name}-south.jpg", type="jpeg", quality=93)
    page.locator("#lights").click()
    assert page.locator("#lights").get_attribute("aria-pressed") == "true"
    page.locator("#lights").click()

    page.locator('[data-stop="2"]').click()
    select_viewpoint(page, "banks")
    check_riverbanks(page, name)
    select_viewpoint(page, "moji")
    assert page.locator("#riverbanks").is_hidden()
    check_moji_view(page)
    check_moji_colors(page)

    page.locator('[data-stop="0"]').click()
    assert page.locator("#moji-colors").is_hidden()
    page.locator('button[data-mode="walk"]').click()
    x = read_frame()["camera"][0]
    button = page.locator("#forward")
    button.hover()
    page.mouse.down()
    page.wait_for_function("(x)=>riverNight.frame().camera[0]>x+.30", arg=x)
    page.mouse.up()
    page.locator("#progress").fill("791")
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

    rail_marks = (321, 643, 938)
    for mark in rail_marks:
        before, after = camera_at(mark-.5), camera_at(mark+.5)
        assert math.dist(before,after) < 2.0, (mark, before, after)
    assert camera_at(974)[1] < 18

    page.locator('[data-stop="0"]').click()
    page.locator("#play").click()
    page.wait_for_function("riverNight.frame().progress>.002")
    page.locator("#play").click()
    assert page.locator("#play").get_attribute("aria-pressed") == "false"
    page.locator("#return-home").click()
    page.locator("#sources").click()
    assert page.locator("#source-dialog").is_visible()
    page.locator("#source-dialog .close").click()
    if play_film:
        page.locator("#watch").click()
        page.wait_for_function("document.querySelector('#film-player').currentTime>.5", timeout=13_000)
        page.locator("#film-dialog .close").click()
        page.wait_for_function("document.querySelector('#film-player').paused")
    page.goto(address + "?view=moji", wait_until="load")
    check_moji_view(page)
    page.screenshot(path=QA / f"{name}-moji.jpg", type="jpeg", quality=94)
    if name == "http":
        observe_scenes(page)
    page.goto(address + "?view=walk", wait_until="load")
    check_waterfront_walk(page,name)
    if name == "http":
        page.goto(address + "?view=walk&stop=hotel", wait_until="load")
        assert abs(shore_frame(page, "walktour")["camera"][0] - 2282) < .02
        assert page.locator("#place").inner_text() == "宜昌国际大酒店"
        page.emulate_media(reduced_motion="reduce")
        page.goto(address + "?view=banks&bank=south", wait_until="load")
        direct = shore_frame(page, "banks")
        assert direct["reduced"] and direct["direction"][2] > .598
        page.locator('#riverbanks [data-bank="north"]').click()
        assert shore_frame(page, "banks")["direction"][2] < -.96
    check_avenue(page, address, name)
    assert not issues, issues
    page.close()
    return name


def check_mobile(browser, address):
    page = browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True, device_scale_factor=2)
    issues = ready(page, address)
    assert page.locator("#play").is_visible()
    check_home_aerial(page)
    page.screenshot(path=QA / "mobile-home.jpg", type="jpeg", quality=93)
    check_immersive_controls(page, touch=True)
    page.goto(address + "?view=pavilion", wait_until="load")
    check_pavilion_view(page)
    page.locator('[data-stop="0"]').tap()
    shore_frame(page, "route")
    page.locator('button[data-mode="aerial"]').tap()
    page.wait_for_function("riverNight.frame().mode === 'aerial' && riverNight.frame().direction[1] > -.26")
    page.screenshot(path=QA / "mobile-skyline.jpg", type="jpeg", quality=91)
    page.locator('[data-stop="3"]').tap()
    page.wait_for_function("riverNight.frame().camera[0]>2050")
    page.screenshot(path=QA / "mobile-bridge.jpg", type="jpeg", quality=91)
    select_viewpoint(page, "pier", touch=True)
    page.wait_for_function("riverNight.frame().mode === 'pier' && riverNight.frame().camera[1] < 16")
    page.screenshot(path=QA / "mobile-pier.jpg", type="jpeg", quality=91)
    wake_controls(page)
    page.locator('button[data-mode="aerial"]').tap()
    page.wait_for_function("riverNight.frame().mode === 'aerial' && riverNight.frame().camera[1] > 120")
    page.screenshot(path=QA / "mobile-bridge-aerial.jpg", type="jpeg", quality=91)
    select_viewpoint(page, "north", touch=True)
    check_north_view(page)
    page.screenshot(path=QA / "mobile-north.jpg", type="jpeg", quality=93)
    select_viewpoint(page, "south", touch=True)
    check_south_view(page)
    assert page.locator('[data-viewpoint="south"]').get_attribute("aria-current") == "true"
    page.screenshot(path=QA / "mobile-south.jpg", type="jpeg", quality=91)
    mode = page.locator('button[data-mode="boat"]')
    mode.tap()
    assert mode.get_attribute("aria-pressed") == "true"
    assert page.locator(".intro").is_hidden()
    assert page.evaluate("document.documentElement.scrollWidth") == 390
    page.goto(address + "?view=south", wait_until="load")
    check_south_view(page)
    assert page.locator('[data-viewpoint="south"]').get_attribute("aria-current") == "true"
    page.goto(address + "?view=north", wait_until="load")
    check_north_view(page)
    assert page.locator('[data-viewpoint="north"]').get_attribute("aria-current") == "true"
    page.locator('[data-stop="2"]').tap()
    select_viewpoint(page, "banks", touch=True)
    check_riverbanks(page, "mobile")
    select_viewpoint(page, "moji", touch=True)
    check_moji_view(page)
    page.goto(address + "?view=moji", wait_until="load")
    check_moji_view(page)
    page.screenshot(path=QA / "mobile-moji.jpg", type="jpeg", quality=93)
    check_moji_colors(page, touch=True)
    page.goto(address + "?view=walk", wait_until="load")
    shore_frame(page,"walktour")
    check_wanda_gate(page,touch=True)
    assert page.locator("#walk-dock").bounding_box()["width"] < 390
    page.locator("#forward").tap()
    page.wait_for_function("riverNight.frame().walkDistance > .15")
    page.locator("#walk-stops").get_by_role("button", name="双亭广场").tap()
    assert 1100 < shore_frame(page,"walktour")["camera"][0] < 1150
    page.screenshot(path=QA / "mobile-walk-pavilions.jpg", type="jpeg", quality=93)
    page.goto(address + "?view=walk&stop=quyuan", wait_until="load")
    assert abs(shore_frame(page,"walktour")["camera"][0]-88) < .02
    assert page.locator("#walk-stops [aria-current=location]").inner_text() == "屈原广场"
    page.screenshot(path=QA / "mobile-walk-quyuan.jpg", type="jpeg", quality=93)
    page.goto(address + "?view=walk&stop=hotel&detail=entry", wait_until="load")
    assert shore_frame(page,"walktour")["walkDetail"] == "entry"
    page.screenshot(path=QA / "mobile-walk-hotel-entry.jpg", type="jpeg", quality=93)
    page.get_by_role("button", name="回到江边").tap()
    assert abs(shore_frame(page,"walktour")["camera"][0]-2282) < .02
    page.goto(address + "?view=walk&stop=pavilion&detail=show", wait_until="load")
    check_pavilion_plaza(page)
    page.screenshot(path=QA / "mobile-pavilion-plaza.jpg", type="jpeg", quality=93)
    page.get_by_role("button", name="回到江边").tap()
    back = shore_frame(page,"walktour")
    assert back["camera"][0] == 48 and back["walkDetail"] is None
    check_avenue(page, address, "mobile", touch=True)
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
            check_load_recovery(browser, entry)
            results.append("loading-retry-and-restore")
            check_pagoda_recovery(browser, entry)
            results.append("pagoda-prefetch-cancel-retry-and-eviction")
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
