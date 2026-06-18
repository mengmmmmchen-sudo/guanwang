import { getUi } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { Reveal } from "@/components/ui/Reveal";
import { LocalizedLink } from "@/components/ui/LocalizedLink";

export interface RelatedLink {
  label: string;
  href: string;
  description?: string;
}

interface RelatedLinksProps {
  locale: Locale;
  title: string;
  links: RelatedLink[];
}

function getGridClass(count: number) {
  if (count === 1) return "grid-cols-1 max-w-md";
  if (count === 2) return "grid-cols-1 sm:grid-cols-2 sm:grid-rows-1";
  if (count === 3) return "grid-cols-1 lg:grid-cols-3 lg:grid-rows-1";
  if (count === 4) return "grid-cols-1 sm:grid-cols-2 sm:grid-rows-2";
  return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-1";
}

export function RelatedLinks({ locale, title, links }: RelatedLinksProps) {
  const learnMore = getUi(locale).learnMore;

  return (
    <section className="border-t border-yuri-border bg-yuri-surface py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal variant="up">
          <h2 className="font-serif text-2xl text-yuri-text md:text-3xl">{title}</h2>
        </Reveal>

        <div className={`mt-8 grid items-stretch gap-4 ${getGridClass(links.length)}`}>
          {links.map((link, index) => (
            <Reveal key={link.href} delay={index * 70} variant="up" fill>
              <LocalizedLink
                locale={locale}
                href={link.href}
                className="group flex h-full flex-col rounded-2xl border border-yuri-border/70 bg-yuri-surface-elevated p-6 transition-all duration-300 hover:border-yuri-accent/40 hover:shadow-[var(--yuri-shadow-sm)]"
              >
                <p className="font-medium text-yuri-text transition-colors group-hover:text-yuri-accent">
                  {link.label}
                </p>
                {link.description && (
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-yuri-text-muted">
                    {link.description}
                  </p>
                )}
                <span className="mt-4 inline-flex items-center gap-1 text-sm text-yuri-accent opacity-0 transition-all duration-300 group-hover:opacity-100">
                  {learnMore}
                </span>
              </LocalizedLink>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
