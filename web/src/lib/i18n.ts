export const locales = ["zh", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "zh";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

/** 中文保持无前缀；英文使用 /en 前缀 */
export function localizeHref(href: string, locale: Locale): string {
  if (locale === "zh") return href;
  if (href.startsWith("http") || href.startsWith("mailto:")) return href;
  if (href.startsWith("/en")) return href;
  if (href === "/") return "/en";
  if (href.startsWith("/#")) return `/en${href}`;
  return `/en${href}`;
}

export function getLocaleFromPathname(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "zh";
}

/** 在当前路径上切换语言，保留同一页面 */
export function switchLocalePath(pathname: string): string {
  const locale = getLocaleFromPathname(pathname);
  if (locale === "zh") {
    return pathname === "/" ? "/en" : `/en${pathname}`;
  }
  const stripped = pathname.replace(/^\/en/, "") || "/";
  return stripped;
}

export function localeHtmlLang(locale: Locale): string {
  return locale === "en" ? "en" : "zh-CN";
}
