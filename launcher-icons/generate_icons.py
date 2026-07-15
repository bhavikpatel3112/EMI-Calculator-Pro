"""
Launcher / adaptive icon generator for EMI Calculator Pro.

Renders the app's brand mark — a white calculator on a diagonal blue gradient
(the same #3B82F6 -> #1D4ED8 used by the splash) — into a full Android res
tree:

  * ic_launcher.png            legacy square (rounded), all densities
  * ic_launcher_round.png      legacy circular, all densities
  * ic_launcher_foreground.png adaptive foreground (transparent), all densities
  * ic_launcher_monochrome.png Android 13+ themed-icon silhouette, all densities
  * playstore-icon.png         512x512 store listing icon

Everything is supersampled 4x and downscaled with LANCZOS for crisp edges.

Run:  python generate_icons.py
"""

from __future__ import annotations

import os
from PIL import Image, ImageDraw

try:
    import numpy as np
    HAVE_NUMPY = True
except ImportError:  # pragma: no cover - numpy is expected but not required
    HAVE_NUMPY = False

HERE = os.path.dirname(os.path.abspath(__file__))
RES = os.path.join(HERE, "res")

# Brand palette ------------------------------------------------------------
GRAD_TOP = (59, 130, 246)     # #3B82F6
GRAD_BOTTOM = (29, 78, 216)   # #1D4ED8
BODY = (255, 255, 255, 255)   # white calculator body
SCREEN = (30, 58, 138, 255)   # #1E3A8A deep-blue display
BUTTON = (147, 197, 253, 255)  # #93C5FD light-blue keys
ACCENT = (16, 185, 129, 255)  # #10B981 accent key

SS = 4  # supersample factor

# Legacy launcher densities (base dp size)
LAUNCHER = {
    "mdpi": 48,
    "hdpi": 72,
    "xhdpi": 96,
    "xxhdpi": 144,
    "xxxhdpi": 192,
}
# Adaptive foreground is authored on a 108dp canvas.
FOREGROUND = {
    "mdpi": 108,
    "hdpi": 162,
    "xhdpi": 216,
    "xxhdpi": 324,
    "xxxhdpi": 432,
}


def diagonal_gradient(size: int) -> Image.Image:
    """A square RGBA image with a top-left -> bottom-right gradient."""
    if HAVE_NUMPY:
        y, x = np.mgrid[0:size, 0:size].astype(np.float32)
        t = (x + y) / (2 * (size - 1))
        img = np.zeros((size, size, 4), dtype=np.uint8)
        for i in range(3):
            img[..., i] = (GRAD_TOP[i] * (1 - t) + GRAD_BOTTOM[i] * t).astype(np.uint8)
        img[..., 3] = 255
        return Image.fromarray(img, "RGBA")

    img = Image.new("RGBA", (size, size))
    px = img.load()
    denom = 2 * (size - 1)
    for yy in range(size):
        for xx in range(size):
            t = (xx + yy) / denom
            px[xx, yy] = (
                int(GRAD_TOP[0] * (1 - t) + GRAD_BOTTOM[0] * t),
                int(GRAD_TOP[1] * (1 - t) + GRAD_BOTTOM[1] * t),
                int(GRAD_TOP[2] * (1 - t) + GRAD_BOTTOM[2] * t),
                255,
            )
    return img


def draw_calculator(draw: ImageDraw.ImageDraw, cx: float, cy: float, height: float) -> None:
    """Draws the coloured calculator glyph centred on (cx, cy)."""
    bh = height
    bw = height * 0.74
    x0, y0 = cx - bw / 2, cy - bh / 2
    x1, y1 = cx + bw / 2, cy + bh / 2

    r = bw * 0.16
    draw.rounded_rectangle([x0, y0, x1, y1], radius=r, fill=BODY)

    margin = bw * 0.14
    # Display
    sx0, sx1 = x0 + margin, x1 - margin
    sy0, sy1 = y0 + margin, y0 + bh * 0.28
    draw.rounded_rectangle([sx0, sy0, sx1, sy1], radius=bw * 0.05, fill=SCREEN)

    # Key grid (3 x 3)
    cols, rows = 3, 3
    ax0, ax1 = x0 + margin, x1 - margin
    ay0, ay1 = sy1 + margin * 0.9, y1 - margin
    cell_w = (ax1 - ax0) / cols
    cell_h = (ay1 - ay0) / rows
    pad = cell_w * 0.22
    for row in range(rows):
        for col in range(cols):
            bx0 = ax0 + col * cell_w + pad
            bx1 = ax0 + (col + 1) * cell_w - pad
            by0 = ay0 + row * cell_h + pad
            by1 = ay0 + (row + 1) * cell_h - pad
            colour = ACCENT if (row == rows - 1 and col == cols - 1) else BUTTON
            draw.rounded_rectangle(
                [bx0, by0, bx1, by1], radius=(bx1 - bx0) * 0.32, fill=colour
            )


