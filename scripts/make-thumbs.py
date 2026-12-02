"""Make the overview thumbnails in public/media/thumbs from the full-size media.

Provenance: every thumbnail is a downscale of a file already in public/media
(the three video posters, the Pressure Crew still, and Parity's reference
render from scripts/render-parity-compare.py). Parity's is cropped tighter so
the material balls stay legible at thumbnail size.

Run from the repo root with any Python that has Pillow:
  py scripts/make-thumbs.py
"""
from pathlib import Path

from PIL import Image

MEDIA = Path(__file__).resolve().parents[1] / "public" / "media"
OUT = MEDIA / "thumbs"
SIZE = (320, 180)  # 16:9; shown at 136px wide, so ~2.4x

SOURCES = {
    "parity": ("parity-reference.webp", (260, 150, 1660, 937)),  # seven whole balls, two cropped
    "pressure-crew": ("pressure-crew.jpg", None),
    "messenger": ("messenger-poster.jpg", None),
    "pipeline": ("pipeline-poster.jpg", None),
    "storefront": ("website-poster.jpg", None),
}

OUT.mkdir(exist_ok=True)
for name, (src, crop) in SOURCES.items():
    im = Image.open(MEDIA / src).convert("RGB")
    if crop:
        im = im.crop(crop)
    im = im.resize(SIZE, Image.LANCZOS)
    path = OUT / f"{name}.webp"
    im.save(path, "WEBP", quality=82, method=6)
    print(f"{path.name}: {path.stat().st_size / 1024:.1f} KB")
