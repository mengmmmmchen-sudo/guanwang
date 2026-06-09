import { YURI_LOGO_PATH } from "@/lib/yuri-logo-geometry";
import {
  BUNDLE_LINES,
  CORE_GLOW,
  LOGO_ANCHOR,
  MAIN_LINE,
  SIGNAL_CORE,
  STAGE_VIEW,
} from "@/components/hero-layers/static-signal";

/** Logo 在 viewBox 内约 400 单位宽 ≈ CSS 320px */
const LOGO_SCALE = 400 / 240;

/**
 * Hero Layers — 静态阶段 2
 * ① Logo  ② 主 Signal  ③ 束流  ④ envelope  ⑤ 交叉点光晕
 * 无动画 · 无粒子 · 未接入主站
 */
export function HeroLayersStatic() {
  const { w, h } = STAGE_VIEW;
  const { x: cx, y: cy } = SIGNAL_CORE;

  return (
    <section
      className="relative flex min-h-screen"
      style={{ backgroundColor: "#0B0B0B" }}
    >
      <div className="flex w-full flex-col justify-center px-8 py-16 lg:w-[45%] lg:px-14 lg:py-0">
        <p className="text-xs tracking-widest text-white/35 uppercase">
          Layers · 静态阶段 2
        </p>
        <h1 className="mt-3 font-serif text-3xl text-white lg:text-4xl">
          组织认知系统。
        </h1>
        <p className="mt-6 text-sm leading-relaxed text-white/50">
          输入 → 压缩 → 推理 → 输出
          <br />
          无动画 · 无粒子
        </p>
      </div>

      {/* 右侧视觉 — Logo 居中偏右 · 320×65vh 约束 */}
      <div className="relative flex flex-1 items-center justify-end pr-[6%]">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          style={{ height: "65vh", maxHeight: "720px" }}
          preserveAspectRatio="xMidYMid meet"
          aria-hidden
        >
          <defs>
            <radialGradient
              id="layer-core-glow"
              cx={CORE_GLOW.cx}
              cy={CORE_GLOW.cy}
              r={CORE_GLOW.r}
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor={CORE_GLOW.color} stopOpacity={CORE_GLOW.opacity} />
              <stop offset="100%" stopColor={CORE_GLOW.color} stopOpacity={0} />
            </radialGradient>
          </defs>

          {/* 束流 — 复制主路径法向偏移 */}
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

          {/* 主 Signal — 贯穿 Hero · 过交叉点 */}
          <path
            d={MAIN_LINE.d}
            stroke={MAIN_LINE.stroke}
            strokeWidth={MAIN_LINE.width}
            vectorEffect="nonScalingStroke"
            strokeLinecap="round"
          />

          {/* 交叉点暖白光晕 */}
          <circle
            cx={CORE_GLOW.cx}
            cy={CORE_GLOW.cy}
            r={CORE_GLOW.r}
            fill="url(#layer-core-glow)"
          />

          {/* Logo — 白 · 细线 · 交叉点对齐 Signal Core */}
          <g
            transform={`translate(${cx} ${cy}) scale(${LOGO_SCALE}) translate(${-LOGO_ANCHOR.x} ${-LOGO_ANCHOR.y})`}
          >
            <path
              d={YURI_LOGO_PATH}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth={1.5}
              strokeLinejoin="round"
              strokeLinecap="round"
              vectorEffect="nonScalingStroke"
            />
          </g>
        </svg>
      </div>
    </section>
  );
}
