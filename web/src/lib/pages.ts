import type { Locale } from "@/lib/i18n";
import { getCopy, getGlobalCopy, getPages, getSections } from "@/lib/copy";

export function getUi(locale: Locale = "zh") {
  return getCopy(locale).ui;
}

export function getDemoCta(locale: Locale = "zh") {
  const global = getGlobalCopy(locale);
  return {
    label: global.nav.cta.label,
    href: global.nav.cta.href,
  };
}

export function getRelatedLinksTitle(locale: Locale = "zh") {
  return getUi(locale).relatedReading;
}

export { getPages, getPages as pages };

export type ProductSlug = keyof ReturnType<typeof getPages>["products"];

export function getProductSlugs(): ProductSlug[] {
  return Object.keys(getPages("zh").products) as ProductSlug[];
}

export function getProductPage(slug: string, locale: Locale = "zh") {
  return getPages(locale).products[slug as ProductSlug] ?? null;
}

export function getSolutionSlugs() {
  return getSections("zh").solutions.roles.map((role) => role.id.replace("solutions.", ""));
}

export function getSolutionPage(slug: string, locale: Locale = "zh") {
  return getSections(locale).solutions.roles.find((role) => role.id === `solutions.${slug}`) ?? null;
}

export function resolveProductHref(name: string, locale: Locale = "zh"): string | null {
  const normalized = name.toLowerCase().replace(/\s+/g, "");
  const items = getSections(locale).products.items;
  const item = items.find((product) => {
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

export function getOtherProducts(currentSlug: string, locale: Locale = "zh") {
  return getSections(locale).products.items
    .filter((item) => item.slug !== currentSlug)
    .map((item) => ({
      label: item.name,
      href: item.cta.href,
      description: item.tagline,
    }));
}

/** @deprecated use getDemoCta(locale) */
export const demoCta = getDemoCta("zh");
/** @deprecated use getRelatedLinksTitle(locale) */
export const relatedLinksTitle = getRelatedLinksTitle("zh");
