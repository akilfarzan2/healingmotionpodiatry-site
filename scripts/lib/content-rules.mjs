// Page rules (playbook sections 2, 5.3, 6, 12, and the 2026-11-21 revisions). Pure functions so they can be unit tested.
// Stubs only get warnings; any page marked draft or live must pass the full rules.
// Word budgets (about 600 to 700 core words) are measured on the BUILT page by the Phase 3 gate, not here,
// because designed pages keep their sections outside the front matter.
import { KINDS, MONEY_KINDS, WAVES } from '../../data/architecture.mjs';

/** @typedef {{ level: 'error' | 'warn', message: string }} Issue */

// AHPRA advertising rules: no superlatives, outcome promises or testimonials. "best practice" is fine.
// "best" is allowed in the HOME page title only (operator ruling 2026-11-21; AHPRA risk flagged in the playbook).
export const BANNED = [
	{ id: 'best', pattern: /\bbest\b(?!\s+practice)/i, why: 'superlative claim ("best")' },
	{ pattern: /\bcures?\b|\bcured\b/i, why: 'outcome claim ("cure")' },
	{ pattern: /\bguarantee[sd]?\b/i, why: 'guarantee claim' },
	{ pattern: /\bno\.?\s?1\b|#1\b|\bnumber one\b/i, why: 'ranking claim' },
	{ pattern: /\btestimonial|\bpatient review|\bfive[- ]star\b|★/i, why: 'testimonial or review wording' },
];

export const NEAR_ME = /\bnear (?:me|you|by)\b|\bin my area\b/gi;
export const TITLE_MIN = 200;
export const TITLE_MAX = 230;
export const NEAR_ME_MIN = 4;
export const NEAR_ME_MAX = 9;
export const FAQ_MIN = 6;
export const FAQ_MAX = 10;
/** The clinic may move, so no slug carries the location. Suburb pages are exempt (the page is about the suburb). */
export const LOCATION_IN_SLUG = /craigieburn/;

/** @param {string} text */
export const wordCount = (text) => (text.trim() ? text.trim().split(/\s+/).length : 0);

const countNearMe = (text) => {
	const n = (text.match(NEAR_ME) ?? []).length;
	NEAR_ME.lastIndex = 0;
	return n;
};

/**
 * @param {Record<string, any>} fm front matter
 * @param {{ slug: string, body: string, factKeys: Set<string> }} ctx
 * @returns {Issue[]}
 */
export function validatePage(fm, ctx) {
	/** @type {Issue[]} */
	const issues = [];
	const stub = fm.status === 'stub';
	const add = (level, message) => issues.push({ level, message });
	const strict = (message) => add(stub ? 'warn' : 'error', message);

	if (!fm.seoTitle) add('error', 'missing seoTitle');
	if (!fm.seoDescription) add('error', 'missing seoDescription');
	if (!fm.h1) add('error', 'missing h1');
	if (!KINDS.includes(fm.kind)) add('error', `kind "${fm.kind}" is not one of ${KINDS.join(', ')}`);
	if (!WAVES.includes(fm.wave)) add('error', `wave "${fm.wave}" is not one of ${WAVES.join(', ')}`);
	if (!['stub', 'draft', 'live'].includes(fm.status)) add('error', `status "${fm.status}" must be stub, draft or live`);
	if (fm.kind !== 'suburb' && LOCATION_IN_SLUG.test(ctx.slug)) add('error', `slug "${ctx.slug}" contains the clinic location; slugs hold the keyword only`);
	if (stub) add('warn', 'stub: page not written yet');

	if (stub) return issues;

	const title = String(fm.seoTitle ?? '');
	const desc = String(fm.seoDescription ?? '');
	if (title.length < TITLE_MIN || title.length > TITLE_MAX) strict(`title is ${title.length} characters (the rule is ${TITLE_MIN} to ${TITLE_MAX})`);
	if (desc.length < 120 || desc.length > 165) strict(`description is ${desc.length} characters (aim for 150 to 160)`);
	if (countNearMe(title + ' ' + desc) > 0) strict('"near me" must never appear in the title or description');

	const faq = fm.faq ?? [];
	const everything = [title, desc, fm.h1, fm.answerCapsule ?? '', ...(fm.quickFacts ?? []), ...faq.flatMap((f) => [f.question, f.answer]), ctx.body].join('\n');
	// "best" may appear in the home page title only.
	const forBest = ctx.slug === 'home' ? everything.replace(title, '') : everything;

	for (const { id, pattern, why } of BANNED) {
		if (pattern.test(id === 'best' ? forBest : everything)) strict(`banned wording: ${why}`);
	}

	const nearMe = countNearMe(everything);
	if (nearMe > NEAR_ME_MAX) strict(`"near me" family appears ${nearMe} times (cap is ${NEAR_ME_MAX})`);

	if (/\bTBC\b|\bTODO\b/.test(everything)) add('warn', 'contains TBC or TODO (the launch check will fail on it)');

	for (const [, key] of everything.matchAll(/\{\{\s*([a-z0-9_]+)\s*\}\}/gi)) {
		if (!ctx.factKeys.has(key)) strict(`unknown fact {{${key}}}`);
	}

	if (MONEY_KINDS.includes(fm.kind)) {
		const capsule = wordCount(String(fm.answerCapsule ?? ''));
		if (capsule < 30 || capsule > 80) strict(`answer capsule is ${capsule} words (aim for 40 to 60)`);
		if (faq.length < FAQ_MIN || faq.length > FAQ_MAX) strict(`${faq.length} FAQ items (the rule is ${FAQ_MIN} to ${FAQ_MAX})`);
		for (const item of faq) {
			const words = wordCount(String(item.answer ?? ''));
			if (words < 30 || words > 80) strict(`FAQ answer "${String(item.question).slice(0, 40)}" is ${words} words (aim for 40 to 80)`);
		}
		if (!fm.lastReviewed) strict('missing lastReviewed (clinical review date)');
		if (!fm.primaryTerm) strict('missing primaryTerm');
		else if (!`${fm.h1} ${title}`.toLowerCase().includes(String(fm.primaryTerm).toLowerCase().split(' ')[0])) strict('primary term is not reflected in the title or H1');
	}
	return issues;
}
