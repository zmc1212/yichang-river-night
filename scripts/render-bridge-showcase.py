"""Render the Yiling bridge or Yichang waterfront short from the exhibit models."""
import argparse
import base64
import io
import json
import os
import subprocess
import tempfile
import wave
from pathlib import Path
from uuid import uuid4

import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
from scipy.signal import butter, sosfilt

SITE = Path(__file__).resolve().parents[1]
DEFAULT = SITE / "qa" / "bridge-showcase" / "夷陵长江大桥-从灰模到夜航.mp4"
CITY_FILM = SITE / "qa" / "waterfront-showcase" / "宜昌沿江夜航-江岸建筑篇.mp4"
FLIGHT_FILM = SITE / "qa" / "river-flight" / "宜昌一江灯起-从夷陵大桥飞越江岸.mp4"
FLIGHT_CUES = json.loads((SITE / "scripts" / "river-flight-cues.json").read_text(encoding="utf8"))
FPS = 30
FILMS = {
    "bridge": (DEFAULT, 400, (0, 28, 57, 96, 119, 130, 174, 216, 241, 263, 290, 346)),
    "waterfront": (CITY_FILM, 690, (7, 60, 69, 106, 136, 152, 207, 249, 337, 363, 411, 478, 498, 543, 597, 653)),
    "flight": (FLIGHT_FILM, FLIGHT_CUES["duration"] * FPS,
               (12, 72, 110, 132, 163, 200, 235, 265, 296, 341, 385, 422,
                468, 512, 547, 581, 609, 640, 659, 671, 708, 780, 870, 963)),
}


def bridge_audio(t, rate, noise):
    # Water and the low harmonics of the passing engine stay audible through the reveal.
    # The rising port-to-starboard pan and falling pitch follow the pictured hull.
    closest = 8.45
    near = np.exp(-.5 * ((t - closest) / 1.38) ** 2)
    pan = np.tanh((t - closest) / 1.24) * .77
    pitch = 49 - 7 * np.tanh((t - closest) / .88) + .35 * np.sin(5.9 * t)
    phase = 2 * np.pi * np.cumsum(pitch) / rate
    motor = sum(gain * np.sin(phase * partial) for partial, gain in [(1, .77), (2, .71), (3, .29), (5, .14), (9, .048)])
    motor = (.013 + .14 * near) * (motor * (.90 + .10 * np.sin(2 * np.pi * 12.4 * t)) + .30 * noise(64, 310))
    wash = (.009 + .043 * near) * noise(380, 5600)
    sweep = .049 * np.exp(-.5 * ((t - 3.97) / .136) ** 2) * noise(650, 6850)
    channels = []
    for side in (-1, 1):
        wind = noise(160, 2300) * (.014 + .004 * np.sin(t * 1.57 + side * .5))
        channels.append(wind + (motor + wash) * np.sqrt((1 + side * pan) / 2) + sweep)
    return np.column_stack(channels)


def waterfront_audio(t, noise):
    # A continuous water bed carries the cuts. A distant horn answers the first
    # close view of the passenger terminal, then falls behind the camera.
    tau = 2 * np.pi
    wind = noise(78, 410)
    sweep = .045 * np.exp(-.5 * ((t - 4.55) / .14) ** 2) * noise(550, 5800)
    motor = .018 * (np.sin(tau * 51 * t) + .46 * np.sin(tau * 102.2 * t)) * (1 + .09 * np.sin(tau * 9 * t))

    def envelope(start, attack, release):
        age = np.maximum(0, t - start)
        return (1 - np.exp(-age / attack)) * np.exp(-age / release)

    horn = sum(envelope(start, .18, .80) * level *
               (np.sin(tau * 143.4 * t) + .44 * np.sin(tau * 225.2 * t) + .18 * np.sin(tau * 430.2 * t))
               for start, level in [(12.2, .083), (12.68, .022)])
    channels = []
    for side in (-1, 1):
        wash = (.019 + .006 * np.sin(t * 1.61 + .9 * side)) * noise(420, 3100)
        pad = sum(level * envelope(start, 1.25, release) *
                  (np.sin(tau * freq * t + side * .17) + .28 * np.sin(tau * (2 * freq + .18 * side) * t))
                  for start, freq, level, release in [(3.95, 98, .069, 5), (8.0, 146.83, .036, 3.5),
                                                       (16.0, 98, .071, 6), (17.2, 146.83, .052, 5), (19.0, 196, .030, 4)])
        channels.append(.014 * wind + wash + motor + sweep + pad + horn * (.72 - side * .19))
    return np.column_stack(channels)


