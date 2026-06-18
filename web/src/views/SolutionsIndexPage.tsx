import { PageHero } from "@/components/layout/PageHero";
import { SubPageShell } from "@/components/layout/SubPageShell";
import { Solutions } from "@/components/sections/Solutions";
import { getSections, getUi } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";

export function SolutionsIndexPage({ locale }: { locale: Locale }) {
  const { solutions } = getSections(locale);
  const ui = getUi(locale);

  return (
    <SubPageShell locale={locale}>
      <PageHero
        locale={locale}
        breadcrumb={[
          { label: ui.home, href: "/" },
          { label: solutions.heading.plain },
        ]}
        title={solutions.heading.plain}
        subtitle={ui.solutionsPage.subtitle}
        description={ui.solutionsPage.description}
      />
      <Solutions locale={locale} showHeading={false} />
    </SubPageShell>
  );
}
