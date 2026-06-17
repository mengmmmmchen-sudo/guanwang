"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

type RevealVariant = "up" | "left" | "right" | "scale" | "blur";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** 在 grid/flex 等高布局中传递 h-full 到内层 */
  fill?: boolean;
  variant?: RevealVariant;
}

function isInViewport(el: Element, rootMarginBottom = "5%") {
  const rect = el.getBoundingClientRect();
  const margin = (window.innerHeight * parseFloat(rootMarginBottom)) / 100;
  return rect.top <= window.innerHeight - margin && rect.bottom >= 0;
}

function showElement(el: HTMLElement) {
  el.classList.add("reveal-visible");
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  fill = false,
  variant = "up",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showElement(el);
      visibleRef.current = true;
      return;
    }

    const reveal = () => {
      if (visibleRef.current) return;
      visibleRef.current = true;
      showElement(el);
    };

    if (isInViewport(el)) {
      reveal();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          reveal();
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -5% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fillClass = fill ? "h-full min-h-0 flex flex-col" : "";

  return (
    <div
      ref={ref}
      className={`reveal reveal-${variant} ${fillClass} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* 动画 transform 只加在内层，避免 Safari 阻断子元素 :hover */}
      <div className={`reveal-inner ${fill ? "h-full min-h-0 flex flex-1 flex-col" : ""}`}>
        {children}
      </div>
    </div>
  );
}
