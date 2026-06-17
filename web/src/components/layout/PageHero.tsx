import Link from "next/link";
import { Button } from "@/components/ui/Button";

export type Breadcrumb = { label: string; href?: string };

interface PageHeroProps {
  breadcrumb: Breadcrumb[];
  title: string;
  subtitle?: string;
  description?: string;
  tag?: string;
  cta?: { label: string; href: string };
}

export function PageHero({
  breadcrumb,
  title,
  subtitle,
  description,
  tag,
  cta,
}: PageHeroProps) {
  return (
    <section className="border-b border-yuri-border bg-yuri-surface-muted pt-28 pb-16 md:pt-32 md:pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <nav aria-label="面包屑" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-yuri-text-muted">
            {breadcrumb.map((item, index) => (
              <li key={item.label} className="flex items-center gap-2">
                {index > 0 && <span aria-hidden className="text-yuri-text-subtle">/</span>}
                {item.href ? (
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-yuri-accent"
                  >
                    {item.label}
                  </Link>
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

        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight tracking-tight text-yuri-text md:text-5xl">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-4 max-w-2xl font-serif text-xl text-yuri-text-secondary md:text-2xl">
            {subtitle}
          </p>
        )}

        {description && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-yuri-text-muted md:text-lg">
            {description}
          </p>
        )}

        {cta && (
          <div className="mt-8">
            <Button href={cta.href} variant="accent">
              {cta.label}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
