"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getSections } from "@/lib/copy";
import { useLocale } from "@/lib/locale";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { Reveal } from "@/components/ui/Reveal";

export function Trust() {
  const locale = useLocale();
  const { trust } = getSections(locale);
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

  const isEn = locale === "en";

  return (
    <section id="trust" className="border-t border-yuri-border bg-yuri-surface-muted py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal variant="blur">
          <SectionHeading subtitle={trust.intro.plain}>{trust.heading.plain}</SectionHeading>
        </Reveal>

        <div
          className={`mt-14 grid items-stretch md:grid-cols-3 md:grid-rows-1 ${
            isEn ? "gap-8" : "gap-6"
          }`}
        >
          {trust.pillars.map((pillar, index) => (
            <Reveal key={pillar.id} delay={index * 120} variant="up" fill>
              <article
                ref={setBarRef(index)}
                className={`group flex h-full min-h-0 flex-col rounded-2xl border border-yuri-border/80 bg-yuri-surface-elevated shadow-[var(--yuri-shadow-sm)] transition-all duration-300 hover:border-yuri-accent/35 hover:shadow-[var(--yuri-shadow-md)] ${
                  isEn ? "min-h-[280px] p-9 md:min-h-[300px] md:p-10" : "p-8"
                }`}
              >
                <div className={`h-px w-full shrink-0 overflow-hidden bg-yuri-border ${isEn ? "mb-7" : "mb-6"}`}>
                  <div
                    className="h-full bg-yuri-accent/70 transition-[width] duration-700 ease-out"
                    style={{ width: `${barWidths[index]}%` }}
                  />
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-yuri-border text-yuri-text transition-colors duration-300 group-hover:border-yuri-accent/40 group-hover:text-yuri-accent">
                  <FeatureIcon
                    name={pillar.icon as "lock" | "shield" | "layers"}
                    className="h-5 w-5"
                  />
                </div>
                <h3
                  className={`shrink-0 font-serif text-yuri-text ${
                    isEn ? "mt-7 text-xl leading-snug md:text-[1.35rem]" : "mt-6 text-xl"
                  }`}
                >
                  {pillar.title}
                </h3>
                <p
                  className={`flex-1 text-yuri-text-muted ${
                    isEn
                      ? "mt-4 text-[15px] leading-[1.72]"
                      : "mt-3 text-sm leading-relaxed"
                  }`}
                >
                  {pillar.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
