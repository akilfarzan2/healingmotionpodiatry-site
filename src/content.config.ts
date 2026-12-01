/**
 * Content comes from TinaCMS (see src/lib/data.ts), not Astro's content layer. The JSON collections are
 * declared only so Astro does not warn about src/content/config and src/content/facts.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const config = defineCollection({
	loader: glob({ pattern: '**/*.json', base: 'src/content/config' }),
});

const facts = defineCollection({
	loader: glob({ pattern: '**/*.json', base: 'src/content/facts' }),
});

export const collections = { config, facts };
