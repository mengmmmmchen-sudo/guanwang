#!/usr/bin/env python3
"""Prepare thinned, elongated hero logo bitmap for potrace."""
from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public/yuri-icon.png"
OUT = ROOT / "public/yuri-hero-trace-input.png"


def to_img(arr: np.ndarray) -> Image.Image:
    return Image.fromarray((arr.astype(np.uint8) * 255))


def erode(arr: np.ndarray) -> np.ndarray:
    return np.array(to_img(arr).filter(ImageFilter.MinFilter(3))) > 128


def main() -> None:
    im = Image.open(SRC).convert("L")
    mask = np.array(im.point(lambda p: 255 if p > 128 else 0, "L")) > 0

    # 线宽减少约 60%：从估算半宽 6px 收至 ~2.5px（侵蚀 3–4 步）
    thin = mask.copy()
    for _ in range(4):
        thin = erode(thin)

    img = to_img(thin)
    w, h = img.size

    # 横向略收、纵向拉高 35%
    slender = img.resize((int(w * 0.90), h), Image.LANCZOS)
    stretched = slender.resize((slender.width, int(h * 1.35)), Image.LANCZOS)

    canvas_w, canvas_h = 240, 336
    canvas = Image.new("L", (canvas_w, canvas_h), 0)
    x = (canvas_w - stretched.width) // 2
    y = max(12, int((canvas_h - stretched.height) * 0.06))
    canvas.paste(stretched, (x, y))

    ImageOps.invert(canvas).save(OUT)
    remaining = (np.array(canvas) > 128).sum()
    print(f"hero trace input {canvas.size}, foreground px {remaining}")


if __name__ == "__main__":
    main()
