import { getSections } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RichText } from "@/components/ui/RichText";
import { Reveal } from "@/components/ui/Reveal";

interface CooperationProps {
  locale: Locale;
  showHeading?: boolean;
}

export function Cooperation({ locale, showHeading = true }: CooperationProps) {
  const { cooperation } = getSections(locale);
  const mainPhases = cooperation.phases.filter((p) => !p.page);

  return (
    <section
      id={showHeading ? "cooperation" : undefined}
      className="border-t border-yuri-border bg-yuri-surface-muted py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {showHeading && (
          <Reveal variant="blur">
            <SectionHeading
              subtitle={
                <RichText segments={cooperation.intro.segments} plain={cooperation.intro.plain} />
              }
            >
              {cooperation.heading.plain}
            </SectionHeading>
          </Reveal>
        )}

        <div
          className={`grid items-stretch gap-8 lg:grid-cols-2 lg:grid-rows-1 ${showHeading ? "mt-16" : ""}`}
        >
          {mainPhases.map((phase, index) => (
            <Reveal key={phase.id} delay={index * 100} variant="up" fill>
              <article className="interactive-card group flex h-full min-h-0 flex-col rounded-2xl border border-yuri-border/70 bg-yuri-surface-elevated p-8 transition-all duration-300 hover:-translate-y-1 hover:border-yuri-accent/35 hover:shadow-[var(--yuri-shadow-md)] md:p-10">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-yuri-accent/40 bg-yuri-surface font-serif text-lg text-yuri-accent">
                  {phase.phase}
                </div>
                <p className="mt-6 shrink-0 text-xs font-medium uppercase tracking-[0.14em] text-yuri-text-muted">
                  {phase.duration}
                </p>
                <h3 className="mt-2 shrink-0 font-serif text-2xl text-yuri-text">{phase.title}</h3>

                {phase.highlight && (
                  <p className="mt-4 shrink-0 text-sm font-medium leading-relaxed text-yuri-text-secondary">
                    {phase.highlight}
                  </p>
                )}

                <ul className="mt-5 flex-1 space-y-2.5">
                  {phase.deliverables.map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-yuri-text-muted">
                      · {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