def calculator_alpha(size: int, height: float) -> Image.Image:
    """A single-channel alpha mask of the calculator (body minus holes)."""
    mask = Image.new("L", (size, size), 0)
    d = ImageDraw.Draw(mask)
    cx = cy = size / 2
    bh = height
    bw = height * 0.74
    x0, y0 = cx - bw / 2, cy - bh / 2
    x1, y1 = cx + bw / 2, cy + bh / 2
    d.rounded_rectangle([x0, y0, x1, y1], radius=bw * 0.16, fill=255)

    margin = bw * 0.14
    sx0, sx1 = x0 + margin, x1 - margin
    sy0, sy1 = y0 + margin, y0 + bh * 0.28
    d.rounded_rectangle([sx0, sy0, sx1, sy1], radius=bw * 0.05, fill=0)

    cols, rows = 3, 3
    ax0, ax1 = x0 + margin, x1 - margin
    ay0, ay1 = sy1 + margin * 0.9, y1 - margin
    cell_w = (ax1 - ax0) / cols
    cell_h = (ay1 - ay0) / rows
    pad = cell_w * 0.22
    for row in range(rows):
        for col in range(cols):
            bx0 = ax0 + col * cell_w + pad
            bx1 = ax0 + (col + 1) * cell_w - pad
            by0 = ay0 + row * cell_h + pad
            by1 = ay0 + (row + 1) * cell_h - pad
            d.rounded_rectangle([bx0, by0, bx1, by1], radius=(bx1 - bx0) * 0.32, fill=0)
    return mask


def rounded_mask(size: int, radius: float) -> Image.Image:
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=255)
    return mask


def circle_mask(size: int) -> Image.Image:
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).ellipse([0, 0, size - 1, size - 1], fill=255)
    return mask


def legacy_icon(size: int, shape: str) -> Image.Image:
    s = size * SS
    base = diagonal_gradient(s)
    mask = circle_mask(s) if shape == "round" else rounded_mask(s, s * 0.20)
    base.putalpha(mask)

    draw = ImageDraw.Draw(base)
    draw_calculator(draw, s / 2, s / 2, s * 0.52)
    return base.resize((size, size), Image.LANCZOS)


def foreground_icon(size: int) -> Image.Image:
    s = size * SS
    canvas = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    draw = ImageDraw.Draw(canvas)
    # Keep the glyph inside the adaptive safe zone (~66% of the canvas).
    draw_calculator(draw, s / 2, s / 2, s * 0.46)
    return canvas.resize((size, size), Image.LANCZOS)


def monochrome_icon(size: int) -> Image.Image:
    s = size * SS
    alpha = calculator_alpha(s, s * 0.46)
    white = Image.new("RGBA", (s, s), (255, 255, 255, 0))
    white.putalpha(alpha)
    return white.resize((size, size), Image.LANCZOS)


def save(img: Image.Image, density: str, name: str) -> None:
    folder = os.path.join(RES, f"mipmap-{density}")
    os.makedirs(folder, exist_ok=True)
    img.save(os.path.join(folder, name))


def main() -> None:
    for density, size in LAUNCHER.items():
        save(legacy_icon(size, "square"), density, "ic_launcher.png")
        save(legacy_icon(size, "round"), density, "ic_launcher_round.png")

    for density, size in FOREGROUND.items():
        save(foreground_icon(size), density, "ic_launcher_foreground.png")
        save(monochrome_icon(size), density, "ic_launcher_monochrome.png")

    # Play Store listing icon (full-bleed square, 512px, no rounding).
    s = 512 * SS
    store = diagonal_gradient(s)
    draw = ImageDraw.Draw(store)
    draw_calculator(draw, s / 2, s / 2, s * 0.52)
    store.resize((512, 512), Image.LANCZOS).convert("RGB").save(
        os.path.join(HERE, "playstore-icon.png")
    )

    print("Icons written to", RES)


if __name__ == "__main__":
    main()
