// Link rules (playbook 4.4, the one-click rule). Pure functions so they can be unit tested.

/** All href values in an HTML string, de-duplicated. */
export function extractHrefs(html) {
	return [...new Set([...html.matchAll(/<a\b[^>]*?\shref=(?:"([^"]*)"|'([^']*)')/gi)].map((m) => m[1] ?? m[2]))];
}

/** Internal path (no query, no hash, no trailing slash except the root), or null for external/mailto/tel/anchor links. */
export function internalPath(href, siteOrigin) {
	if (!href || href.startsWith('#') || /^(mailto:|tel:|javascript:)/i.test(href)) return null;
	let url;
	try {
		url = new URL(href, siteOrigin);
	} catch {
		return null;
	}
	if (url.origin !== new URL(siteOrigin).origin) return null;
	const path = url.pathname.length > 1 ? url.pathname.replace(/\/$/, '') : url.pathname;
	return path;
}

/** Built file for a flat URL: "/" -> index.html, "/heel-pain" -> heel-pain.html. */
export function fileForPath(path) {
	return path === '/' ? 'index.html' : `${path.slice(1)}.html`;
}

/**
 * One-click rule: every ledger slug must be linked directly from the home page HTML.
 * @param {string[]} slugs ledger slugs (including "home")
 * @param {Set<string>} homeLinks internal paths linked from the home page
 * @returns {string[]} slugs NOT linked from home
 */
export function notLinkedFromHome(slugs, homeLinks) {
	return slugs.filter((slug) => slug !== 'home' && !homeLinks.has(`/${slug}`));
}
