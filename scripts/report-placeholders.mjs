// Lists every placeholder still on the site: facts flagged "confirm", facts showing TBC, stub and draft pages,
// and any TBC/TODO left in page content. Normal builds only REPORT. With --strict (npm run check:launch) it
// FAILS, so nothing unreal goes live. This never blocks building or designing.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, basename, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const strict = process.argv.includes('--strict');
const facts = JSON.parse(readFileSync(join(ROOT, 'src', 'content', 'facts', 'facts.json'), 'utf8')).items;
const config = JSON.parse(readFileSync(join(ROOT, 'src', 'content', 'config', 'config.json'), 'utf8'));

const pending = [];
for (const f of facts) {
	if (f.confirm || /\bTBC\b/.test(f.value)) pending.push(`fact ${f.key}: "${f.value}"${f.confirm ? ' (flagged to confirm)' : ''}`);
}
if (!config.practitioner.ahpraNumber) pending.push('AHPRA registration number is empty (verify on the public register, then add it)');
if (!config.business.email) pending.push('business email is empty');
if (!config.business.sameAs.length) pending.push('no official profile links (Google Business, Facebook, LinkedIn) yet');

const dir = join(ROOT, 'src', 'content', 'page');
let stubs = 0;
let drafts = 0;
if (existsSync(dir)) {
	for (const file of readdirSync(dir).filter((f) => ['.md', '.mdx'].includes(extname(f)))) {
		const { data, content } = matter(readFileSync(join(dir, file), 'utf8'));
		const slug = basename(file, extname(file));
		if (data.status === 'stub') stubs += 1;
		else if (data.status === 'draft') drafts += 1;
		if (data.status !== 'stub' && /\bTBC\b|\bTODO\b/.test(`${JSON.stringify(data)}\n${content}`)) pending.push(`page ${slug}: contains TBC or TODO`);
	}
}
if (stubs) pending.push(`${stubs} stub page(s) not written yet`);
if (drafts) pending.push(`${drafts} page(s) still in draft`);

process.stdout.write(`placeholders: ${pending.length} outstanding\n`);
for (const line of pending) process.stdout.write(`  - ${line}\n`);
if (strict && pending.length > 0) {
	process.stderr.write('ERROR launch check failed: resolve the placeholders above before going live.\n');
	process.exit(1);
}
