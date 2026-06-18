import { notFound } from "next/navigation";
import { ContentBlock } from "@/components/layout/ContentBlock";
import { PageHero } from "@/components/layout/PageHero";
import { RelatedLinks } from "@/components/layout/RelatedLinks";
import { SolutionFlow } from "@/components/layout/SolutionFlow";
import { SubPageShell } from "@/components/layout/SubPageShell";
import { Reveal } from "@/components/ui/Reveal";
import { LocalizedLink } from "@/components/ui/LocalizedLink";
import { getSections, getUi } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import {
  getRelatedLinksTitle,
  getSolutionPage,
  resolveProductHref,
} from "@/lib/pages";

type SolutionPageBlock = {
  title: string;
  subtitle?: string;
  items: string[];
};

type SolutionPageContent = {
  hero?: {
    subtitle?: string;
    description?: string;
  };
  /** @deprecated 使用 challenges + support */
  sections?: SolutionPageBlock[];
  challenges?: SolutionPageBlock;
  support?: SolutionPageBlock;
  flow?: {
    title: string;
    subtitle?: string;
    steps: { label: string; product?: string; body: string }[];
  };
};

function getSolutionPageContent(solution: object): SolutionPageContent | null {
  if (!("page" in solution) || !solution.page || typeof solution.page !== "object") {
    return null;
  }
  const page = solution.page as SolutionPageContent;

  return {
    ...page,
    challenges: page.challenges ?? page.sections?.[0],
    support: page.support ?? page.sections?.[1],
  };
}

export function SolutionPage({ locale, slug }: { locale: Locale; slug: string }) {
  const solution = getSolutionPage(slug, locale);
  if (!solution) notFound();

  const pageContent = getSolutionPageContent(solution);
  const sections = getSections(locale);
  const ui = getUi(locale);

  const otherSolutions = sections.solutions.roles
    .filter((role) => role.id !== solution.id)
    .map((role) => ({
      label: role.cta.label,
      href: role.cta.href,
      description: role.headline,
    }));

  return (
    <SubPageShell locale={locale}>
      <PageHero
        locale={locale}
        breadcrumb={[
          { label: ui.home, href: "/" },
          { label: sections.solutions.heading.plain, href: "/solutions" },
          { label: solution.role },
        ]}
        tag={ui.solutionsTag}
        title={solution.headline}
        subtitle={pageContent?.hero?.subtitle ?? solution.role}
        description={pageContent?.hero?.description}
      />

      {pageContent?.challenges && (
        <ContentBlock
          index={0}
          title={pageContent.challenges.title}
          subtitle={pageContent.challenges.subtitle}
          items={pageContent.challenges.items}
        />
      )}

      <section className="border-t border-yuri-border bg-yuri-surface py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {"before" in solution && solution.before && solution.after && (
            <Reveal variant="up">
              <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:grid-rows-1">
                <article className="flex h-full min-h-0 flex-col rounded-2xl border border-yuri-border/70 bg-yuri-surface-muted p-8">
                  <p className="shrink-0 text-xs font-medium uppercase tracking-[0.14em] text-yuri-text-muted">
                    {solution.beforeLabel ?? (locale === "zh" ? "过去" : "Before")}
                  </p>
                  <ul className="mt-4 flex-1 space-y-3">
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
                <article className="flex h-full min-h-0 flex-col rounded-2xl border border-yuri-accent/30 bg-yuri-surface-elevated p-8 shadow-[var(--yuri-shadow-sm)]">
                  <p className="shrink-0 text-xs font-medium uppercase tracking-[0.14em] text-yuri-accent">
                    {solution.afterLabel ?? (locale === "zh" ? "现在" : "Now")}
                  </p>
                  <ul className="mt-4 flex-1 space-y-3">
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

        </div>
      </section>

      {pageContent?.flow && (
        <SolutionFlow
          title={pageContent.flow.title}
          subtitle={pageContent.flow.subtitle}
          steps={pageContent.flow.steps}
        />
      )}

      {pageContent?.support && (
        <ContentBlock
          index={1}
          title={pageContent.support.title}
          subtitle={pageContent.support.subtitle}
          items={pageContent.support.items}
        />
      )}

      <section className="border-t border-yuri-border bg-yuri-surface py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal variant="up">
            <p className="text-sm text-yuri-text-muted">
              {ui.relatedProducts}{" "}
              <span className="text-yuri-text-secondary">{solution.products.join(" · ")}</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {solution.products.map((name) => {
                const href = resolveProductHref(name, locale);
                if (!href) return null;
                return (
                  <LocalizedLink
                    key={name}
                    locale={locale}
                    href={href}
                    className="rounded-full border border-yuri-border px-4 py-2 text-sm text-yuri-text-secondary transition-colors hover:border-yuri-accent/40 hover:text-yuri-accent"
                  >
                    {name}
                  </LocalizedLink>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <RelatedLinks
        locale={locale}
        title={getRelatedLinksTitle(locale)}
        links={otherSolutions}
      />
    </SubPageShell>
  );
}
