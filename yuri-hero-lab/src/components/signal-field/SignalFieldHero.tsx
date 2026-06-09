import { YURI_LOGO_PATH } from "@/lib/yuri-logo-geometry";
import {
  BUNDLE_LINES,
  CARRIERS,
  CORE_GLOW,
  FIELD_VIEW,
  HIGHLIGHT_CLIP,
  LOGO_ANCHOR,
  LOGO_SCALE,
  MAIN_LINE,
  SIGNAL_CORE,
  mainSignalD,
} from "@/components/signal-field/signal-field";

/**
 * Yuri Hero — Signal Field
 * 实验场 only · 未接入主站
 */
export function SignalFieldHero() {
  const { w, h } = FIELD_VIEW;
  const { x: cx, y: cy } = SIGNAL_CORE;
  const mainD = mainSignalD();

  return (
    <section className="signal-field relative flex min-h-screen overflow-hidden">
      {/* 第七层：背景 */}
      <div className="signal-field-bg pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative z-10 flex w-full flex-col justify-center px-8 py-20 lg:w-[42%] lg:px-14 lg:py-0">
        <p className="text-xs tracking-widest text-white/30 uppercase">Signal Field</p>
        <h1 className="mt-3 font-serif text-3xl text-white/95 lg:text-4xl">组织认知系统。</h1>
        <p className="mt-6 text-sm leading-relaxed text-white/45">
          信息流 → 收敛 → 穿透 → 释放
        </p>
      </div>

      <div className="relative z-10 flex flex-1 items-center justify-end pr-[4%]">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          style={{ height: "min(72vh, 680px)" }}
          preserveAspectRatio="xMidYMid meet"
          aria-hidden
        >
          <defs>
            <filter id="core-blur" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation={CORE_GLOW.blur} />
            </filter>
            <radialGradient
              id="core-glow-grad"
              cx={CORE_GLOW.cx}
              cy={CORE_GLOW.cy}
              r={CORE_GLOW.r}
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor={CORE_GLOW.color} stopOpacity={CORE_GLOW.opacity} />
              <stop offset="100%" stopColor={CORE_GLOW.color} stopOpacity={0} />
            </radialGradient>
            <clipPath id="logo-cross-highlight">
              <ellipse
                cx={HIGHLIGHT_CLIP.cx}
                cy={HIGHLIGHT_CLIP.cy}
                rx={HIGHLIGHT_CLIP.rx}
                ry={HIGHLIGHT_CLIP.ry}
              />
            </clipPath>
            <filter id="field-noise" x="0" y="0" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.75"
                numOctaves="4"
                stitchTiles="stitch"
                result="n"
              />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.012 0"
                in="n"
                result="o"
              />
            </filter>
          </defs>

          {/* 1% noise overlay */}
          <rect width={w} height={h} filter="url(#field-noise)" opacity={0.9} />

          {/* 第三层：Parallel Bundle — 复制主路径法向偏移 */}
          <g>
            {BUNDLE_LINES.map((line) => (
              <path
                key={line.id}
                d={line.d}
                stroke="#FFFFFF"
                strokeOpacity={line.opacity}
                strokeWidth={line.width}
                vectorEffect="nonScalingStroke"
                strokeLinecap="round"
              />
            ))}
          </g>

          {/* 第二层：主 Signal */}
          <path
            d={MAIN_LINE.d}
            stroke={MAIN_LINE.stroke}
            strokeWidth={MAIN_LINE.width}
            vectorEffect="nonScalingStroke"
            strokeLinecap="round"
          />

          {/* 第四层：交叉点能量核心（非整 Logo） */}
          <circle
            cx={CORE_GLOW.cx}
            cy={CORE_GLOW.cy}
            r={CORE_GLOW.r}
            fill="url(#core-glow-grad)"
            filter="url(#core-blur)"
          />

          {/* 第一层：Logo 静态 — 收敛节点 */}
          <g
            transform={`translate(${cx} ${cy}) scale(${LOGO_SCALE}) translate(${-LOGO_ANCHOR.x} ${-LOGO_ANCHOR.y})`}
          >
            <path d={YURI_LOGO_PATH} fill="#FFFFFF" fillRule="evenodd" opacity={0.9} />
          </g>

          {/* 第六层：Signal 穿过处的局部高光 */}
          <g clipPath="url(#logo-cross-highlight)">
            <g
              transform={`translate(${cx} ${cy}) scale(${LOGO_SCALE}) translate(${-LOGO_ANCHOR.x} ${-LOGO_ANCHOR.y})`}
            >
              <path d={YURI_LOGO_PATH} fill="#FFFFFF" fillRule="evenodd" opacity={1} />
            </g>
          </g>

          {/* 第五层：Signal Carrier — 沿主路径缓慢移动 */}
          <g className="signal-carriers">
            {CARRIERS.map((p) => (
              <circle
                key={p.id}
                r={p.r}
                fill={`rgba(255,245,220,${p.opacity})`}
              >
                <animateMotion
                  dur={`${p.duration}s`}
                  begin={`${p.delay}s`}
                  repeatCount="indefinite"
                  path={mainD}
                />
              </circle>
            ))}
          </g>
        </svg>
      </div>
    </section>
  );
}
