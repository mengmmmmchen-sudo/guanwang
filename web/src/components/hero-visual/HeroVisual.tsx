"use client";

import { useEffect, useRef, useState } from "react";
import { HeroVisualEngine } from "@/components/hero-visual/engine";
import { StarSkeleton } from "@/components/hero-visual/StarSkeleton";

interface HeroVisualProps {
  className?: string;
}

/** 纯黑底 · yuri-icon 骨架 + 边线发散丝缕 */
export function HeroVisual({ className = "" }: HeroVisualProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef(0);
  const reducedRef = useRef(false);
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let engine: HeroVisualEngine;
    try {
      engine = new HeroVisualEngine(canvas);
    } catch (err) {
      console.error("[HeroVisual] WebGL init failed:", err);
      setWebglOk(false);
      return;
    }

    const resize = () => {
      const { width, height } = root.getBoundingClientRect();
      if (width > 0 && height > 0) engine.resize(width, height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(root);

    const t0 = performance.now();

    const tick = (now: number) => {
      const t = (now - t0) / 1000;
      const rm = reducedRef.current;
      engine.setMotion({ pulse: rm ? 1 : HeroVisualEngine.glowPulse(t) });
      engine.render(t);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      engine.dispose();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={`relative h-full w-full overflow-hidden bg-[#000000] ${className}`}
      aria-hidden
    >
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full bg-[#000000] ${webglOk ? "" : "hidden"}`}
      />
      <StarSkeleton className="pointer-events-none absolute inset-0 h-full w-full" />
    </div>
  );
}
