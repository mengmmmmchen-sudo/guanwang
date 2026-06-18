import { getSections } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { Reveal } from "@/components/ui/Reveal";
import { LocalizedLink } from "@/components/ui/LocalizedLink";
import { TiltCard } from "@/components/ui/TiltCard";

export function Products({ locale }: { locale: Locale }) {
  const { products } = getSections(locale);

  return (
    <section id="products" className="border-t border-yuri-border bg-yuri-surface py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal variant="right">
          <SectionHeading subtitle={products.intro.plain}>
            {products.heading.plain}
          </SectionHeading>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-5 md:grid-cols-2">
          {products.items.map((item, index) => (
            <Reveal
              key={item.id}
              delay={index * 90}
              variant={index % 2 === 0 ? "left" : "right"}
              fill
            >
              <TiltCard intensity={12} className="h-full">
                <article className="interactive-card group flex h-full min-h-0 flex-col rounded-2xl border border-yuri-border/80 bg-yuri-surface-elevated p-8 shadow-[var(--yuri-shadow-sm)] transition-all duration-300 hover:border-yuri-accent/35 hover:shadow-[var(--yuri-shadow-md)]">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-yuri-border text-yuri-text transition-all duration-300 group-hover:border-yuri-accent group-hover:text-yuri-accent group-hover:shadow-[0_0_20px_rgba(184,146,90,0.2)]">
                    <FeatureIcon
                      name={item.icon as "target" | "star" | "users" | "database"}
                      className="h-5 w-5 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110"
                    />
                  </div>

                  <h3 className="mt-6 shrink-0 font-serif text-2xl text-yuri-text">{item.name}</h3>
                  <p className="mt-1 shrink-0 text-sm font-medium text-yuri-text-secondary">{item.tagline}</p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-yuri-text-muted">
                    {item.positioning}
                  </p>

                  <LocalizedLink
                    locale={locale}
                    href={item.cta.href}
                    className="mt-6 inline-flex shrink-0 items-center gap-1 text-sm font-medium text-yuri-accent transition-all duration-300 hover:gap-2.5 hover:text-yuri-accent-hover"
                  >
                    {item.cta.label}
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </LocalizedLink>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
