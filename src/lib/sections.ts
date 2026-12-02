/**
 * Section model for designed pages. A designed page is an ordered list of these sections; each one is rendered by
 * a component in src/components/ds on the Doctr X based design system. Copy lives in src/page-content/<slug>.ts.
 * Front matter (title, description, capsule, quick facts, FAQ, review date) stays in the page's MDX file.
 */
import type { IconName } from './icons';

export interface Cta {
	label: string;
	/** "book" opens the HotDoc pop-up, "call" dials the clinic, anything else is a link. */
	kind: 'book' | 'call' | 'link';
	href?: string;
}

export interface HeroSection {
	type: 'hero';
	eyebrow: string;
	/** Hero art key (see Art.astro). The alt text must carry the page's target keyword (one of the six places). */
	art: 'orthotic' | 'generic';
	/** Optional keyword-named copy of the art file (hero file name is one of the six keyword places). */
	artSrc?: string;
	artAlt: string;
	chips: Array<{ icon: IconName; text: string }>;
	ctas: Cta[];
	/** Small line under the chips, e.g. the guide-only price note on pages that show prices (first 100 words). */
	note?: string;
}

export interface CardItem {
	title: string;
	text: string;
	href?: string;
	icon: IconName;
	/** Drawn illustration for a bento lead card. */
	art?: 'heel-pain';
}

export interface CardsSection {
	type: 'cards';
	id?: string;
	eyebrow: string;
	h2: string;
	intro?: string;
	cards: CardItem[];
	/** "dark" renders the navy variant, "soft" the pale blue background (used to alternate section backgrounds). */
	tone?: 'light' | 'soft' | 'dark';
	/** "bento" (6 cards only): a large lead card with an illustration, two wide cards and three small ones. */
	layout?: 'grid' | 'bento';
}

export interface CompareSection {
	type: 'compare';
	id?: string;
	eyebrow: string;
	h2: string;
	intro?: string;
	left: { title: string; tag: string };
	right: { title: string; tag: string };
	rows: Array<{ label: string; left: string; right: string }>;
	note?: string;
}

export interface StepsSection {
	type: 'steps';
	id?: string;
	eyebrow: string;
	h2: string;
	intro?: string;
	steps: Array<{ title: string; text: string; icon: IconName }>;
}

export interface FundingSection {
	type: 'funding';
	id?: string;
	eyebrow: string;
	h2: string;
	intro: string;
	cols: Array<{ title: string; text: string; icon: IconName }>;
	/** Optional price-guide strip: labelled general guides only, with the source named in the note (never linked). */
	guides?: { title: string; items: Array<{ value: string; label: string; text: string; range?: { from: number; to: number; max: number } }> };
	note: string;
	/** Pill links to the funding pages (bulk billing, NDIS). */
	links?: Array<{ label: string; href: string }>;
}

/** Text beside a drawn diagram: a definition with the parts of the thing labelled in real text under it. */
export interface SplitSection {
	type: 'split';
	id?: string;
	eyebrow: string;
	h2: string;
	paragraphs: string[];
	art: 'orthotic-parts';
	artAlt: string;
	points: Array<{ title: string; text: string; icon: IconName }>;
}

/** Dark band: a checklist of signs beside a short call to action. */
export interface BandSection {
	type: 'band';
	id?: string;
	eyebrow: string;
	h2: string;
	text: string;
	items: string[];
	cta: Cta;
}

/** Big-number fact tiles (wearing in, lifespan, follow-up). */
export interface FactsSection {
	type: 'facts';
	id?: string;
	eyebrow: string;
	h2: string;
	intro?: string;
	tiles: Array<{ value: string; label: string; text: string; icon: IconName; visual?: 'range' | 'steps' | 'check'; range?: { from: number; to: number; max: number; unit: string } }>;
	/** "soft" gives the pale blue background. */
	tone?: 'light' | 'soft';
}

