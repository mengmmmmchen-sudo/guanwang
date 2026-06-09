import { STAR_CORE } from "@/lib/yuri-logo-geometry";
import {
  ALL_SUBPATHS,
  getSubpathEndpoints,
  heatAt,
  heatToColor,
  sampleSubpath,
} from "@/components/hero-visual/path-utils";

/** 外轮廓子路径 — 光纤仅从此向外发散 */
export const MAIN_OUTLINE = ALL_SUBPATHS[0]!;

/** 实心框架向内收窄（viewBox 单位） */
export const FRAME_ERODE = 1.6;

export const FIBERS_PER_SIDE = 36;
export const MAX_FIBER_OFFSET = 5;
export const FIBER_START_OFFSET = 1.2;
export const RAYS_PER_ENDPOINT = 18;
export const RAY_LENGTH_RATIO = 0.42;
export const RAY_ANGLE_DEG = 30;
export const JUNCTION_GLOW_R = 20;

export { ALL_SUBPATHS };

export type FiberSegment = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  strokeWidth: number;
  opacity: number;
  color: string;
};

export type VertexRay = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  opacity: number;
};

function hash(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function perp(tx: number, ty: number): [number, number] {
  return [-ty, tx];
}

/** 法线朝外（远离星形核心），避免两侧对称造成空心管状 */
function outwardNormal(
  px: number,
  py: number,
  tx: number,
  ty: number,
): [number, number] {
  const [cx, cy] = STAR_CORE;
  let [nx, ny] = perp(tx, ty);
  const dot = nx * (px - cx) + ny * (py - cy);
  if (dot < 0) {
    nx = -nx;
    ny = -ny;
  }
  return [nx, ny];
}

function buildOutwardFibers(d: string): FiberSegment[] {
  const samples = sampleSubpath(d, 48);
  if (samples.length < 2) return [];

  const segs: FiberSegment[] = [];

  for (let j = 1; j <= FIBERS_PER_SIDE; j++) {
    const t = j / FIBERS_PER_SIDE;
    const off = FIBER_START_OFFSET + t * MAX_FIBER_OFFSET;
    const strokeWidth = 0.15 - t * 0.09;
    const opacity = 0.24 - t * 0.2;

    for (let i = 0; i < samples.length - 1; i++) {
      const a = samples[i]!;
      const b = samples[i + 1]!;
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const [nx, ny] = outwardNormal(mx, my, a.tx, a.ty);

      segs.push({
        x1: a.x + nx * off,
        y1: a.y + ny * off,
        x2: b.x + nx * off,
        y2: b.y + ny * off,
        strokeWidth,
        opacity,
        color: heatToColor(heatAt(mx, my)),
      });
    }
  }

  return segs;
}

export function buildAllFibers(): FiberSegment[] {
  return buildOutwardFibers(MAIN_OUTLINE);
}

export function buildAllVertexRays(): VertexRay[] {
  const rays: VertexRay[] = [];
  const spread = (RAY_ANGLE_DEG * Math.PI) / 180;
  let seed = 0;

  for (const d of ALL_SUBPATHS) {
    const ep = getSubpathEndpoints(d);
    if (!ep) continue;

    const tips = [
      { x: ep.start.x, y: ep.start.y, out: [-ep.start.tx, -ep.start.ty] as [number, number] },
      { x: ep.end.x, y: ep.end.y, out: [ep.end.tx, ep.end.ty] as [number, number] },
    ];

    for (const tip of tips) {
      const base = Math.atan2(tip.out[1], tip.out[0]);
      const rayLen = ep.length * RAY_LENGTH_RATIO;

      for (let i = 0; i < RAYS_PER_ENDPOINT; i++) {
        const r = hash(seed * 97 + i * 13);
        const angle = base + (r - 0.5) * 2 * spread;
        rays.push({
          x1: tip.x,
          y1: tip.y,
          x2: tip.x + Math.cos(angle) * rayLen,
          y2: tip.y + Math.sin(angle) * rayLen,
          opacity: 0.05 + hash(i * 31 + seed) * 0.1,
        });
      }
      seed++;
    }
  }

  return rays;
}
