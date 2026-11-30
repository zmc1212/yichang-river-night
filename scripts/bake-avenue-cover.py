"""Project Sentinel-2 land cover to the coordinate grid used by the aerial route."""

import datetime
import json
from pathlib import Path

import numpy as np
from PIL import Image
import requests


ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / "qa" / "avenue" / "sentinel-lulc-2024.tif"
SERVICE = "https://ic.imagery1.arcgis.com/arcgis/rest/services/Sentinel2_10m_LandCover/ImageServer/exportImage"


def land_cover():
    if not CACHE.exists():
        params = {
            "bbox": "111.22,30.525,111.468,30.768", "bboxSR": 4326, "imageSR": 4326,
            "size": "1250,1225", "format": "tiff", "pixelType": "U8", "f": "image",
            "interpolation": "RSP_NearestNeighbor",
            "time": ",".join(str(int(datetime.datetime(2024, month, day, tzinfo=datetime.timezone.utc).timestamp()) * 1000)
                             for month, day in ((1, 1), (12, 31))),
        }
        response = requests.get(SERVICE, params=params, timeout=60)
        response.raise_for_status()
        if "image/tiff" not in response.headers.get("Content-Type", ""):
            raise ValueError("The land-cover service did not return a GeoTIFF")
        CACHE.parent.mkdir(parents=True, exist_ok=True)
        CACHE.write_bytes(response.content)
    return Image.open(CACHE)


def main():
    x0, z0, step, cols, rows, *_ = json.loads((ROOT / "src" / "avenue.json").read_text("utf-8"))["relief"]
    width = (cols - 1) * step
    depth = (rows - 1) * step
    pixels_x = round(width / 25)
    pixels_z = round(depth / 25)
    x = x0 + (np.arange(pixels_x) + .5) * width / pixels_x
    z = z0 + (np.arange(pixels_z) + .5) * depth / pixels_z
    # Inverse of the local projection in bake-avenue.py.
    norm = .66**2 + .7513**2
    lon = 111.27095 + (.66*x[None, :] - .7513*z[:, None]) / (95680*norm)
    lat = 30.70334 + (-.7513*x[None, :] - .66*z[:, None]) / (110860*norm)
    with land_cover() as raster:
        dx, dy, _ = raster.tag_v2[33550]
        _, _, _, west, north, _ = raster.tag_v2[33922]
        i = np.floor((lon-west)/dx).astype(int)
        j = np.floor((north-lat)/dy).astype(int)
        inside = (i >= 0) & (i < raster.width) & (j >= 0) & (j < raster.height)
        classes = np.zeros_like(i)
        classes[inside] = np.asarray(raster)[j[inside], i[inside]]

    # RGB encode built land, tree canopy and crops. Alpha marks supported land classes.
    palette = np.zeros((256, 4), dtype=np.uint8)
    palette[2] = [0, 255, 0, 255]
    palette[4] = [0, 119, 0, 255]
    palette[5] = [0, 0, 255, 255]
    palette[7] = [255, 0, 0, 255]
    palette[8] = [0, 0, 0, 255]
    palette[11] = [0, 91, 64, 255]
    texture = Image.fromarray(palette[classes])
    texture.save(ROOT / "assets" / "materials" / "avenue-cover.png", optimize=True)
    print(f"Baked {texture.width} × {texture.height} land-cover pixels from Sentinel-2 (2024)")


if __name__ == "__main__":
    main()
