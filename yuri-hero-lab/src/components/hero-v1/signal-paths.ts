/**
 * Hero V3 — 单向主 Signal
 * 左 → Signal Core（Logo 交叉点）→ 右释放
 * 束流：远处散 · 近核收 · 穿出再展
 */

import { STAR_CORE } from "@/lib/yuri-logo-geometry";

export const V1_VIEWBOX = { w: 800, h: 600 };

/** 视口坐标 — Logo 交叉点 = 信号汇聚核心 */
export const SIGNAL_CORE = { x: 400, y: 300 };

/** Logo 原生交叉点（yuri-logo.svg） */
export const LOGO_CORE = { x: STAR_CORE[0], y: STAR_CORE[1] };

/** 显示缩放：约 280px 宽 */
export const LOGO_DISPLAY_SCALE = 280 / 240;

export type Tier = 1 | 2 | 3;

export type SignalLine = {
  id: string;
  d: string;
  tier: Tier;
  opacity: number;
  width: number;
  duration: number;
  delay: number;
  /** 是否主 Signal（粒子仅沿此路径） */
  isMain: boolean;
};

export type SignalParticle = {
  id: string;
  duration: number;
  delay: number;
};

type Pt = { x: number; y: number };

type Cubic = { p0: Pt; p1: Pt; p2: Pt; p3: Pt };

/** 主路径：左 → Core → 右，两段三次贝塞尔精确过核心 */
const MAIN_LEFT: Cubic = {
  p0: { x: -90, y: 302 },
  p1: { x: 110, y: 248 },
  p2: { x: 280, y: 348 },
  p3: { x: SIGNAL_CORE.x, y: SIGNAL_CORE.y },
};

const MAIN_RIGHT: Cubic = {
  p0: { x: SIGNAL_CORE.x, y: SIGNAL_CORE.y },
  p1: { x: 520, y: 252 },
  p2: { x: 690, y: 342 },
  p3: { x: 890, y: 298 },
};

function cubicD(c: Cubic): string {
  return `M ${c.p0.x} ${c.p0.y} C ${c.p1.x} ${c.p1.y}, ${c.p2.x} ${c.p2.y}, ${c.p3.x} ${c.p3.y}`;
}

/** 完整主路径 d 字符串（单 path 元素） */
export function mainSignalPath(): string {
  return `${cubicD(MAIN_LEFT)} C ${MAIN_RIGHT.p1.x} ${MAIN_RIGHT.p1.y}, ${MAIN_RIGHT.p2.x} ${MAIN_RIGHT.p2.y}, ${MAIN_RIGHT.p3.x} ${MAIN_RIGHT.p3.y}`;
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

function cubicTangent(c: Cubic, t: number): Pt {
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

/** 0=核心收紧  1=远端展开 */
function spreadFactor(t: number): number {
  return 0.05 + 0.95 * Math.pow(Math.abs(t - 0.5) * 2, 1.05);
}

function sampleFullMain(steps: number): { pt: Pt; tx: Pt; ty: number }[] {
  const out: { pt: Pt; tx: Pt; ty: number }[] = [];
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    if (u <= 0.5) {
      const t = u * 2;
      out.push({ pt: cubicAt(MAIN_LEFT, t), tx: cubicTangent(MAIN_LEFT, t), ty: u });
    } else {
      const t = (u - 0.5) * 2;
      out.push({ pt: cubicAt(MAIN_RIGHT, t), tx: cubicTangent(MAIN_RIGHT, t), ty: u });
    }
  }
  return out;
}

/** 沿主路径法向偏移生成束流线 */
function bundlePath(lane: number, maxSpread: number): string {
  const spine = sampleFullMain(40);
  const pts: Pt[] = spine.map(({ pt, tx, ty }) => {
    const nx = -tx.y;
    const ny = tx.x;
    const off = lane * maxSpread * spreadFactor(ty);
    return { x: pt.x + nx * off, y: pt.y + ny * off };
  });

  let d = `M ${pts[0]!.x.toFixed(1)} ${pts[0]!.y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i += 3) {
    const p1 = pts[Math.min(i, pts.length - 1)]!;
    const p2 = pts[Math.min(i + 1, pts.length - 1)]!;
    const p3 = pts[Math.min(i + 2, pts.length - 1)]!;
    d += ` C ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}, ${p3.x.toFixed(1)} ${p3.y.toFixed(1)}`;
  }
  return d;
}

const BUNDLE_COUNT = 30;
const MAIN_D = mainSignalPath();

function tierForLane(i: number): Tier {
  if (i === 15) return 1;
  if (i >= 10 && i <= 20 && i !== 15) return 2;
  return 3;
}

function styleForTier(tier: Tier): { opacity: number; width: number } {
  switch (tier) {
    case 1:
      return { opacity: 0.9, width: 2 };
    case 2:
      return { opacity: 0.3, width: 1 };
    case 3:
      return { opacity: 0.08, width: 0.5 };
  }
}

const DURATIONS = [12, 13, 14, 15, 16] as const;

function buildLines(): SignalLine[] {
  const lines: SignalLine[] = [];

  for (let i = 0; i < BUNDLE_COUNT; i++) {
    const lane = (i / (BUNDLE_COUNT - 1) - 0.5) * 2;
    const tier = tierForLane(i);
    const { opacity, width } = styleForTier(tier);
    const isMain = i === 15;

    lines.push({
      id: `bundle-${i}`,
      d: isMain ? MAIN_D : bundlePath(lane, 88),
      tier,
      opacity,
      width,
      duration: DURATIONS[i % DURATIONS.length]!,
      delay: (i * 0.37) % 12,
      isMain,
    });
  }

  return lines;
}

export const SIGNAL_LINES = buildLines();

/** 粒子仅沿主 Signal · 8–15s */
export const SIGNAL_PARTICLES: SignalParticle[] = [
  { id: "p0", duration: 14, delay: 0 },
  { id: "p1", duration: 11, delay: 2.8 },
  { id: "p2", duration: 9, delay: 5.2 },
  { id: "p3", duration: 15, delay: 7.5 },
  { id: "p4", duration: 8, delay: 10 },
];

export const CORE_GLOW = {
  r: 100,
  color: "#F7F4EE",
  opacity: 0.12,
};
