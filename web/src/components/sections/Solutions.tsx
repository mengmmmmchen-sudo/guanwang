import Link from "next/link";
import { sections } from "@/lib/copy";
import { SectionHeading } from "@/components/ui/SectionHeading";

const { solutions } = sections;

export function Solutions() {
  return (
    <section id="solutions" className="bg-yuri-cream py-24 md:py-32 border-t border-yuri-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading>{solutions.heading.plain}</SectionHeading>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {solutions.roles.map((role) => (
            <article
              key={role.id}
              className="border border-yuri-border bg-yuri-surface-elevated/60 p-8"
            >
              <span className="text-xs font-medium uppercase tracking-wider text-yuri-muted">
                {role.role}
              </span>
              <h3 className="mt-3 font-serif text-xl text-yuri-ink">{role.headline}</h3>

              {"before" in role && role.before && role.after && (
                <div className="mt-6 grid gap-5">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-yuri-muted">
                      {role.beforeLabel ?? "过去"}
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {role.before.map((item) => (
                        <li
                          key={item}
                          className="text-sm text-yuri-muted/80 line-through decoration-yuri-muted/30"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-yuri-ink">
                      {role.afterLabel ?? "现在"}
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {role.after.map((item) => (
                        <li key={item} className="text-sm text-yuri-ink">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {"comparisons" in role && role.comparisons && (
                <ul className="mt-6 space-y-3">
                  {role.comparisons.slice(0, 3).map((row) => (
                    <li key={row.traditional} className="text-sm">
                      <span className="block text-yuri-muted/70 line-through decoration-yuri-muted/30">
                        {row.traditional}
                      </span>
                      <span className="mt-0.5 block text-yuri-ink">{row.yuri}</span>
                    </li>
                  ))}
                </ul>
              )}

              {"bullets" in role && role.bullets && (
                <ul className="mt-6 space-y-2">
                  {role.bullets.map((bullet) => (
                    <li key={bullet} className="text-sm text-yuri-muted leading-relaxed">
                      · {bullet}
                    </li>
                  ))}
                </ul>
              )}

              <p className="mt-6 text-xs text-yuri-muted">
                {role.products.join(" · ")}
              </p>

              <Link
                href={role.cta.href}
                className="mt-4 inline-block text-sm font-medium text-yuri-accent transition-colors hover:text-yuri-accent-hover"
              >
                {role.cta.label} →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
