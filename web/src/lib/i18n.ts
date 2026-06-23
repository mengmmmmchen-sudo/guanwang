export const locales = ["zh", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "zh";

/** 生产静态导出构建时注入；语言切换走 /en/index.html 等真实文件路径，兼容未配置 try_files 的 Nginx */
const STATIC_EXPORT = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

/** 去掉 index.html 后缀，统一路由逻辑 */
function normalizePathname(pathname: string): string {
  let path = pathname.split(/[?#]/)[0];
  if (path.endsWith("/index.html")) {
    path = path.slice(0, -"/index.html".length) || "/";
  }
  if (path !== "/" && !path.endsWith("/")) path = `${path}/`;
  return path;
}

/** 静态导出路径统一带尾斜杠，避免 CDN/Nginx 找不到 en.html */
function withTrailingSlash(path: string): string {
  if (!path.startsWith("/") || path === "/") return path;
  if (path.includes("#") || path.includes("?")) return path;
  return path.endsWith("/") ? path : `${path}/`;
}

/** 静态托管下使用真实 HTML 文件路径，不依赖 Nginx 目录索引或 try_files */
function toStaticHtmlPath(path: string): string {
  if (path.includes("#")) {
    const [base, ...rest] = path.split("#");
    const hash = rest.join("#");
    return hash ? `${toStaticHtmlPath(base)}#${hash}` : toStaticHtmlPath(base);
  }
  if (path === "/") return "/index.html";
  const normalized = withTrailingSlash(path);
  return `${normalized}index.html`;
}

function toDeployPath(path: string): string {
  return STATIC_EXPORT ? toStaticHtmlPath(path) : withTrailingSlash(path);
}

/** 中文保持无前缀；英文使用 /en 前缀 */
export function localizeHref(href: string, locale: Locale): string {
  if (href.startsWith("http") || href.startsWith("mailto:")) return href;

  if (locale === "zh") {
    return toDeployPath(href);
  }

  if (href.startsWith("/en")) return toDeployPath(href);
  if (href === "/") return toDeployPath("/en/");
  if (href.startsWith("/#")) return toDeployPath(`/en${href}`);
  return toDeployPath(`/en${href}`);
}

export function getLocaleFromPathname(pathname: string): Locale {
  const normalized = normalizePathname(pathname);
  return normalized === "/en/" || normalized.startsWith("/en/") ? "en" : "zh";
}

/** 在当前路径上切换语言，保留同一页面 */
export function switchLocalePath(pathname: string): string {
  const normalized = normalizePathname(pathname);
  const locale = getLocaleFromPathname(pathname);
  if (locale === "zh") {
    if (normalized === "/") return toDeployPath("/en/");
    const base = normalized.replace(/\/$/, "");
    return toDeployPath(`/en${base}/`);
  }
  const stripped = normalized.replace(/^\/en\/?/, "") || "/";
  return stripped === "/" ? toDeployPath("/") : toDeployPath(stripped);
}

export function localeHtmlLang(locale: Locale): string {
  return locale === "en" ? "en" : "zh-CN";
}
