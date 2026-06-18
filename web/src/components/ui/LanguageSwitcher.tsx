"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getCopy } from "@/lib/copy";
import { getLocaleFromPathname, switchLocalePath } from "@/lib/i18n";

interface LanguageSwitcherProps {
  theme?: "dark" | "light";
}

export function LanguageSwitcher({ theme = "dark" }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  const targetLocale = locale === "zh" ? "en" : "zh";
  const label = getCopy(locale).ui.languageSwitch[targetLocale];
  const href = switchLocalePath(pathname);

  const className =
    theme === "light"
      ? "rounded-full border border-yuri-border px-3 py-1.5 text-xs font-medium tracking-wide text-yuri-text-secondary transition-colors hover:border-yuri-accent/40 hover:text-yuri-accent"
      : "rounded-full border border-yuri-border-on-deep/40 px-3 py-1.5 text-xs font-medium tracking-wide text-yuri-text-on-deep-muted transition-colors hover:border-yuri-accent/50 hover:text-yuri-accent";

  return (
    <Link href={href} className={className} aria-label={`Switch language to ${targetLocale}`}>
      {label}
    </Link>
  );
}
