import type { APIRoute } from 'astro';
import { isIndexingAllowed, indexingFlag, robotsTxt } from '../lib/seo';

export const GET: APIRoute = ({ site }) => {
	const body = robotsTxt({
		allowIndexing: isIndexingAllowed(indexingFlag()),
		siteUrl: (site ?? new URL('https://www.healingmotionpodiatry.com')).toString(),
	});
	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
