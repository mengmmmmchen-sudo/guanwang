import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentBlock } from "@/components/layout/ContentBlock";
import { PageHero } from "@/components/layout/PageHero";
import { RelatedLinks } from "@/components/layout/RelatedLinks";
import { SubPageShell } from "@/components/layout/SubPageShell";
import { getOtherProducts, getProductPage, getProductSlugs, relatedLinksTitle } from "@/lib/pages";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductPage(slug);
  if (!product) return { title: "产品 — Yuri" };

  return {
    title: `${product.name} — Yuri`,
    description: product.hero.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductPage(slug);
  if (!product) notFound();

  return (
    <SubPageShell>
      <PageHero
        breadcrumb={[
          { label: "首页", href: "/" },
          { label: "产品能力", href: "/#products" },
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

      <RelatedLinks title={relatedLinksTitle} links={getOtherProducts(slug)} />
    </SubPageShell>
  );
}
