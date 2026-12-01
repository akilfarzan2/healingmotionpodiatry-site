// Creates one content file per ledger entry that does not already exist. Never overwrites a written page.
// Stubs carry status: stub, so the build shows them as warnings and the LAUNCH check fails while any remain.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGES } from '../data/architecture.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIR = join(ROOT, 'src', 'content', 'page');
mkdirSync(DIR, { recursive: true });

const q = (s) => JSON.stringify(String(s));
let created = 0;

PAGES.forEach((page, index) => {
	const file = join(DIR, `${page.slug}.mdx`);
	if (existsSync(file)) return;
	const title = page.slug === 'home' ? 'Podiatrist Craigieburn | Healing Motion Podiatry' : `${page.name} | Healing Motion Podiatry`;
	const lines = [
		'---',
		`seoTitle: ${q(title)}`,
		`seoDescription: ${q('STUB: description not written yet.')}`,
		`kind: ${page.kind}`,
		`h1: ${q(page.name)}`,
		`primaryTerm: ${q(page.primaryTerm)}`,
		`category: ${q(page.category)}`,
		`navGroup: ${q(page.navGroup)}`,
		`navLabel: ${q(page.name)}`,
		`navOrder: ${index}`,
		`wave: ${page.wave}`,
		'status: stub',
		'---',
		'',
		'This page has not been written yet.',
		'',
	];
	writeFileSync(file, lines.join('\n'));
	created += 1;
});

process.stdout.write(`gen-stubs: ${created} created, ${PAGES.length - created} already existed (${PAGES.length} pages in the ledger)\n`);
