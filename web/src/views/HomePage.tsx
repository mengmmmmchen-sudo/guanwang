import type { Locale } from "@/lib/i18n";
import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Positioning } from "@/components/sections/Positioning";
import { Workflow } from "@/components/sections/Workflow";
import { Products } from "@/components/sections/Products";
import { Trust } from "@/components/sections/Trust";
import { FooterCta } from "@/components/sections/FooterCta";
import { Footer } from "@/components/sections/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

export function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Positioning locale={locale} />
        <Workflow locale={locale} />
        <Products locale={locale} />
        <Trust />
        <FooterCta locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
