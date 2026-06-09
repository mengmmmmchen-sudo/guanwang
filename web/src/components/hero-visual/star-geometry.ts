import {
  HERO_SIGNAL_STROKES,
  HERO_SIGNAL_VIEWBOX,
  type HeroSignalStroke,
} from "@/components/ui/hero-signal-paths";

export const STAR_VIEWBOX = HERO_SIGNAL_VIEWBOX;
const [, , VW, VH] = HERO_SIGNAL_VIEWBOX.split(" ").map(Number);

/** yuri-icon 交叉节点（路径汇聚中心） */
export const STAR_CORE: [number, number] = [238, 248];

export const CORE_NORM: [number, number] = [STAR_CORE[0] / VW, STAR_CORE[1] / VH];

/** 主骨架 — logo 核心笔画（w ≥ 1.05） */
export const MAIN_ARMS: HeroSignalStroke[] = HERO_SIGNAL_STROKES.filter((s) => s.w >= 1.05);

export type ViewMap = {
  scale: number;
  ox: number;
  oy: number;
  w: number;
  h: number;
};

/** 与 SVG preserveAspectRatio="xMidYMid meet" 一致 */
export function createViewMap(canvasW: number, canvasH: number): ViewMap {
  const scale = Math.min(canvasW / VW, canvasH / VH);
  const dw = VW * scale;
  const dh = VH * scale;
  return {
    scale,
    ox: (canvasW - dw) / 2,
    oy: (canvasH - dh) / 2,
    w: canvasW,
    h: canvasH,
  };
}

export function viewToScreen(map: ViewMap, x: number, y: number): [number, number] {
  return [map.ox + x * map.scale, map.oy + y * map.scale];
}

export function pathEndpoints(d: string): { a: [number, number]; b: [number, number] } {
  const nums = d.match(/-?\d+\.?\d*/g)?.map(Number) ?? [0, 0, 0, 0];
  return {
    a: [nums[0]!, nums[1]!],
    b: [nums[nums.length - 2]!, nums[nums.length - 1]!],
  };
}

export function distToCore(p: [number, number]): number {
  const [cx, cy] = STAR_CORE;
  return Math.hypot(p[0] - cx, p[1] - cy);
}

/** 从路径解析外端锚点（离核心较远的一端） */
export function armTip(d: string): [number, number] {
  const { a, b } = pathEndpoints(d);
  return distToCore(a) >= distToCore(b) ? a : b;
}

/** 沿主骨架的丝缕发射锚点 */
export function armAnchors(d: string, count: number): [number, number][] {
  const { a, b } = pathEndpoints(d);
  const inner = distToCore(a) < distToCore(b) ? a : b;
  const outer = distToCore(a) >= distToCore(b) ? a : b;
  const pts: [number, number][] = [];
  for (let i = 0; i < count; i++) {
    const t = 0.12 + (i / Math.max(1, count - 1)) * 0.82;
    pts.push([inner[0] + (outer[0] - inner[0]) * t, inner[1] + (outer[1] - inner[1]) * t]);
  }
  return pts;
}

export function outwardDir(from: [number, number]): [number, number] {
  const [cx, cy] = STAR_CORE;
  const dx = from[0] - cx;
  const dy = from[1] - cy;
  const len = Math.hypot(dx, dy) || 1;
  return [dx / len, dy / len];
}
