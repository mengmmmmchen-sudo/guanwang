import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { SubPageShell } from "@/components/layout/SubPageShell";
import { Solutions } from "@/components/sections/Solutions";
import { sections } from "@/lib/copy";

export const metadata: Metadata = {
  title: "解决方案 — Yuri",
  description: sections.solutions.heading.plain,
};

export default function SolutionsIndexPage() {
  return (
    <SubPageShell>
      <PageHero
        breadcrumb={[
          { label: "首页", href: "/" },
          { label: "解决方案" },
        ]}
        title={sections.solutions.heading.plain}
        subtitle="为组织中的关键角色而设计"
        description="CEO、Builder、执行团队——不同角色面对不同挑战，Yuri 提供针对性的组织认知解决方案。"
      />
      <Solutions showHeading={false} />
    </SubPageShell>
  );
}
