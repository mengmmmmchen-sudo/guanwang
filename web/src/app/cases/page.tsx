import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { RelatedLinks } from "@/components/layout/RelatedLinks";
import { SubPageShell } from "@/components/layout/SubPageShell";
import { relatedLinksTitle } from "@/lib/pages";

export const metadata: Metadata = {
  title: "客户案例 — Yuri",
  description: "Yuri 客户案例与落地实践。",
};

export default function CasesPage() {
  return (
    <SubPageShell>
      <PageHero
        breadcrumb={[
          { label: "首页", href: "/" },
          { label: "客户案例" },
        ]}
        title="客户案例"
        subtitle="落地实践，敬请期待"
        description="我们正在整理首批客户的落地案例。若你希望了解 Yuri 如何适配你的组织，欢迎通过页面底部的预约演示与我们联系，我们可以针对你的场景做初步对齐。"
      />

      <RelatedLinks
        title={relatedLinksTitle}
        links={[
          { label: "合作模式", href: "/cooperation", description: "从组织体检开始" },
          { label: "解决方案", href: "/solutions", description: "为关键角色而设计" },
          { label: "关于 Yuri", href: "/about", description: "组织认知系统" },
        ]}
      />
    </SubPageShell>
  );
}
