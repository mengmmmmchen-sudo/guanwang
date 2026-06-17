import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { RelatedLinks } from "@/components/layout/RelatedLinks";
import { SubPageShell } from "@/components/layout/SubPageShell";
import { TechnologyGrid } from "@/components/layout/TechnologyGrid";
import { pages, relatedLinksTitle } from "@/lib/pages";

const { technology } = pages;

export const metadata: Metadata = {
  title: "Technology — Yuri",
  description: technology.hero.description,
};

export default function TechnologyPage() {
  const relatedLinks = [
    {
      label: "Yuri-X",
      href: "/products/yuri-x",
      description: "形成判断",
    },
    {
      label: "为什么企业敢用",
      href: "/#trust",
      description: "不乱说、不乱做、不乱变",
    },
    {
      label: "关于 Yuri",
      href: "/about",
      description: "组织认知系统",
    },
  ];

  return (
    <SubPageShell>
      <PageHero
        breadcrumb={[
          { label: "首页", href: "/" },
          { label: "Technology" },
        ]}
        tag="技术"
        title={technology.hero.title}
        subtitle={technology.hero.subtitle}
        description={technology.hero.description}
      />

      <TechnologyGrid sections={technology.sections} />

      <RelatedLinks title={relatedLinksTitle} links={relatedLinks} />
    </SubPageShell>
  );
}
