"use client";

import { useEffect, useRef, type RefObject } from "react";
import { YuriLogoSvg } from "@/components/ui/YuriLogoSvg";
import {
  buildStreams,
  drawStreams,
  singularityAt,
  type Stream,
} from "@/components/hero-single/streams";

type HeroSingleVisualProps = {
  className?: string;
};

export function HeroSingleVisual({ className = "" }: HeroSingleVisualProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamsRef = useRef<Stream[]>([]);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number>(0);
  const wideRef = useRef(true);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const mq = window.matchMedia("(min-width: 1024px)");

    const resize = () => {
      const { width, height } = root.getBoundingClientRect();
      if (width <= 0 || height <= 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      streamsRef.current = buildStreams(width, height, wideRef.current);
    };

    const syncLayout = () => {
      wideRef.current = mq.matches;
      resize();
    };
    syncLayout();
    mq.addEventListener("change", syncLayout);

    const draw = (ts: number) => {
      if (!startRef.current) startRef.current = ts;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = canvas.width / root.getBoundingClientRect().width;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, root.getBoundingClientRect().width, root.getBoundingClientRect().height);

      drawStreams(ctx, streamsRef.current, ts - startRef.current);
      rafRef.current = requestAnimationFrame(draw);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(root);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const { width, height } = root.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawStreams(ctx, streamsRef.current, 8000);
      }
    } else {
      rafRef.current = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      mq.removeEventListener("change", syncLayout);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={`pointer-events-none absolute inset-0 ${className}`}
      aria-hidden
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* 认知奇点 — 静态 Logo */}
      <SingularityLogo rootRef={rootRef} />
    </div>
  );
}

function SingularityLogo({
  rootRef,
}: {
  rootRef: RefObject<HTMLDivElement | null>;
}) {
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const logo = logoRef.current;
    if (!root || !logo) return;

    const place = () => {
      const { width, height } = root.getBoundingClientRect();
      const wide = window.matchMedia("(min-width: 1024px)").matches;
      const core = singularityAt(width, height, wide);
      logo.style.left = `${core.x}px`;
      logo.style.top = `${core.y}px`;
    };

    place();
    const ro = new ResizeObserver(place);
    ro.observe(root);
    window.matchMedia("(min-width: 1024px)").addEventListener("change", place);
    return () => {
      ro.disconnect();
      window.matchMedia("(min-width: 1024px)").removeEventListener("change", place);
    };
  }, [rootRef]);

  return (
    <div
      ref={logoRef}
      className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
    >
      <YuriLogoSvg
        className="h-[min(22vh,11rem)] w-[min(22vh,11rem)] md:h-[min(26vh,13rem)] md:w-[min(26vh,13rem)] lg:h-[min(28vh,14.5rem)] lg:w-[min(28vh,14.5rem)]"
        color="var(--yuri-text-on-deep)"
      />
    </div>
  );
}
