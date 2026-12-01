import { describe, expect, it } from 'vitest';
// @ts-expect-error plain .mjs modules without type declarations
import { validatePage, wordCount } from '../scripts/lib/content-rules.mjs';
// @ts-expect-error plain .mjs modules without type declarations
import { extractHrefs, fileForPath, internalPath, notLinkedFromHome } from '../scripts/lib/links-rules.mjs';
// @ts-expect-error plain .mjs modules without type declarations
import { BUDGET, evaluateBudget } from '../scripts/lib/budget.mjs';

const words = (n: number) => Array.from({ length: n }, (_, i) => `word${i}`).join(' ');
const ctx = { slug: 'heel-pain-treatment', body: 'Real content.', factKeys: new Set(['fee_initial']) };
const title = (n: number) => `Heel Pain Treatment Craigieburn | ${'Podiatrist '.repeat(40)}`.slice(0, n).trimEnd().padEnd(n, 'x');
const good = () => ({
	seoTitle: title(215),
	seoDescription: words(24).slice(0, 150).padEnd(150, 'x'),
	h1: 'Heel Pain & Plantar Fasciitis',
	kind: 'service',
	wave: 'A',
	status: 'live',
	primaryTerm: 'heel pain treatment',
	lastReviewed: '2026-11-11',
	answerCapsule: words(50),
	faq: Array.from({ length: 6 }, (_, i) => ({ question: `Question ${i}?`, answer: words(50) })),
});
const errors = (fm: object, c = ctx) => validatePage(fm, c).filter((i: { level: string }) => i.level === 'error').map((i: { message: string }) => i.message);

describe('content rules', () => {
	it('accepts a complete live service page', () => {
		expect(errors(good())).toEqual([]);
	});
	it('only warns about stubs', () => {
		expect(errors({ ...good(), status: 'stub', faq: [], answerCapsule: '' })).toEqual([]);
	});
	it('rejects AHPRA-banned wording on a live page', () => {
		for (const bad of ['The best podiatrist in Melbourne', 'We cure heel pain', 'Guaranteed results', 'Rated #1', 'Read our patient reviews']) {
			expect(errors(good(), { ...ctx, body: bad }).length, bad).toBeGreaterThan(0);
		}
	});
	it('allows "best practice"', () => {
		expect(errors(good(), { ...ctx, body: 'We follow best practice guidelines.' })).toEqual([]);
	});
	it('requires a 200 to 230 character title', () => {
		expect(errors({ ...good(), seoTitle: 'Heel Pain Treatment | Healing Motion Podiatry' }).join()).toMatch(/title is/);
		expect(errors({ ...good(), seoTitle: title(231) }).join()).toMatch(/title is/);
		expect(errors({ ...good(), seoTitle: title(200) })).toEqual([]);
		expect(errors({ ...good(), seoTitle: title(230) })).toEqual([]);
	});
	it('allows "best" in the home title only', () => {
		const home = { ...good(), kind: 'home', seoTitle: `Best ${title(210)}` };
		expect(errors(home, { ...ctx, slug: 'home' })).toEqual([]);
		expect(errors({ ...good(), seoTitle: `Best ${title(210)}` }).join()).toMatch(/best/);
		expect(errors(home, { ...ctx, slug: 'home', body: 'The best podiatrist.' }).join()).toMatch(/best/);
	});
	it('rejects the clinic location in a slug, except on suburb pages', () => {
		expect(errors(good(), { ...ctx, slug: 'heel-pain-craigieburn' }).join()).toMatch(/slug/);
		expect(errors({ ...good(), kind: 'suburb' }, { ...ctx, slug: 'podiatrist-craigieburn' }).join()).not.toMatch(/slug/);
	});
	it('rejects near me in the title and unknown {{facts}}', () => {
		expect(errors({ ...good(), seoTitle: `${title(210)} near me` }).join()).toMatch(/near me/);
		expect(errors(good(), { ...ctx, body: 'Fee {{nope}}' }).join()).toMatch(/unknown fact/);
	});
	it('requires 6 to 10 FAQ items and a 30 to 80 word capsule on money pages (treatment, condition, funding)', () => {
		expect(errors({ ...good(), faq: good().faq.slice(0, 3) }).join()).toMatch(/FAQ items/);
		expect(errors({ ...good(), faq: [...good().faq, ...good().faq] }).join()).toMatch(/FAQ items/);
		expect(errors({ ...good(), answerCapsule: words(10) }).join()).toMatch(/capsule/);
		expect(errors({ ...good(), kind: 'condition', answerCapsule: words(10) }).join()).toMatch(/capsule/);
		expect(errors({ ...good(), kind: 'trust', faq: [], answerCapsule: '' })).toEqual([]);
	});
	it('caps the near me family at 9 per page', () => {
		const lots = Array.from({ length: 10 }, () => 'podiatrist near me').join('. ');
		expect(errors(good(), { ...ctx, body: lots }).join()).toMatch(/near me/);
	});
	it('counts words', () => {
		expect(wordCount('one two  three')).toBe(3);
		expect(wordCount('')).toBe(0);
	});
});

describe('link rules', () => {
	const origin = 'https://www.healingmotionpodiatry.com';
	it('extracts hrefs and resolves internal paths', () => {
		const html = '<a href="/heel-pain">a</a><a href="https://example.com/x">b</a><a href="tel:+61">c</a><a href="/areas/">d</a><a href="#top">e</a>';
		const internal = extractHrefs(html).map((h: string) => internalPath(h, origin)).filter(Boolean);
		expect(internal).toEqual(['/heel-pain', '/areas']);
	});
	it('maps flat URLs to built files', () => {
		expect(fileForPath('/')).toBe('index.html');
		expect(fileForPath('/heel-pain')).toBe('heel-pain.html');
	});
	it('finds pages not linked from the home page', () => {
		expect(notLinkedFromHome(['home', 'a', 'b'], new Set(['/a']))).toEqual(['b']);
	});
});

describe('performance budget', () => {
	it('fails over 30 kb JS or 25 kb CSS gzipped', () => {
		expect(evaluateBudget({ jsGzBytes: 1000, cssGzBytes: 1000 })).toEqual([]);
		expect(evaluateBudget({ jsGzBytes: BUDGET.jsGzBytes + 1, cssGzBytes: 0 })).toHaveLength(1);
		expect(evaluateBudget({ jsGzBytes: 0, cssGzBytes: BUDGET.cssGzBytes + 1 })).toHaveLength(1);
	});
});
