/**
 * Adds the short "where can I be seen" paragraph (home link plus suburb links, written in data/local-links.mjs) to a
 * designed page, just before its FAQ. Pages with no FAQ get it at the end.
 */
import { LOCAL } from '../../data/local-links.mjs';
import type { Section } from './sections';

const PROFILE: Section = {
	type: 'profile',
	id: 'your-podiatrist',
	eyebrow: 'Your podiatrist',
	h2: 'Seen by Husein Al Zurifi',
	text: "Husein Al Zurifi is the podiatrist at Healing Motion Podiatry in Craigieburn, in Melbourne's north. Each visit looks at the problem, the whole foot and how you move, so care is recommended only when it fits the cause.",
	bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
	cta: { label: 'Book with Husein', kind: 'book' },
};

function beforeFaq(list: Section[], extra: Section): Section[] {
	const at = list.findIndex((s) => s.type === 'faq');
	return at === -1 ? [...list, extra] : [...list.slice(0, at), extra, ...list.slice(at)];
}

export function withLocalLinks(input: Section[], slug: string): Section[] {
	// every page carries the practitioner profile, then the "where can I be seen" note
	const withProfile = input.some((s) => s.type === 'profile') ? input : beforeFaq(input, PROFILE);
	const entry = (LOCAL as Record<string, { h2: string; p: string }>)[slug];
	if (!entry) return withProfile;
	return beforeFaq(withProfile, { type: 'prose', id: 'where-to-find-us', h2: entry.h2, paragraphs: [entry.p] });
}

/** Turns [label](/path) into a link. Everything else is escaped. */
export function linkify(text: string): string {
	const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
	return esc(text)
		.replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '<a href="$2">$1</a>')
		.replace(/\[([^\]]+)\]\((https:\/\/[^)\s]*)\)/g, '<a href="$2" rel="noopener">$1</a>');
}
