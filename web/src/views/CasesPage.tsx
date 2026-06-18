import { PageHero } from "@/components/layout/PageHero";
import { RelatedLinks } from "@/components/layout/RelatedLinks";
import { SubPageShell } from "@/components/layout/SubPageShell";
import { getSections, getUi } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { getPages, getRelatedLinksTitle } from "@/lib/pages";

function getCasesRelatedLinks(locale: Locale) {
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
      label: pages.about.hero.title,
      href: "/about",
      description: pages.about.hero.subtitle,
    },
  ];
}

export function CasesPage({ locale }: { locale: Locale }) {
  const ui = getUi(locale);
  const casesCopy = ui.cases;

  return (
    <SubPageShell locale={locale}>
      <PageHero
        locale={locale}
        breadcrumb={[
          { label: ui.home, href: "/" },
          { label: casesCopy.heading },
        ]}
        title={casesCopy.heading}
        subtitle={casesCopy.subtitle}
        description={casesCopy.body}
      />

      <RelatedLinks
        locale={locale}
        title={getRelatedLinksTitle(locale)}
        links={getCasesRelatedLinks(locale)}
      />
    </SubPageShell>
  );
}
