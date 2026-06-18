import type { Metadata } from "next";
import { getCopy } from "@/lib/copy";
import { AboutPage } from "@/views/AboutPage";

const copy = getCopy("en");
const { about } = copy.pages;

export const metadata: Metadata = {
  title: "About — Yuri",
  description: about.hero.description,
};

export default function Page() {
  return <AboutPage locale="en" />;
}
