import type { Metadata } from "next";
import { getCopy } from "@/lib/copy";
import { TechnologyPage } from "@/views/TechnologyPage";

const copy = getCopy("en");
const { technology } = copy.pages;

export const metadata: Metadata = {
  title: "Technology — Yuri",
  description: technology.hero.description,
};

export default function Page() {
  return <TechnologyPage locale="en" />;
}
