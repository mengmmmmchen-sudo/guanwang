import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ContentBlockProps {
  title: string;
  subtitle?: string;
  items: string[];
  index?: number;
}

function getGridClass(count: number) {
  if (count === 1) return "grid-cols-1 max-w-2xl";
  if (count === 2) return "grid-cols-1 md:grid-cols-2 md:grid-rows-1";
  if (count === 3) return "grid-cols-1 lg:grid-cols-3 lg:grid-rows-1";
  return "grid-cols-1 md:grid-cols-2";
}

export function ContentBlock({ title, subtitle, items, index = 0 }: ContentBlockProps) {
  const muted = index % 2 === 1;

  return (
    <section
      className={`py-20 md:py-24 ${muted ? "bg-yuri-surface-muted" : "bg-yuri-surface"}`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal variant="up">
          <SectionHeading subtitle={subtitle}>{title}</SectionHeading>
        </Reveal>

        <ul
          className={`mt-10 grid items-stretch gap-4 lg:gap-5 ${getGridClass(items.length)}`}
        >
          {items.map((item, i) => (
            <li key={item} className="h-full">
              <Reveal delay={i * 60} variant="up" fill>
                <div className="interactive-card flex h-full min-h-0 gap-4 rounded-2xl border border-yuri-border/70 bg-yuri-surface-elevated p-6 transition-all duration-300 hover:-translate-y-1 hover:border-yuri-accent/35 hover:shadow-[var(--yuri-shadow-md)]">
                  <span
                    aria-hidden
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-yuri-accent/10 text-xs font-medium text-yuri-accent"
                  >
                    {i + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-yuri-text-secondary md:text-base">
                    {item}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
