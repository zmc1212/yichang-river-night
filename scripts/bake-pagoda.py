"""Rectify Fxqf's Tianran Pagoda 6 and 7 photographs (CC BY-SA 4.0)."""
import argparse
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter, ImageOps


def rectify(path, corners, size):
    source = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
    # Surveyed on 500 px wide upright previews. Keep the original photo detail.
    corners = np.array(corners) * source.width / 500
    equations = []
    w, h = size
    for (u, v), (x, y) in zip([(0, 0), (w, 0), (w, h), (0, h)], corners):
        equations.extend([[u, v, 1, 0, 0, 0, -x*u, -x*v],
                          [0, 0, 0, u, v, 1, -y*u, -y*v]])
    mapping = np.linalg.solve(equations, corners.ravel())
    return source.transform(size, Image.Transform.PERSPECTIVE, mapping, Image.Resampling.BICUBIC)


def masonry(source):
    # A single flat facet, ending above the grey plinth and below the cornice.
    patch = rectify(source, [(37, 473), (328, 395), (381, 796), (5, 845)], (640, 768))
    image = np.asarray(patch, dtype=float)
    light = np.asarray(patch.convert("L").filter(ImageFilter.GaussianBlur(46)), dtype=float)
    image *= (np.median(light) / np.maximum(light, 1))[:, :, None] ** .65
    # Overlap opposite edges in both directions, keeping the middle courses sharp.
    for axis, overlap in [(1, 40), (0, 28)]:
        strip = np.moveaxis(image, axis, 0)
        weight = np.linspace(0, 1, overlap)[:, None, None]
        strip[:overlap] = strip[-overlap:] * (1 - weight) + strip[:overlap] * weight
        image = np.moveaxis(strip[:-overlap], 0, axis)
    return Image.fromarray(np.uint8(np.clip(image, 0, 255)))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("portal_photo", type=Path, help="Tianran Pagoda 6.jpg")
    parser.add_argument("brick_photo", type=Path, help="Tianran Pagoda 7.jpg")
    args = parser.parse_args()
    target = Path(__file__).resolve().parents[1] / "assets" / "materials"
    portal = rectify(args.portal_photo, [(148, 246), (358, 248), (377, 683), (131, 683)], (384, 768))
    photo = ImageOps.exif_transpose(Image.open(args.portal_photo)).convert("RGB")
    atlas = Image.new("RGB", (884, 889))
    atlas.paste(portal.resize((384, 889), Image.Resampling.LANCZOS))
    atlas.paste(photo.resize((500, 889), Image.Resampling.LANCZOS), (384, 0))
    for name, image, quality in [("portal", atlas, 88), ("brick", masonry(args.brick_photo), 88)]:
        image.save(target / f"tianran-{name}.webp", quality=quality, method=6)
        image.thumbnail((48, 72), Image.Resampling.LANCZOS)
        image.save(target / f"tianran-{name}-preview.webp", quality=80, method=6)
