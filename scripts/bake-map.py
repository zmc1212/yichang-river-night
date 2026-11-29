"""Project the nearby OSM shore and building outlines to the scene's metre grid."""

import json
import math
import random
import re
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SOURCE = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT.parent / "yichang-word-city-3d/data/raw"


def read(name):
    return json.loads((SOURCE / f"{name}.json").read_text(encoding="utf-8"))["elements"]


def project(point):
    east = (point["lon"] - 111.27095) * 95680
    north = (point["lat"] - 30.70334) * 110860
    return round(.66 * east - .7513 * north, 1), round(-.7513 * east - .66 * north, 1)


def slice_at(x, line):
    values = []
    for (a, z), (b, w) in zip(line, line[1:]):
        if min(a, b) <= x < max(a, b):
            values.append(z + (w - z) * (x - a) / (b - a))
    return values


def interpolate(x, line):
    if x <= line[0][0]:
        return line[0][1]
    if x >= line[-1][0]:
        return line[-1][1]
    return slice_at(x, line)[0]


relation = next(el for el in read("water") if str(el["id"]) == "3151691")
outlines = [list(map(project, member["geometry"])) for member in relation["members"]
            if member["role"] == "outer" and len(member.get("geometry", [])) > 100]
north_guide = [(-1550, -3500), (-1000, -1950), (-620, -980), (-340, -430),
               (0, 23), (450, 174), (950, 176), (1500, 99), (2750, -340), (4700, -822)]
south_guide = [(-1550, -1140), (-1000, -180), (-600, 510), (-300, 743),
               (0, 840), (660, 1010), (1050, 1015), (2000, 688), (2750, 430), (4700, 340)]


def shoreline(guide):
    points = []
    for x in range(-1580, 4981, 20):
        target = interpolate(x, guide)
        options = [z for line in outlines for z in slice_at(x, line)]
        value = min(options, key=lambda z: abs(z - target), default=target)
        points.append((x, round(value if abs(value - target) < 330 else target, 2)))
    return points


north = shoreline(north_guide)
south = shoreline(south_guide)


def number(value):
    match = re.match(r"\d+(?:\.\d+)?", str(value))
    return float(match.group()) if match else 0


def polygon_area(pts):
    return abs(sum(x * b - a * z for (x, z), (a, b) in zip(pts, pts[1:] + pts[:1]))) / 2


buildings = []
south_buildings = {}
north_buildings = {}
north_building_ids = {
    517890989, *range(1002203063, 1002203070), 1551918388,
    1013100017, 1013100018, 1021459141, 1021459142,
    1101402441, 1101402442, 1101402443, 1101402446, *range(1551918390, 1551918394),
    1143943522, 1143943523, 1143943524,
}
south_building_ids = {
    1466143608, 1547606055, 1547606056,
    *range(1031898380, 1031898389),
    *range(1550723624, 1550723629),
    *range(1184622733, 1184622747),
    1464344953, 1464344954, 1464344955,
    *range(1535327913, 1535327924),
}
for element in read("buildings"):
    geometry = element.get("geometry", [])
    tags = element.get("tags", {})
    if len(geometry) < 4 or tags.get("name") == "镇江阁":
        continue
    points = list(map(project, geometry[:-1] if geometry[0] == geometry[-1] else geometry))
    feature_id = int(element["id"])
    if feature_id in south_building_ids:
        south_buildings[feature_id] = points
    if feature_id in north_building_ids:
        north_buildings[feature_id] = points
    x = sum(p[0] for p in points) / len(points)
    z = sum(p[1] for p in points) / len(points)
    inland = interpolate(x, north) - z
    area = polygon_area(points)
    if not (-1250 < x < 4550 and 54 < inland < 1750 and area > 95):
        continue
    if max(p[1] - interpolate(p[0], north) for p in points) > -13:
        continue
    rng = random.Random(feature_id)
    height = number(tags.get("height"))
    floors = number(tags.get("building:levels"))
    if not height:
        if floors:
            height = 3.25 * floors
        else:
            height = 3.15 * (2 + rng.choices([1, 3, 5, 9, 15, 23, 30], [2, 6, 7, 4, 1.9, 1.1, .4])[0])
            if area < 240 or inland < 80:
                height = min(height, 19)
    if tags.get("name") == "均瑶广场":
        height = 103
    importance = (area ** .3 * height ** .45) / (1 + inland / 620)
    buildings.append((importance, [points, round(height, 1), rng.randrange(7), feature_id]))

roads = {int(element["id"]): element for element in read("roads")}
bridge = roads[118117484]
ends = [project(bridge["geometry"][i]) for i in (0, -1)]
mid = [round((a + b) / 2, 1) for a, b in zip(*ends)]
angle = math.atan2(ends[0][1] - ends[1][1], ends[1][0] - ends[0][0])
wujia_lanes = [sorted(map(project, roads[road]["geometry"])) for road in (1543968653, 1543968654)]
wujia_avenue = [
    [x, round(sum(interpolate(x, lane) for lane in wujia_lanes) / 2, 2)]
    for x in range(3320, 4341, 20)
]

# Mapped greenway segments end at junctions and at the bridge ramps. Their
# short gaps are joined in the walking scene at the elevation of the path.
walk_ways = (1464359029, 995436580, 1464359031, 1464359030)
walk_path = sorted(point for way in walk_ways for point in map(project, roads[way]["geometry"])
                   if -90 <= point[0] <= 3910)
avenue_ways = ((1543968651, 724326275, 1543968654), (1543968652, 397144818, 1543968653))
avenue_lanes = [sorted({point for way in lane for point in map(project, roads[way]["geometry"])})
                for lane in avenue_ways]
walk_avenue = [[x, round(sum(interpolate(x, lane) for lane in avenue_lanes) / 2, 2)]
               for x in range(160, 3461, 20)]

data = {
    "north": north,
    "south": south,
    "bridge": [mid, round(angle, 5)],
    "buildings": [row for _, row in sorted(buildings, key=lambda item: -item[0])[:690]],
    "dianjun": {
        "buildings": south_buildings,
        "roads": {
            road: list(map(project, roads[road]["geometry"]))
            for road in (259448238, 397145927, 1149948835, 259448240, 1472147353,
                         1472147352, 971101013, 971101012, 563560687, 724142044)
        },
    },
    "wujia": {"buildings": north_buildings, "avenue": wujia_avenue},
    "walk": {"path": walk_path, "avenue": walk_avenue},
}
destination = ROOT / "src/map.json"
destination.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8", newline="\n")
print(f"{destination.name}: {len(data['buildings'])} footprints, bridge {data['bridge']}")
