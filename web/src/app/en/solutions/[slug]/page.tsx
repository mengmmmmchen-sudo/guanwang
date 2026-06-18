import type { Metadata } from "next";
import { getCopy } from "@/lib/copy";
import { getSolutionPage, getSolutionSlugs } from "@/lib/pages";
import { SolutionPage } from "@/views/SolutionPage";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getSolutionSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionPage(slug, "en");
  const copy = getCopy("en");
  if (!solution) return { title: copy.ui.solutionFallbackTitle };

  return {
    title: `${solution.role} Solutions — Yuri`,
    description: solution.headline,
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <SolutionPage locale="en" slug={slug} />;
}
