import {
  HERO_SIGNAL_STROKES,
  HERO_SIGNAL_VIEWBOX,
} from "@/components/ui/hero-signal-paths";

interface HeroLogoProps {
  className?: string;
}

/**
 * Hero 品牌符号 — 矢量 SVG（由 signal/single.png 骨架提取）
 * 源文件：public/hero-signal.svg · npm run generate:signal-logo
 */
export function HeroLogo({ className = "" }: HeroLogoProps) {
  return (
    <div
      className={`relative flex items-center justify-center lg:justify-end ${className}`}
      aria-hidden
    >
      <svg
        viewBox={HERO_SIGNAL_VIEWBOX}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
        preserveAspectRatio="xMidYMid meet"
        shapeRendering="geometricPrecision"
      >
        {/* Accent 光晕层 — 模拟 signal 图的暖金辉光 */}
        <g
          stroke="var(--yuri-accent)"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {HERO_SIGNAL_STROKES.map((s, i) => (
            <path
              key={`glow-${i}`}
              d={s.d}
              strokeWidth={s.w * 2.8}
              strokeOpacity={s.o * 0.12}
            />
          ))}
        </g>

        {/* 主线层 */}
        <g
          stroke="var(--yuri-text-on-deep)"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {HERO_SIGNAL_STROKES.map((s, i) => (
            <path
              key={`line-${i}`}
              d={s.d}
              strokeWidth={s.w}
              strokeOpacity={s.o}
            />
          ))}
        </g>

        {/* 高光层 — 最亮处细线 */}
        <g
          stroke="var(--yuri-surface-elevated)"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {HERO_SIGNAL_STROKES.filter((s) => s.w >= 1.0).map((s, i) => (
            <path
              key={`hi-${i}`}
              d={s.d}
              strokeWidth={s.w * 0.35}
              strokeOpacity={s.o * 0.55}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
