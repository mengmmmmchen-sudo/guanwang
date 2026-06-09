import {
  MAIN_ARMS,
  STAR_CORE,
  armAnchors,
  armTip,
  outwardDir,
} from "./star-geometry";

const [, , VW, VH] = [0, 0, 480, 560] as const;

export type FlowCurve = {
  p0: [number, number];
  p1: [number, number];
  p2: [number, number];
  p3: [number, number];
  phase: number;
  opacity: number;
  speed: number;
  /** 沿丝缕 0=锚点 1=远端 */
  along: number;
};

function hash(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function norm(x: number, y: number): [number, number] {
  return [x / VW, y / VH];
}

/** 从 yuri-icon 主骨架边线向外发散的细丝光轨 */
export function createSilkField(total = 320): FlowCurve[] {
  const curves: FlowCurve[] = [];
  let idx = 0;
  const perArm = Math.ceil(total / MAIN_ARMS.length);

  for (const arm of MAIN_ARMS) {
    const anchors = armAnchors(arm.d, Math.max(4, Math.floor(perArm / 6)));
    const tip = armTip(arm.d);
    anchors.push(tip);

    for (const anchor of anchors) {
      const threadsHere = anchor === tip ? 8 : 4;
      const [odx, ody] = outwardDir(anchor);
      const plx = -ody;
      const ply = odx;

      for (let j = 0; j < threadsHere; j++) {
        if (curves.length >= total) break;
        const r1 = hash(idx * 3.11);
        const r2 = hash(idx * 7.43);
        const r3 = hash(idx * 11.19);
        idx++;

        const side = (j - (threadsHere - 1) / 2) * (0.012 + r1 * 0.018);
        const ax = anchor[0] + plx * side * 40;
        const ay = anchor[1] + ply * side * 40;

        const spread = (r2 - 0.5) * 0.35;
        const dx = odx * Math.cos(spread) - ody * Math.sin(spread);
        const dy = odx * Math.sin(spread) + ody * Math.cos(spread);
        const len = (18 + r2 * 55) * (0.6 + arm.w * 0.35);

        const p0: [number, number] = [ax, ay];
        const p3: [number, number] = [ax + dx * len, ay + dy * len];
        const p1: [number, number] = [
          ax + dx * len * 0.33 + plx * side * 12,
          ay + dy * len * 0.33 + ply * side * 12,
        ];
        const p2: [number, number] = [
          ax + dx * len * 0.68 + plx * side * 6,
          ay + dy * len * 0.68 + ply * side * 6,
        ];

        curves.push({
          p0,
          p1,
          p2,
          p3,
          phase: r1 * Math.PI * 2,
          opacity: (0.04 + r2 * 0.16) * arm.o * (0.5 + r3 * 0.5),
          speed: 0.02 + r3 * 0.04,
          along: j / threadsHere,
        });
      }
    }
  }

  return curves.slice(0, total);
}

export function evalBezier(c: FlowCurve, t: number): [number, number] {
  const u = 1 - t;
  const [x0, y0] = c.p0;
  const [x1, y1] = c.p1;
  const [x2, y2] = c.p2;
  const [x3, y3] = c.p3;
  return [
    u ** 3 * x0 + 3 * u ** 2 * t * x1 + 3 * u * t ** 2 * x2 + t ** 3 * x3,
    u ** 3 * y0 + 3 * u ** 2 * t * y1 + 3 * u * t ** 2 * y2 + t ** 3 * y3,
  ];
}

export function evalBezierTangent(c: FlowCurve, t: number): [number, number] {
  const u = 1 - t;
  const [x0, y0] = c.p0;
  const [x1, y1] = c.p1;
  const [x2, y2] = c.p2;
  const [x3, y3] = c.p3;
  const x = 3 * u ** 2 * (x1 - x0) + 6 * u * t * (x2 - x1) + 3 * t ** 2 * (x3 - x2);
  const y = 3 * u ** 2 * (y1 - y0) + 6 * u * t * (y2 - y1) + 3 * t ** 2 * (y3 - y2);
  const len = Math.hypot(x, y) || 1;
  return [x / len, y / len];
}

export function silkFade(t: number): number {
  return Math.max(0, 1 - t * 0.92);
}

export function sampleField(
  c: FlowCurve,
  t: number,
  time: number,
): { x: number; y: number; vx: number; vy: number } {
  const [x, y] = evalBezier(c, t);
  const [tx, ty] = evalBezierTangent(c, t);
  const wobble = Math.sin(time * 0.45 + c.phase) * 0.35;
  return {
    x: x + -ty * wobble,
    y: y + tx * wobble,
    vx: tx * c.speed,
    vy: ty * c.speed,
  };
}

export { STAR_CORE, norm };
