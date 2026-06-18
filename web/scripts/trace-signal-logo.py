#!/usr/bin/env python3
"""从 single.png 提取 signal 线稿骨架，导出 SVG stroke 路径。"""
from __future__ import annotations

import json
import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = next(
    (
        p
        for p in [
            ROOT / "public" / "single.png",
            ROOT.parent / "signal.png",
            ROOT.parent / "single.png",
        ]
        if p.exists()
    ),
    ROOT / "public" / "single.png",
)
OUT_TS = ROOT / "src/components/ui/hero-signal-paths.ts"
OUT_SVG = ROOT / "public/hero-signal.svg"
OUT_SIGNAL_SVG = ROOT / "public/signal.svg"


def skeletonize(img: np.ndarray) -> np.ndarray:
    """Zhang-Suen 细化。"""
    img = img.copy().astype(np.uint8)
    changing = True
    while changing:
        changing = False
        for step in (0, 1):
            to_remove = []
            for y in range(1, img.shape[0] - 1):
                for x in range(1, img.shape[1] - 1):
                    if img[y, x] == 0:
                        continue
                    p = [
                        img[y - 1, x], img[y - 1, x + 1], img[y, x + 1],
                        img[y + 1, x + 1], img[y + 1, x], img[y + 1, x - 1],
                        img[y, x - 1], img[y - 1, x - 1],
                    ]
                    bp1 = sum(p[i] and not p[(i + 1) % 8] for i in range(8))
                    bp2 = sum(p[i] and not p[(i - 1) % 8] for i in range(8))
                    transitions = bp1 + bp2
                    neighbors = sum(p)
                    if not (2 <= neighbors <= 6 and transitions == 2):
                        continue
                    if step == 0:
                        if p[0] * p[2] * p[4] == 0 and p[2] * p[4] * p[6] == 0:
                            to_remove.append((x, y))
                    else:
                        if p[0] * p[2] * p[6] == 0 and p[0] * p[4] * p[6] == 0:
                            to_remove.append((x, y))
            if to_remove:
                changing = True
                for x, y in to_remove:
                    img[y, x] = 0
    return img


def neighbors8(x: int, y: int, sk: np.ndarray) -> list[tuple[int, int]]:
    pts = []
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            if dx == 0 and dy == 0:
                continue
            nx, ny = x + dx, y + dy
            if 0 <= nx < sk.shape[1] and 0 <= ny < sk.shape[0] and sk[ny, nx]:
                pts.append((nx, ny))
    return pts


def trace_polylines(sk: np.ndarray) -> list[list[tuple[float, float]]]:
    sk = sk.copy()
    h, w = sk.shape
    visited_edge: set[tuple[tuple[int, int], tuple[int, int]]] = set()
    lines: list[list[tuple[float, float]]] = []

    def edge_key(a, b):
        return (a, b) if a <= b else (b, a)

    endpoints = [
        (x, y)
        for y in range(h)
        for x in range(w)
        if sk[y, x] and len(neighbors8(x, y, sk)) == 1
    ]

    def walk_from(start: tuple[int, int]) -> list[tuple[float, float]]:
        path = [start]
        cur = start
        prev = None
        while True:
            nbs = neighbors8(*cur, sk)
            if prev is not None:
                nbs = [p for p in nbs if p != prev]
            nbs = [p for p in nbs if edge_key(cur, p) not in visited_edge]
            if not nbs:
                break
            nxt = nbs[0]
            visited_edge.add(edge_key(cur, nxt))
            path.append(nxt)
            prev, cur = cur, nxt
            if len(neighbors8(*cur, sk)) == 1 and cur != start:
                break
        for px, py in path:
            sk[py, px] = 0
        return [(float(x), float(y)) for x, y in path]

    for ep in endpoints:
        if sk[ep[1], ep[0]]:
            line = walk_from(ep)
            if len(line) >= 4:
                lines.append(line)

    # 剩余环路/段
    remaining = [(x, y) for y in range(h) for x in range(w) if sk[y, x]]
    for start in remaining:
        if not sk[start[1], start[0]]:
            continue
        line = walk_from(start)
        if len(line) >= 4:
            lines.append(line)

    return lines


def simplify(points: list[tuple[float, float]], eps: float = 2.5) -> list[tuple[float, float]]:
    if len(points) < 3:
        return points

    def perp_dist(p, a, b):
        ax, ay = a
        bx, by = b
        px, py = p
        dx, dy = bx - ax, by - ay
        if dx == 0 and dy == 0:
            return math.hypot(px - ax, py - ay)
        t = max(0, min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)))
        projx, projy = ax + t * dx, ay + t * dy
        return math.hypot(px - projx, py - projy)

    def rdp(pts: list[tuple[float, float]]) -> list[tuple[float, float]]:
        if len(pts) <= 2:
            return pts
        a, b = pts[0], pts[-1]
        idx, dist = 0, -1.0
        for i in range(1, len(pts) - 1):
            d = perp_dist(pts[i], a, b)
            if d > dist:
                idx, dist = i, d
        if dist > eps:
            left = rdp(pts[: idx + 1])
            right = rdp(pts[idx:])
            return left[:-1] + right
        return [a, b]

    return rdp(points)


