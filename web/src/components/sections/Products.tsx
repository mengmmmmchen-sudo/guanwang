import Link from "next/link";
import { sections } from "@/lib/copy";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureIcon } from "@/components/ui/FeatureIcon";

const { products } = sections;

export function Products() {
  return (
    <section id="products" className="bg-yuri-surface py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading subtitle={products.intro.plain}>
          {products.heading.plain}
        </SectionHeading>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {products.items.map((item) => (
            <article
              key={item.id}
              className="flex min-h-[220px] flex-col rounded-2xl border border-yuri-border/80 bg-yuri-surface-elevated p-8 shadow-[var(--yuri-shadow-sm)] transition-shadow hover:shadow-[var(--yuri-shadow-md)]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-yuri-border text-yuri-text">
                <FeatureIcon
                  name={
                    item.icon as "target" | "star" | "users" | "database"
                  }
                  className="h-5 w-5"
                />
              </div>

              <h3 className="mt-6 font-serif text-2xl text-yuri-text">{item.name}</h3>
              <p className="mt-1 text-sm font-medium text-yuri-text-secondary">{item.tagline}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-yuri-text-muted">
                {item.positioning}
              </p>

              <Link
                href={item.cta.href}
                className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-yuri-accent transition-colors hover:text-yuri-accent-hover"
              >
                {item.cta.label} →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
