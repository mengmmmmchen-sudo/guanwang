/** Auto-generated types for Yuri homepage copy. Source: homepage.zh-CN.json */

export type Locale = 'zh-CN';

export type CtaVariant = 'primary' | 'secondary' | 'ghost' | 'link';

export interface CopyMeta {
  version: string;
  locale: Locale;
  page: string;
  source: string;
  updatedAt: string;
  brand: string;
  notes?: string;
}

export interface TextSegment {
  text: string;
  emphasis?: boolean;
}

export interface TextBlock {
  id: string;
  figmaLayerPath?: string;
  plain: string;
  lines?: string[];
  segments?: TextSegment[];
}

export interface Cta {
  id?: string;
  label: string;
  href: string;
  variant?: CtaVariant;
  figmaLayerPath?: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  figmaLayerPath?: string;
}

export interface Nav {
  figmaLayerPath?: string;
  items: NavItem[];
  cta: Cta;
}

export interface Brand {
  name: string;
  tagline: string;
}

export interface GlobalCopy {
  nav: Nav;
  brand: Brand;
}

export interface PainPointCard {
  id: string;
  figmaLayerPath?: string;
  icon: string;
  title: string;
  body: string;
  bodySegments?: TextSegment[];
}

export interface WorkflowStep {
  id: string;
  stepNumber: number;
  figmaLayerPath?: string;
  title: string;
  body: string;
  bodySegments?: TextSegment[];
  tags: string[];
}

export interface FeatureItem {
  name: string;
  description: string;
}

export interface EyeLayer {
  id: string;
  key: 'see' | 'check' | 'solve';
  label: string;
  features: string[];
}

export interface ProductModule {
  name: string;
  description: string;
}

export interface ProductCta {
  label: string;
  href: string;
}

export interface ProductYuriX {
  id: string;
  slug: string;
  figmaLayerPath?: string;
  name: string;
  tagline: string;
  positioning: string;
  audience: string;
  features: FeatureItem[];
  productForms: string[];
  cta: ProductCta;
}

export interface ProductYuriEye {
  id: string;
  slug: string;
  figmaLayerPath?: string;
  name: string;
  tagline: string;
  positioning: string;
  audience: string;
  layers: EyeLayer[];
  cta: ProductCta;
}

export interface ProductYuriWorkspace {
  id: string;
  slug: string;
  figmaLayerPath?: string;
  name: string;
  nameAlt?: string;
  tagline: string;
  positioning: string;
  audience: string;
  features: FeatureItem[];
  cta: ProductCta;
}

export interface ProductYuriDash {
  id: string;
  slug: string;
  figmaLayerPath?: string;
  name: string;
  tagline: string;
  positioning: string;
  audience: string;
  modules: ProductModule[];
  rules: string[];
  cta: ProductCta;
}

export type ProductItem =
  | ProductYuriX
  | ProductYuriEye
  | ProductYuriWorkspace
  | ProductYuriDash;

export interface RoleComparison {
  traditional: string;
  yuri: string;
}

export interface SolutionRoleCeo {
  id: string;
  figmaLayerPath?: string;
  role: 'CEO';
  headline: string;
  products: string[];
  comparisons: RoleComparison[];
  cta: ProductCta;
}

export interface SolutionRoleBuilder {
  id: string;
  figmaLayerPath?: string;
  role: 'Builder';
  headline: string;
  products: string[];
  comparisons: RoleComparison[];
  cta: ProductCta;
}

export interface SolutionRoleExecution {
  id: string;
  figmaLayerPath?: string;
  role: '执行团队';
  headline: string;
  products: string[];
  bullets: string[];
  cta: ProductCta;
}

export type SolutionRole =
  | SolutionRoleCeo
  | SolutionRoleBuilder
  | SolutionRoleExecution;

export interface DifferentiationRow {
  dimension: string;
  others: string;
  yuri: string;
  yuriEmphasis?: boolean;
}

export interface DifferentiationTable {
  columns: Array<{ key: string; label: string }>;
  rows: DifferentiationRow[];
}

