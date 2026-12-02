"""Render the two images behind the Parity comparison frame.

Provenance: both images are produced by Parity itself
(github.com/sn-Victor/parity-pipeline), from its nine-material test library:

  public/media/parity-reference.webp  parity.shading.reference.render_ball (NumPy reference renderer)
  public/media/parity-gpu.webp        parity.shading.webgl.WebGLRenderer (the generated GLSL, run with
                                      WebGL2 in headless Chromium, as `parity gpu-check` and CI do)

Each ball is rendered at 2x, then both images go through the same 2x box
downsample, layout and encoder, so any difference between them comes from
the renderers alone. The script prints the measured difference.

Run with Parity's own interpreter, from anywhere:
  <parity>/.venv/Scripts/python.exe scripts/render-parity-compare.py <parity-repo> [out-dir]
"""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
from PIL import Image

PARITY = Path(sys.argv[1]).resolve()
OUT = Path(sys.argv[2] if len(sys.argv) > 2 else Path(__file__).resolve().parents[1] / "public" / "media")
sys.path.insert(0, str(PARITY))

from parity.materials import ParityMaterial  # noqa: E402
from parity.shading.compare import delta_e2000, srgb8_to_lab  # noqa: E402
from parity.shading.reference import BACKGROUND, render_ball, to_uint8  # noqa: E402
from parity.shading.webgl import WebGLRenderer  # noqa: E402
from parity.testdata import MATERIAL_LIBRARY  # noqa: E402

W, H = 1920, 1080          # 16:9, 2x the 960px frame
D = 320                    # ball diameter in the final image
P = 360                    # horizontal pitch
ROW = 340                  # vertical pitch
SS = 2                     # supersampling factor

# Five on top, four below, offset half a pitch: physically based first, stylized last.
names = list(MATERIAL_LIBRARY)
top, bottom = names[:5], names[5:]


def layout(n: int, y: int) -> list[tuple[int, int]]:
    span = (n - 1) * P + D
    x0 = (W - span) // 2
    return [(x0 + i * P, y) for i in range(n)]


y0 = (H - (ROW + D)) // 2
slots = layout(len(top), y0) + layout(len(bottom), y0 + ROW)

bg = tuple(int(round(c * 255)) for c in BACKGROUND)


def compose(balls: dict[str, np.ndarray]) -> Image.Image:
    canvas = Image.new("RGB", (W, H), bg)
    for name, (x, y) in zip(top + bottom, slots):
        tile = Image.fromarray(balls[name], "RGB").reduce(SS)  # box filter: plain averaging
        canvas.paste(tile, (x, y))
    return canvas


mats = {n: ParityMaterial(n, dict(v)) for n, v in MATERIAL_LIBRARY.items()}
ref = compose({n: to_uint8(render_ball(m, size=D * SS)) for n, m in mats.items()})
with WebGLRenderer() as gl:
    gpu = compose({n: gl.render_ball(m, size=D * SS) for n, m in mats.items()})

OUT.mkdir(parents=True, exist_ok=True)
for img, name in ((ref, "parity-reference"), (gpu, "parity-gpu")):
    img.save(OUT / f"{name}.webp", "WEBP", quality=90, method=6)

a, b = np.asarray(ref), np.asarray(gpu)
de = delta_e2000(srgb8_to_lab(a), srgb8_to_lab(b))
print(f"max channel difference: {int(np.abs(a.astype(int) - b.astype(int)).max())}/255")
print(f"max dE2000: {de.max():.3f}   mean dE2000: {de.mean():.4f}")
for name in ("parity-reference", "parity-gpu"):
    print(f"{name}.webp: {(OUT / f'{name}.webp').stat().st_size / 1024:.0f} KB")
