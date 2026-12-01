/**
 * Content loaders. Each one calls the generated TinaCMS client and passes the result through
 * requestWithMetadata() so click-to-edit works when the page renders inside the admin frame.
 */
import { requestWithMetadata } from '@tinacms/astro/data';
import client from '../../tina/__generated__/client';
import { factMap, type FactMap } from './facts';
import type { NavPage } from './nav';

export const getConfig = () => requestWithMetadata(client.queries.config({ relativePath: 'config.json' }));

export const getFactsDoc = () => requestWithMetadata(client.queries.facts({ relativePath: 'facts.json' }));

export const getPage = (slug: string) => requestWithMetadata(client.queries.page({ relativePath: `${slug}.mdx` }), { priority: 'primary' });

export async function listPages() {
	const result = await client.queries.pageConnection({ first: 500 });
	return (result.data.pageConnection.edges ?? []).flatMap((edge) => (edge?.node ? [edge.node] : []));
}

let factsCache: Promise<FactMap> | undefined;

/** The facts map ({{key}} to value). Built once per run. */
export function getFacts(): Promise<FactMap> {
	factsCache ??= client.queries.facts({ relativePath: 'facts.json' }).then((r) => factMap(r.data.facts.items ?? []));
	return factsCache;
}

export async function listNavPages(): Promise<NavPage[]> {
	const pages = await listPages();
	return pages.map((node) => ({
		slug: node._sys.filename,
		kind: node.kind,
		label: node.navLabel ?? node.h1,
		navGroup: node.navGroup ?? 'The Clinic',
		navOrder: node.navOrder ?? 0,
	}));
}

export type CmsConfig = Awaited<ReturnType<typeof getConfig>>['data']['config'];
export type CmsPage = Awaited<ReturnType<typeof getPage>>['data']['page'];
