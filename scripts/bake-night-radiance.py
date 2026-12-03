"""Bake the twelve 2024 Suomi NPP VIIRS monthly composites into a district-scale light field."""

from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
import json
from pathlib import Path

import numpy as np
from PIL import Image
import requests


ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / "qa/avenue/viirs-2024"
SERVICE = "https://di-lawimagery1.img.arcgis.com/arcgis/rest/services/NighttimeLightsMDNB/ImageServer"
WEST, NORTH, SIZE, STEP = 111.225, 30.775, 60, 1/240


def month_pixels(scene):
    path = CACHE / (scene["Name"] + ".tif")
    if not path.exists():
        response = requests.get(SERVICE + "/exportImage", params={
            "bbox": "111.225,30.525,111.475,30.775", "bboxSR": 4326, "imageSR": 4326,
            "size": f"{SIZE},{SIZE}", "format": "tiff", "pixelType": "F32", "f": "image",
            "renderingRule": json.dumps({"rasterFunction": "None"}),
            "mosaicRule": json.dumps({"mosaicMethod": "esriMosaicLockRaster", "lockRasterIds": [scene["OBJECTID"]]}),
            "interpolation": "RSP_NearestNeighbor",
        }, timeout=60)
        response.raise_for_status()
        with Image.open(BytesIO(response.content)) as image:
            if image.mode != "F" or image.size != (SIZE,SIZE):
                raise ValueError(f"Unexpected radiance raster for {scene['Name']}")
        path.write_bytes(response.content)
    with Image.open(path) as image:
        dx,dy,_ = image.tag_v2[33550]
        _,_,_,west,north,_ = image.tag_v2[33922]
        if not np.allclose([dx,dy,west,north],[STEP,STEP,WEST,NORTH],rtol=0,atol=1e-7):
            raise ValueError(f"Unexpected pixel registration for {scene['Name']}")
        values = np.array(image)
    return np.where(np.isfinite(values) & (values >= 0) & (values < 1e4), values, np.nan)


def main():
    CACHE.mkdir(parents=True,exist_ok=True)
    catalog = CACHE / "scenes.json"
    if not catalog.exists():
        response = requests.get(SERVICE + "/query",params={
            "where": "start_date >= DATE '2024-01-01' AND start_date < DATE '2025-01-01'",
            "returnGeometry":"false","outFields":"OBJECTID,Name,start_date","f":"json",
        },timeout=30)
        response.raise_for_status()
        scenes = sorted((f["attributes"] for f in response.json()["features"]), key=lambda s:s["start_date"])
        if len(scenes) != 12 or len({s["Name"].split("_")[2][:6] for s in scenes}) != 12:
            raise ValueError("Expected one monthly composite per month in 2024")
        catalog.write_text(json.dumps(scenes), encoding="utf-8")
    scenes = json.loads(catalog.read_text("utf-8"))
    with ThreadPoolExecutor(max_workers=4) as pool:
        months = np.stack(list(pool.map(month_pixels,scenes)))
    if np.min(np.sum(np.isfinite(months),axis=0)) < 6:
        raise ValueError("Insufficient coverage in the annual median")
    radiance = np.nanmedian(months,axis=0)
    # Tenths of nW/cm²/sr. Coordinates of the upper left pixel edge, in WGS84.
    output = dict(west=WEST,north=NORTH,step=STEP,width=SIZE,height=SIZE,
                  tenths=np.rint(radiance*10).astype(int).ravel().tolist())
    (ROOT / "src/avenue-radiance.json").write_text(json.dumps(output,separators=(",",":"))+"\n",encoding="utf-8",newline="\n")
    print(f"2024 median of {len(scenes)} monthly composites: {np.nanmin(radiance):.2f}–{np.nanmax(radiance):.2f} nW/cm²/sr")


if __name__ == "__main__":
    main()
