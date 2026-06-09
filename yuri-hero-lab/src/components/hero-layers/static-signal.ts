/**
 * Hero Layers — 静态阶段 2
 * 主 Signal + 法向束流（envelope 收束）+ 交叉点光晕
 * 无动画 · 无粒子
 */

import { STAR_CORE } from "@/lib/yuri-logo-geometry";

export const STAGE_VIEW = { w: 1600, h: 800 };

/** Logo 交叉点 = Signal 汇聚核（视口坐标，居中偏右） */
export const SIGNAL_CORE = { x: 1020, y: 400 };

export const LOGO_ANCHOR = { x: STAR_CORE[0], y: STAR_CORE[1] };

/** Logo 展示：320px 宽 · 65vh 高（由 CSS 控制） */
export const LOGO_CSS = { width: 320, height: "65vh" as const };

type Pt = { x: number; y: number };
type Cubic = { p0: Pt; p1: Pt; p2: Pt; p3: Pt };

const CORE = SIGNAL_CORE;

/** 主 Signal：x=-200 → 交叉点 → x=1400，平缓 S 形 */
const MAIN_L: Cubic = {
  p0: { x: -200, y: 402 },
  p1: { x: 280, y: 368 },
  p2: { x: 720, y: 438 },
  p3: { x: CORE.x, y: CORE.y },
};

const MAIN_R: Cubic = {
  p0: { x: CORE.x, y: CORE.y },
  p1: { x: 1180, y: 362 },
  p2: { x: 1320, y: 428 },
  p3: { x: 1400, y: 398 },
};

function cubicD(c: Cubic): string {
  return `M ${c.p0.x} ${c.p0.y} C ${c.p1.x} ${c.p1.y}, ${c.p2.x} ${c.p2.y}, ${c.p3.x} ${c.p3.y}`;
}

export function mainSignalD(): string {
  return `${cubicD(MAIN_L)} C ${MAIN_R.p1.x} ${MAIN_R.p1.y}, ${MAIN_R.p2.x} ${MAIN_R.p2.y}, ${MAIN_R.p3.x} ${MAIN_R.p3.y}`;
}

function cubicAt(c: Cubic, t: number): Pt {
  const u = 1 - t;
  return {
    x:
      u ** 3 * c.p0.x +
      3 * u ** 2 * t * c.p1.x +
      3 * u * t ** 2 * c.p2.x +
      t ** 3 * c.p3.x,
    y:
      u ** 3 * c.p0.y +
      3 * u ** 2 * t * c.p1.y +
      3 * u * t ** 2 * c.p2.y +
      t ** 3 * c.p3.y,
  };
}

function cubicTan(c: Cubic, t: number): Pt {
  const u = 1 - t;
  const dx =
    3 * u ** 2 * (c.p1.x - c.p0.x) +
    6 * u * t * (c.p2.x - c.p1.x) +
    3 * t ** 2 * (c.p3.x - c.p2.x);
  const dy =
    3 * u ** 2 * (c.p1.y - c.p0.y) +
    6 * u * t * (c.p2.y - c.p1.y) +
    3 * t ** 2 * (c.p3.y - c.p2.y);
  const len = Math.hypot(dx, dy) || 1;
  return { x: dx / len, y: dy / len };
}

function sampleSpine(steps: number): { pt: Pt; tan: Pt; t: number }[] {
  const pts: { pt: Pt; tan: Pt; t: number }[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    if (t <= 0.5) {
      const lt = t * 2;
      pts.push({ pt: cubicAt(MAIN_L, lt), tan: cubicTan(MAIN_L, lt), t });
    } else {
      const rt = (t - 0.5) * 2;
      pts.push({ pt: cubicAt(MAIN_R, rt), tan: cubicTan(MAIN_R, rt), t });
    }
  }
  return pts;
}

/** envelope: 1 → 0 @ core → 1；右侧输出段略增密 */
function envelope(t: number): number {
  const base = Math.pow(Math.sin(t * Math.PI), 2);
  if (t > 0.52) return base * 1.35;
  if (t < 0.48) return base * 0.72;
  return base * 0.08;
}

/** 复制主路径 + 法向偏移（非独立随机路径） */
function offsetBundle(lane: number): string {
  const spine = sampleSpine(48);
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

/** 左侧 15 条 + 右侧 30 条（输出侧 2× 密度） */
function buildLanes(): number[] {
  const lanes: number[] = [];
  for (let i = 0; i < 15; i++) {
    lanes.push(-80 + (i / 14) * 72);
  }
  for (let i = 0; i < 30; i++) {
    lanes.push(8 + (i / 29) * 72);
  }
  return lanes;
}

export type BundleLine = {
  id: string;
  d: string;
  opacity: number;
  width: number;
};

export const MAIN_LINE = {
  d: mainSignalD(),
  stroke: "rgba(255,245,235,0.9)",
  width: 2,
};

export const BUNDLE_LINES: BundleLine[] = buildLanes().map((lane, i) => ({
  id: `b-${i}`,
  d: offsetBundle(lane),
  opacity: i < 15 ? 0.07 : 0.1,
  width: 0.5,
}));

export const CORE_GLOW = {
  cx: CORE.x,
  cy: CORE.y,
  r: 120,
  color: "#F7F4EE",
  opacity: 0.12,
};
