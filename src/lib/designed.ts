/**
 * Designed pages: a page whose slug has a module in src/page-content/ is rendered with the design system section
 * library (layouts/DsLayout.astro + components/ds/SectionRenderer.astro). Every other page keeps the plain skeleton
 * template until it is designed. Files starting with "_" are never served as pages.
 */
import type { DesignedPage } from './sections';

const modules = import.meta.glob<{ default: DesignedPage }>('../page-content/*.ts', { eager: true });

export function getDesigned(slug: string): DesignedPage | null {
	return modules[`../page-content/${slug}.ts`]?.default ?? null;
}
