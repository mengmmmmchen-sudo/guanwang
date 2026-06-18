import { ContentBlock } from "@/components/layout/ContentBlock";
import { PageHero } from "@/components/layout/PageHero";
import { RelatedLinks } from "@/components/layout/RelatedLinks";
import { SubPageShell } from "@/components/layout/SubPageShell";
import { getSections, getUi } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { getPages, getRelatedLinksTitle } from "@/lib/pages";

function getAboutRelatedLinks(locale: Locale) {
  const pages = getPages(locale);
  const sections = getSections(locale);
  const ui = getUi(locale);

  return [
    {
      label: sections.cooperation.heading.plain,
      href: "/cooperation",
      description: ui.cooperationPage.subtitle,
    },
    {
      label: sections.solutions.heading.plain,
      href: "/solutions",
      description: ui.solutionsPage.subtitle,
    },
    {
      label: pages.technology.hero.title,
      href: "/technology",
      description: pages.technology.hero.subtitle,
    },
  ];
}

export function AboutPage({ locale }: { locale: Locale }) {
  const { about } = getPages(locale);
  const ui = getUi(locale);

  return (
    <SubPageShell locale={locale}>
      <PageHero
        locale={locale}
        breadcrumb={[
          { label: ui.home, href: "/" },
          { label: about.hero.title },
        ]}
        title={about.hero.title}
        subtitle={about.hero.subtitle}
        description={about.hero.description}
      />

      {about.sections.map((section, index) => (
        <ContentBlock
          key={section.title}
          index={index}
          title={section.title}
          items={section.items}
        />
      ))}

      <RelatedLinks
        locale={locale}
        title={getRelatedLinksTitle(locale)}
        links={getAboutRelatedLinks(locale)}
      />
    </SubPageShell>
  );
}
