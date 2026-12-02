// Small SEO helpers: canonical URLs, indexing switch, robots.txt and llms.txt builders.

/**
 * Flat URLs, no trailing slash and no ".html" (the old site was slashless too). The root keeps its slash.
 * With build.format "file", Astro reports /heel-pain.html as the pathname, so the extension is stripped here.
 */
export function canonicalUrl(path: string, siteUrl: string): string {
	const clean = path.startsWith('/') ? path : `/${path}`;
	const noExt = clean.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
	const trimmed = noExt.length > 1 && noExt.endsWith('/') ? noExt.slice(0, -1) : noExt;
	return new URL(trimmed || '/', siteUrl).toString();
}

/** Indexing stays off until launch. Only the literal string "true" turns it on. */
export function isIndexingAllowed(flag: string | undefined): boolean {
	return flag === 'true';
}

// Indexing is on for production deploys (Vercel production, Netlify production context) and off for previews and local builds.
// PUBLIC_ALLOW_INDEXING overrides either way ("true" or "false"). Read at build time, in node.
export function indexingFlag(): string | undefined {
	const set = process.env.PUBLIC_ALLOW_INDEXING || import.meta.env.PUBLIC_ALLOW_INDEXING;
	if (set) return set;
	return process.env.VERCEL_ENV === 'production' || process.env.CONTEXT === 'production' ? 'true' : undefined;
}

// Crawlers that read the web for AI answers. Allowed once indexing is on (playbook section 8).
export const AI_CRAWLERS = [
	'GPTBot',
	'OAI-SearchBot',
	'ChatGPT-User',
	'ClaudeBot',
	'Claude-SearchBot',
	'Claude-User',
	'PerplexityBot',
	'Google-Extended',
	'Applebot-Extended',
	'CCBot',
];

export function robotsTxt(opts: { allowIndexing: boolean; siteUrl: string }): string {
	if (!opts.allowIndexing) {
		return ['User-agent: *', 'Disallow: /', ''].join('\n');
	}
	const lines = ['User-agent: *', 'Allow: /', 'Disallow: /admin/', 'Disallow: /api/', 'Disallow: /tina-island/', ''];
	for (const bot of AI_CRAWLERS) lines.push(`User-agent: ${bot}`, 'Allow: /', '');
	lines.push(`Sitemap: ${new URL('/sitemap-index.xml', opts.siteUrl).toString()}`, '');
	return lines.join('\n');
}

export interface LlmsLink {
	title: string;
	path: string;
	description?: string;
}

export interface LlmsSection {
	heading: string;
	links: LlmsLink[];
}

export function llmsTxt(opts: { name: string; summary: string; siteUrl: string; sections: LlmsSection[] }): string {
	const out = [`# ${opts.name}`, '', `> ${opts.summary}`, ''];
	for (const section of opts.sections) {
		if (section.links.length === 0) continue;
		out.push(`## ${section.heading}`, '');
		for (const link of section.links) {
			const url = canonicalUrl(link.path, opts.siteUrl);
			out.push(link.description ? `- [${link.title}](${url}): ${link.description}` : `- [${link.title}](${url})`);
		}
		out.push('');
	}
	return out.join('\n');
}
