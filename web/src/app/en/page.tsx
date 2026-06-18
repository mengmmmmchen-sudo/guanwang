import type { Metadata } from "next";
import { getCopy } from "@/lib/copy";
import { HomePage } from "@/views/HomePage";

const copy = getCopy("en");

export const metadata: Metadata = {
  title: `Yuri — ${copy.global.brand.tagline}`,
  description: copy.sections.hero.body.plain,
  openGraph: {
    title: `Yuri — ${copy.global.brand.tagline}`,
    description: copy.sections.hero.body.plain,
    locale: "en_US",
    type: "website",
  },
};

export default function Page() {
  return <HomePage locale="en" />;
}
