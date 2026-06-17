import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { SubPageShell } from "@/components/layout/SubPageShell";
import { Cooperation } from "@/components/sections/Cooperation";
import { sections } from "@/lib/copy";

export const metadata: Metadata = {
  title: "合作模式 — Yuri",
  description: sections.cooperation.intro.plain,
};

export default function CooperationPage() {
  return (
    <SubPageShell>
      <PageHero
        breadcrumb={[
          { label: "首页", href: "/" },
          { label: "合作模式" },
        ]}
        title={sections.cooperation.heading.plain}
        subtitle="从组织体检到种子场景"
        description={sections.cooperation.intro.plain}
      />
      <Cooperation showHeading={false} />
    </SubPageShell>
  );
}
