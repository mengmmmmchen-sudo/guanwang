#!/usr/bin/env python3
"""Generate favicon assets with opaque warm-deep background and bold strokes."""
from __future__ import annotations

import os
import sys
from pathlib import Path

from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = next(
    (
        p
        for p in [
            ROOT / "public" / "yuri-icon.png",
            ROOT.parent / "yuri-icon.png",
            ROOT.parent.parent / "yuri-icon.png",
        ]
        if p.exists()
    ),
    ROOT / "public" / "yuri-icon.png",
)

PUBLIC = ROOT / "public"
APP = ROOT / "src" / "app"


def make_bold_icon(size: int) -> Image.Image:
    scale = size * 8
    im = Image.open(SRC).convert("RGBA").resize((scale, scale), Image.LANCZOS)
    bg = Image.new("RGBA", (scale, scale), (26, 24, 22, 255))
    bg.paste(im, (0, 0), im)

    mask = Image.new("L", (scale, scale), 0)
    px = bg.load()
    for y in range(scale):
        for x in range(scale):
            r, _, _, a = px[x, y]
            if r > 180 and a > 128:
                mask.putpixel((x, y), 255)

    mask = mask.filter(ImageFilter.MaxFilter(7))
    out = Image.new("RGBA", (scale, scale), (26, 24, 22, 255))
    logo_fill = Image.new("RGBA", (scale, scale), (232, 228, 220, 255))
    out.paste(logo_fill, (0, 0), mask)
    return out.resize((size, size), Image.LANCZOS)


def main() -> None:
    if not SRC.exists():
        print(f"Source not found: {SRC}", file=sys.stderr)
        sys.exit(1)

    APP.mkdir(parents=True, exist_ok=True)
    PUBLIC.mkdir(parents=True, exist_ok=True)

    img32 = make_bold_icon(32)
    img48 = make_bold_icon(48)
    img180 = make_bold_icon(180)

    img32.save(PUBLIC / "favicon-32.png", format="PNG")
    img48.save(PUBLIC / "favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])
    img180.save(PUBLIC / "apple-touch-icon.png", format="PNG")

    app_ico = APP / "favicon.ico"
    if app_ico.exists():
        app_ico.unlink()

    print(f"Generated favicons from {SRC}")


if __name__ == "__main__":
    main()
