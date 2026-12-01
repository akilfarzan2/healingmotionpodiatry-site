// Build-time content check (playbook section 12.4). A page cannot ship without its required front matter,
// and every ledger page must exist as a file with the right filename.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, basename, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { PAGES } from '../data/architecture.mjs';
import { validatePage } from './lib/content-rules.mjs';

// fileURLToPath decodes %20 and drive letters; URL.pathname does not (the folder name has spaces).
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIR = join(ROOT, 'src', 'content', 'page');
const FACTS = join(ROOT, 'src', 'content', 'facts', 'facts.json');

if (!existsSync(DIR)) {
	process.stderr.write('ERROR content check: src/content/page does not exist. Run `npm run stubs`.\n');
	process.exit(1);
}

const factKeys = new Set(existsSync(FACTS) ? JSON.parse(readFileSync(FACTS, 'utf8')).items.map((i) => i.key) : []);
const files = readdirSync(DIR).filter((f) => ['.md', '.mdx'].includes(extname(f)));
const slugs = new Set(files.map((f) => basename(f, extname(f))));

let errors = 0;
let warnings = 0;
let stubs = 0;

for (const page of PAGES) {
	if (!slugs.has(page.slug)) {
		errors += 1;
		process.stderr.write(`ERROR ledger page "${page.slug}" has no content file\n`);
	}
}
const ledger = new Set(PAGES.map((p) => p.slug));
for (const slug of slugs) {
	if (!ledger.has(slug)) {
		errors += 1;
		process.stderr.write(`ERROR content file "${slug}" is not in the ledger (data/architecture.mjs)\n`);
	}
}

for (const file of files) {
	const slug = basename(file, extname(file));
	const parsed = matter(readFileSync(join(DIR, file), 'utf8'));
	if (parsed.data.status === 'stub') stubs += 1;
	for (const issue of validatePage(parsed.data, { slug, body: parsed.content, factKeys })) {
		if (issue.level === 'error') {
			errors += 1;
			process.stderr.write(`ERROR ${slug}: ${issue.message}\n`);
		} else {
			warnings += 1;
			if (parsed.data.status !== 'stub') process.stdout.write(`warn  ${slug}: ${issue.message}\n`);
		}
	}
}

process.stdout.write(`content check: ${files.length} pages (${stubs} stubs), ${errors} errors, ${warnings} warnings\n`);
if (files.length === 0) {
	process.stderr.write('ERROR content check found no content files; the check would pass without checking anything.\n');
	process.exit(1);
}
if (errors > 0) process.exit(1);
