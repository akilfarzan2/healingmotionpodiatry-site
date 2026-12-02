// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tina from '@tinacms/astro/integration';
import { tinaAdminDevRedirect } from '@tinacms/astro/vite';
import tailwindcss from '@tailwindcss/vite';

// Every content page prerenders to static HTML in dist/client. The only on-demand route is the visual-editing endpoint (/tina-island).
// One adapter for every host: Vercel and Netlify both publish dist/client as a static site (see vercel.json and netlify.toml).
async function getAdapter() {
	return (await import('@astrojs/node')).default({ mode: 'standalone' });
}

const SITE = process.env.SITE_URL || 'https://www.healingmotionpodiatry.com';


// `tinacms build -c "astro build"` starts Astro with NODE_ENV=development, which would publish drafts.
// A build is always a production build.
if (process.argv.includes('build')) process.env.NODE_ENV = 'production';

// Old live site URLs (Next.js, 21 sitemap URLs) that no longer exist, each 301 to its closest new page (one hop).
// Hub URLs (/areas, /services, /treatments, /conditions) go to the HTML site map, which lists every suburb and service.
const to = (destination) => ({ status: 301, destination });
const REDIRECTS = {
	'/services/custom-orthotics': to('/custom-orthotics'),
	'/services/diabetic-foot-care': to('/diabetic-foot-check'),
	'/services/heel-pain': to('/heel-pain-treatment'),
	'/services/ingrown-toenails': to('/ingrown-toenail-treatment'),
	'/services/sports-injuries': to('/sports-podiatrist'),
	'/services/general-podiatry': to('/'),
	'/blog/how-to-treat-ingrown-toenail-at-home': to('/ingrown-toenail-treatment'),
	'/podiatrist-craigieburn': to('/'),
	'/areas/craigieburn': to('/'),
	'/areas/roxburgh-park': to('/podiatrist-roxburgh-park'),
	'/areas/mickleham': to('/podiatrist-mickleham'),
	'/areas/greenvale': to('/podiatrist-greenvale'),
	'/areas': to('/site-map'),
	'/services': to('/site-map'),
	'/treatments': to('/site-map'),
	'/conditions': to('/site-map'),
	'/blog': to('/'),
};

// https://astro.build/config
export default defineConfig({
	redirects: REDIRECTS,
	site: SITE,
	output: 'static',
	adapter: await getAdapter(),
	// Flat, slashless URLs (/heel-pain), the same shape as the old site.
	trailingSlash: 'never',
	build: {
		format: 'file',
		// Inline the small bundled stylesheet so it never blocks first paint.
		inlineStylesheets: 'always',
	},
	integrations: [
		mdx(),
		sitemap({
			filter: (page) => !page.includes('/thank-you') && !page.includes('/tina-island') && !page.includes('/design-'),
		}),
		tina(),
	],
	vite: {
		plugins: [tailwindcss(), tinaAdminDevRedirect()],
		ssr: {
			noExternal: ['@tinacms/astro', '@tinacms/bridge'],
		},
		build: {
			rollupOptions: {
				onwarn(warning, warn) {
					if (warning.code === 'UNUSED_EXTERNAL_IMPORT' && warning.exporter === 'tinacms/dist/client') return;
					warn(warning);
				},
			},
		},
	},
});
