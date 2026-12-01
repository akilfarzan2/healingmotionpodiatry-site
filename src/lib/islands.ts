/**
 * Editable regions the visual editor can refresh. Each entry maps a /tina-island/<name> URL to a
 * fetcher and the component that renders it. Adding a region means adding one entry here.
 */
import type { IslandRegistry } from '@tinacms/astro/experimental';
import type { QueryResult } from '@tinacms/astro/data';

import type { ConfigQuery, PageQuery } from '../../tina/__generated__/types';
import type { CmsConfig, CmsPage } from './data';
import PageBody from '../components/PageBody.astro';
import Header from '../components/Header.astro';
import Footer from '../components/Footer.astro';
import { getConfig, getPage } from './data';

export const islands: IslandRegistry = {
	page: {
		fetch: (_request, params) => getPage(params.get('slug') ?? 'home'),
		component: PageBody,
		wrapper: { tag: 'main' },
		propsFromData: (data) => ({ data: (data as QueryResult<PageQuery>).data?.page as CmsPage | undefined }),
	},
	global: {
		fetch: () => getConfig(),
		component: Header,
		wrapper: { tag: 'div' },
		propsFromData: (data) => ({ config: (data as QueryResult<ConfigQuery>).data?.config as CmsConfig | undefined }),
	},
	'global-footer': {
		fetch: () => getConfig(),
		component: Footer,
		wrapper: { tag: 'div' },
		propsFromData: (data) => ({ config: (data as QueryResult<ConfigQuery>).data?.config as CmsConfig | undefined }),
	},
};
