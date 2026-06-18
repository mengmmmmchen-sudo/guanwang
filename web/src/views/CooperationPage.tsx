import { PageHero } from "@/components/layout/PageHero";
import { SubPageShell } from "@/components/layout/SubPageShell";
import { Cooperation } from "@/components/sections/Cooperation";
import { getSections, getUi } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";

export function CooperationPage({ locale }: { locale: Locale }) {
  const { cooperation } = getSections(locale);
  const ui = getUi(locale);

  return (
    <SubPageShell locale={locale}>
      <PageHero
        locale={locale}
        breadcrumb={[
          { label: ui.home, href: "/" },
          { label: cooperation.heading.plain },
        ]}
        title={cooperation.heading.plain}
        subtitle={ui.cooperationPage.subtitle}
        description={cooperation.intro.plain}
      />
      <Cooperation locale={locale} showHeading={false} />
    </SubPageShell>
  );
}
