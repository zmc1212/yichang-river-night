"""Measure the river-facing light fields. Rows run from the podium to the roof."""
import argparse
import base64
import io
import json
from pathlib import Path
from urllib.request import Request, urlopen

import numpy as np
from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
FACADES = [1002203065, 1002203066, 1002203067, 1002203064, 1013100018]
COLS, ROWS = 8, 12
# Upper left, upper right, lower right and lower left of each visible facade.
VIEWS = [
    ("https://www.cac.gov.cn/rootimages/2026/10/20/1794249419023085-1794249419151235.jpg", [
        [(131,190),(177,189),(178,284),(131,285)],
        [(214,188),(258,187),(258,283),(214,284)],
        [(301,187),(342,186),(343,283),(301,284)],
        [(427,196),(497,195),(497,289),(427,291)],
        [(559,37),(612,36),(615,298),(560,297)],
    ]),
    ("https://imagepphcloud.thepaper.cn/pph/image/354/807/460.jpg", [
        [(359,193),(395,193),(395,260),(358,262)],
        [(404,194),(438,194),(438,260),(404,260)],
        [(448,194),(486,195),(485,258),(448,259)],
        [(513,205),(548,203),(548,254),(513,257)],
        [(560,121),(592,119),(595,255),(561,257)],
    ]),
]


def measure(photo, corners):
    tl, tr, br, bl = np.array(corners)
    result = np.empty((ROWS, COLS, 4), dtype=np.uint8)
    for row, col in np.ndindex(ROWS, COLS):
        u, v = np.meshgrid((col + (np.arange(8) + .5) / 8) / COLS,
                           1 - (row + (np.arange(12) + .5) / 12) / ROWS)
        u, v = u[..., None], v[..., None]
        points = np.rint((1-v)*((1-u)*tl + u*tr) + v*((1-u)*bl + u*br)).astype(int)
        pixels = photo[points[..., 1], points[..., 0]].reshape(-1, 3)
        peaks = pixels.max(axis=1)
        # Ignore unlit glass between the filaments and isolated blown highlights.
        lo, hi = np.percentile(peaks, [60, 96])
        lit = pixels[(peaks >= lo) & (peaks <= hi)]
        # The core of a photographed LED often clips towards white. Its shoulder retains
        # the hue. Measure them separately, keeping the core's energy in the alpha channel.
        lower, upper = np.percentile(peaks, [30, 78])
        shoulder = pixels[(peaks >= lower) & (peaks <= upper)]
        rgb = np.mean(shoulder if len(shoulder) else pixels, axis=0)
        peak = max(1., rgb.max())
        intensity = np.mean(lit if len(lit) else pixels, axis=0).max()
        result[row, col] = [*np.rint(rgb*255/peak), round(intensity)]
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--photos", nargs=2, type=Path, metavar=("WANDA", "WHARF"))
    args = parser.parse_args()
    atlas = []
    for i, (url, faces) in enumerate(VIEWS):
        if args.photos:
            raw = args.photos[i].read_bytes()
        else:
            with urlopen(Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=30) as response:
                raw = response.read()
        photo = np.asarray(Image.open(io.BytesIO(raw)).convert("RGB"))
        atlas.append(np.concatenate([measure(photo, quad) for quad in faces], axis=1))
    packed = base64.b64encode(np.concatenate(atlas).tobytes()).decode("ascii")
    result = dict(ids=FACADES, columns=COLS, rows=ROWS, rgba=packed)
    (ROOT/"src"/"wharf-light-zones.json").write_text(json.dumps(result, separators=(",", ":"))+"\n", encoding="utf8")


if __name__ == "__main__":
    main()
