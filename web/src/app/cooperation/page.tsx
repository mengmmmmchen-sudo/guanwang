import type { Metadata } from "next";
import { getCopy } from "@/lib/copy";
import { CooperationPage } from "@/views/CooperationPage";

const copy = getCopy("zh");

export const metadata: Metadata = {
  title: "合作模式 — Yuri",
  description: copy.sections.cooperation.intro.plain,
};

export default function Page() {
  return <CooperationPage locale="zh" />;
}
