import type { Metadata } from "next";
import { getCopy } from "@/lib/copy";
import { SolutionsIndexPage } from "@/views/SolutionsIndexPage";

const copy = getCopy("en");

export const metadata: Metadata = {
  title: copy.ui.solutionsPage.title,
  description: copy.sections.solutions.heading.plain,
};

export default function Page() {
  return <SolutionsIndexPage locale="en" />;
}
