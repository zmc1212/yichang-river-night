"""Cut the source elevation sheet into floor courses with a corresponding lighting map."""

import argparse
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter


# Boundaries follow balcony slab edges and office spandrels on the retained sheet.
# Two outer columns for each facade family are retained in every floor course.
SHEET = (
    (6, 718, (84, 167, 249, 330, 413, 494)),
    (727, 1445, (59, 136, 214, 293, 373, 452, 533)),
    (5, 719, (641, 713, 787, 864, 941, 1017, 1083)),
    (728, 1446, (629, 729, 828, 927, 1022)),
)
WIDTH, ROW, PADDING, ROWS = 640, 88, 4, 8
ROOMS = (
    ((.053, .126), (.247, .418), (.575, .747), (.884, .957)),
    ((.048, .142), (.263, .414), (.571, .647), (.861, .954)),
    ((.14, .236), (.287, .402), (.626, .73), (.79, .928)),
    ((.161, .278), (.325, .441), (.593, .693), (.758, .859)),
)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("sheet", type=Path)
    parser.add_argument("--output", type=Path, default=Path(__file__).resolve().parents[1] / "assets/materials")
    args = parser.parse_args()
    source = Image.open(args.sheet).convert("RGB")
    if source.size != (1448, 1086):
        raise ValueError(f"Expected the original 1448×1086 sheet, got {source.size}.")

    dimensions = (WIDTH * 2, ROW * ROWS * 2)
    facade = Image.new("RGB", dimensions)
    windows = Image.new("RGB", dimensions)
    for family, (x0, x1, edges) in enumerate(SHEET):
        for row in range(ROWS):
            course = (row * 5 + row // 3 + family) % (len(edges) - 1)
            crop = source.crop((x0, edges[course], x1, edges[course + 1]))
            crop = crop.resize((WIDTH, ROW - PADDING * 2), Image.Resampling.LANCZOS)
            pixels = np.asarray(crop).astype(np.float32) / 255
            red, green, blue = np.moveaxis(pixels, 2, 0)
            # Keep the warm interiors and isolated bright office fixtures out of the diffuse-only layer.
            warm = np.clip((red - blue - .135) * 4.9, 0, 1) * np.clip((red - .47) * 3.4, 0, 1)
            neutral = np.clip((np.minimum(red, green) - .81) * 5.8, 0, 1) * (.17 if family == 2 else .0)
            strength = np.maximum(warm, neutral)
            emissive = np.clip(pixels * strength[..., None] * 1.25, 0, 1)
            # Some homes are occupied without including a visible lamp in the source exposure.
            # Vary those dim interiors independently of the repeated stone courses.
            rng = np.random.default_rng(781 + family * 61 + row * 9)
            for pick in rng.choice(4, size=2 if row % 3 == 0 else 1, replace=False):
                a, b = (round(value * WIDTH) for value in ROOMS[family][pick])
                top = 12 if family != 2 else 16
                low = 52 if family != 3 else 45
                patch = pixels[top:low, a:b]
                detail = (.12 + .33 * patch.mean(axis=-1, keepdims=True)) * rng.uniform(.47, .79)
                tone = np.array([.97, .80, .62]) if row % 3 else np.array([.80, .90, .99])
                emissive[top:low, a:b] = np.maximum(emissive[top:low, a:b], detail * tone)
            em = Image.fromarray(np.round(emissive * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.28))
            x = (family % 2) * WIDTH
            y = (family // 2 * ROWS + row) * ROW
            for atlas, tile in ((facade, crop), (windows, em)):
                atlas.paste(tile, (x, y + PADDING))
                atlas.paste(tile.crop((0, 0, WIDTH, 1)).resize((WIDTH, PADDING)), (x, y))
                atlas.paste(tile.crop((0, tile.height-1, WIDTH, tile.height)).resize((WIDTH, PADDING)), (x, y + ROW - PADDING))
    args.output.mkdir(parents=True, exist_ok=True)
    facade.save(args.output / "facade.webp", quality=90, method=6)
    windows.save(args.output / "windows.webp", quality=88, method=6)


if __name__ == "__main__":
    main()
