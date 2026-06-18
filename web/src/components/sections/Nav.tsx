"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getGlobalCopy } from "@/lib/copy";
import { localizeHref } from "@/lib/i18n";
import { useLocale } from "@/lib/locale";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

/** 与页面从上到下的区块顺序一致，scroll spy 取最后一个进入视口的区块 */
const SECTION_IDS = [
  "what-is-yuri",
  "how-it-works",
  "products",
  "trust",
  "contact",
];

interface NavProps {
  /** 首页 Hero 黑底用 dark；二级页用 light */
  theme?: "dark" | "light";
}

export function Nav({ theme = "dark" }: NavProps) {
  const locale = useLocale();
  const globalCopy = getGlobalCopy(locale);
  const [scrolled, setScrolled] = useState(theme === "light");
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const isLight = theme === "light";

  useEffect(() => {
    if (isLight) return;

    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const offset = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isLight]);

  const isActive = (href: string) => {
    if (isLight) return false;
    const id = href.replace(/^\/?#/, "");
    return Boolean(id && !id.startsWith("/") && activeSection === id);
  };

  const headerClass = isLight
    ? "border-b border-yuri-border bg-yuri-surface-elevated/95 backdrop-blur-md"
    : scrolled
      ? "border-b border-yuri-border-on-deep bg-yuri-deep/90 backdrop-blur-md"
      : "bg-transparent";

  const linkClass = (href: string) => {
    const active = isActive(href);
    if (isLight) {
      return active
        ? "text-yuri-accent"
        : "text-yuri-text-secondary hover:text-yuri-accent";
    }
    return active
      ? "text-yuri-accent"
      : "text-yuri-text-on-deep-muted hover:text-yuri-accent";
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerClass}`}>
      <nav className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-6 py-5 lg:px-10">
        <Logo
          variant={isLight ? "on-light" : "on-dark"}
          iconSize={34}
          href={localizeHref("/", locale)}
        />

        <ul className="hidden items-center justify-center gap-8 md:flex">
          {globalCopy.nav.items.map((item) => (
            <li key={item.id}>
              <Link
                href={localizeHref(item.href, locale)}
                className={`nav-link text-[13px] tracking-wide transition-colors ${linkClass(item.href)}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-end gap-3">
          <LanguageSwitcher theme={isLight ? "light" : "dark"} />
          <Button
            href={localizeHref(globalCopy.nav.cta.href, locale)}
            variant={isLight ? "accent" : "secondary"}
            className="!px-5 !py-2.5 text-xs md:text-sm"
          >
            {globalCopy.nav.cta.label}
          </Button>
        </div>
      </nav>
    </header>
  );
}
