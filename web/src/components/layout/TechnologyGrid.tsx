import { Reveal } from "@/components/ui/Reveal";

interface TechnologySection {
  id: string;
  title: string;
  items: string[];
}

interface TechnologyGridProps {
  sections: TechnologySection[];
}

export function TechnologyGrid({ sections }: TechnologyGridProps) {
  return (
    <section className="bg-yuri-surface py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal variant="up">
          {/*
            lg: subgrid 让三列的标题行 + 三条子项在横向对齐等高
            移动端单列堆叠，保持 flex 布局
          */}
          <div className="grid gap-6 lg:grid-cols-3 lg:grid-rows-[auto_1fr_1fr_1fr] lg:gap-x-6 lg:gap-y-3">
            {sections.map((section) => (
              <article
                key={section.id}
                role="list"
                className="interactive-card group flex flex-col gap-3 rounded-2xl border border-yuri-border/70 bg-yuri-surface-elevated p-8 transition-all duration-300 hover:-translate-y-1 hover:border-yuri-accent/35 hover:shadow-[var(--yuri-shadow-md)] lg:row-span-4 lg:grid lg:grid-rows-subgrid"
              >
                <h3 className="font-serif text-xl leading-snug text-yuri-text md:text-2xl">
                  {section.title}
                </h3>

                {section.items.map((item, i) => (
                  <div
                    key={item}
                    role="listitem"
                    className="flex min-h-0 items-start gap-3 rounded-xl border border-yuri-border/60 bg-yuri-surface p-4"
                  >
                    <span
                      aria-hidden
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-yuri-accent/10 text-xs font-medium text-yuri-accent"
                    >
                      {i + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-yuri-text-secondary">{item}</p>
                  </div>
                ))}
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
