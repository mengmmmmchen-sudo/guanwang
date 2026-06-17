import { Reveal } from "@/components/ui/Reveal";

interface TechnologySection {
  id: string;
  title: string;
  items: string[];
}

interface TechnologyGridProps {
  sections: TechnologySection[];
}

const cardClassName =
  "interactive-card group flex h-full min-h-0 flex-col rounded-2xl border border-yuri-border/70 bg-yuri-surface-elevated p-8 transition-all duration-300 hover:-translate-y-1 hover:border-yuri-accent/35 hover:shadow-[var(--yuri-shadow-md)]";

export function TechnologyGrid({ sections }: TechnologyGridProps) {
  return (
    <section className="bg-yuri-surface py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-stretch gap-6 lg:grid-cols-3 lg:grid-rows-1">
          {sections.map((section, index) => (
            <Reveal key={section.id} delay={index * 90} variant="up" fill>
              <article className={cardClassName}>
                <h3 className="shrink-0 font-serif text-xl text-yuri-text md:text-2xl">
                  {section.title}
                </h3>

                <ul className="mt-6 grid min-h-0 flex-1 grid-rows-3 gap-3">
                  {section.items.map((item, i) => (
                    <li
                      key={item}
                      className="flex h-full min-h-0 gap-3 rounded-xl border border-yuri-border/60 bg-yuri-surface p-4"
                    >
                      <span
                        aria-hidden
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-yuri-accent/10 text-xs font-medium text-yuri-accent"
                      >
                        {i + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-yuri-text-secondary">{item}</p>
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
