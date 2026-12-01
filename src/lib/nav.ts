/**
 * Menus are built from the pages themselves (navGroup, navLabel, navOrder), so a menu can never drift from
 * the site map. Header and footer both read the same groups, which is how every page ends up one click from home.
 */
import { NAV_GROUPS } from '../../data/architecture.mjs';

export interface NavPage {
	slug: string;
	kind: string;
	label: string;
	navGroup: string;
	navOrder: number;
}

export interface NavGroup {
	title: string;
	links: Array<{ label: string; href: string }>;
}

export const pathFor = (slug: string): string => (slug === 'home' ? '/' : `/${slug}`);

export function buildNav(pages: ReadonlyArray<NavPage>): NavGroup[] {
	const groups: NavGroup[] = [];
	for (const title of NAV_GROUPS as readonly string[]) {
		const links = pages
			.filter((p) => p.kind !== 'home' && p.navGroup === title)
			.slice()
			.sort((a, b) => a.navOrder - b.navOrder)
			.map((p) => ({ label: p.label, href: pathFor(p.slug) }));
		if (links.length > 0) groups.push({ title, links });
	}
	return groups;
}

const labelOf = (pages: ReadonlyArray<NavPage>, slug: string): { label: string; href: string } | null => {
	const page = pages.find((p) => p.slug === slug);
	return page ? { label: page.label, href: pathFor(page.slug) } : null;
};

const fromSlugs = (pages: ReadonlyArray<NavPage>, title: string, slugs: string[]): NavGroup => ({
	title,
	links: slugs.flatMap((slug) => {
		const link = labelOf(pages, slug);
		return link ? [link] : [];
	}),
});

const byGroup = (pages: ReadonlyArray<NavPage>, kind: string, navGroups: string[]): string[] =>
	pages
		.filter((p) => p.kind === kind && navGroups.includes(p.navGroup))
		.slice()
		.sort((a, b) => a.navOrder - b.navOrder)
		.map((p) => p.slug);

/** Header: a Treatments menu and a Conditions menu, each split into short, clearly named columns. */
export function buildMenus(pages: ReadonlyArray<NavPage>, short = false): { treatments: NavGroup[]; conditions: NavGroup[] } {
	const treatments = [
		fromSlugs(pages, 'Orthotics & gait', ['custom-orthotics', 'gait-analysis', 'running-gait-analysis']),
		fromSlugs(pages, 'Routine & diabetic care', ['toenail-cutting', 'diabetic-foot-check', 'foot-neuropathy-treatment']),
		fromSlugs(pages, 'Sport & children', ['sports-podiatrist', 'kids-podiatrist']),
		fromSlugs(pages, 'Funding & fees', ['bulk-billing-podiatrist', 'ndis-podiatrist']),
	];
	const conditions = [
		fromSlugs(pages, 'Heel & foot pain', byGroup(pages, 'condition', ['Heel & Foot Pain'])),
		fromSlugs(pages, 'Toes & joints', byGroup(pages, 'condition', ['Toes & Joints'])),
		fromSlugs(pages, 'Nails & skin', byGroup(pages, 'condition', ['Nails & Skin'])),
		fromSlugs(pages, 'Flat feet & sport', byGroup(pages, 'condition', ['Orthotics & Gait', 'Sports'])),
		fromSlugs(pages, 'Children', byGroup(pages, 'condition', ['Kids'])),
	];
	// Header menus drop the word "Treatment" from a label (the menu is already about treatment); the footer keeps full names.
	const trim = (groups: NavGroup[]): NavGroup[] =>
		short ? groups.map((g) => ({ ...g, links: g.links.map((l) => ({ ...l, label: l.label.replace(/ Treatment$/, '') })) })) : groups;
	return { treatments: trim(treatments).filter((g) => g.links.length > 0), conditions: trim(conditions).filter((g) => g.links.length > 0) };
}

/** Footer: the same treatments and conditions, then the suburbs and the clinic pages. */
export function buildFooter(pages: ReadonlyArray<NavPage>): NavGroup[] {
	const { treatments, conditions } = buildMenus(pages);
	const tx = treatments.slice(0, 3).flatMap((g) => g.links);
	const sportKids = [...conditions[3].links, ...conditions[4].links];
	const areas = pages.filter((p) => p.kind === 'suburb').slice().sort((a, b) => a.label.localeCompare(b.label)).map((p) => ({ label: p.label.replace(/^Podiatrist /, ''), href: pathFor(p.slug) }));
	const clinic = [
		{ label: 'Home', href: '/' },
		...['about', 'contact', 'bulk-billing-podiatrist', 'ndis-podiatrist', 'how-we-review-content', 'accessibility', 'privacy-policy', 'site-map'].flatMap((slug) => {
			const link = labelOf(pages, slug);
			return link ? [link] : [];
		}),
	];
	return [
		{ title: 'Treatments', links: tx },
		conditions[0],
		conditions[1],
		conditions[2],
		{ title: 'Sport, flat feet & children', links: sportKids },
		{ title: 'Areas we serve', links: areas },
		{ title: 'The clinic', links: clinic },
	];
}
