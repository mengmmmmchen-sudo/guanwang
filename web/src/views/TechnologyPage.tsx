import { PageHero } from "@/components/layout/PageHero";
import { RelatedLinks } from "@/components/layout/RelatedLinks";
import { SubPageShell } from "@/components/layout/SubPageShell";
import { TechnologyGrid } from "@/components/layout/TechnologyGrid";
import { getSections, getUi } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { getPages, getRelatedLinksTitle } from "@/lib/pages";

function getTechnologyRelatedLinks(locale: Locale) {
  const pages = getPages(locale);
  const sections = getSections(locale);

  return [
    {
      label: pages.products["yuri-x"].name,
      href: "/products/yuri-x",
      description: pages.products["yuri-x"].tagline,
    },
    {
      label: sections.trust.heading.plain,
      href: "/#trust",
      description: sections.trust.intro.plain,
    },
    {
      label: pages.about.hero.title,
      href: "/about",
      description: pages.about.hero.subtitle,
    },
  ];
}

export function TechnologyPage({ locale }: { locale: Locale }) {
  const { technology } = getPages(locale);
  const ui = getUi(locale);

  return (
    <SubPageShell locale={locale}>
      <PageHero
        locale={locale}
        breadcrumb={[
          { label: ui.home, href: "/" },
          { label: technology.hero.title },
        ]}
        tag={ui.technologyTag}
        title={technology.hero.title}
        subtitle={technology.hero.subtitle}
        description={technology.hero.description}
      />

      <TechnologyGrid sections={technology.sections} />

      <RelatedLinks
        locale={locale}
        title={getRelatedLinksTitle(locale)}
        links={getTechnologyRelatedLinks(locale)}
      />
    </SubPageShell>
  );
}
