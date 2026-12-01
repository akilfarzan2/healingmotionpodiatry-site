import { defineConfig } from 'tinacms';
import { PageCollection } from './collections/page';
import { SiteSettingsCollection } from './collections/site-settings';
import { FactsCollection } from './collections/facts';

const branch = process.env.GITHUB_BRANCH || process.env.VERCEL_GIT_COMMIT_REF || 'main';

export default defineConfig({
	branch,

	// Local editing needs neither. They are added when GitHub and the host are connected.
	clientId: process.env.PUBLIC_TINA_CLIENT_ID,
	token: process.env.TINA_TOKEN,

	build: {
		outputFolder: 'admin',
		publicFolder: 'public',
	},
	media: {
		tina: {
			mediaRoot: 'images',
			publicFolder: 'public',
		},
	},
	schema: {
		collections: [PageCollection, SiteSettingsCollection, FactsCollection],
	},
});
