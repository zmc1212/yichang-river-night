"""Bake the two carriageways, riverbanks, surrounding blocks and relief for the avenue tour."""

import base64
import importlib.util
import json
import math
import struct
import zipfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import requests
from shapely import constrained_delaunay_triangles, prepare
from shapely.geometry import LineString, Point, Polygon, box, shape
from shapely.ops import linemerge, nearest_points, polygonize, substring, transform, unary_union
from shapely.strtree import STRtree


ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / "qa/avenue"
API = "https://maps.mail.ru/osm/tools/overpass/api/interpreter"
AREA = "(30.54,111.25,30.75,111.425)"
HEIGHT_RASTER = (
    "https://jrc-ghsl.s3.eu-central-1.amazonaws.com/ghs-built-h-anbh/r2023a/54009/100m/2018/"
    "GHS_BUILT_H_ANBH_E2018_GLOBE_R2023A_54009_100_V1_0.tif"
)
BUILDING_TILE = "https://ndownloader.figshare.com/files/54107237"
BUILDING_USES = {"garage","garages","shed","warehouse","industrial","commercial","retail","office","apartments","residential"}


def elements(name, query):
    path = CACHE / (name + ".json")
    if not path.exists():
        response = requests.get(API, params={"data": "[out:json][timeout:90];" + query}, timeout=120)
        response.raise_for_status()
        data = response.json()
        if not data.get("elements") or data.get("remark"):
            raise ValueError(f"Incomplete map response for {name}")
        path.write_bytes(response.content)
    return json.loads(path.read_text("utf-8"))["elements"]


def project(p):
    east = (p["lon"] - 111.27095) * 95680
    north = (p["lat"] - 30.70334) * 110860
    return (.66 * east - .7513 * north, -.7513 * east - .66 * north)


def points(feature):
    return [project(p) for p in feature["geometry"]]


def joined(ways, ids):
    lines = [LineString(points(ways[i])) for i in ids]
    line = linemerge(lines)
    if line.geom_type != "LineString":
        raise ValueError(f"Unconnected route: {ids}")
    coords = list(line.coords)
    if Point(coords[0]).distance(Point(points(ways[ids[0]])[0])) > 800:
        coords.reverse()
    return LineString(coords)


def compact(point):
    return [round(v, 1) for v in point]


def corridor(ways):
    downstream = joined(ways, [1543968649,1543968652,397144818,1543968653,724326274,724326273,
                               1067671953,968948654,1067671955,1067677634,985158503,985158500])
    upstream = joined(ways, [1543968650,1543968651,724326275,1543968654,724326276,39725551,
                             1067671952,968948653,1067671954,1067677635,985158505,985158501])
    # On the lower reach the through carriageway shares the alignment mapped as Wulin Road.
    tail = joined(ways, [397144806,779351947,1284903671,1284903669])
    opposite = joined(ways, [779351948,145546096,1284903670,1284903668])
    junction = tail.project(Point(downstream.coords[-1]))
    # End underneath the G50 bridge, at its northern approach.
    bridge = next(w for w in ways.values() if w.get("tags", {}).get("ref") == "G50"
                  and w.get("tags", {}).get("bridge") and LineString(points(w)).distance(tail) < 12)
    end = tail.project(nearest_points(tail, LineString(points(bridge)))[0])

    def middle(line, other, distances):
        for d in distances:
            p = line.interpolate(d)
            q = other.interpolate(other.project(p))
            yield ((p.x + q.x) / 2, (p.y + q.y) / 2)

    route = list(middle(downstream, upstream, [*range(0, int(downstream.length), 12), downstream.length]))
    route.extend(middle(tail, opposite, [*range(math.ceil(junction) + 9, int(end), 12), end]))
    return LineString(route).simplify(.65)


def water_polygon(records):
    shapes = []
    for rel in records:
        if rel["type"] != "relation":
            continue
        def rings(role):
            segments = [LineString(points(m)) for m in rel["members"] if m["role"] == role and m.get("geometry")]
            return unary_union(list(polygonize(segments)))
        shapes.append(rings("outer").difference(rings("inner")))
    return unary_union(shapes)


