"""Sample the Mapzen Terrarium elevations onto the scene's local metric grid."""

import base64
import json
import math
import struct
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import Request, urlopen

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / "qa" / "terrain-tiles"
ZOOM = 13
TILE_SIZE = 256
SCALE = 2 ** ZOOM


def global_pixel(x, z):
    # Inverse of the projection used by bake-map.py.
    denominator = .66 ** 2 + .7513 ** 2
    east = (.66 * x - .7513 * z) / denominator
    north = (-.7513 * x - .66 * z) / denominator
    lon = 111.27095 + east / 95680
    lat = math.radians(30.70334 + north / 110860)
    edge = SCALE * TILE_SIZE
    return (lon + 180) / 360 * edge - .5, (1 - math.asinh(math.tan(lat)) / math.pi) * .5 * edge - .5


def download(tile):
    x, y = tile
    file = CACHE / f"{ZOOM}-{x}-{y}.png"
    if not file.exists():
        url = f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{ZOOM}/{x}/{y}.png"
        request = Request(url, headers={"User-Agent":"YichangRiverNightTerrain/1.0"})
        with urlopen(request, timeout=18) as response:
            file.write_bytes(response.read())
    with Image.open(file) as image:
        return tile, image.convert("RGB")


def elevation(tiles, pixel):
    x, y = pixel
    left, top = math.floor(x), math.floor(y)

    def value(px, py):
        tile_x, col = divmod(px, TILE_SIZE)
        tile_y, row = divmod(py, TILE_SIZE)
        r, g, b = tiles[tile_x, tile_y].getpixel((col, row))
        return r * 256 + g + b / 256 - 32768

    u, v = x - left, y - top
    a = (1-u) * value(left, top) + u * value(left+1, top)
    b = (1-u) * value(left, top+1) + u * value(left+1, top+1)
    return a * (1-v) + b * v


def sample(tiles, pixels, bounds):
    values = [round(elevation(tiles, pixel)*2) for pixel in pixels]
    packed = struct.pack(f"<{len(values)}h", *values)
    return [*bounds, base64.b64encode(packed).decode("ascii")]


def main():
    CACHE.mkdir(parents=True, exist_ok=True)
    # x origin, z origin, interval in meters, columns, rows
    bounds = {"near":(-2200,-3200,34,232,227),"far":(-12300,-11100,145,173,159)}
    samples = {}
    tile_ids = set()
    for name, (x, z, step, columns, rows) in bounds.items():
        pixels = [global_pixel(x+i*step, z+j*step) for j in range(rows) for i in range(columns)]
        samples[name] = pixels
        for px, py in pixels:
            for point_x in (math.floor(px), math.floor(px)+1):
                for point_y in (math.floor(py), math.floor(py)+1):
                    tile_ids.add((point_x//TILE_SIZE, point_y//TILE_SIZE))
    with ThreadPoolExecutor(max_workers=8) as workers:
        tiles = dict(workers.map(download, sorted(tile_ids)))
    baked = {name:sample(tiles, pixels, bounds[name]) for name,pixels in samples.items()}
    path = ROOT / "src" / "terrain.json"
    path.write_text(json.dumps(baked, separators=(",",":"))+"\n", encoding="utf-8", newline="\n")
    print(f"{path.name}: {len(tile_ids)} tiles, {sum(map(len,samples.values()))} samples")
    # Use the river samples as a check on the scene's constant water datum.
    print("River samples:", [round(elevation(tiles,global_pixel(x,z)),1)
          for x,z in [(-500,200),(0,400),(500,570),(1500,430),(2400,250),(3000,100)]])


if __name__ == "__main__":
    main()
