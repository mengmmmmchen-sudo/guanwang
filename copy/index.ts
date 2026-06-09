import rawCopy from './homepage.zh-CN.json';
import flatCopy from './flat.zh-CN.json';
import type {
  HomepageCopy,
  SectionKey,
  TextSegment,
  FigmaCopyNode,
} from './copy.types';

export const copy = rawCopy as HomepageCopy;
export const flat = flatCopy as Record<string, string>;

export function getSection<K extends SectionKey>(key: K): HomepageCopy['sections'][K] {
  return copy.sections[key];
}

export function getFlat(key: string): string {
  return flat[key] ?? '';
}

/** Render segments as plain string (for Figma / meta description) */
export function segmentsToPlain(segments: TextSegment[]): string {
  return segments.map((s) => s.text).join('');
}

/** Collect all Figma-bindable text nodes from copy JSON */
export function buildFigmaManifest(): FigmaCopyNode[] {
  const nodes: FigmaCopyNode[] = [];
  const push = (node: FigmaCopyNode) => nodes.push(node);

  // Nav
  for (const item of copy.global.nav.items) {
    push({
      key: item.id,
      figmaLayerPath: item.figmaLayerPath ?? `Nav/${item.id}`,
      plain: item.label,
      type: 'cta',
      section: 'global',
    });
  }
  push({
    key: copy.global.nav.cta.id ?? 'nav.cta',
    figmaLayerPath: copy.global.nav.cta.figmaLayerPath ?? 'Nav/CTA-Primary',
    plain: copy.global.nav.cta.label,
    type: 'cta',
    section: 'global',
  });

  const { hero, painPoints, workflow, products, solutions, differentiation, cooperation, footerCta, footer } =
    copy.sections;

  // Hero
  hero.title.lines?.forEach((line, i) =>
    push({
      key: `hero.title.line${i + 1}`,
      figmaLayerPath: `${hero.title.figmaLayerPath ?? 'Section/Hero/Title'}-${i + 1}`,
      plain: line,
      type: 'heading',
      section: 'hero',
    }),
  );
  hero.subtitle.lines?.forEach((line, i) =>
    push({
      key: `hero.subtitle.line${i + 1}`,
      figmaLayerPath: `${hero.subtitle.figmaLayerPath ?? 'Section/Hero/Subtitle'}-${i + 1}`,
      plain: line,
      type: i === 0 ? 'heading' : 'body',
      section: 'hero',
    }),
  );
  hero.capabilityTags.forEach((tag, i) =>
    push({
      key: tag.id,
      figmaLayerPath: tag.figmaLayerPath ?? `Section/Hero/Tag-${String(i + 1).padStart(2, '0')}`,
      plain: tag.label,
      type: 'tag',
      section: 'hero',
    }),
  );
  hero.ctas.forEach((cta) =>
    push({ key: cta.id ?? cta.label, figmaLayerPath: cta.figmaLayerPath ?? '', plain: cta.label, type: 'cta', section: 'hero' }),
  );

  // Pain points
  push({ key: painPoints.heading.id, figmaLayerPath: painPoints.heading.figmaLayerPath ?? '', plain: painPoints.heading.plain, type: 'heading', section: 'painPoints' });
  push({ key: painPoints.intro.id, figmaLayerPath: painPoints.intro.figmaLayerPath ?? '', plain: painPoints.intro.plain, type: 'body', section: 'painPoints' });
  painPoints.cards.forEach((card) => {
    push({ key: `${card.id}.title`, figmaLayerPath: `${card.figmaLayerPath}/Title`, plain: card.title, type: 'heading', section: 'painPoints' });
    push({ key: `${card.id}.body`, figmaLayerPath: `${card.figmaLayerPath}/Body`, plain: card.body, type: 'body', section: 'painPoints' });
  });

  // Workflow
  push({ key: workflow.heading.id, figmaLayerPath: workflow.heading.figmaLayerPath ?? '', plain: workflow.heading.plain, type: 'heading', section: 'workflow' });
  push({ key: workflow.intro.id, figmaLayerPath: workflow.intro.figmaLayerPath ?? '', plain: workflow.intro.plain, type: 'body', section: 'workflow' });
  workflow.steps.forEach((step) => {
    push({ key: `${step.id}.title`, figmaLayerPath: `${step.figmaLayerPath}/Title`, plain: step.title, type: 'heading', section: 'workflow' });
    push({ key: `${step.id}.body`, figmaLayerPath: `${step.figmaLayerPath}/Body`, plain: step.body, type: 'body', section: 'workflow' });
    step.tags.forEach((tag, i) =>
      push({ key: `${step.id}.tag${i + 1}`, figmaLayerPath: `${step.figmaLayerPath}/Tag-${i + 1}`, plain: tag, type: 'tag', section: 'workflow' }),
    );
  });

  // Products
  push({ key: products.heading.id, figmaLayerPath: products.heading.figmaLayerPath ?? '', plain: products.heading.plain, type: 'heading', section: 'products' });
  push({ key: products.intro.id, figmaLayerPath: products.intro.figmaLayerPath ?? '', plain: products.intro.plain, type: 'body', section: 'products' });
  products.items.forEach((item) => {
    push({ key: `${item.id}.name`, figmaLayerPath: `${item.figmaLayerPath}/Name`, plain: item.name, type: 'heading', section: 'products' });
    push({ key: `${item.id}.tagline`, figmaLayerPath: `${item.figmaLayerPath}/Tagline`, plain: item.tagline, type: 'tag', section: 'products' });
    push({ key: `${item.id}.positioning`, figmaLayerPath: `${item.figmaLayerPath}/Positioning`, plain: item.positioning, type: 'body', section: 'products' });
    push({ key: `${item.id}.audience`, figmaLayerPath: `${item.figmaLayerPath}/Audience`, plain: item.audience, type: 'body', section: 'products' });
    push({ key: `${item.id}.cta`, figmaLayerPath: `${item.figmaLayerPath}/CTA`, plain: item.cta.label, type: 'cta', section: 'products' });
  });

  // Solutions, differentiation, cooperation, footer — headings + key bodies
  push({ key: solutions.heading.id, figmaLayerPath: solutions.heading.figmaLayerPath ?? '', plain: solutions.heading.plain, type: 'heading', section: 'solutions' });
  push({ key: differentiation.heading.id, figmaLayerPath: differentiation.heading.figmaLayerPath ?? '', plain: differentiation.heading.plain, type: 'heading', section: 'differentiation' });
  push({ key: differentiation.summary.id, figmaLayerPath: differentiation.summary.figmaLayerPath ?? '', plain: differentiation.summary.plain, type: 'body', section: 'differentiation' });
  differentiation.table.rows.forEach((row, i) => {
    push({ key: `differentiation.row${i + 1}.dimension`, figmaLayerPath: `Section/Differentiation/Row-${i + 1}/Dimension`, plain: row.dimension, type: 'table-cell', section: 'differentiation' });
    push({ key: `differentiation.row${i + 1}.others`, figmaLayerPath: `Section/Differentiation/Row-${i + 1}/Others`, plain: row.others, type: 'table-cell', section: 'differentiation' });
    push({ key: `differentiation.row${i + 1}.yuri`, figmaLayerPath: `Section/Differentiation/Row-${i + 1}/Yuri`, plain: row.yuri, type: 'table-cell', section: 'differentiation' });
  });

  push({ key: cooperation.heading.id, figmaLayerPath: cooperation.heading.figmaLayerPath ?? '', plain: cooperation.heading.plain, type: 'heading', section: 'cooperation' });
  push({ key: cooperation.intro.id, figmaLayerPath: cooperation.intro.figmaLayerPath ?? '', plain: cooperation.intro.plain, type: 'body', section: 'cooperation' });
  cooperation.phases.forEach((phase) => {
    push({ key: `${phase.id}.title`, figmaLayerPath: `${phase.figmaLayerPath}/Title`, plain: phase.title, type: 'heading', section: 'cooperation' });
    push({ key: `${phase.id}.duration`, figmaLayerPath: `${phase.figmaLayerPath}/Duration`, plain: phase.duration, type: 'tag', section: 'cooperation' });
    if (phase.highlight) {
      push({ key: `${phase.id}.highlight`, figmaLayerPath: `${phase.figmaLayerPath}/Highlight`, plain: phase.highlight, type: 'body', section: 'cooperation' });
    }
  });

  footerCta.title.lines?.forEach((line, i) =>
    push({
      key: `footerCta.title.line${i + 1}`,
      figmaLayerPath: `${footerCta.title.figmaLayerPath ?? 'Section/Footer-CTA/Title'}-${i + 1}`,
      plain: line,
      type: 'heading',
      section: 'footerCta',
    }),
  );
  push({ key: footerCta.cta.id ?? 'footerCta.cta', figmaLayerPath: footerCta.cta.figmaLayerPath ?? '', plain: footerCta.cta.label, type: 'cta', section: 'footerCta' });
  push({ key: 'footer.copyright', figmaLayerPath: 'Section/Footer/Copyright', plain: footer.copyright, type: 'body', section: 'footer' });

  return nodes;
}

export type { HomepageCopy, TextSegment, FigmaCopyNode, SectionKey } from './copy.types';
