import { describe, expect, it } from 'vitest';
import { KINDS, MONEY_KINDS, NAV_GROUPS, PAGES, WAVES } from '../data/architecture.mjs';

const count = (k: string) => PAGES.filter((p) => p.kind === k).length;

describe('page ledger', () => {
	it('has unique slugs', () => {
		const slugs = PAGES.map((p) => p.slug);
		expect(new Set(slugs).size).toBe(slugs.length);
	});

	it('uses flat slugs: lowercase, hyphens, one segment', () => {
		for (const p of PAGES) expect(p.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
	});

	it('uses only known kinds, waves and nav groups', () => {
		for (const p of PAGES) {
			expect(KINDS).toContain(p.kind);
			expect(WAVES).toContain(p.wave);
			expect(NAV_GROUPS).toContain(p.navGroup);
		}
	});

	it('has the settled page counts (HMP-PAGE-LIST.md): 1 home, 8 treatments (shockwave and laser removed), 2 funding, 33 conditions, 18 suburbs, 6 trust', () => {
		expect(count('home')).toBe(1);
		expect(count('service')).toBe(8);
		expect(count('funding')).toBe(2);
		expect(count('condition')).toBe(33);
		expect(count('suburb')).toBe(18);
		expect(count('trust')).toBe(6);
		expect(PAGES).toHaveLength(68);
	});

	it('has no hub or category pages yet (operator ruling 2026-11-21: hubs come later)', () => {
		expect(count('category')).toBe(0);
		expect(count('hub')).toBe(0);
	});

	it('has no fees page (operator ruling 2026-11-21)', () => {
		expect(PAGES.map((p) => p.slug).join(' ')).not.toMatch(/fees|podiatry-fees/);
	});

	it('never puts the clinic location in a slug, except on suburb pages', () => {
		for (const p of PAGES.filter((x) => x.kind !== 'suburb')) expect(p.slug).not.toMatch(/craigieburn/);
	});

	it('has no surgery or home-visit pages (operator ruling)', () => {
		const slugs = PAGES.map((p) => p.slug).join(' ');
		expect(slugs).not.toMatch(/surgery|avulsion|home-visit|mobile-podiatr/);
	});

	it('requires a primary term on every money page', () => {
		for (const p of PAGES.filter((x) => MONEY_KINDS.includes(x.kind))) expect(p.primaryTerm.length).toBeGreaterThan(3);
	});

	it('builds treatments and funding first (wave A), then conditions (B), suburbs (C), home and trust (D)', () => {
		for (const p of PAGES) {
			const expected = { service: 'A', funding: 'A', condition: 'B', suburb: 'C', home: 'D', trust: 'D' }[p.kind as string];
			expect(p.wave, p.slug).toBe(expected);
		}
	});
});
