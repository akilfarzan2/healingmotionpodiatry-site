// llms.txt is mandatory on every build. Generated from the pages so it never goes stale.
import type { APIRoute } from 'astro';
import { getConfig, listPages } from '../lib/data';
import { llmsTxt, type LlmsLink } from '../lib/seo';
import { pathFor } from '../lib/nav';

const SECTIONS: Array<{ heading: string; kinds: string[] }> = [
	{ heading: 'Treatments', kinds: ['service'] },
	{ heading: 'Conditions we treat', kinds: ['condition', 'category'] },
	{ heading: 'Funding, fees and booking', kinds: ['funding'] },
	{ heading: 'Suburbs we serve', kinds: ['suburb', 'hub'] },
	{ heading: 'About the clinic', kinds: ['trust'] },
];

export const GET: APIRoute = async ({ site }) => {
	const siteUrl = (site ?? new URL('https://www.healingmotionpodiatry.com')).toString();
	const config = (await getConfig()).data?.config;
	const pages = (await listPages()).filter((p) => p.status === 'live');
	const b = config?.business;

	const sections = SECTIONS.map(({ heading, kinds }) => ({
		heading,
		links: pages
			.filter((p) => kinds.includes(p.kind))
			.map((p): LlmsLink => ({ title: p.navLabel ?? p.h1, path: pathFor(p._sys.filename), description: p.seoDescription })),
	}));

	const facts = [
		b?.street && `Address: ${b.street}, ${b.locality} ${b.region} ${b.postcode}`,
		b?.phone && `Phone: ${b.phone}`,
		b?.hoursText && `Hours: ${b.hoursText}`,
	].filter(Boolean);

	const body = llmsTxt({
		name: b?.name ?? 'Healing Motion Podiatry',
		summary: [b?.description ?? '', ...facts].filter(Boolean).join(' '),
		siteUrl,
		sections,
	});
	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
