import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

export interface RelatedLink {
  label: string;
  href: string;
  description?: string;
}

interface RelatedLinksProps {
  title: string;
  links: RelatedLink[];
}

function getGridClass(count: number) {
  if (count === 1) return "grid-cols-1 max-w-md";
  if (count === 2) return "grid-cols-1 sm:grid-cols-2";
  if (count === 3) return "grid-cols-1 lg:grid-cols-3";
  if (count === 4) return "grid-cols-1 sm:grid-cols-2";
  return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
}

export function RelatedLinks({ title, links }: RelatedLinksProps) {
  return (
    <section className="border-t border-yuri-border bg-yuri-surface py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal variant="up">
          <h2 className="font-serif text-2xl text-yuri-text md:text-3xl">{title}</h2>
        </Reveal>

        <div className={`mt-8 grid gap-4 ${getGridClass(links.length)}`}>
          {links.map((link, index) => (
            <Reveal key={link.href} delay={index * 70} variant="up" className="h-full">
              <Link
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
                  了解更多 →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
