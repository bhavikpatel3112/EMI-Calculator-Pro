"""
Generates the source logo for react-native-bootsplash.

Produces a single high-res PNG (`logo.png`) — the brand badge: a rounded-square
diagonal gradient (#3B82F6 -> #1D4ED8) with the white calculator mark, on a
transparent canvas. Feed it to the bootsplash CLI:

    npx react-native-bootsplash generate bootsplash/logo.png \
        --background=F8FAFC --logo-width=180

Run:  python generate_logo.py
"""

from __future__ import annotations

import os
from PIL import Image, ImageDraw

try:
    import numpy as np
    HAVE_NUMPY = True
except ImportError:  # pragma: no cover
    HAVE_NUMPY = False

HERE = os.path.dirname(os.path.abspath(__file__))

GRAD_TOP = (59, 130, 246)
GRAD_BOTTOM = (29, 78, 216)
BODY = (255, 255, 255, 255)
SCREEN = (30, 58, 138, 255)
BUTTON = (147, 197, 253, 255)
ACCENT = (16, 185, 129, 255)

SS = 2
CANVAS = 1024
BADGE = 720  # badge size within the transparent canvas


def diagonal_gradient(size: int) -> Image.Image:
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
    bh = height
    bw = height * 0.74
    x0, y0 = cx - bw / 2, cy - bh / 2
    x1, y1 = cx + bw / 2, cy + bh / 2
    draw.rounded_rectangle([x0, y0, x1, y1], radius=bw * 0.16, fill=BODY)

    margin = bw * 0.14
    draw.rounded_rectangle(
        [x0 + margin, y0 + margin, x1 - margin, y0 + bh * 0.28],
        radius=bw * 0.05,
        fill=SCREEN,
    )

    cols, rows = 3, 3
    ax0, ax1 = x0 + margin, x1 - margin
    ay0, ay1 = y0 + bh * 0.28 + margin * 0.9, y1 - margin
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
            draw.rounded_rectangle([bx0, by0, bx1, by1], radius=(bx1 - bx0) * 0.32, fill=colour)


def main() -> None:
    size = CANVAS * SS
    badge = BADGE * SS
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))

    # Gradient badge with rounded corners.
    grad = diagonal_gradient(badge)
    mask = Image.new("L", (badge, badge), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, badge - 1, badge - 1], radius=badge * 0.24, fill=255)
    grad.putalpha(mask)

    offset = (size - badge) // 2
    canvas.alpha_composite(grad, (offset, offset))

    # White calculator centred on the badge.
    draw = ImageDraw.Draw(canvas)
    draw_calculator(draw, size / 2, size / 2, badge * 0.52)

    canvas.resize((CANVAS, CANVAS), Image.LANCZOS).save(os.path.join(HERE, "logo.png"))
    print("Wrote", os.path.join(HERE, "logo.png"))


if __name__ == "__main__":
    main()
