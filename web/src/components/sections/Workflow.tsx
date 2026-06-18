import { getSections } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { Reveal } from "@/components/ui/Reveal";

export function Workflow({ locale }: { locale: Locale }) {
  const { workflow } = getSections(locale);
  const isEn = locale === "en";

  return (
    <section id="how-it-works" className="border-t border-yuri-border bg-yuri-surface-muted py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal variant="blur">
          <SectionHeading subtitle={workflow.intro.plain}>
            {workflow.heading.plain}
          </SectionHeading>
        </Reveal>

        <ol
          className={`workflow-steps mt-16 grid items-stretch gap-8 sm:grid-cols-2 sm:grid-rows-2 ${
            isEn
              ? "lg:grid-cols-2 lg:grid-rows-2 lg:gap-8 xl:grid-cols-4 xl:grid-rows-1 xl:gap-7"
              : "lg:grid-cols-4 lg:grid-rows-1 lg:gap-6"
          }`}
        >
          {workflow.steps.map((step, index) => (
            <li key={step.id} className="h-full">
              <Reveal delay={index * 80} variant="up" fill>
                <article
                  className={`workflow-step-card group relative flex h-full min-h-0 flex-col cursor-default rounded-2xl border border-yuri-border/60 bg-yuri-surface-elevated/60 transition-all duration-300 ${
                    isEn
                      ? "min-h-[248px] p-8 md:min-h-[260px] md:p-9 xl:min-h-[280px] xl:p-8"
                      : "p-6 md:p-7"
                  }`}
                >
                  <span
                    className={`absolute text-xs font-medium tabular-nums tracking-wider text-yuri-text-subtle transition-colors duration-300 group-hover:text-yuri-accent ${
                      isEn ? "left-8 top-8" : "left-6 top-6"
                    }`}
                    aria-hidden
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-yuri-border bg-yuri-surface-elevated text-yuri-text transition-all duration-300 group-hover:scale-105 group-hover:border-yuri-accent group-hover:text-yuri-accent group-hover:shadow-[0_0_20px_rgba(184,146,90,0.2)]">
                    <FeatureIcon
                      name={step.icon as "eye" | "target" | "plane" | "database"}
                      className="h-6 w-6"
                    />
                  </div>

                  <p className="mt-6 text-center text-xs font-medium uppercase tracking-[0.16em] text-yuri-text-muted transition-colors duration-300 group-hover:text-yuri-accent">
                    {step.phase}
                  </p>
                  <h3 className="mt-1.5 text-center font-serif text-xl text-yuri-text-secondary transition-colors duration-300 group-hover:text-yuri-text">
                    {step.product}
                  </h3>
                  <p
                    className={`mt-4 flex-1 text-center text-yuri-text-muted ${
                      isEn
                        ? "px-1 text-[15px] leading-[1.72] md:px-2"
                        : "mt-3 text-sm leading-relaxed"
                    }`}
                  >
                    {step.body}
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