def flight_audio(t, rate, noise):
    tau = 2 * np.pi
    start, end = FLIGHT_CUES["lights"]
    latch = np.zeros_like(t)
    for building in FLIGHT_CUES["buildings"]:
        sections = building["bands"]
        for section in range(1, sections + 1):
            seat = building["start"] + (building["end"] - building["start"]) * section / sections
            first = round(rate * seat)
            age = t[first:first + rate // 3] - t[first]
            tone = 230 if section == sections else 360
            sound = .65 * np.sin(tau * tone * age) * np.exp(-age * 25) + .32 * np.sin(tau * 2.71 * tone * age) * np.exp(-age * 68)
            latch[first:first + age.size] += (.058 if section == sections else .022) * np.minimum(age * 370, 1) * sound

    def swell(time, attack, release):
        age = np.maximum(t - time, 0)
        return (1 - np.exp(-age / attack)) * np.exp(-age / release)

    # Air resonates under the deck. The façades share one musical entrance at power-on.
    sheltered = np.exp(-.5 * ((t - 3.75) / .74) ** 2)
    air = (.013 + .026 * sheltered) * noise(70, 640)
    switch = .041 * np.exp(-.5 * ((t - (start + end) / 2) / .135) ** 2) * noise(780, 4900)
    channels = []
    for side in (-1, 1):
        surf = (.018 + .005 * np.sin(1.42 * t + side * .8)) * noise(330, 2900)
        hull = (.012 + sheltered * .029) * (np.sin(tau * 49 * t) + .29 * np.sin(tau * 100 * t + .2 * side))
        bed = sum(strength * swell(time, attack, decay) * (np.sin(tau * hz * t + .12 * side) +
                  .23 * np.sin(tau * (hz * 2 + side * .13) * t))
                  for time, hz, strength, attack, decay in [(2, 73.42, .032, 2, 12), (12, 110, .031, 2, 8),
                      (18.8, 146.83, .034, 1.4, 5), (start, 73.42, .095, .22, 8),
                      (start + .04, 110, .064, .46, 7), (start + .08, 185, .042, .60, 6), (26, 220, .030, 1.8, 5)])
        channels.append(surf + hull + air + bed + switch + latch * (.90 + .10 * side))
    return np.column_stack(channels)


def soundtrack(path, frames, cut):
    rate = 48000
    t = np.arange(frames * rate // FPS) / rate
    rng = np.random.default_rng(5820)

    def noise(low, high):
        filtered = sosfilt(butter(2, [low, high], fs=rate, btype="bandpass", output="sos"), rng.standard_normal(t.size))
        return filtered / np.std(filtered)

    if cut == "flight":
        audio = flight_audio(t, rate, noise)
    elif cut == "waterfront":
        audio = waterfront_audio(t, noise)
    else:
        audio = bridge_audio(t, rate, noise)
    fade = np.clip(t / .22, 0, 1) * np.clip((frames / FPS - t) / .59, 0, 1)
    audio *= fade[:, None]
    audio *= .75 / np.max(abs(audio))
    with wave.open(str(path), "wb") as wav:
        wav.setparams((2, 2, rate, 0, "NONE", "not compressed"))
        wav.writeframes((audio * 32767).astype("<i2").tobytes())


def render(args):
    default, frames, indices = FILMS[args.cut]
    output = (args.output or default).resolve()
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="yiling-showcase-") as tmp:
        temp = Path(tmp)
        opts = """require('esbuild').buildSync({entryPoints:['scripts/bridge-showcase.js'],bundle:true,minify:true,
          format:'iife',target:'es2020',outfile:process.argv[1],
          loader:{'.png':'dataurl','.webp':'dataurl','.jpg':'dataurl','.hdr':'dataurl'}})"""
        subprocess.run(["node", "-e", opts, str(temp / "shoot.js")], cwd=SITE, check=True)
        (temp / "index.html").write_text('<!doctype html><meta charset="utf-8"><style>*{margin:0}canvas{display:block}</style><canvas></canvas><script src="shoot.js"></script>', encoding="utf8")
        flags = ["--enable-unsafe-swiftshader", "--disable-gpu-vsync"]
        if os.name == "nt":
            flags.append("--use-angle=d3d11")
        w, h = (960, 540) if args.preview else (1920, 1080)
        with sync_playwright() as pw:
            browser = pw.chromium.launch(channel="chrome", headless=True, args=flags)
            page = browser.new_page(viewport={"width": w, "height": h})
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
            page.goto((temp / "index.html").as_uri() + ("" if args.cut == "bridge" else "?" + args.cut))
            page.wait_for_function("Boolean(window.bridgeFilmFrame || window.bridgeFilmError)", timeout=120000)
            if message := page.evaluate("window.bridgeFilmError"):
                raise RuntimeError(message)

            def frame(i):
                result = page.evaluate("i=>bridgeFilmFrame(i/30)", i)
                if errors:
                    raise RuntimeError("\n".join(dict.fromkeys(errors)))
                return base64.b64decode(result)

            if args.preview:
                sheet = Image.new("RGB", (1280, 180 * (len(indices) // 4)))
                for n, i in enumerate(indices):
                    image = Image.open(io.BytesIO(frame(i)))
                    sheet.paste(image.resize((320, 180), Image.Resampling.LANCZOS), (n % 4 * 320, n // 4 * 180))
                sheet.save(output.with_name("试镜.jpg"), quality=94)
            else:
                soundtrack(temp / "river.wav", frames, args.cut)
                staging = output.with_name(f".{output.stem}-{uuid4().hex}.rendering.mp4")
                command = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "image2pipe", "-framerate", str(FPS),
                           "-c:v", "mjpeg", "-i", "pipe:0", "-i", str(temp / "river.wav"), "-map", "0:v", "-map", "1:a",
                           "-c:v", "libx264", "-preset", "medium", "-crf", "16" if args.cut == "bridge" else "18", "-pix_fmt", "yuv420p", "-color_primaries", "bt709",
                           "-color_trc", "bt709", "-colorspace", "bt709", "-color_range", "tv",
                           "-vf", "scale=in_range=full:out_range=limited:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p",
                           "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(staging)]
                encoder = subprocess.Popen(command, stdin=subprocess.PIPE)
                try:
                    for i in range(frames):
                        encoder.stdin.write(frame(i))
                        if i % 90 == 0:
                            print(f"{i}/{frames}", flush=True)
                    encoder.stdin.close()
                    if encoder.wait():
                        raise RuntimeError("FFmpeg encoding failed")
                    staging.replace(output)
                finally:
                    if encoder.poll() is None:
                        encoder.kill()
                        encoder.wait()
                    staging.unlink(missing_ok=True)
            browser.close()
    print(output.with_name("试镜.jpg") if args.preview else output)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--preview", action="store_true", help="Capture a contact sheet of camera test frames")
    cuts = parser.add_mutually_exclusive_group()
    cuts.add_argument("--waterfront", dest="cut", action="store_const", const="waterfront", help="Render the 23-second waterfront architecture cut")
    cuts.add_argument("--flight", dest="cut", action="store_const", const="flight", help="Render the continuous river flight and building assembly")
    parser.set_defaults(cut="bridge")
    parser.add_argument("--output", type=Path)
    render(parser.parse_args())
