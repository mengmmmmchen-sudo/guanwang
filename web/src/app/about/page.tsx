import type { Metadata } from "next";
import { getCopy } from "@/lib/copy";
import { AboutPage } from "@/views/AboutPage";

const copy = getCopy("zh");
const { about } = copy.pages;

export const metadata: Metadata = {
  title: "关于我们 — Yuri",
  description: about.hero.description,
};

export default function Page() {
  return <AboutPage locale="zh" />;
}
