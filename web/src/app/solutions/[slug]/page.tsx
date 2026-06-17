import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { RelatedLinks } from "@/components/layout/RelatedLinks";
import { SubPageShell } from "@/components/layout/SubPageShell";
import { Reveal } from "@/components/ui/Reveal";
import { getSolutionPage, getSolutionSlugs, relatedLinksTitle, resolveProductHref } from "@/lib/pages";
import { sections } from "@/lib/copy";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getSolutionSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionPage(slug);
  if (!solution) return { title: "解决方案 — Yuri" };

  return {
    title: `${solution.role} 解决方案 — Yuri`,
    description: solution.headline,
  };
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const solution = getSolutionPage(slug);
  if (!solution) notFound();

  const otherSolutions = sections.solutions.roles
    .filter((role) => role.id !== solution.id)
    .map((role) => ({
      label: role.cta.label,
      href: role.cta.href,
      description: role.headline,
    }));

  return (
    <SubPageShell>
      <PageHero
        breadcrumb={[
          { label: "首页", href: "/" },
          { label: "解决方案", href: "/solutions" },
          { label: solution.role },
        ]}
        tag="解决方案"
        title={solution.headline}
        subtitle={solution.role}
      />

      <section className="bg-yuri-surface py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {"before" in solution && solution.before && solution.after && (
            <Reveal variant="up">
              <div className="grid gap-8 lg:grid-cols-2">
                <article className="rounded-2xl border border-yuri-border/70 bg-yuri-surface-muted p-8">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-yuri-text-muted">
                    {solution.beforeLabel ?? "过去"}
                  </p>
                  <ul className="mt-4 space-y-3">
                    {solution.before.map((item) => (
                      <li
                        key={item}
                        className="text-sm leading-relaxed text-yuri-text-muted line-through decoration-yuri-text-subtle/40"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
                <article className="rounded-2xl border border-yuri-accent/30 bg-yuri-surface-elevated p-8 shadow-[var(--yuri-shadow-sm)]">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-yuri-accent">
                    {solution.afterLabel ?? "现在"}
                  </p>
                  <ul className="mt-4 space-y-3">
                    {solution.after.map((item) => (
                      <li key={item} className="text-sm leading-relaxed text-yuri-text-secondary">
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            </Reveal>
          )}

          <Reveal variant="up" className="mt-10">
            <p className="text-sm text-yuri-text-muted">
              相关产品：{" "}
              <span className="text-yuri-text-secondary">{solution.products.join(" · ")}</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {solution.products.map((name) => {
                const href = resolveProductHref(name);
                if (!href) return null;
                return (
                  <Link
                    key={name}
                    href={href}
                    className="rounded-full border border-yuri-border px-4 py-2 text-sm text-yuri-text-secondary transition-colors hover:border-yuri-accent/40 hover:text-yuri-accent"
                  >
                    {name}
                  </Link>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <RelatedLinks title={relatedLinksTitle} links={otherSolutions} />
    </SubPageShell>
  );
}