def relief(line, water):
    spec = importlib.util.spec_from_file_location("relief", ROOT / "scripts/bake-terrain.py")
    dem = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(dem)
    x0, z0, x1, z1 = line.bounds
    step = 105
    # The elevated view sees past the shore approach into the backdrop on both banks.
    x0, z0 = math.floor(x0 / step) * step - 6300, math.floor(z0 / step) * step - 7350
    cols = math.ceil((x1 + 5750 - x0) / step) + 1
    rows = math.ceil((z1 + 8400 - z0) / step) + 1
    sites = [(x0 + i * step, z0 + j * step) for j in range(rows) for i in range(cols)]
    pixels = [dem.global_pixel(x, z) for x, z in sites]
    tiles = {(xx // 256, yy // 256) for x,y in pixels for xx in (math.floor(x),math.floor(x)+1)
             for yy in (math.floor(y),math.floor(y)+1)}
    dem.CACHE.mkdir(exist_ok=True, parents=True)
    with ThreadPoolExecutor(max_workers=5) as workers:
        images = dict(workers.map(dem.download, sorted(tiles)))
    water = water.simplify(1.8, preserve_topology=True)
    edge = water.boundary
    bands = [water.buffer(m, quad_segs=2) for m in (6, 25)]
    near = edge.buffer(30, quad_segs=2)
    prepare(water); prepare(near)
    values = []
    inland = []
    for pixel, xy in zip(pixels, sites):
        pt = Point(xy)
        ground = max(.4, dem.elevation(images,pixel) - 45.5)
        blend = max(0, min(1, (line.distance(pt) - 210) / 350))
        ground = 6.4 * (1-blend) + ground * blend
        inland.append(ground)
        h = -7 if water.contains(pt) else min(ground, -.12+edge.distance(pt)*.225)
        values.append(round(h * 2))
    # Replace only shore cells with a triangulation that follows the mapped waterline.
    # This keeps river bends, the dam approach and the tributary mouth smooth at eye level.
    cut, shore = [], []
    for j in range(rows-1):
        for i in range(cols-1):
            x,z = x0+i*step,z0+j*step
            cell = box(x,z,x+step,z+step)
            if not near.intersects(cell):
                continue
            cut.append(j*(cols-1)+i)
            piece = cell.difference(water)
            pieces = []
            for band in bands:
                pieces.append(piece.intersection(band))
                piece = piece.difference(band)
            pieces.append(piece)
            for ring in pieces:
                for tri in constrained_delaunay_triangles(ring).geoms:
                    for a,b in list(tri.exterior.coords)[:3]:
                        u,v=(a-x)/step,(b-z)/step
                        sample=lambda row: inland[row*cols+i]*(1-u)+inland[row*cols+i+1]*u
                        h=min(sample(j)*(1-v)+sample(j+1)*v,-.12+edge.distance(Point(a,b))*.225)
                        shore.extend((round(a,1),round(h,2),round(b,1)))
    pack=lambda code,items:base64.b64encode(struct.pack(f"<{len(items)}{code}",*items)).decode("ascii")
    return [x0,z0,step,cols,rows,pack("h",values),pack("H",cut),pack("f",shore)]


def neighborhood_heights(centres):
    """Read JRC's 2018 net building height using a small window around Yichang."""
    import rasterio
    from rasterio.warp import transform, transform_bounds
    from rasterio.windows import from_bounds

    scale = .66**2 + .7513**2
    longitude = [111.27095 + (.66*x - .7513*z) / (95680*scale) for x,z in centres]
    latitude = [30.70334 + (-.7513*x - .66*z) / (110860*scale) for x,z in centres]
    path = CACHE / "context-heights.tif"
    if not path.exists():
        with rasterio.Env(GDAL_DISABLE_READDIR_ON_OPEN="EMPTY_DIR",GDAL_HTTP_TIMEOUT="25"):
            with rasterio.open(HEIGHT_RASTER) as source:
                bounds = transform_bounds("EPSG:4326",source.crs,111.21,30.53,111.46,30.78)
                window = from_bounds(*bounds,source.transform).round_offsets().round_lengths()
                raster = source.read(1,window=window)
                with rasterio.open(path,"w",driver="GTiff",width=raster.shape[1],height=raster.shape[0],
                                   count=1,transform=source.window_transform(window),crs=source.crs,
                                   dtype=raster.dtype,nodata=source.nodata) as target:
                    target.write(raster,1)
    with rasterio.open(path) as source:
        xs,ys = transform("EPSG:4326",source.crs,longitude,latitude)
        values = source.read(1,masked=True).filled(0)
        to_pixel = ~source.transform
    for x,y in zip(xs,ys):
        col,row = to_pixel * (x,y)
        col,row = col-.5,row-.5
        i,j = math.floor(col),math.floor(row)
        height = weight = 0
        for k,l in ((i,j),(i+1,j),(i,j+1),(i+1,j+1)):
            if 0 <= l < values.shape[0] and 0 <= k < values.shape[1] and 0 < values[l,k] < 255:
                w = (1-abs(k-col))*(1-abs(l-row))
                height += w * float(values[l,k])
                weight += w
        yield height/weight if weight >= .55 else 0


def infill_buildings(line,water,known):
    """Retain actual building footprints along the whole route at two levels of detail."""
    import numpy as np
    import shapefile
    from runpy import run_path

    path = CACHE / "3dglobfp-2318.zip"
    if not path.exists():
        temporary = path.with_suffix(".part")
        with requests.get(BUILDING_TILE,stream=True,timeout=(12,60)) as response:
            response.raise_for_status()
            with temporary.open("wb") as out:
                for chunk in response.iter_content(1024*1024):
                    out.write(chunk)
        with zipfile.ZipFile(temporary) as archive:
            if archive.testzip():
                raise ValueError("Incomplete 3D-GloBFP tile")
        temporary.replace(path)
    with zipfile.ZipFile(path) as archive:
        name = next(name for name in archive.namelist() if name.endswith(".shp"))
    city = box(2650,-3900,9400,-160)
    coverage = line.buffer(1360).difference(line.buffer(88)).difference(water.buffer(25))
    prepare(coverage)
    with run_path(str(ROOT / "scripts/bake-avenue-cover.py"))["land_cover"]() as cover:
        classes = np.asarray(cover)
        dx, dy, _ = cover.tag_v2[33550]
        _, _, _, west, north, _ = cover.tag_v2[33922]
    index = STRtree(known)
    cells = {}
    with shapefile.Reader(f"{path.as_posix()}/{name}") as buildings:
        for item in buildings.iterShapeRecords(bbox=(111.2495,30.555,111.424,30.749)):
            height = item.record["Height"]
            if not height or height < 6.5:
                continue
            w,s,e,n = item.shape.bbox
            lon,lat = (w+e)/2,(s+n)/2
            if not coverage.contains(Point(project({"lon":lon,"lat":lat}))):
                continue
            polygon = transform(lambda lon,lat: project({"lon":lon,"lat":lat}),shape(item.shape)).buffer(0)
            if polygon.geom_type != "Polygon" or not 130 <= polygon.area <= 8800:
                continue
            center = polygon.representative_point()
            if not coverage.contains(center):
                continue
            dense = city.contains(center) and 111.285 <= lon <= 111.389 and 30.638 <= lat <= 30.729
            if dense:
                if polygon.area > 3800 or line.distance(center) < 112 or center.y > line.interpolate(line.project(center)).y:
                    continue
            else:
                # Accept new footprints only on land that still reads as built in 2024.
                col,row = math.floor((lon-west)/dx),math.floor((north-lat)/dy)
                if not (0 <= row < classes.shape[0] and 0 <= col < classes.shape[1] and classes[row,col] == 7):
                    continue
            if any(polygon.intersection(known[i]).area > .17 * polygon.area for i in index.query(polygon)):
                continue
            outline = [compact(p) for p in list(polygon.simplify(.9).exterior.coords)[:-1]]
            if len(outline) < 3:
                continue
            scale = 105 if dense else 145
            key = (dense,math.floor(center.x/scale),math.floor(center.y/scale))
            record = [10_000_000_000_000+item.record.oid,round(height,1),outline]
            # In the outer reaches retain the forms that contribute most to the skyline.
            rank = polygon.area if dense else polygon.area**.65 * height**.85
            if not dense:
                record.append("satellite")
            cells.setdefault(key,[]).append((rank,record))
    return [record for key,cell in cells.items() for _,record in sorted(cell,reverse=True)[:8 if key[0] else 3]]


def aerial_context(line, water, avenue_blocks, neighborhood):
    nearby = ROOT.parent / "yichang-word-city-3d" / "data" / "raw"
    widths = {"motorway":19,"trunk":18,"primary":17,"secondary":13,"tertiary":10,
              "residential":6,"unclassified":6,"motorway_link":9,"trunk_link":9,
              "primary_link":8,"secondary_link":7}
    high_streets = '[highway~"^(' + '|'.join(widths) + ')$"]'

    def query(area):
        return f'(way[building]{area};way{high_streets}{area};);out geom;'

    if all((nearby / f"{name}.json").exists() for name in ("buildings", "roads")):
        city = [entry for name in ("buildings", "roads")
                for entry in json.loads((nearby / f"{name}.json").read_text("utf-8"))["elements"]]
    else:
        city = elements("inland-context", query("(30.65,111.25,30.735,111.352)"))
    city += elements("midcity-inland", query("(30.669,111.304,30.713,111.346)"))
    for name, area in (("aerial-upper", "(30.694,111.245,30.750,111.305)"),
                       ("aerial-middle", "(30.622,111.322,30.686,111.373)"),
                       ("aerial-lower", "(30.552,111.359,30.645,111.444)")):
        city += elements(name, query(area))

    front = json.loads((ROOT / "src/map.json").read_text("utf-8"))
    existing = [(id, outline) for outline, _, _, id in front["buildings"]]
    existing.extend((id, outline) for id, _, outline, *_ in avenue_blocks)
    for bank in ("wujia", "dianjun"):
        existing.extend((int(id), outline) for id, outline in front[bank]["buildings"].items())
    ids = {id for id, _ in existing}
    footprints = [Polygon(outline).buffer(0) for _, outline in existing]
    index = STRtree(footprints)
    land_band = line.buffer(2450).difference(water.buffer(12))
    block_band = land_band.difference(line.buffer(34))
    street_band = land_band.difference(line.buffer(26))
    prepare(block_band)

    blocks, streets, untagged = [], [], []
    features = {w["id"]: w for w in [*neighborhood, *city] if w["type"] == "way" and w.get("geometry")}
    for id, feature in features.items():
        tags = feature.get("tags", {})
        coords = points(feature)
        if "building" in tags and len(coords) >= 4 and id not in ids and tags["building"] != "pagoda":
            poly = Polygon(coords).buffer(0)
            center = poly.representative_point()
            if poly.geom_type != "Polygon" or poly.area < 74 or not block_band.contains(center):
                continue
            if any(poly.intersection(footprints[i]).area > poly.area * .23 for i in index.query(poly)):
                continue
            try:
                height = float(tags.get("height", 0)) or float(tags.get("building:levels", 0)) * 3.2
            except ValueError:
                height = 0
            outline = [compact(xy) for xy in list(poly.simplify(1.15).exterior.coords)[:-1]]
            if len(outline) >= 3:
                if height <= 0:
                    height = 5.8 + min(8.4, poly.area * .012)
                    if poly.area >= 118 and tags["building"] not in ("garage","garages","shed","industrial","warehouse"):
                        centroid = poly.centroid
                        untagged.append((len(blocks),centroid.x,centroid.y,height))
                block = [id, round(height, 1), outline]
                use = tags.get("building:use") or tags["building"]
                if use in BUILDING_USES:
                    block.append(use)
                blocks.append(block)
        elif tags.get("highway") in widths and len(coords) >= 2 and not (tags.get("bridge") or tags.get("tunnel")):
            if tags.get("name") in ("沿江大道", "伍临路"):
                continue
            clipped = LineString(coords).simplify(1.6).intersection(street_band)
            for part in getattr(clipped, "geoms", (clipped,)):
                if part.geom_type != "LineString" or part.length < 45:
                    continue
                sampled = part.segmentize(13).coords
                streets.append([widths[tags["highway"]], [compact(xy) for xy in sampled]])
    heights = neighborhood_heights([(x,z) for _,x,z,_ in untagged])
    for (index,_,_,fallback),typical in zip(untagged,heights):
        if typical >= 9:
            # The raster gives the neighborhood scale. Keep the footprint-based estimate in the blend.
            blocks[index][1] = round(.27*fallback + .73*typical,1)
    infill = infill_buildings(line,water,footprints+[Polygon(block[2]).buffer(0) for block in blocks])
    blocks.extend(infill)
    ramp_ids = (431940509, 431940511, 723783694, 723783695, 970562944, 1016020434, 1171876567)
    ramps = {id: [compact(xy) for xy in LineString(points(features[id])).simplify(.42).coords] for id in ramp_ids}
    # Both surveyed carriageways run through the northern interchange to Xiling Second Road.
    # Store them in the same cityward direction, beginning just past the last stay tower.
    joint = LineString(points(features[431940516])).interpolate(1980)
    approaches = []
    for ids, reverse in [((431940516,1119912867,442059546),False), ((442059543,431940515),True)]:
        coords = []
        for id in ids:
            path = points(features[id])
            if reverse:
                path.reverse()
            if coords and math.dist(coords[-1],path[0]) > 1:
                raise ValueError(f"Disconnected Zhixi approach at {id}")
            coords.extend(path[1:] if coords else path)
        road = LineString(coords)
        start = road.project(joint)
        approaches.append([compact(p) for p in substring(road,start,start+680).simplify(.24).coords])
    # The opposite bank in the north approach photograph follows Xiba Road.
    # Keep one surveyed carriageway and the visible end of Fourth Road at its junction.
    xiba_west = substring(LineString(points(features[473795177])),0,460)
    xiba_east = substring(LineString(points(features[517890985])),0,345)
    fourth = LineString(points(features[115977157]))
    island_roads = [LineString([*reversed(xiba_west.coords),*list(xiba_east.coords)[1:]]),
                    substring(fourth,fourth.length-130,fourth.length)]
    island = [[compact(p) for p in road.simplify(.32).coords] for road in island_roads]
    # The same G50 carriageway continues inland at both ends of the bridge.
    g50_approaches = [[compact(p) for p in points(features[id])] for id in (553635852,228084728)]
    (ROOT / "src/avenue-context.json").write_text(json.dumps({"blocks":blocks,"streets":streets,"zhixiRamps":ramps,
        "zhixiApproaches":approaches,"xibaFront":island,"g50Approaches":g50_approaches},
        ensure_ascii=False,separators=(",",":"))+"\n",encoding="utf-8",newline="\n")
    print(f"Aerial context: {len(blocks)} inland footprints ({len(infill)} from 3D-GloBFP) and {len(streets)} mapped road segments")


def main():
    CACHE.mkdir(exist_ok=True, parents=True)
    named = elements("road-ways", 'way[highway][name~"沿江大道"]' + AREA + ';out geom;')
    roads = elements("allroads", '(way[highway~"^(primary|secondary|tertiary|trunk|primary_link|secondary_link|trunk_link)$"](30.55,111.334,30.65,111.43);way[tunnel=yes](30.55,111.334,30.65,111.43););out geom;')
    spans = elements("spans", '(way[bridge][name~"至喜|长江|宜万|葛洲坝"]'+AREA+';way[railway][bridge]'+AREA+';way[waterway=dam]'+AREA+';);out geom;')
    ends = elements("ends", '(way[ref=G50][bridge](30.556,111.373,30.58,111.412);way[waterway=dam](30.73,111.255,30.751,111.286);way[man_made=crane](30.669,111.304,30.684,111.319);way[bridge=yes][highway](30.624,111.352,30.631,111.367);way[highway~"primary|secondary|tertiary"](30.7265,111.278,30.740,111.294););out geom;')
    ways = {w["id"]:w for w in [*named,*roads,*spans,*ends]}
    line = corridor(ways)
    waters = elements("riverways", '(way[waterway~"riverbank|river|dam"]'+AREA+';rel[natural=water][water=river]'+AREA+';);out geom;')
    reservoir = elements("gezhouba-reservoir", 'rel(2308784);out geom;')
    # The upstream pool has a separate reservoir multipolygon. Keep islands and
    # clip its long upstream reach to the extent used for the public panorama.
    reservoir_shape = water_polygon(reservoir)
    upper_pool = reservoir_shape.intersection(line.envelope.buffer(9000))
    water = water_polygon(waters).union(upper_pool)
    bailin = next(w for w in waters if w["id"] == 145546285)
    creek = LineString(points(bailin))
    middle = elements("zhongnan-detail",'(way[waterway](30.665,111.297,30.687,111.325);way[bridge](30.672,111.302,30.683,111.314);way[natural=water](30.67,111.30,30.69,111.32);way[highway~"^(footway|cycleway|path|steps)$"](30.665,111.298,30.687,111.325);nwr[public_transport=platform](30.665,111.29,30.687,111.325););out geom;')
    mapped = {w["id"]:w for w in middle}
    canal = LineString(points(mapped[797519062]))
    # Surveyed banks widen between the footbridge and the Yangtze.
    mouth = Polygon([(4491,-830),(4524,-830),(4529,-781),(4526,-750),(4546,-706),(4555,-679),
                     (4474,-679),(4483,-708),(4500,-749),(4498,-778)])
    # Foot of the engineered embankment, traced at the water level in overhead imagery.
    bank_profile = [(4240,-677),(4348,-701),(4440,-718),(4488,-723),(4552,-721),
                    (4654,-723),(4877,-730),(4919,-729),(4970,-706),(5018,-695),
                    (5084,-700),(5149,-710),(5211,-730),(5294,-733),(5480,-740),
                    (5575,-746),(5660,-748),(5898,-755),(5970,-759)]
    shore_edge = LineString(bank_profile)
    toe_water = Polygon(bank_profile + [(5970,-625),(4240,-535)])
    # Leave room under the surveyed banks. The visible water edge and the two
    # shelves are built from these same cross sections in avenue-riverside.js.
    sections = json.loads((ROOT/"src/bailin-banks.json").read_text(encoding="utf-8"))
    wet = Polygon([(west-3,z) for z,_,_,west,_ in sections] +
                  [(east+3,z) for z,_,_,_,east in reversed(sections)])
    mapped_creek = creek.buffer(36).difference(box(11600, sections[0][0], 12400, sections[-1][0]))
    floodplain = unary_union([water,mapped_creek,wet,canal.buffer(8.7),mouth,toe_water])
    park_paths = {str(k):[compact(p) for p in LineString(points(mapped[k])).simplify(.42).coords]
                  for k in [1464359030,1392915376,1392915377,1392915378,1392915383,
                            1392915384,1392915374,1392915375,1392915370,1392915369]}
    context = elements("context", 'way[highway][name~"沿江大道"]'+AREA+'->.a;(way(around.a:400)[building];way(around.a:390)[highway~"^(primary|secondary|tertiary|residential|cycleway)$"];way(around.a:700)[bridge=yes][railway];way(around.a:650)[leisure=park];);out geom;')
    buildings = elements("east-buildings", 'way[building](30.561,111.33,30.663,111.42);out geom;')
    buildings += elements("wharf-buildings", 'way[building](30.653,111.305,30.679,111.344);out geom;')
    buildings += elements("upper-buildings", 'way[building](30.719,111.258,30.746,111.295);out geom;')

    rows = []
    boundary = water.boundary
    for i in range(math.ceil(line.length / 20) + 1):
        s = min(i * 20, line.length)
        p = line.interpolate(s)
        a,b = line.interpolate(max(0,s-28)), line.interpolate(min(line.length,s+28))
        nx,nz = -(b.y-a.y)/a.distance(b), (b.x-a.x)/a.distance(b)
        cross = LineString([(p.x,p.y),(p.x+nx*4300,p.y+nz*4300)])
        hits = cross.intersection(boundary)
        hits = list(hits.geoms) if hasattr(hits,"geoms") else [hits]
        distances = sorted(p.distance(hit) for hit in hits if not hit.is_empty and hit.geom_type=="Point")
        bank = distances[0] if distances else boundary.distance(p)
        surveyed = cross.intersection(shore_edge)
        if surveyed.geom_type=="Point" and not surveyed.is_empty:
            blend=min(1,(surveyed.x-4240)/55,(5970-surveyed.x)/55)
            bank+=(p.distance(surveyed)-bank)*max(0,blend)
        channel=cross.intersection(water)
        reaches=list(channel.geoms) if hasattr(channel,"geoms") else [channel]
        spans=sorted((p.distance(reach),reach.length) for reach in reaches if reach.length>8)
        start,width=next((span for span in spans if span[1]>95),max(spans,key=lambda span:span[1]))
        offshore=start+min(180,max(18,width*.31))
        rows.append([*compact(p.coords[0]), round(bank,1),*compact((p.x+nx*offshore,p.y+nz*offshore))])
    track=[Point(row[3:]) for row in rows]
    for i,row in enumerate(rows):
        sample=track[max(0,i-4):min(len(track),i+5)]
        smoothed=Point(sum(pt.x for pt in sample)/len(sample),sum(pt.y for pt in sample)/len(sample))
        if water.contains(smoothed) and boundary.distance(smoothed)>12:
            row[3:]=compact(smoothed.coords[0])

    block_data = []
    for w in {w["id"]:w for w in [*context,*buildings]}.values():
        tags = w.get("tags",{})
        if "building" not in tags or len(w["geometry"])<4 or tags.get("building")=="pagoda":
            continue
        poly = Polygon(points(w)).buffer(0)
        reach=1550 if poly.centroid.x<-1200 else 730
        if poly.geom_type!="Polygon" or poly.area<100 or poly.distance(line)>reach or water.contains(poly.representative_point()):
            continue
        c=poly.centroid
        if -500 < c.x < 4200 and c.y>-1700:
            continue
        try:
            height = float(tags.get("height",0)) or float(tags.get("building:levels",0))*3.2
        except ValueError:
            height=0
        record = [w["id"], round(height,1), [compact(xy) for xy in list(poly.simplify(.8).exterior.coords)[:-1]]]
        use = tags.get("building:use") or tags["building"]
        if use in BUILDING_USES:
            record.append(use)
        block_data.append(record)
    marks = {str(e["id"]):compact(project(e.get("center", e))) for e in elements("points",
        '(nwr[name~"天然塔|灯塔广场|江豚广场|葛洲坝公园|江豚乐园|杨岔路|王家河公园|至喜长江大桥|伍家岗长江大桥|三峡力量"]'+AREA+';);out center tags;')}
    axes = {}
    for key, wid in [("zhixi",431940516),("rail",749353977),("wujia",971204464)]:
        axes[key] = [compact(xy) for xy in points(ways[wid])]
    g50 = max((w for w in ends if w["tags"].get("ref")=="G50" and w["tags"].get("bridge")), key=lambda w:LineString(points(w)).length)
    axes["g50"]=[compact(xy) for xy in points(g50)]
    dam = max((w for w in ends if w["tags"].get("waterway")=="dam"),key=lambda w:LineString(points(w)).length)
    axes["dam"]=[compact(xy) for xy in points(dam)]
    locks=elements("lock-geometry",'way(id:452417462,452419067);out geom;')
    axes["locks"]=[[compact(p) for p in points(w)] for w in locks]
    # Painted light along three photographed reaches of the existing upstream quay.
    # The endpoints select the reaches. Every intermediate turn comes from the water boundary.
    waterfront = reservoir_shape.exterior
    axes["upperQuays"] = []
    for a,b in [((-1682,-3446),(-1705,-3407)),((-1700,-3386),(-1753,-3368)),((-1888,-3314),(-1944,-3244))]:
        part = substring(waterfront,waterfront.project(Point(a)),waterfront.project(Point(b)))
        axes["upperQuays"].append([compact(p) for p in part.simplify(.3).coords])
    chambers = [LineString(path).buffer(half, cap_style="flat") for path, half in zip(axes["locks"], (17, 9))]
    floodplain = unary_union([floodplain, *chambers])
    junctions=[]
    nearby={w["id"]:w for w in [*context,*roads]}
    for w in nearby.values():
        tags=w.get("tags",{})
        if (not tags.get("highway") or tags.get("bridge") or tags.get("tunnel") or
                not tags.get("name") or any(c in tags["name"] for c in ["沿江","伍临","猇亭大道","隧道"])):
            continue
        branch=LineString(points(w))
        start,finish=Point(branch.coords[0]),Point(branch.coords[-1])
        end=min((start,finish),key=line.distance)
        if line.distance(end)>20 or branch.length<42:
            continue
        d=line.project(end)
        part=substring(branch,0,150) if end==start else substring(branch,branch.length,max(branch.length-150,0))
        if part.geom_type!="LineString" or line.distance(Point(part.coords[-1]))<40:
            continue
        junctions.append([round(d),tags["name"],[compact(p) for p in part.simplify(.65).coords]])
    tunnel = sorted([round(line.project(Point(p))) for p in (points(ways[968948654])[0],points(ways[968948654])[-1])])
    out = {"step":20, "length":round(line.length,1), "route":rows, "marks":marks, "axes":axes,
           "tunnel":tunnel, "junctions":sorted(junctions), "creek":[compact(p) for p in points(bailin)[-12:]],
           "blocks":block_data, "relief":relief(line,floodplain),"parkPaths":park_paths}
    (ROOT/"src/avenue.json").write_text(json.dumps(out,ensure_ascii=False,separators=(",",":"))+"\n",encoding="utf-8",newline="\n")
    aerial_context(line,water,block_data,[*context,*buildings])
    print(f"{line.length:.0f} m, {len(rows)} shore sections, {len(block_data)} footprints; tunnel {tunnel}")
    for key in (973022445,9725574459,9724076072,10010275756,1058306288,9776555283):
        p=Point(marks[str(key)]); print(key,round(line.project(p)),compact(p.coords[0]),round(line.distance(p)))


if __name__ == "__main__":
    main()
