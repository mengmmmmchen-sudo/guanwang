"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface HeroVisualAreaProps {
  children: ReactNode;
  className?: string;
}

/** Hero 右侧视觉：轻微鼠标视差 + 呼吸浮动（仅对可见实例生效） */
export function HeroVisualArea({ children, className = "" }: HeroVisualAreaProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (event: MouseEvent) => {
      if (el.offsetParent === null) return;

      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty("--hero-parallax-x", `${x * 14}px`);
      el.style.setProperty("--hero-parallax-y", `${y * 10}px`);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      className={`hero-visual-drift ${className}`}
      style={
        {
          "--hero-parallax-x": "0px",
          "--hero-parallax-y": "0px",
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
