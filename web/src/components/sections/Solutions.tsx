import { sections } from "@/lib/copy";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const { solutions } = sections;

interface SolutionsProps {
  /** 二级页已用 PageHero 展示标题，避免重复 */
  showHeading?: boolean;
}

export function Solutions({ showHeading = true }: SolutionsProps) {
  return (
    <section
      id={showHeading ? "solutions" : undefined}
      className="border-t border-yuri-border bg-yuri-surface py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {showHeading && (
          <Reveal variant="blur">
            <SectionHeading>{solutions.heading.plain}</SectionHeading>
          </Reveal>
        )}

        <div
          className={`grid items-stretch gap-6 lg:grid-cols-3 lg:grid-rows-1 ${showHeading ? "mt-16" : ""}`}
        >
          {solutions.roles.map((role, index) => (
            <Reveal key={role.id} delay={index * 90} variant="up" fill>
              <article className="interactive-card group flex h-full min-h-0 flex-col rounded-2xl border border-yuri-border/70 bg-yuri-surface-elevated p-8 transition-all duration-300 hover:-translate-y-1 hover:border-yuri-accent/35 hover:shadow-[var(--yuri-shadow-md)]">
                <div className="shrink-0">
                  <span className="text-xs font-medium uppercase tracking-[0.14em] text-yuri-text-muted">
                    {role.role}
                  </span>
                  <h3 className="mt-3 font-serif text-xl leading-snug text-yuri-text">
                    {role.headline}
                  </h3>
                </div>

                <div className="mt-6 grid min-h-0 flex-1 grid-rows-2 gap-5">
                  {"before" in role && role.before && role.after && (
                    <>
                      <div className="flex min-h-0 flex-col">
                        <p className="text-xs font-medium uppercase tracking-[0.14em] text-yuri-text-muted">
                          {role.beforeLabel ?? "过去"}
                        </p>
                        <ul className="mt-2 flex-1 space-y-1.5">
                          {role.before.map((item) => (
                            <li
                              key={item}
                              className="text-sm text-yuri-text-muted line-through decoration-yuri-text-subtle/40"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex min-h-0 flex-col">
                        <p className="text-xs font-medium uppercase tracking-[0.14em] text-yuri-accent">
                          {role.afterLabel ?? "现在"}
                        </p>
                        <ul className="mt-2 flex-1 space-y-1.5">
                          {role.after.map((item) => (
                            <li key={item} className="text-sm text-yuri-text-secondary">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  )}
                </div>

                <p className="mt-auto border-t border-yuri-border/50 pt-5 text-xs text-yuri-text-muted">
                  {role.products.join(" · ")}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
