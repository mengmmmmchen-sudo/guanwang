"use client";

import { useEffect, useRef } from "react";

/** Hero 区域鼠标追光 */
export function CursorSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (event: MouseEvent) => {
      el.style.setProperty("--spot-x", `${event.clientX}px`);
      el.style.setProperty("--spot-y", `${event.clientY}px`);
      el.style.opacity = "1";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-500"
      style={
        {
          "--spot-x": "50%",
          "--spot-y": "40%",
          background:
            "radial-gradient(600px circle at var(--spot-x) var(--spot-y), rgba(184,146,90,0.07), transparent 55%)",
        } as React.CSSProperties
      }
      aria-hidden
    />
  );
}
