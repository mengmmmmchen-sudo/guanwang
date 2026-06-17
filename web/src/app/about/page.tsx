import type { Metadata } from "next";
import { ContentBlock } from "@/components/layout/ContentBlock";
import { PageHero } from "@/components/layout/PageHero";
import { RelatedLinks } from "@/components/layout/RelatedLinks";
import { SubPageShell } from "@/components/layout/SubPageShell";
import { pages, relatedLinksTitle } from "@/lib/pages";

const { about } = pages;

export const metadata: Metadata = {
  title: "关于我们 — Yuri",
  description: about.hero.description,
};

export default function AboutPage() {
  const relatedLinks = [
    { label: "合作模式", href: "/cooperation", description: "从组织体检开始" },
    { label: "解决方案", href: "/solutions", description: "为关键角色而设计" },
    { label: "Technology", href: "/technology", description: "确定性架构" },
  ];

  return (
    <SubPageShell>
      <PageHero
        breadcrumb={[
          { label: "首页", href: "/" },
          { label: "关于我们" },
        ]}
        title={about.hero.title}
        subtitle={about.hero.subtitle}
        description={about.hero.description}
      />

      {about.sections.map((section, index) => (
        <ContentBlock
          key={section.title}
          index={index}
          title={section.title}
          items={section.items}
        />
      ))}

      <RelatedLinks title={relatedLinksTitle} links={relatedLinks} />
    </SubPageShell>
  );
}
