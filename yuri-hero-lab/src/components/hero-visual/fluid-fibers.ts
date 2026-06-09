import {
  CHAMPAGNE,
  CHAMPAGNE_BRIGHT,
  CHAMPAGNE_DIM,
  CHAMPAGNE_LIGHT,
  INNER_CURVES,
  cubicAt,
  flowDirection,
  outerNormal,
  sampleCubic,
  spinePointAt,
  type InnerCurveSegment,
} from "@/lib/star-skeleton";

export type HairStrand = {
  p0: [number, number];
  p1: [number, number];
  p2: [number, number];
  p3: [number, number];
  w0: number;
  w1: number;
  glow: number;
};

export type Stardust = {
  x: number;
  y: number;
  r: number;
  opacity: number;
};

const W1 = 0.1;

function hash(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/** 沿整条内弧均匀取根，根部紧密贴弧 */
function buildBundleFromCurve(seg: InnerCurveSegment, seed: number): HairStrand[] {
  const spine = sampleCubic(seg.start, seg.cp1, seg.cp2, seg.end, 56);
  const strands: HairStrand[] = [];
  const n = seg.strandCount;

  for (let s = 0; s < n; s++) {
    const u = Math.min(0.995, (s + hash(seed + s * 17) * 0.12) / (n - 1));
    const pt = spinePointAt(spine, u);
    const fan01 = s / (n - 1) - 0.5;
    const [dx, dy] = flowDirection(pt, seg.flowMode, fan01);
    const [nx, ny] = outerNormal(pt, seg.flowMode);

    const len = seg.maxLen * (0.5 + hash(s * 19 + seed) * 0.35);
    const w0 = 0.45 + hash(s * 31 + seed) * 0.15;
    const rootSpread = 0.08 + hash(s * 7 + seed) * 0.06;

    const p0: [number, number] = [
      pt.x + nx * rootSpread,
      pt.y + ny * rootSpread,
    ];
    const p3: [number, number] = [p0[0] + dx * len, p0[1] + dy * len];
    const p1: [number, number] = [
      p0[0] + dx * len * 0.25 + pt.tx * 2,
      p0[1] + dy * len * 0.25 + pt.ty * 2,
    ];
    const p2: [number, number] = [
      p0[0] + dx * len * 0.65 + nx * fan01 * 6,
      p0[1] + dy * len * 0.65 + ny * fan01 * 6,
    ];

    strands.push({
      p0,
      p1,
      p2,
      p3,
      w0,
      w1: W1,
      glow: 0.2 + (1 - u) * 0.45,
    });
  }

  return strands;
}

function buildDustOnStrands(strands: HairStrand[], seed: number): Stardust[] {
  const dust: Stardust[] = [];
  for (let i = 0; i < strands.length; i++) {
    if (hash(i * 19 + seed) > 0.55) continue;
    const st = strands[i]!;
    const t = hash(i * 23 + seed);
    const [x, y] = cubicAt(st.p0, st.p1, st.p2, st.p3, t);
    dust.push({
      x,
      y,
      r: 0.5 + (1 - t) * 2.2,
      opacity: (1 - t * 0.9) * (0.25 + hash(i * 11) * 0.45),
    });
  }
  return dust;
}

export function buildAllHairAndDust(): {
  strands: HairStrand[];
  dust: Stardust[];
} {
  const strands: HairStrand[] = [];
  const dust: Stardust[] = [];

  INNER_CURVES.forEach((seg, i) => {
    const bundle = buildBundleFromCurve(seg, i * 97 + 11);
    strands.push(...bundle);
    dust.push(...buildDustOnStrands(bundle, i * 131 + 5));
  });

  return { strands, dust };
}

export { CHAMPAGNE, CHAMPAGNE_BRIGHT, CHAMPAGNE_DIM, CHAMPAGNE_LIGHT };
