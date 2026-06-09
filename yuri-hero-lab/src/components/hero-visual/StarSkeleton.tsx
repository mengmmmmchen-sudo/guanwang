import {
  CHAMPAGNE,
  CHAMPAGNE_BRIGHT,
  CHAMPAGNE_DIM,
  JUNCTIONS,
  STAR_CORE,
  YURI_LOGO_PATH_MODIFIED,
  YURI_LOGO_VIEWBOX,
} from "@/lib/star-skeleton";

type StarSkeletonProps = { className?: string };

export function StarSkeleton({ className = "" }: StarSkeletonProps) {
  const [cx, cy] = STAR_CORE;

  return (
    <svg
      viewBox={YURI_LOGO_VIEWBOX}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="xMidYMid meet"
      shapeRendering="geometricPrecision"
      aria-hidden
    >
      <defs>
        <linearGradient
          id="logo-gold-fill"
          x1="60"
          y1="20"
          x2="180"
          y2="220"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor={CHAMPAGNE_BRIGHT} />
          <stop offset="45%" stopColor={CHAMPAGNE} />
          <stop offset="100%" stopColor={CHAMPAGNE_DIM} />
        </linearGradient>
        <filter id="logo-soft" x="-8%" y="-8%" width="116%" height="116%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.35" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        {JUNCTIONS.map((j, i) => (
          <radialGradient
            key={i}
            id={`jx-${i}`}
            cx={j.p[0]}
            cy={j.p[1]}
            r={j.glowR}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={CHAMPAGNE_BRIGHT} stopOpacity={0.45 * j.intensity} />
            <stop offset="100%" stopColor={CHAMPAGNE} stopOpacity={0} />
          </radialGradient>
        ))}
      </defs>

      {/* 双线之间填色 — evenodd 与 yuri-logo.svg 同构，非镂空描边 */}
      <path
        d={YURI_LOGO_PATH_MODIFIED}
        fill="url(#logo-gold-fill)"
        fillRule="evenodd"
        filter="url(#logo-soft)"
      />

      <g style={{ mixBlendMode: "plus-lighter" }} opacity={0.42}>
        {JUNCTIONS.map((j, i) => (
          <circle key={i} cx={j.p[0]} cy={j.p[1]} r={j.glowR} fill={`url(#jx-${i})`} />
        ))}
      </g>

      <circle cx={cx} cy={cy} r={0.55} fill={CHAMPAGNE_BRIGHT} opacity={0.7} />
    </svg>
  );
}