def to_bezier_path(points: list[tuple[float, float]]) -> str:
    if len(points) < 2:
        return ""
    pts = simplify(points, 2.0)
    if len(pts) == 2:
        return f"M {pts[0][0]:.1f} {pts[0][1]:.1f} L {pts[1][0]:.1f} {pts[1][1]:.1f}"
    d = [f"M {pts[0][0]:.1f} {pts[0][1]:.1f}"]
    for i in range(1, len(pts) - 1):
        mx = (pts[i][0] + pts[i + 1][0]) / 2
        my = (pts[i][1] + pts[i + 1][1]) / 2
        d.append(f"Q {pts[i][0]:.1f} {pts[i][1]:.1f} {mx:.1f} {my:.1f}")
    d.append(f"T {pts[-1][0]:.1f} {pts[-1][1]:.1f}")
    return " ".join(d)


def normalize_lines(
    lines: list[list[tuple[float, float]]],
    target_w: float = 480,
    target_h: float = 560,
) -> tuple[list[dict], str]:
    all_pts = [p for line in lines for p in line]
    xs = [p[0] for p in all_pts]
    ys = [p[1] for p in all_pts]
    x0, x1 = min(xs), max(xs)
    y0, y1 = min(ys), max(ys)
    pad = 20
    sx = (target_w - 2 * pad) / max(x1 - x0, 1)
    sy = (target_h - 2 * pad) / max(y1 - y0, 1)
    s = min(sx, sy)

    norm: list[list[tuple[float, float]]] = []
    for line in lines:
        norm.append([
            ((px - x0) * s + pad, (py - y0) * s + pad)
            for px, py in line
        ])

    paths = [to_bezier_path(ln) for ln in norm if len(ln) >= 2]
    paths = [p for p in paths if p]

    lengths = [
        sum(
            math.hypot(norm_line[i][0] - norm_line[i - 1][0], norm_line[i][1] - norm_line[i - 1][1])
            for i in range(1, len(norm_line))
        )
        for norm_line in norm
    ]

    strokes: list[dict] = []
    for path, length in zip(paths, lengths):
        if length < 4:
            continue
        if length > 180:
            w, o = 1.65, 0.96
        elif length > 70:
            w, o = 1.05, 0.82
        elif length > 28:
            w, o = 0.65, 0.55
        else:
            w, o = 0.38, 0.32
        strokes.append({"d": path, "w": round(w, 2), "o": round(o, 2)})

    view_box = f"0 0 {target_w:.0f} {target_h:.0f}"
    return strokes, view_box


def write_svg(strokes: list[dict], view_box: str, path: Path) -> None:
    """导出独立 SVG 矢量文件。"""
    lines = [
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'
        + view_box
        + '" fill="none">',
        "  <!-- 光晕层 -->",
        '  <g stroke="#b8925a" stroke-linecap="round" stroke-linejoin="round">',
    ]
    for s in strokes:
        lines.append(
            f'    <path d="{s["d"]}" stroke-width="{s["w"] * 2.8:.2f}" stroke-opacity="{s["o"] * 0.12:.3f}"/>'
        )
    lines += [
        "  </g>",
        "  <!-- 主线层 -->",
        '  <g stroke="#e8e4dc" stroke-linecap="round" stroke-linejoin="round">',
    ]
    for s in strokes:
        lines.append(
            f'    <path d="{s["d"]}" stroke-width="{s["w"]:.2f}" stroke-opacity="{s["o"]:.2f}"/>'
        )
    lines += [
        "  </g>",
        "  <!-- 高光层 -->",
        '  <g stroke="#fdfbf7" stroke-linecap="round" stroke-linejoin="round">',
    ]
    for s in strokes:
        if s["w"] >= 1.0:
            lines.append(
                f'    <path d="{s["d"]}" stroke-width="{s["w"] * 0.35:.2f}" stroke-opacity="{s["o"] * 0.55:.2f}"/>'
            )
    lines.append("</svg>")
    path.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main() -> None:
    im = Image.open(SRC).convert("L")
    arr = np.array(im)

    # 核心亮线
    core = (arr > 175).astype(np.uint8)
    # 轻微腐蚀分离粘连
    img = Image.fromarray(core * 255)
    img = img.filter(ImageFilter.MinFilter(3))
    sk = skeletonize((np.array(img) > 128).astype(np.uint8))

    lines = trace_polylines(sk)
    strokes, view_box = normalize_lines(lines)

    OUT_TS.write_text(
        f"/** 由 {SRC.name} 骨架提取，npm run generate:signal-logo 可重新生成 */\n"
        f"export const HERO_SIGNAL_VIEWBOX = {json.dumps(view_box)};\n"
        f"export type HeroSignalStroke = {{ d: string; w: number; o: number }};\n"
        f"export const HERO_SIGNAL_STROKES = {json.dumps(strokes, ensure_ascii=False)} as const satisfies readonly HeroSignalStroke[];\n",
        encoding="utf-8",
    )
    write_svg(strokes, view_box, OUT_SVG)
    write_svg(strokes, view_box, OUT_SIGNAL_SVG)
    print(f"strokes={len(strokes)}")
    print(f"  → {OUT_TS}")
    print(f"  → {OUT_SVG}")
    print(f"  → {OUT_SIGNAL_SVG}")


if __name__ == "__main__":
    main()
