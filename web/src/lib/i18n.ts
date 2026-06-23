export const locales = ["zh", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "zh";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

/** 静态导出路径统一带尾斜杠，避免 CDN/Nginx 找不到 en.html */
function withTrailingSlash(path: string): string {
  if (!path.startsWith("/") || path === "/") return path;
  if (path.includes("#") || path.includes("?")) return path;
  return path.endsWith("/") ? path : `${path}/`;
}

/** 中文保持无前缀；英文使用 /en 前缀 */
export function localizeHref(href: string, locale: Locale): string {
  if (href.startsWith("http") || href.startsWith("mailto:")) return href;

  if (locale === "zh") {
    return withTrailingSlash(href);
  }

  if (href.startsWith("/en")) return withTrailingSlash(href);
  if (href === "/") return "/en/";
  if (href.startsWith("/#")) return `/en${href}`;
  return withTrailingSlash(`/en${href}`);
}

export function getLocaleFromPathname(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "zh";
}

/** 在当前路径上切换语言，保留同一页面 */
export function switchLocalePath(pathname: string): string {
  const locale = getLocaleFromPathname(pathname);
  if (locale === "zh") {
    if (pathname === "/") return "/en/";
    const base = pathname.replace(/\/$/, "");
    return withTrailingSlash(`/en${base}`);
  }
  const stripped = pathname.replace(/^\/en\/?/, "") || "/";
  return stripped === "/" ? "/" : withTrailingSlash(stripped);
}

export function localeHtmlLang(locale: Locale): string {
  return locale === "en" ? "en" : "zh-CN";
}
