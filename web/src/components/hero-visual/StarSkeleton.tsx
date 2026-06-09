import { MAIN_ARMS, STAR_CORE, STAR_VIEWBOX } from "@/components/hero-visual/star-geometry";

type StarSkeletonProps = { className?: string };

/** yuri-icon 矢量骨架 — 双层香槟金描边 · 镂空 · 交叉点光晕 */
export function StarSkeleton({ className = "" }: StarSkeletonProps) {
  const [cx, cy] = STAR_CORE;

  return (
    <svg
      viewBox={STAR_VIEWBOX}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="xMidYMid meet"
      shapeRendering="geometricPrecision"
      aria-hidden
    >
      <defs>
        <linearGradient id="gold-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fffbe6" />
          <stop offset="45%" stopColor="#f0dfa8" />
          <stop offset="100%" stopColor="#d4a96a" />
        </linearGradient>
        <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fffbe6" stopOpacity={0.95} />
          <stop offset="35%" stopColor="#d4a96a" stopOpacity={0.45} />
          <stop offset="100%" stopColor="#d4a96a" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* 交叉节点径向光晕 — 仅核心，不模糊星体 */}
      <circle cx={cx} cy={cy} r={42} fill="url(#core-glow)" />

      <g strokeLinecap="round" strokeLinejoin="round">
        {MAIN_ARMS.map((arm, i) => (
          <g key={i}>
            <path
              d={arm.d}
              stroke="url(#gold-stroke)"
              strokeWidth={arm.w * 2.4}
              strokeOpacity={0.38}
              fill="none"
            />
            <path
              d={arm.d}
              stroke="url(#gold-stroke)"
              strokeWidth={arm.w * 0.85}
              strokeOpacity={0.92}
              fill="none"
            />
          </g>
        ))}
      </g>

      <circle cx={cx} cy={cy} r={3.5} fill="#fffbe6" fillOpacity={0.95} />
      <circle cx={cx} cy={cy} r={1.2} fill="#fffbe6" fillOpacity={0.95} />
    </svg>
  );
}
