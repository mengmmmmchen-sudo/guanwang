import type { CSSProperties } from "react";
import { YURI_LOGO_PATH } from "@/lib/yuri-logo-geometry";
import {
  CORE_GLOW,
  LOGO_CORE,
  LOGO_DISPLAY_SCALE,
  mainSignalPath,
  SIGNAL_CORE,
  SIGNAL_LINES,
  SIGNAL_PARTICLES,
  V1_VIEWBOX,
} from "@/components/hero-v1/signal-paths";

/**
 * Hero V3 — 单向 Signal
 * 左汇聚 → Logo 交叉点 → 右释放
 * 实验场 only · Logo 不动
 */
export function HeroV1() {
  const { w, h } = V1_VIEWBOX;
  const { x: cx, y: cy } = SIGNAL_CORE;
  const mainD = mainSignalPath();

  const tier3 = SIGNAL_LINES.filter((l) => l.tier === 3);
  const tier2 = SIGNAL_LINES.filter((l) => l.tier === 2);
  const tier1 = SIGNAL_LINES.filter((l) => l.tier === 1);

  return (
    <section
      className="flex min-h-screen flex-col lg:flex-row"
      style={{ backgroundColor: "#0B0B0B" }}
    >
      <div className="flex w-full flex-col justify-center px-8 py-16 lg:w-[55%] lg:px-14 lg:py-0 xl:px-20">
        <p className="mb-3 text-xs tracking-widest text-white/40 uppercase">
          Hero V3 · 单向 Signal
        </p>
        <h1 className="font-serif text-4xl leading-tight text-white md:text-5xl lg:text-[3.25rem]">
          组织认知系统。
        </h1>
        <p className="mt-8 font-serif text-xl leading-relaxed text-white/85 md:text-2xl">
          发现问题。
          <br />
          形成判断。
          <br />
          推动执行。
        </p>
        <div className="mt-12">
          <span className="inline-block rounded-md border border-white/20 px-7 py-3.5 text-sm text-white/90">
            预约演示
          </span>
        </div>
      </div>

      <div className="relative flex min-h-[420px] w-full items-center justify-center lg:w-[45%] lg:min-h-screen">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden
        >
          <defs>
            <radialGradient
              id="core-glow"
              cx={cx}
              cy={cy}
              r={CORE_GLOW.r}
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor={CORE_GLOW.color} stopOpacity={CORE_GLOW.opacity} />
              <stop offset="100%" stopColor={CORE_GLOW.color} stopOpacity={0} />
            </radialGradient>
          </defs>

          {/* 三级线：背景 → 次 → 主（单向 左→右） */}
          {[tier3, tier2, tier1].map((group, gi) => (
            <g key={gi} className="hero-v1-signals">
              {group.map((line) => (
                <path
                  key={line.id}
                  d={line.d}
                  pathLength={1000}
                  stroke="#FFFFFF"
                  strokeOpacity={line.opacity}
                  strokeWidth={line.width}
                  vectorEffect="nonScalingStroke"
                  strokeLinecap="round"
                  className="hero-v1-signal"
                  style={
                    {
                      "--dur": `${line.duration}s`,
                      animationDelay: `${line.delay}s`,
                    } as CSSProperties
                  }
                />
              ))}
            </g>
          ))}

          {/* 交叉点暖白光晕 — 非整 Logo 发光 */}
          <circle cx={cx} cy={cy} r={CORE_GLOW.r} fill="url(#core-glow)" />

          {/* 静态 Logo — 交叉点对齐 Signal Core */}
          <g
            transform={`translate(${cx} ${cy}) scale(${LOGO_DISPLAY_SCALE}) translate(${-LOGO_CORE.x} ${-LOGO_CORE.y})`}
          >
            <path d={YURI_LOGO_PATH} fill="#FFFFFF" fillRule="evenodd" />
          </g>

          {/* 粒子仅沿主 Signal */}
          <g className="hero-v1-dots">
            {SIGNAL_PARTICLES.map((p) => (
              <circle key={p.id} r={1.5} fill="rgba(247,244,238,0.38)">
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
