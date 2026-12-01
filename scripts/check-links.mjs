// Post-build link check. Fails the build when
//  1. any ledger page is NOT linked directly from the home page HTML (the one-click rule), or
//  2. any internal link on any page points at a page that was not built (broken link).
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGES } from '../data/architecture.mjs';
import { extractHrefs, fileForPath, internalPath, notLinkedFromHome } from './lib/links-rules.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const OUT = join(ROOT, 'dist', 'client');
const ORIGIN = 'https://www.healingmotionpodiatry.com';

if (!existsSync(OUT)) {
	process.stderr.write('ERROR link check: no build output found in dist/client. Run `npm run build` first.\n');
	process.exit(1);
}

const ADMIN = join(OUT, 'admin');
/** @param {string} dir @param {string[]} [acc] */
function walk(dir, acc = []) {
	for (const name of readdirSync(dir)) {
		const p = join(dir, name);
		if (statSync(p).isDirectory()) walk(p, acc);
		else acc.push(p);
	}
	return acc;
}
const htmlFiles = walk(OUT).filter((f) => extname(f) === '.html' && !f.startsWith(ADMIN));
const built = new Set(walk(OUT).map((f) => f.slice(OUT.length + 1).replace(/\\/g, '/')));

let errors = 0;

const homeFile = join(OUT, 'index.html');
if (!existsSync(homeFile)) {
	process.stderr.write('ERROR link check: dist/client/index.html is missing\n');
	process.exit(1);
}
const homeLinks = new Set(extractHrefs(readFileSync(homeFile, 'utf8')).map((h) => internalPath(h, ORIGIN)).filter(Boolean));
const missingFromHome = notLinkedFromHome(PAGES.map((p) => p.slug), homeLinks);
for (const slug of missingFromHome) {
	errors += 1;
	process.stderr.write(`ERROR one-click rule: /${slug} is not linked from the home page\n`);
}

let checked = 0;
for (const file of htmlFiles) {
	const page = file.slice(OUT.length).replace(/\\/g, '/');
	for (const href of extractHrefs(readFileSync(file, 'utf8'))) {
		const path = internalPath(href, ORIGIN);
		if (!path) continue;
		checked += 1;
		const target = fileForPath(path);
		const isAsset = /\.[a-z0-9]+$/i.test(path);
		if (!(isAsset ? built.has(path.slice(1)) : built.has(target))) {
			errors += 1;
			process.stderr.write(`ERROR broken link on ${page}: ${href}\n`);
		}
	}
}

process.stdout.write(`link check: ${htmlFiles.length} pages, ${checked} internal links, ${PAGES.length - 1 - missingFromHome.length}/${PAGES.length - 1} pages linked from home, ${errors} errors\n`);
if (errors > 0) process.exit(1);
