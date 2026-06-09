/**
 * Signal Field — 主路径 + 平行束流 + envelope 收束
 */

import { STAR_CORE } from "@/lib/yuri-logo-geometry";

export const FIELD_VIEW = { w: 2000, h: 650 };

export const LOGO_ANCHOR = { x: STAR_CORE[0], y: STAR_CORE[1] };

/** 主 Signal — 用户指定控制点 */
export const MAIN_CUBIC = {
  p0: { x: -300, y: 320 },
  p1: { x: 700, y: 250 },
  p2: { x: 900, y: 400 },
  p3: { x: 1700, y: 300 },
};

type Pt = { x: number; y: number };

export function cubicAt(t: number): Pt {
  const { p0, p1, p2, p3 } = MAIN_CUBIC;
  const u = 1 - t;
  return {
    x: u ** 3 * p0.x + 3 * u ** 2 * t * p1.x + 3 * u * t ** 2 * p2.x + t ** 3 * p3.x,
    y: u ** 3 * p0.y + 3 * u ** 2 * t * p1.y + 3 * u * t ** 2 * p2.y + t ** 3 * p3.y,
  };
}

export function cubicTan(t: number): Pt {
  const { p0, p1, p2, p3 } = MAIN_CUBIC;
  const u = 1 - t;
  const dx =
    3 * u ** 2 * (p1.x - p0.x) +
    6 * u * t * (p2.x - p1.x) +
    3 * t ** 2 * (p3.x - p2.x);
  const dy =
    3 * u ** 2 * (p1.y - p0.y) +
    6 * u * t * (p2.y - p1.y) +
    3 * t ** 2 * (p3.y - p2.y);
  const len = Math.hypot(dx, dy) || 1;
  return { x: dx / len, y: dy / len };
}

/** Logo 收敛核 = 主路径 t≈0.5（收缩最紧处） */
export const SIGNAL_CORE = cubicAt(0.5);

export function mainSignalD(): string {
  const { p0, p1, p2, p3 } = MAIN_CUBIC;
  return `M ${p0.x} ${p0.y} C ${p1.x} ${p1.y}, ${p2.x} ${p2.y}, ${p3.x} ${p3.y}`;
}

/** 远端 ±200 → 核心 ±5 → 再展开 */
export function envelope(t: number): number {
  return 0.025 + 0.975 * (1 - Math.pow(Math.sin(t * Math.PI), 2.15));
}

function sampleSpine(steps: number): { pt: Pt; tan: Pt; t: number }[] {
  const pts: { pt: Pt; tan: Pt; t: number }[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    pts.push({ pt: cubicAt(t), tan: cubicTan(t), t });
  }
  return pts;
}

/** 复制主路径 + 法向偏移（Parallel Bundle） */
function bundlePath(lane: number): string {
  const spine = sampleSpine(56);
  const pts = spine.map(({ pt, tan, t }) => {
    const nx = -tan.y;
    const ny = tan.x;
    const off = lane * envelope(t);
    return { x: pt.x + nx * off, y: pt.y + ny * off };
  });

  let d = `M ${pts[0]!.x.toFixed(1)} ${pts[0]!.y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i += 2) {
    const b = pts[Math.min(i, pts.length - 1)]!;
    const c = pts[Math.min(i + 1, pts.length - 1)]!;
    d += ` Q ${b.x.toFixed(1)} ${b.y.toFixed(1)} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`;
  }
  return d;
}

const BUNDLE_COUNT = 100;
const MAX_OFFSET = 200;

function buildLanes(): number[] {
  const lanes: number[] = [];
  for (let i = 0; i < BUNDLE_COUNT; i++) {
    lanes.push(-MAX_OFFSET + (i / (BUNDLE_COUNT - 1)) * MAX_OFFSET * 2);
  }
  return lanes;
}

export type BundleLine = {
  id: string;
  d: string;
  opacity: number;
  width: number;
};

export const BUNDLE_LINES: BundleLine[] = buildLanes().map((lane, i) => {
  const dist = Math.abs(lane) / MAX_OFFSET;
  return {
    id: `b-${i}`,
    d: bundlePath(lane),
    opacity: 0.04 + (1 - dist) * 0.06,
    width: 0.5 + (1 - dist) * 0.35,
  };
});

export const MAIN_LINE = {
  d: mainSignalD(),
  stroke: "rgba(255,245,235,0.88)",
  width: 2,
};

export type Carrier = {
  id: string;
  r: number;
  duration: number;
  delay: number;
  opacity: number;
};

export const CARRIERS: Carrier[] = Array.from({ length: 8 }, (_, i) => ({
  id: `c-${i}`,
  r: i % 2 === 0 ? 1 : 1.5,
  duration: 12 + (i * 1.7) % 9,
  delay: i * 2.1,
  opacity: 0.55 + (i % 3) * 0.12,
}));

export const CORE_GLOW = {
  cx: SIGNAL_CORE.x,
  cy: SIGNAL_CORE.y,
  r: 100,
  color: "#F7F4EE",
  opacity: 0.12,
  blur: 30,
};

/** Logo 显示缩放（viewBox 单位） */
export const LOGO_SCALE = 360 / 240;

export const HIGHLIGHT_CLIP = {
  cx: SIGNAL_CORE.x,
  cy: SIGNAL_CORE.y,
  rx: 130,
  ry: 52,
};
