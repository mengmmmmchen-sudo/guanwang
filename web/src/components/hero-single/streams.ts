export type Point = { x: number; y: number };

export type Stream = {
  side: "left" | "right";
  p0: Point;
  p1: Point;
  p2: Point;
  p3: Point;
  durationMs: number;
  phase: number;
  opacity: number;
  tail: number;
};

const MIN_CYCLE_S = 12;
const MAX_CYCLE_S = 18;

function hash(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export function cubicAt(
  p0: Point,
  p1: Point,
  p2: Point,
  p3: Point,
  t: number,
): Point {
  const u = 1 - t;
  return {
    x:
      u ** 3 * p0.x +
      3 * u ** 2 * t * p1.x +
      3 * u * t ** 2 * p2.x +
      t ** 3 * p3.x,
    y:
      u ** 3 * p0.y +
      3 * u ** 2 * t * p1.y +
      3 * u * t ** 2 * p2.y +
      t ** 3 * p3.y,
  };
}

/** 奇点坐标 — 桌面偏右视觉区，移动端正中偏右 */
export function singularityAt(
  w: number,
  h: number,
  wide: boolean,
): Point {
  return {
    x: w * (wide ? 0.72 : 0.58),
    y: h * (wide ? 0.5 : 0.54),
  };
}

export function buildStreams(
  w: number,
  h: number,
  wide: boolean,
  countPerSide = 52,
): Stream[] {
  const core = singularityAt(w, h, wide);
  const streams: Stream[] = [];

  for (let sideIdx = 0; sideIdx < 2; sideIdx++) {
    const side: Stream["side"] = sideIdx === 0 ? "left" : "right";
    for (let i = 0; i < countPerSide; i++) {
      const seed = sideIdx * 1000 + i;
      const hr = hash(seed);
      const hr2 = hash(seed * 1.7);
      const hr3 = hash(seed * 2.3);

      const y0 = h * (0.12 + hr * 0.76);
      const spread = (hr2 - 0.5) * Math.min(w, h) * 0.07;
      const end: Point = { x: core.x + spread, y: core.y + (hr3 - 0.5) * 28 };

      const p0: Point =
        side === "left"
          ? { x: -w * 0.02, y: y0 }
          : { x: w * 1.02, y: y0 };

      const bend = (hr2 - 0.5) * h * 0.12;
      const p1: Point =
        side === "left"
          ? { x: w * (0.18 + hr * 0.12), y: y0 + bend }
          : { x: w * (0.82 - hr * 0.12), y: y0 + bend };

      const p2: Point =
        side === "left"
          ? { x: core.x - w * (0.08 + hr3 * 0.06), y: end.y + bend * 0.35 }
          : { x: core.x + w * (0.08 + hr3 * 0.06), y: end.y + bend * 0.35 };

      streams.push({
        side,
        p0,
        p1,
        p2,
        p3: end,
        durationMs: (MIN_CYCLE_S + hash(seed * 5.1) * (MAX_CYCLE_S - MIN_CYCLE_S)) * 1000,
        phase: hash(seed * 9.3),
        opacity: 0.05 + hash(seed * 3.7) * 0.1,
        tail: 0.12 + hash(seed * 4.1) * 0.1,
      });
    }
  }

  return streams;
}

/** 沿贝塞尔绘制 [t0, t1] 段 — 分段折线逼近 */
export function strokeBezierSegment(
  ctx: CanvasRenderingContext2D,
  s: Stream,
  t0: number,
  t1: number,
  steps = 14,
) {
  if (t1 <= t0) return;
  const { p0, p1, p2, p3 } = s;
  ctx.beginPath();
  const a = cubicAt(p0, p1, p2, p3, t0);
  ctx.moveTo(a.x, a.y);
  for (let i = 1; i <= steps; i++) {
    const t = t0 + ((t1 - t0) * i) / steps;
    const p = cubicAt(p0, p1, p2, p3, t);
    ctx.lineTo(p.x, p.y);
  }
  ctx.stroke();
}

export function drawStreams(
  ctx: CanvasRenderingContext2D,
  streams: Stream[],
  nowMs: number,
) {
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = 1;

  for (const s of streams) {
    const progress = (nowMs / s.durationMs + s.phase) % 1;
    const head = progress;
    const tail = Math.max(0, head - s.tail);

    ctx.strokeStyle = `rgba(232, 228, 220, ${s.opacity.toFixed(3)})`;
    strokeBezierSegment(ctx, s, tail, head);
  }
}
