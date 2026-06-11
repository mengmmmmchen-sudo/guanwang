"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { sections } from "@/lib/copy";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { Reveal } from "@/components/ui/Reveal";

const { trust } = sections;

export function Trust() {
  const [barWidths, setBarWidths] = useState<number[]>(() =>
    trust.pillars.map(() => 0),
  );
  const observersRef = useRef<(IntersectionObserver | null)[]>([]);

  const setBarRef = useCallback((index: number) => {
    return (el: HTMLElement | null) => {
      observersRef.current[index]?.disconnect();
      observersRef.current[index] = null;

      if (!el) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setBarWidths((prev) => {
          if (prev[index] === 100) return prev;
          const next = [...prev];
          next[index] = 100;
          return next;
        });
        return;
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setBarWidths((prev) => {
              if (prev[index] === 100) return prev;
              const next = [...prev];
              next[index] = 100;
              return next;
            });
            observer.disconnect();
            observersRef.current[index] = null;
          }
        },
        { threshold: 0.35 },
      );

      observer.observe(el);
      observersRef.current[index] = observer;
    };
  }, []);

  useEffect(() => {
    const observers = observersRef.current;
    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, []);

  return (
    <section id="trust" className="border-t border-yuri-border bg-yuri-surface-muted py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal variant="blur">
          <SectionHeading subtitle={trust.intro.plain}>{trust.heading.plain}</SectionHeading>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {trust.pillars.map((pillar, index) => (
            <Reveal key={pillar.id} delay={index * 120} variant="up">
              <article
                ref={setBarRef(index)}
                className="group rounded-2xl border border-yuri-border/80 bg-yuri-surface-elevated p-8 shadow-[var(--yuri-shadow-sm)] transition-all duration-300 hover:border-yuri-accent/35 hover:shadow-[var(--yuri-shadow-md)]"
              >
                <div className="mb-6 h-px w-full overflow-hidden bg-yuri-border">
                  <div
                    className="h-full bg-yuri-accent/70 transition-[width] duration-700 ease-out"
                    style={{ width: `${barWidths[index]}%` }}
                  />
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-yuri-border text-yuri-text transition-colors duration-300 group-hover:border-yuri-accent/40 group-hover:text-yuri-accent">
                  <FeatureIcon
                    name={pillar.icon as "lock" | "shield" | "layers"}
                    className="h-5 w-5"
                  />
                </div>
                <h3 className="mt-6 font-serif text-xl text-yuri-text">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-yuri-text-muted">{pillar.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