/** Two bordered panels ("suits you when" and "something else may suit better when") with a closing facts strip. */
export interface PanelsSection {
	type: 'panels';
	id?: string;
	eyebrow: string;
	h2: string;
	intro?: string;
	yes: { title: string; items: string[] };
	no: { title: string; items: string[] };
	strip: Array<{ value: string; label: string }>;
	link?: { label: string; href: string };
}

export interface ProfileSection {
	type: 'profile';
	id?: string;
	eyebrow: string;
	h2: string;
	text: string;
	bullets: string[];
	cta: Cta;
	/** Real photo of the practitioner. The monogram card is used when this is empty. */
	photo?: { src: string; alt: string };
	/** Show the "currently working out of" line under the booking button. */
	hostNote?: boolean;
}

export interface ProseSection {
	type: 'prose';
	id?: string;
	eyebrow?: string;
	h2: string;
	paragraphs: string[];
	/** Optional side list (symptoms, signs to watch for). */
	aside?: { title: string; items: string[] };
}

export interface RelatedSection {
	type: 'related';
	id?: string;
	eyebrow: string;
	h2: string;
	cards: CardItem[];
}

export interface FaqSection {
	type: 'faq';
	eyebrow: string;
	h2: string;
	intro?: string;
}

/** Home page hero: copy, booking note, drawn art and a practitioner card. */
export interface HomeHeroSection {
	type: 'homehero';
	eyebrow: string;
	artAlt: string;
	chips: Array<{ icon: IconName; text: string }>;
	ctas: Cta[];
}

/** Home page trust strip: a row of short badges right under the hero. Only facts the practitioner has confirmed. */
export interface TrustSection {
	type: 'trust';
	items: Array<{ icon: IconName; title: string; text: string }>;
}

export type GroupTint = 'blue' | 'teal' | 'violet' | 'green' | 'amber' | 'rose' | 'magenta' | 'slate';

/** Home page finder: one H2, then one same-shaped coloured panel per group of problems, each card linking to a page. */
export interface FinderSection {
	type: 'finder';
	id?: string;
	eyebrow: string;
	h2: string;
	intro: string;
	groups: Array<{
		id: string;
		tint: GroupTint;
		layout?: 'bento' | 'hairline' | 'overview' | 'rows' | 'split' | 'mosaic' | 'steps' | 'dark' | 'articles';
		icon: IconName;
		title: string;
		text: string;
		/** Heading and short list of what the visitor might notice (real text, always visible). */
		signsTitle: string;
		signs: string[];
		cards: Array<{ title: string; text: string; icon: IconName; href: string; art?: string; photo?: string; photoAlt?: string }>;
	}>;
}

/** Home page treatments: numbered dark cards, a different shape from the condition panels. */
export interface TreatmentsSection {
	type: 'treatments';
	id?: string;
	eyebrow: string;
	h2: string;
	intro: string;
	items: Array<{ title: string; text: string; icon: IconName; href: string }>;
}

/** Home page location: address, hours, the host centre note, and the suburbs served (links to the suburb pages). */
export interface LocationSection {
	type: 'location';
	id?: string;
	eyebrow: string;
	h2: string;
	intro: string;
	hoursTitle: string;
	suburbsTitle: string;
	suburbs: Array<{ label: string; href: string }>;
	cta: Cta;
}

/** Site map page: every page, grouped as in the menu (built from the pages, so it cannot drift). */
export interface SiteMapSection {
	type: 'sitemap';
	id?: string;
	eyebrow: string;
	h2: string;
	intro: string;
}

export type Section =
	| SiteMapSection
	| HomeHeroSection
	| TrustSection
	| FinderSection
	| TreatmentsSection
	| LocationSection
	| HeroSection
	| CardsSection
	| CompareSection
	| StepsSection
	| FundingSection
	| SplitSection
	| BandSection
	| FactsSection
	| PanelsSection
	| ProfileSection
	| ProseSection
	| RelatedSection
	| FaqSection;

export interface DesignedPage {
	sections: Section[];
}
