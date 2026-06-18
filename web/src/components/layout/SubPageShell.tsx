import type { Locale } from "@/lib/i18n";
import { Nav } from "@/components/sections/Nav";
import { FooterCta } from "@/components/sections/FooterCta";
import { Footer } from "@/components/sections/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

interface SubPageShellProps {
  locale: Locale;
  children: React.ReactNode;
}

export function SubPageShell({ locale, children }: SubPageShellProps) {
  return (
    <>
      <ScrollProgress />
      <Nav theme="light" />
      <main>{children}</main>
      <FooterCta locale={locale} />
      <Footer locale={locale} />
    </>
  );
}
