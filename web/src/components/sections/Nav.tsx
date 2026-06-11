"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { globalCopy } from "@/lib/copy";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

/** 与页面从上到下的区块顺序一致，scroll spy 取最后一个进入视口的区块 */
const SECTION_IDS = [
  "what-is-yuri",
  "how-it-works",
  "products",
  "trust",
  "contact",
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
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
  }, []);

  const isActive = (href: string) => {
    const id = href.replace("#", "");
    return id && activeSection === id;
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-yuri-border-on-deep bg-yuri-deep/90 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-6 py-5 lg:px-10">
        <Logo variant="on-dark" iconSize={34} />

        <ul className="hidden items-center justify-center gap-8 md:flex">
          {globalCopy.nav.items.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href}
                className={`nav-link text-[13px] tracking-wide transition-colors ${
                  isActive(item.href)
                    ? "text-yuri-accent"
                    : "text-yuri-text-on-deep-muted hover:text-yuri-accent"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex justify-end">
          <Button
            href={globalCopy.nav.cta.href}
            variant="secondary"
            className="!px-5 !py-2.5 text-xs md:text-sm"
          >
            {globalCopy.nav.cta.label}
          </Button>
        </div>
      </nav>
    </header>
  );
}
