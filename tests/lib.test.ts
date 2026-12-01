import { describe, expect, it } from 'vitest';
import { fillFacts, fillNode, pendingFacts, unknownTokens, factMap } from '../src/lib/facts';
import { canonicalUrl, isIndexingAllowed, llmsTxt, robotsTxt } from '../src/lib/seo';
import { breadcrumbList, faqPage, graph, medicalClinic, practitioner, serializeJsonLd, webPage, type SiteInfo } from '../src/lib/jsonld';
import { buildNav, pathFor } from '../src/lib/nav';

const SITE = 'https://www.healingmotionpodiatry.com';
const site: SiteInfo = {
	url: SITE,
	name: 'Healing Motion Podiatry',
	description: 'Podiatry clinic in Craigieburn.',
	phone: '0415 595 956',
	street: '70 Central Park Avenue',
	locality: 'Craigieburn',
	region: 'VIC',
	postcode: '3064',
	lat: -37.58975,
	lng: 144.9105,
	practitioner: { name: 'Husein Al Zurifi', qualification: 'Bachelor of Podiatry', university: 'University of South Australia' },
};

describe('facts', () => {
	const facts = factMap([{ key: 'fee_initial', value: '$100' }, { key: 'ndis', value: 'NDIS-friendly service' }]);

	it('fills known tokens and leaves unknown ones visible', () => {
		expect(fillFacts('Fee {{fee_initial}} and {{missing}}', facts)).toBe('Fee $100 and {{missing}}');
	});
	it('reports unknown tokens', () => {
		expect(unknownTokens('{{ndis}} {{nope}}', facts)).toEqual(['nope']);
	});
	it('fills a rich-text tree without mutating it', () => {
		const tree = { type: 'root', children: [{ type: 'p', children: [{ type: 'text', text: 'Cost: {{fee_initial}}' }] }] };
		const out = fillNode(tree, facts);
		expect(JSON.stringify(out)).toContain('Cost: $100');
		expect(JSON.stringify(tree)).toContain('{{fee_initial}}');
	});
	it('lists facts flagged to confirm or showing TBC', () => {
		const items = [{ key: 'a', value: 'TBC' }, { key: 'b', value: 'ok', confirm: true }, { key: 'c', value: 'fine' }];
		expect(pendingFacts(items).map((i) => i.key)).toEqual(['a', 'b']);
	});
});

describe('seo helpers', () => {
	it('builds flat canonical URLs with no trailing slash (root keeps its slash)', () => {
		expect(canonicalUrl('/heel-pain/', SITE)).toBe(`${SITE}/heel-pain`);
		expect(canonicalUrl('/', SITE)).toBe(`${SITE}/`);
	});
	it('strips .html so format "file" pages get a clean canonical (regression: /heel-pain.html)', () => {
		expect(canonicalUrl('/heel-pain.html', SITE)).toBe(`${SITE}/heel-pain`);
		expect(canonicalUrl('/index.html', SITE)).toBe(`${SITE}/`);
	});
	it('keeps indexing off unless the flag is exactly "true"', () => {
		expect(isIndexingAllowed(undefined)).toBe(false);
		expect(isIndexingAllowed('1')).toBe(false);
		expect(isIndexingAllowed('true')).toBe(true);
	});
	it('blocks everything before launch and allows AI crawlers after', () => {
		expect(robotsTxt({ allowIndexing: false, siteUrl: SITE })).toContain('Disallow: /');
		const live = robotsTxt({ allowIndexing: true, siteUrl: SITE });
		expect(live).toContain('GPTBot');
		expect(live).toContain('PerplexityBot');
		expect(live).toContain(`${SITE}/sitemap-index.xml`);
	});
	it('writes llms.txt with absolute flat URLs', () => {
		const out = llmsTxt({ name: 'HMP', summary: 'Clinic', siteUrl: SITE, sections: [{ heading: 'Services', links: [{ title: 'Heel pain', path: '/heel-pain', description: 'Treatment' }] }] });
		expect(out).toContain(`- [Heel pain](${SITE}/heel-pain): Treatment`);
	});
});

describe('schema', () => {
	it('describes a podiatric clinic with Mon to Sat 9 to 5 hours', () => {
		const clinic = medicalClinic(site) as Record<string, any>;
		expect(clinic['@type']).toBe('MedicalClinic');
		expect(clinic.medicalSpecialty).toBe('https://schema.org/Podiatric');
		expect(clinic.openingHoursSpecification[0].dayOfWeek).toHaveLength(6);
		expect(clinic.openingHoursSpecification[0].opens).toBe('09:00');
		expect(clinic.address.streetAddress).toBe('70 Central Park Avenue');
	});
	it('omits the AHPRA identifier until a number is supplied', () => {
		expect(JSON.stringify(practitioner(site))).not.toContain('AHPRA');
		const withNumber = practitioner({ ...site, practitioner: { ...site.practitioner!, ahpraNumber: 'PODxxxxxxxxxx' } });
		expect(JSON.stringify(withNumber)).toContain('AHPRA registration number');
	});
	it('never emits review or rating schema (AHPRA)', () => {
		const out = JSON.stringify(
			graph([medicalClinic(site), practitioner(site), webPage(site, { path: '/heel-pain', name: 'Heel pain', description: 'd', about: 'heel pain', lastReviewed: '2026-11-11' }), faqPage([{ question: 'q', answer: 'a' }])]),
		);
		expect(out).not.toMatch(/AggregateRating|"Review"|"Rating"/);
	});
	it('marks service pages as MedicalWebPage with a reviewer', () => {
		const page = webPage(site, { path: '/heel-pain', name: 'Heel pain', description: 'd', about: 'heel pain', lastReviewed: '2026-11-11' }) as Record<string, any>;
		expect(page['@type']).toBe('MedicalWebPage');
		expect(page.reviewedBy['@id']).toContain('#practitioner');
	});
	it('numbers breadcrumbs from 1 with absolute URLs', () => {
		const list = breadcrumbList(site, [{ name: 'Home', path: '/' }, { name: 'Heel pain', path: '/heel-pain' }]) as Record<string, any>;
		expect(list.itemListElement[1].position).toBe(2);
		expect(list.itemListElement[1].item).toBe(`${SITE}/heel-pain`);
	});
	it('escapes "<" so content cannot close the script tag', () => {
		expect(serializeJsonLd({ a: '</script>' })).not.toContain('</script>');
	});
});

describe('navigation', () => {
	const pages = [
		{ slug: 'home', kind: 'home', label: 'Home', navGroup: 'The Clinic', navOrder: 0 },
		{ slug: 'b', kind: 'service', label: 'B', navGroup: 'Kids', navOrder: 2 },
		{ slug: 'a', kind: 'service', label: 'A', navGroup: 'Kids', navOrder: 1 },
	];
	it('groups and orders links, and leaves the home page out of the menu', () => {
		const nav = buildNav(pages);
		expect(nav).toHaveLength(1);
		expect(nav[0].links.map((l) => l.href)).toEqual(['/a', '/b']);
	});
	it('maps home to "/" and everything else to one flat segment', () => {
		expect(pathFor('home')).toBe('/');
		expect(pathFor('heel-pain')).toBe('/heel-pain');
	});
});
