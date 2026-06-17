import { Nav } from "@/components/sections/Nav";
import { FooterCta } from "@/components/sections/FooterCta";
import { Footer } from "@/components/sections/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

interface SubPageShellProps {
  children: React.ReactNode;
}

export function SubPageShell({ children }: SubPageShellProps) {
  return (
    <>
      <ScrollProgress />
      <Nav theme="light" />
      <main>{children}</main>
      <FooterCta />
      <Footer />
    </>
  );
}
