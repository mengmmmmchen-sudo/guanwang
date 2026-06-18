import type { Metadata } from "next";
import { getCopy } from "@/lib/copy";
import { CasesPage } from "@/views/CasesPage";

const copy = getCopy("en");

export const metadata: Metadata = {
  title: copy.ui.cases.title,
  description: copy.ui.cases.description,
};

export default function Page() {
  return <CasesPage locale="en" />;
}
