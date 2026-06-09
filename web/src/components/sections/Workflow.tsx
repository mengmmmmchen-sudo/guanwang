"use client";

import { useState } from "react";
import { sections } from "@/lib/copy";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { Reveal } from "@/components/ui/Reveal";

const { workflow } = sections;

export function Workflow() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="how-it-works" className="border-t border-yuri-border bg-yuri-surface-muted py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal variant="blur">
          <SectionHeading subtitle={workflow.intro.plain}>
            {workflow.heading.plain}
          </SectionHeading>
        </Reveal>

        <div className="relative mt-16">
          {/* 闭环连线：四步始终连通，表示完整流程 */}
          <div
            className="pointer-events-none absolute left-[8%] right-[8%] top-8 hidden h-px lg:block"
            aria-hidden
          >
            <div className="absolute inset-0 bg-yuri-border" />
            <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-yuri-accent/30 via-yuri-accent/60 to-yuri-accent/30" />
          </div>

          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {workflow.steps.map((step, index) => {
              const focused = hoveredIndex === index;
              const dimmed = hoveredIndex !== null && !focused;

              return (
                <li key={step.id}>
                  <Reveal delay={index * 80} variant="up">
                    <article
                      className={`workflow-step-card group relative cursor-default rounded-2xl border p-6 transition-all duration-300 md:p-7 ${
                        focused
                          ? "border-yuri-accent/50 bg-yuri-surface-elevated shadow-[0_8px_32px_rgba(184,146,90,0.12)]"
                          : dimmed
                            ? "border-yuri-border/40 bg-yuri-surface-elevated/30 opacity-70"
                            : "border-yuri-border/60 bg-yuri-surface-elevated/60"
                      }`}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      onFocus={() => setHoveredIndex(index)}
                      onBlur={() => setHoveredIndex(null)}
                      tabIndex={0}
                    >
                      <div
                        className={`relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-full border bg-yuri-surface-elevated transition-all duration-300 ${
                          focused
                            ? "scale-105 border-yuri-accent text-yuri-accent shadow-[0_0_20px_rgba(184,146,90,0.2)]"
                            : "border-yuri-border text-yuri-text group-hover:border-yuri-accent/40 group-hover:text-yuri-accent"
                        }`}
                      >
                        <FeatureIcon
                          name={step.icon as "eye" | "target" | "plane" | "database"}
                          className="h-6 w-6"
                        />
                      </div>

                      <p
                        className={`mt-6 text-center text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${
                          focused ? "text-yuri-accent" : "text-yuri-text-muted"
                        }`}
                      >
                        {step.phase}
                      </p>
                      <h3
                        className={`mt-1 text-center font-serif text-xl transition-colors duration-300 ${
                          focused ? "text-yuri-text" : "text-yuri-text-secondary"
                        }`}
                      >
                        {step.product}
                      </h3>
                      <p className="mt-3 text-center text-sm leading-relaxed text-yuri-text-muted">
                        {step.body}
                      </p>

                      {index < workflow.steps.length - 1 && (
                        <span
                          className={`pointer-events-none absolute -right-3 top-[4.5rem] hidden transition-colors duration-300 lg:inline ${
                            focused ? "text-yuri-accent" : "text-yuri-accent/35"
                          }`}
                          aria-hidden
                        >
                          →
                        </span>
                      )}
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
