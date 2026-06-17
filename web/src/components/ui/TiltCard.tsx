"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
}

/** 3D 鼠标倾斜卡片（Safari 兼容：mouse + pointer 双监听） */
export function TiltCard({ children, className = "", intensity = 10 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const setTransform = (x: number, y: number, lifted: boolean) => {
      if (!lifted) {
        el.style.transform = "";
        return;
      }
      el.style.transform = `perspective(900px) rotateX(${-y * intensity}deg) rotateY(${x * intensity}deg) translateY(-4px)`;
    };

    const position = (clientX: number, clientY: number) => {
      const rect = el.getBoundingClientRect();
      const x = (clientX - rect.left) / rect.width - 0.5;
      const y = (clientY - rect.top) / rect.height - 0.5;
      return { x, y };
    };

    const onEnter = (event: MouseEvent | PointerEvent) => {
      const { x, y } = position(event.clientX, event.clientY);
      setTransform(x, y, true);
    };

    const onMove = (event: MouseEvent | PointerEvent) => {
      const { x, y } = position(event.clientX, event.clientY);
      setTransform(x, y, true);
    };

    const onLeave = () => {
      setTransform(0, 0, false);
    };

    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [intensity]);

  return (
    <div
      ref={ref}
      className={`tilt-card transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
