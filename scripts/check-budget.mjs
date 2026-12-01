// Post-build performance budget check. Reads the built site in dist/client and fails the build over budget.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { BUDGET, evaluateBudget, kb } from './lib/budget.mjs';

// fileURLToPath decodes %20 and drive letters; URL.pathname does not (the folder name has spaces).
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const OUT = join(ROOT, 'dist', 'client');

/** @param {string} dir @param {string[]} [acc] */
function walk(dir, acc = []) {
	for (const name of readdirSync(dir)) {
		const p = join(dir, name);
		if (statSync(p).isDirectory()) walk(p, acc);
		else acc.push(p);
	}
	return acc;
}

if (!existsSync(OUT)) {
	process.stderr.write('ERROR budget check: no build output found in dist/client. Run `npm run build` first.\n');
	process.exit(1);
}

// The Tina editor (dist/client/admin) is a separate app that visitors never load.
const ADMIN = join(OUT, 'admin');
const files = walk(OUT).filter((f) => !f.startsWith(ADMIN));
const gz = (buf) => gzipSync(buf).length;

// Script and stylesheet FILES loaded by pages (inline blocks are measured per page below).
const jsFileGz = files.filter((f) => extname(f) === '.js').reduce((sum, f) => sum + gz(readFileSync(f)), 0);
const cssFileGz = files.filter((f) => extname(f) === '.css').reduce((sum, f) => sum + gz(readFileSync(f)), 0);

// Inline <script> (not JSON-LD) and <style> blocks: measure the worst page for each.
let worstInlineCss = 0;
let worstInlineJs = 0;
let worstPage = '';
for (const f of files.filter((p) => extname(p) === '.html')) {
	const html = readFileSync(f, 'utf8');
	const styles = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n');
	const scripts = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)]
		.filter((m) => !/ld\+json/.test(m[1]))
		.map((m) => m[2])
		.join('\n');
	const cssSize = styles ? gz(Buffer.from(styles)) : 0;
	const jsSize = scripts ? gz(Buffer.from(scripts)) : 0;
	if (cssSize > worstInlineCss) {
		worstInlineCss = cssSize;
		worstPage = f.replace(OUT, '');
	}
	worstInlineJs = Math.max(worstInlineJs, jsSize);
}

const sizes = { jsGzBytes: jsFileGz + worstInlineJs, cssGzBytes: cssFileGz + worstInlineCss };
process.stdout.write(`budget check: JS ${kb(sizes.jsGzBytes)} gz (limit ${kb(BUDGET.jsGzBytes)}), CSS ${kb(sizes.cssGzBytes)} gz (limit ${kb(BUDGET.cssGzBytes)}, worst page ${worstPage || 'n/a'})\n`);
const breaches = evaluateBudget(sizes);
for (const b of breaches) process.stderr.write(`ERROR ${b}\n`);
if (breaches.length) process.exit(1);
