/**
 * 双线五芒星 — 骨架锁定，仅 2 条内凹边可弯曲
 * 渲染：evenodd 填充（双线之间填色，非镂空描边）
 */

import {
  JUNCTIONS,
  STAR_CORE,
  YURI_LOGO_PATH,
  YURI_LOGO_PATH_MODIFIED,
  YURI_LOGO_VIEWBOX,
} from "@/lib/yuri-logo-geometry";

export {
  YURI_LOGO_VIEWBOX,
  STAR_CORE,
  YURI_LOGO_PATH,
  YURI_LOGO_PATH_MODIFIED,
  JUNCTIONS,
};

export const CHAMPAGNE = "#D5B278";
export const CHAMPAGNE_LIGHT = "#E8CC92";
export const CHAMPAGNE_BRIGHT = "#FFF4DC";
export const CHAMPAGNE_DIM = "#9A7840";

export const BG_COLOR = "#222222";

export type FlowMode = "left-sweep" | "right-fan";

export type InnerCurveSegment = {
  id: string;
  /** 左尖角内侧内边 / 右上三角内边 */
  label: string;
  start: [number, number];
  cp1: [number, number];
  cp2: [number, number];
  end: [number, number];
  flowMode: FlowMode;
  strandCount: number;
  maxLen: number;
};

/** ① 左侧左尖角内侧内边 — 整段向左下大弧  ② 右上三角镂空内边 — 整段向右下弧 */
export const INNER_CURVES: InnerCurveSegment[] = [
  {
    id: "left-inner",
    label: "左尖角内侧",
    start: [96.5, 99.495],
    cp1: [40, 130],
    cp2: [2, 138],
    end: [26.84, 114.45],
    flowMode: "left-sweep",
    strandCount: 90,
    maxLen: 112,
  },
  {
    id: "ur-inner",
    label: "右上三角内边",
    start: [125.752, 104.38],
    cp1: [120, 113],
    cp2: [111, 118],
    end: [107.005, 108.5],
    flowMode: "right-fan",
    strandCount: 54,
    maxLen: 76,
  },
];

export function innerCurvePath(s: InnerCurveSegment): string {
  const { start, cp1, cp2, end } = s;
  return `M ${start[0]} ${start[1]} C ${cp1[0]} ${cp1[1]}, ${cp2[0]} ${cp2[1]}, ${end[0]} ${end[1]}`;
}

export function sampleCubic(
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
  n: number,
): { x: number; y: number; t: number; tx: number; ty: number }[] {
  const pts: { x: number; y: number; t: number; tx: number; ty: number }[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const u = 1 - t;
    const x =
      u ** 3 * p0[0] + 3 * u ** 2 * t * p1[0] + 3 * u * t ** 2 * p2[0] + t ** 3 * p3[0];
    const y =
      u ** 3 * p0[1] + 3 * u ** 2 * t * p1[1] + 3 * u * t ** 2 * p2[1] + t ** 3 * p3[1];
    const dx =
      3 * u ** 2 * (p1[0] - p0[0]) +
      6 * u * t * (p2[0] - p1[0]) +
      3 * t ** 2 * (p3[0] - p2[0]);
    const dy =
      3 * u ** 2 * (p1[1] - p0[1]) +
      6 * u * t * (p2[1] - p1[1]) +
      3 * t ** 2 * (p3[1] - p2[1]);
    const len = Math.hypot(dx, dy) || 1;
    pts.push({ x, y, t, tx: dx / len, ty: dy / len });
  }
  return pts;
}

export function cubicAt(
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
  t: number,
): [number, number] {
  const u = 1 - t;
  return [
    u ** 3 * p0[0] + 3 * u ** 2 * t * p1[0] + 3 * u * t ** 2 * p2[0] + t ** 3 * p3[0],
    u ** 3 * p0[1] + 3 * u ** 2 * t * p1[1] + 3 * u * t ** 2 * p2[1] + t ** 3 * p3[1],
  ];
}

export function spinePointAt(
  spine: ReturnType<typeof sampleCubic>,
  u: number,
): (typeof spine)[number] {
  const idx = u * (spine.length - 1);
  const i = Math.floor(idx);
  const f = idx - i;
  const a = spine[Math.min(i, spine.length - 1)]!;
  const b = spine[Math.min(i + 1, spine.length - 1)]!;
  return {
    x: a.x + (b.x - a.x) * f,
    y: a.y + (b.y - a.y) * f,
    t: a.t + (b.t - a.t) * f,
    tx: a.tx + (b.tx - a.tx) * f,
    ty: a.ty + (b.ty - a.ty) * f,
  };
}

/** 左弧向左发散；右弧向右 + 上下扇形发散 */
export function flowDirection(
  pt: { tx: number; ty: number },
  mode: FlowMode,
  fan01: number,
): [number, number] {
  if (mode === "left-sweep") {
    let dx = -0.94 + pt.tx * 0.06;
    let dy = 0.22 + pt.ty * 0.06 + fan01 * 0.18;
    const len = Math.hypot(dx, dy) || 1;
    return [dx / len, dy / len];
  }
  let dx = 0.9 + pt.tx * 0.06;
  let dy = fan01 * 1.05 + pt.ty * 0.04;
  const len = Math.hypot(dx, dy) || 1;
  return [dx / len, dy / len];
}

/** 弧线外侧法线（流线从外侧长出） */
export function outerNormal(
  pt: { x: number; y: number; tx: number; ty: number },
  mode: FlowMode,
): [number, number] {
  const [cx, cy] = STAR_CORE;
  let nx = -pt.ty;
  let ny = pt.tx;
  const dot = nx * (pt.x - cx) + ny * (pt.y - cy);
  if (mode === "left-sweep" && dot > 0) {
    nx = -nx;
    ny = -ny;
  }
  if (mode === "right-fan" && dot < 0) {
    nx = -nx;
    ny = -ny;
  }
  const len = Math.hypot(nx, ny) || 1;
  return [nx / len, ny / len];
}
