import { ContentBlock } from "@/components/layout/ContentBlock";
import { PageHero } from "@/components/layout/PageHero";
import { RelatedLinks } from "@/components/layout/RelatedLinks";
import { SubPageShell } from "@/components/layout/SubPageShell";
import { getUi } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { getOtherProducts, getProductPage, getRelatedLinksTitle } from "@/lib/pages";

export function ProductPage({ locale, slug }: { locale: Locale; slug: string }) {
  const product = getProductPage(slug, locale);
  if (!product) return null;

  const ui = getUi(locale);

  return (
    <SubPageShell locale={locale}>
      <PageHero
        locale={locale}
        breadcrumb={[
          { label: ui.home, href: "/" },
          { label: ui.productsTag, href: "/#products" },
          { label: product.name },
        ]}
        tag={product.phase}
        title={product.hero.title}
        subtitle={product.hero.subtitle}
        description={product.hero.description}
      />

      {product.sections.map((section, index) => (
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
        links={getOtherProducts(slug, locale)}
      />
    </SubPageShell>
  );
}
