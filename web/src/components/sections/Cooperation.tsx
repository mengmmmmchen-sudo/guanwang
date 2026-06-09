import { sections } from "@/lib/copy";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RichText } from "@/components/ui/RichText";
import { Button } from "@/components/ui/Button";

const { cooperation } = sections;

export function Cooperation() {
  const mainPhases = cooperation.phases.filter((p) => !p.page);

  return (
    <section id="cooperation" className="bg-yuri-cream py-24 md:py-32 border-t border-yuri-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          subtitle={
            <RichText
              segments={cooperation.intro.segments}
              plain={cooperation.intro.plain}
            />
          }
        >
          {cooperation.heading.plain}
        </SectionHeading>

        <div className="mt-16 relative">
          <div className="absolute top-8 left-0 right-0 hidden h-px bg-yuri-border lg:block" />

          <div className="grid gap-12 lg:grid-cols-2">
            {mainPhases.map((phase) => (
              <article key={phase.id} className="relative">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-yuri-ink bg-yuri-cream font-serif text-xl text-yuri-ink">
                  {phase.phase}
                </div>
                <p className="mt-6 text-xs uppercase tracking-wider text-yuri-muted">
                  {phase.duration}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-yuri-ink">{phase.title}</h3>

                {phase.highlight && (
                  <p className="mt-4 text-sm font-medium text-yuri-ink leading-relaxed">
                    {phase.highlight}
                  </p>
                )}

                <ul className="mt-4 space-y-2">
                  {phase.deliverables.slice(0, 3).map((item) => (
                    <li key={item} className="text-sm text-yuri-muted leading-relaxed">
                      · {item}
                    </li>
                  ))}
                </ul>

                {phase.cta && (
                  <Button href={phase.cta.href} variant="ghost" className="mt-6 !text-yuri-ink">
                    {phase.cta.label}
                  </Button>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
