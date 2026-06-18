import { getSections } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

interface SolutionsProps {
  locale: Locale;
  /** 二级页已用 PageHero 展示标题，避免重复 */
  showHeading?: boolean;
}

export function Solutions({ locale, showHeading = true }: SolutionsProps) {
  const { solutions } = getSections(locale);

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

        {/*
          lg: subgrid 让三列的标题 / Before / Now 横向对齐
          Reveal 用 display:contents 避免打断 subgrid 层级
        */}
        <div
          className={`grid items-stretch gap-6 lg:grid-cols-3 lg:grid-rows-[auto_1fr_1fr_auto] lg:gap-x-6 lg:gap-y-0 ${showHeading ? "mt-16" : ""}`}
        >
          {solutions.roles.map((role, index) => (
            <Reveal
              key={role.id}
              delay={index * 90}
              variant="up"
              className="contents [&_.reveal-inner]:contents"
            >
              <article className="interactive-card group flex h-full flex-col rounded-2xl border border-yuri-border/70 bg-yuri-surface-elevated p-8 transition-all duration-300 hover:-translate-y-1 hover:border-yuri-accent/35 hover:shadow-[var(--yuri-shadow-md)] lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:gap-5">
                <div className="shrink-0">
                  <span className="text-xs font-medium uppercase tracking-[0.14em] text-yuri-text-muted">
                    {role.role}
                  </span>
                  <h3 className="mt-3 font-serif text-xl leading-snug text-yuri-text">
                    {role.headline}
                  </h3>
                </div>

                {"before" in role && role.before && role.after && (
                  <>
                    <div className="mt-6 flex min-h-0 flex-col lg:mt-0">
                      <p className="text-xs font-medium uppercase tracking-[0.14em] text-yuri-text-muted">
                        {role.beforeLabel ?? (locale === "zh" ? "过去" : "Before")}
                      </p>
                      <ul className="mt-2 space-y-1.5 lg:flex-1">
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
                        {role.afterLabel ?? (locale === "zh" ? "现在" : "Now")}
                      </p>
                      <ul className="mt-2 space-y-1.5 lg:flex-1">
                        {role.after.map((item) => (
                          <li key={item} className="text-sm text-yuri-text-secondary">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}

                <p className="mt-auto border-t border-yuri-border/50 pt-5 text-xs text-yuri-text-muted lg:mt-0">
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
