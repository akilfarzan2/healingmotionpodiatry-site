import type { APIRoute } from 'astro';
import { isIndexingAllowed, robotsTxt } from '../lib/seo';

export const GET: APIRoute = ({ site }) => {
	const body = robotsTxt({
		allowIndexing: isIndexingAllowed(import.meta.env.PUBLIC_ALLOW_INDEXING),
		siteUrl: (site ?? new URL('https://www.healingmotionpodiatry.com')).toString(),
	});
	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
