import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Positioning } from "@/components/sections/Positioning";
import { Workflow } from "@/components/sections/Workflow";
import { Products } from "@/components/sections/Products";
import { Trust } from "@/components/sections/Trust";
import { FooterCta } from "@/components/sections/FooterCta";
import { Footer } from "@/components/sections/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Positioning />
        <Workflow />
        <Products />
        <Trust />
        <FooterCta />
      </main>
      <Footer />
    </>
  );
}
