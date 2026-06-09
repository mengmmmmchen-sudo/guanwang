"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { globalCopy } from "@/lib/copy";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
                className="text-[13px] tracking-wide text-yuri-text-on-deep-muted transition-colors hover:text-yuri-accent"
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