export interface CooperationPhase {
  id: string;
  figmaLayerPath?: string;
  phase: string;
  title: string;
  duration: string;
  highlight?: string;
  deliverables: string[];
  commercialValue?: string[];
  moat?: string;
  page?: string;
  cta?: ProductCta;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface FooterContact {
  email: string;
  location: string;
  linkedin: string;
}

export interface TechnologySection {
  id: string;
  figmaLayerPath?: string;
  title: string;
  items: string[];
}

export interface CapabilityTag {
  id: string;
  label: string;
  figmaLayerPath?: string;
}

export interface HeroSection {
  id: string;
  figmaFrame?: string;
  anchor: string;
  title: TextBlock;
  subtitle: TextBlock;
  capabilityTags: CapabilityTag[];
  ctas: Cta[];
}

export interface PainPointsSection {
  id: string;
  figmaFrame?: string;
  anchor: string;
  heading: TextBlock;
  intro: TextBlock;
  cards: PainPointCard[];
}

export interface WorkflowSection {
  id: string;
  figmaFrame?: string;
  anchor: string;
  heading: TextBlock;
  intro: TextBlock;
  steps: WorkflowStep[];
}

export interface ProductsSection {
  id: string;
  figmaFrame?: string;
  anchor: string;
  heading: TextBlock;
  intro: TextBlock;
  items: ProductItem[];
}

export interface SolutionsSection {
  id: string;
  figmaFrame?: string;
  anchor: string;
  heading: TextBlock;
  roles: SolutionRole[];
}

export interface DifferentiationSection {
  id: string;
  figmaFrame?: string;
  anchor: string;
  heading: TextBlock;
  summary: TextBlock;
  table: DifferentiationTable;
}

export interface CooperationSection {
  id: string;
  figmaFrame?: string;
  anchor: string;
  heading: TextBlock;
  intro: TextBlock;
  phases: CooperationPhase[];
}

export interface FooterCtaSection {
  id: string;
  figmaFrame?: string;
  anchor: string;
  title: TextBlock;
  cta: Cta;
}

export interface FooterSection {
  id: string;
  figmaFrame?: string;
  contact: FooterContact;
  columns: FooterColumn[];
  copyright: string;
}

export interface HomepageSections {
  hero: HeroSection;
  painPoints: PainPointsSection;
  workflow: WorkflowSection;
  products: ProductsSection;
  solutions: SolutionsSection;
  differentiation: DifferentiationSection;
  cooperation: CooperationSection;
  footerCta: FooterCtaSection;
  footer: FooterSection;
}

export interface TechnologyPage {
  id: string;
  figmaFrame?: string;
  path: string;
  sections: TechnologySection[];
}

export interface WordingGuide {
  preferred: string[];
  avoid: string[];
}

export interface HomepageCopy {
  $schema?: string;
  _meta: CopyMeta;
  global: GlobalCopy;
  sections: HomepageSections;
  pages: {
    technology: TechnologyPage;
  };
  wording: WordingGuide;
}

/** Flat i18n keys for next-intl / i18next */
export type FlatCopyKey =
  | 'nav.products'
  | 'nav.solutions'
  | 'nav.cases'
  | 'nav.technology'
  | 'nav.about'
  | 'nav.cta'
  | 'hero.title.line1'
  | 'hero.title.line2'
  | 'hero.subtitle.line1'
  | 'hero.subtitle.line2'
  | 'hero.tag1'
  | 'hero.tag2'
  | 'hero.tag3'
  | 'hero.cta.primary'
  | 'hero.cta.secondary'
  | 'painPoints.heading'
  | 'painPoints.intro'
  | 'workflow.heading'
  | 'workflow.intro'
  | 'products.heading'
  | 'products.intro'
  | 'solutions.heading'
  | 'differentiation.heading'
  | 'differentiation.summary'
  | 'cooperation.heading'
  | 'cooperation.intro'
  | 'footerCta.title.line1'
  | 'footerCta.title.line2'
  | 'footerCta.cta'
  | 'footer.contact.email'
  | 'footer.contact.location'
  | 'footer.copyright';

export type SectionKey = keyof HomepageSections;

export interface FigmaCopyNode {
  key: string;
  figmaLayerPath: string;
  plain: string;
  type: 'heading' | 'body' | 'cta' | 'tag' | 'list-item' | 'table-cell';
  section: SectionKey | 'global' | 'technology';
}
