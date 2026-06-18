import type { Metadata } from "next";
import { getCopy } from "@/lib/copy";
import { CooperationPage } from "@/views/CooperationPage";

const copy = getCopy("en");

export const metadata: Metadata = {
  title: copy.ui.cooperationPage.title,
  description: copy.sections.cooperation.intro.plain,
};

export default function Page() {
  return <CooperationPage locale="en" />;
}
