"""
Generates the Google Play feature graphic (1024 x 500) for EMI Calculator Pro.

Brand gradient background + the app badge (white calculator) + the app name,
tagline and a few trust pills. Text is kept inside a safe margin so Play's
overlays never clip it.

Run:  python feature_graphic.py
"""

from __future__ import annotations

import os
from PIL import Image, ImageDraw, ImageFilter, ImageFont

try:
    import numpy as np
    HAVE_NUMPY = True
except ImportError:  # pragma: no cover
    HAVE_NUMPY = False

HERE = os.path.dirname(os.path.abspath(__file__))
W, H = 1024, 500
SS = 2  # supersample

GRAD_TOP = (59, 130, 246)
GRAD_BOTTOM = (29, 78, 216)
BODY = (255, 255, 255, 255)
SCREEN = (30, 58, 138, 255)
BUTTON = (147, 197, 253, 255)
ACCENT = (16, 185, 129, 255)

FONTS = "C:/Windows/Fonts"


def font(name: str, size: int) -> ImageFont.FreeTypeFont:
    try:
        return ImageFont.truetype(os.path.join(FONTS, name), size)
    except OSError:
        return ImageFont.load_default()


def diagonal_gradient(w: int, h: int) -> Image.Image:
    if HAVE_NUMPY:
        y, x = np.mgrid[0:h, 0:w].astype(np.float32)
        t = (x / w + y / h) / 2
        img = np.zeros((h, w, 4), dtype=np.uint8)
        for i in range(3):
            img[..., i] = (GRAD_TOP[i] * (1 - t) + GRAD_BOTTOM[i] * t).astype(np.uint8)
        img[..., 3] = 255
        return Image.fromarray(img, "RGBA")
    img = Image.new("RGBA", (w, h))
    px = img.load()
    for yy in range(h):
        for xx in range(w):
            t = (xx / w + yy / h) / 2
            px[xx, yy] = tuple(int(GRAD_TOP[i] * (1 - t) + GRAD_BOTTOM[i] * t) for i in range(3)) + (255,)
    return img


def draw_calculator(draw: ImageDraw.ImageDraw, cx: float, cy: float, height: float) -> None:
    bh, bw = height, height * 0.74
    x0, y0, x1, y1 = cx - bw / 2, cy - bh / 2, cx + bw / 2, cy + bh / 2
    draw.rounded_rectangle([x0, y0, x1, y1], radius=bw * 0.16, fill=BODY)
    m = bw * 0.14
    draw.rounded_rectangle([x0 + m, y0 + m, x1 - m, y0 + bh * 0.28], radius=bw * 0.05, fill=SCREEN)
    cols = rows = 3
    ax0, ax1 = x0 + m, x1 - m
    ay0, ay1 = y0 + bh * 0.28 + m * 0.9, y1 - m
    cw, ch = (ax1 - ax0) / cols, (ay1 - ay0) / rows
    pad = cw * 0.22
    for r in range(rows):
        for c in range(cols):
            bx0, bx1 = ax0 + c * cw + pad, ax0 + (c + 1) * cw - pad
            by0, by1 = ay0 + r * ch + pad, ay0 + (r + 1) * ch - pad
            colour = ACCENT if (r == rows - 1 and c == cols - 1) else BUTTON
            draw.rounded_rectangle([bx0, by0, bx1, by1], radius=(bx1 - bx0) * 0.32, fill=colour)


def pill(draw: ImageDraw.ImageDraw, x: int, y: int, text: str, f: ImageFont.FreeTypeFont) -> int:
    tw = draw.textlength(text, font=f)
    padx, h = 26 * SS, 52 * SS
    draw.rounded_rectangle([x, y, x + tw + padx * 2, y + h], radius=h / 2,
                           fill=(255, 255, 255, 235))
    draw.text((x + padx, y + h / 2), text, font=f, fill=(29, 78, 216, 255), anchor="lm")
    return int(x + tw + padx * 2)


def main() -> None:
    w, h = W * SS, H * SS
    img = diagonal_gradient(w, h)
    draw = ImageDraw.Draw(img, "RGBA")

    bcx, bcy, bsize = int(w - 245 * SS), int(h / 2), 250 * SS

    # Soft white spotlight halo behind the badge (clean separation, no gray).
    halo = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(halo).ellipse(
        [bcx - 210 * SS, bcy - 210 * SS, bcx + 210 * SS, bcy + 210 * SS],
        fill=(255, 255, 255, 28),
    )
    halo = halo.filter(ImageFilter.GaussianBlur(55 * SS))
    img.alpha_composite(halo)

    # Badge: brand gradient, rounded, white border + white calculator.
    badge = diagonal_gradient(bsize, bsize)
    mask = Image.new("L", (bsize, bsize), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, bsize - 1, bsize - 1], radius=int(bsize * 0.22), fill=255)
    badge.putalpha(mask)
    img.alpha_composite(badge, (bcx - bsize // 2, bcy - bsize // 2))
    draw.rounded_rectangle(
        [bcx - bsize // 2, bcy - bsize // 2, bcx + bsize // 2, bcy + bsize // 2],
        radius=int(bsize * 0.22), outline=(255, 255, 255, 230), width=6 * SS,
    )
    draw_calculator(draw, bcx, bcy, bsize * 0.52)

    # --- Text block on the left ---
    x = 64 * SS
    f_title = font("arialbd.ttf", 62 * SS)
    f_tag = font("arial.ttf", 27 * SS)
    f_pill = font("arialbd.ttf", 20 * SS)

    draw.text((x, 150 * SS), "EMI Calculator", font=f_title, fill=(255, 255, 255, 255))
    draw.text((x, 224 * SS), "Pro", font=f_title, fill=(191, 219, 254, 255))

    draw.text((x, 316 * SS), "Calculate your loan EMI instantly",
              font=f_tag, fill=(255, 255, 255, 235))

    px = x
    for label in ("100% Offline", "No Ads", "Private"):
        px = pill(draw, px, 372 * SS, label, f_pill) + 14 * SS

    out = os.path.join(HERE, "feature-graphic.png")
    img.resize((W, H), Image.LANCZOS).convert("RGB").save(out, quality=95)
    print("Wrote", out)


if __name__ == "__main__":
    main()
