import type { Metadata } from "next";
import { getCopy } from "@/lib/copy";
import { getProductPage, getProductSlugs } from "@/lib/pages";
import { ProductPage } from "@/views/ProductPage";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductPage(slug, "zh");
  const copy = getCopy("zh");
  if (!product) return { title: copy.ui.productFallbackTitle };

  return {
    title: `${product.name} — Yuri`,
    description: product.hero.description,
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <ProductPage locale="zh" slug={slug} />;
}
