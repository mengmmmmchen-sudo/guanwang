import { getUi } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { localizeHref } from "@/lib/i18n";
import { Button } from "@/components/ui/Button";
import { LocalizedLink } from "@/components/ui/LocalizedLink";

export type Breadcrumb = { label: string; href?: string };

interface PageHeroProps {
  breadcrumb: Breadcrumb[];
  title: string;
  subtitle?: string;
  description?: string;
  tag?: string;
  cta?: { label: string; href: string };
  locale?: Locale;
}

export function PageHero({
  breadcrumb,
  title,
  subtitle,
  description,
  tag,
  cta,
  locale = "zh",
}: PageHeroProps) {
  const breadcrumbLabel = getUi(locale).breadcrumbLabel;

  return (
    <section className="border-b border-yuri-border bg-yuri-surface-muted pt-28 pb-16 md:pt-32 md:pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <nav aria-label={breadcrumbLabel} className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-yuri-text-muted">
            {breadcrumb.map((item, index) => (
              <li key={item.label} className="flex items-center gap-2">
                {index > 0 && <span aria-hidden className="text-yuri-text-subtle">/</span>}
                {item.href ? (
                  <LocalizedLink
                    locale={locale}
                    href={item.href}
                    className="transition-colors hover:text-yuri-accent"
                  >
                    {item.label}
                  </LocalizedLink>
                ) : (
                  <span className="text-yuri-text-secondary">{item.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {tag && (
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-yuri-accent">
            {tag}
          </p>
        )}

        <h1
          className={`mt-3 font-serif text-yuri-text md:text-5xl ${
            locale === "en"
              ? "max-w-4xl text-4xl leading-[1.2] tracking-[-0.01em]"
              : "max-w-3xl text-4xl leading-tight tracking-tight"
          }`}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            className={`mt-4 font-serif text-yuri-text-secondary md:text-2xl ${
              locale === "en" ? "max-w-3xl text-xl leading-relaxed" : "max-w-2xl text-xl"
            }`}
          >
            {subtitle}
          </p>
        )}

        {description && (
          <p
            className={`mt-5 text-yuri-text-muted md:text-lg ${
              locale === "en"
                ? "max-w-3xl text-base leading-[1.75]"
                : "max-w-2xl text-base leading-relaxed"
            }`}
          >
            {description}
          </p>
        )}

        {cta && (
          <div className="mt-8">
            <Button href={localizeHref(cta.href, locale)} variant="accent">
              {cta.label}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
