import { getSections } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";

export function Positioning({ locale }: { locale: Locale }) {
  const { positioning } = getSections(locale);

  return (
    <section id="what-is-yuri" className="border-t border-yuri-border bg-yuri-surface py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal variant="left">
          <SectionHeading subtitle={positioning.intro.plain}>
            {positioning.heading.plain}
          </SectionHeading>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-5 md:grid-cols-3 md:grid-rows-1">
          {positioning.pillars.map((pillar, index) => (
            <Reveal key={pillar.id} delay={index * 100} variant="scale" fill>
              <TiltCard className="h-full">
                <article className="interactive-card group flex h-full min-h-0 flex-col rounded-2xl border border-yuri-border/80 bg-yuri-surface-elevated p-8 shadow-[var(--yuri-shadow-sm)] transition-all duration-300 hover:border-yuri-accent/35 hover:shadow-[var(--yuri-shadow-md)]">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-yuri-border text-yuri-text transition-all duration-300 group-hover:border-yuri-accent/40">
                    <FeatureIcon
                      name={pillar.icon as "eye" | "target" | "users"}
                      className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <h3 className="mt-6 shrink-0 font-serif text-2xl text-yuri-text">{pillar.label}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-yuri-text-muted">
                    {pillar.description}
                  </p>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
