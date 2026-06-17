import { copy, sections } from "@/lib/copy";

export const pages = copy.pages;

export type ProductSlug = keyof typeof pages.products;

export function getProductSlugs(): ProductSlug[] {
  return Object.keys(pages.products) as ProductSlug[];
}

export function getProductPage(slug: string) {
  return pages.products[slug as ProductSlug] ?? null;
}

export function getSolutionSlugs() {
  return sections.solutions.roles.map((role) => role.id.replace("solutions.", ""));
}

export function getSolutionPage(slug: string) {
  return sections.solutions.roles.find((role) => role.id === `solutions.${slug}`) ?? null;
}

export function resolveProductHref(name: string): string | null {
  const normalized = name.toLowerCase().replace(/\s+/g, "");
  const item = sections.products.items.find((product) => {
    const productName = product.name.toLowerCase().replace(/\s+/g, "");
    return (
      product.name === name ||
      productName === normalized ||
      normalized.includes(productName) ||
      productName.includes(normalized.replace("yuri", ""))
    );
  });
  return item?.cta.href ?? null;
}

export function getOtherProducts(currentSlug: string) {
  return sections.products.items
    .filter((item) => item.slug !== currentSlug)
    .map((item) => ({
      label: item.name,
      href: item.cta.href,
      description: item.tagline,
    }));
}

export const demoCta = {
  label: "预约演示",
  href: copy.global.nav.cta.href,
};

/** 二级页 RelatedLinks 统一标题 */
export const relatedLinksTitle = "相关阅读";
