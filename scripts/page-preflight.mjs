// Pre-flight for one designed page, run BEFORE building: node --experimental-strip-types scripts/page-preflight.mjs <slug> [keyword-file.csv]
// Reads src/page-content/<slug>.ts and src/content/page/<slug>.mdx, fills {{facts}}, and reports what the build check does not:
// words per section, head-phrase density (counted on ALL words, a two-word phrase counts double), near-me count,
// banned wording (including in section copy), first-100-word checks, FAQ word counts, and optional keyword coverage.
// Exit code 1 on any FAIL. Keyword file (optional): CSV with a header and the term in column 1.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const slug = process.argv[2];
const kwFile = process.argv[3];
if (!slug) {
	console.error('usage: node --experimental-strip-types scripts/page-preflight.mjs <slug> [keyword-file.csv]');
	process.exit(2);
}

const page = (await import(new URL(`../src/page-content/${slug}.ts`, import.meta.url).href)).default;
const fm = matter(readFileSync(`${ROOT}src/content/page/${slug}.mdx`, 'utf8')).data;
const factItems = JSON.parse(readFileSync(`${ROOT}src/content/facts/facts.json`, 'utf8')).items;
const facts = Object.fromEntries(factItems.map((i) => [i.key, i.value]));
const fill = (s) => String(s).replace(/\{\{\s*([a-z0-9_]+)\s*\}\}/gi, (w, k) => (k in facts ? facts[k] : w));

const TAB = [];
const add = (sec, t) => t && TAB.push([sec, fill(t)]);
page.sections.forEach((s, i) => {
	const code = `S${i + 1}-${s.type}`;
	for (const k of ['eyebrow', 'h2', 'intro', 'text', 'note']) add(code, s[k]);
	if (s.type === 'hero' || s.type === 'homehero') {
		add(code, fm.h1);
		add(code, fm.answerCapsule);
		s.chips.forEach((c) => add(code, c.text));
	}
	for (const g of s.groups ?? []) {
		add(code, g.title);
		add(code, g.text);
		add(code, g.signsTitle);
		(g.signs ?? []).forEach((x) => add(code, x));
		g.cards.forEach((c) => (add(code, c.title), add(code, c.text)));
	}
	(s.type === 'treatments' ? s.items : []).forEach((c) => (add(code, c.title), add(code, c.text)));
	if (s.type === 'location') {
		add(code, s.hoursTitle);
		add(code, s.suburbsTitle);
		s.suburbs.forEach((x) => add(code, x.label));
	}
	[...(s.paragraphs ?? []), ...(s.bullets ?? [])].forEach((p) => add(code, p));
	if (s.items && typeof s.items[0] === 'string') s.items.forEach((p) => add(code, p));
	for (const list of [s.points, s.cards, s.steps, s.cols]) (list ?? []).forEach((c) => (add(code, c.title), add(code, c.text)));
	(s.tiles ?? []).forEach((c) => (add(code, c.value), add(code, c.label), add(code, c.text)));
	if (s.guides) {
		add(code, s.guides.title);
		s.guides.items.forEach((g) => (add(code, g.label), add(code, g.value), add(code, g.text)));
	}
	if (s.rows) {
		add(code, s.left.title);
		add(code, s.right.title);
		s.rows.forEach((r) => (add(code, r.label), add(code, r.left), add(code, r.right)));
	}
	if (s.yes) {
		add(code, s.yes.title);
		s.yes.items.forEach((x) => add(code, x));
		add(code, s.no.title);
		s.no.items.forEach((x) => add(code, x));
		s.strip.forEach((x) => (add(code, x.value), add(code, x.label)));
	}
	if (s.type === 'faq') (fm.faq ?? []).forEach((f) => (add(code, f.question), add(code, f.answer)));
});

const norm = (t) => t.toLowerCase().replace(/[-‑]/g, ' ').replace(/[^a-z0-9$ ]+/g, ' ').replace(/\s+/g, ' ').trim();
const wordsOf = (t) => norm(t).split(' ').filter(Boolean).length;
const all = TAB.map((x) => x[1]).join('\n');
const nAll = norm(all);
const words = nAll.split(' ').length;
const count = (phrase) => (nAll.match(new RegExp(String.raw`\b` + norm(phrase) + String.raw`\b`, 'g')) ?? []).length;

let fails = 0;
const fail = (m) => ((fails += 1), console.log('FAIL', m));
const ok = (m) => console.log('ok  ', m);

console.log(`\n== ${slug}: ${words} words in main text ==`);
const per = {};
TAB.forEach(([c, t]) => (per[c] = (per[c] ?? 0) + wordsOf(t)));
console.table(per);

const head = fm.primaryTerm;
if (head) {
	const c = count(head);
	const d = ((c * head.split(' ').length) / words) * 100;
	(d > 2.75 ? fail : ok)(`"${head}": ${c} mentions, ${d.toFixed(2)}% (cap 2.75%, counted on all words)`);
	const maxMentions = Math.floor((0.0275 * words) / head.split(' ').length);
	console.log(`     mention budget at ${words} words: ${maxMentions}`);
}
const near = all.match(/\bnear (me|you|by)\b|\bin my area\b/gi) ?? [];
if (fm.kind !== 'trust') (near.length >= 4 && near.length <= 9 ? ok : fail)(`near-me family: ${near.length} (rule 4 to 9)`);
if (/\bnear (me|you|by)\b/i.test(`${fm.seoTitle} ${fm.seoDescription}`)) fail('near me in title or meta');

const BANNED = [/\bbest\b(?!\s+practice)/i, /\bcures?\b|\bcured\b/i, /\bguarantee[sd]?\b/i, /\bno\.?\s?1\b|#1\b|\bnumber one\b/i, /\btestimonial|\bpatient review|\bfive[- ]star\b|★/i, /[–—]/];
BANNED.forEach((re) => {
	const m = all.match(re);
	if (m) fail(`banned wording or dash in section copy: "${m[0]}"`);
});
if (/\b(he|she|his|her|him)\b/i.test(all.replace(/\b(the|she|he)\b(?=[^.]*\b(feet|foot))/gi, ''))) console.log('warn pronoun found: do not guess pronouns for the practitioner');
(fm.seoTitle.length >= 200 && fm.seoTitle.length <= 230 ? ok : fail)(`title ${fm.seoTitle.length} chars (200 to 230)`);
(fm.seoDescription.length >= 120 && fm.seoDescription.length <= 165 ? ok : fail)(`meta ${fm.seoDescription.length} chars`);
const capWords = fm.answerCapsule.trim().split(/\s+/).length;
(capWords >= 40 && capWords <= 65 ? ok : fail)(`capsule ${capWords} words (aim 40 to 60, hard limit 80)`);
const first100 = norm(TAB.filter((x) => x[0].startsWith('S1-')).map((x) => x[1]).join(' ')).split(' ').slice(0, 100).join(' ');
(head && first100.includes(norm(head)) ? ok : fail)('primary term in first 100 words');
const hasPrice = /\$\d/.test(all);
if (hasPrice) (/general guides only/.test(first100) ? ok : fail)('price on page: guide-only line inside first 100 words');
(fm.faq?.length >= 6 && fm.faq.length <= 10 ? ok : fail)(`${fm.faq?.length ?? 0} FAQ items (6 to 10)`);
(fm.faq ?? []).forEach((f, i) => {
	const w = fill(f.answer).trim().split(/\s+/).length;
	(w >= 40 && w <= 80 ? ok : fail)(`FAQ ${i + 1} answer ${w} words (40 to 80)`);
});
const unknown = [...all.matchAll(/\{\{\s*([a-z0-9_]+)\s*\}\}/gi)].filter(([, k]) => !(k in facts));
if (unknown.length) fail(`unknown fact keys: ${unknown.map((u) => u[1]).join(', ')}`);
const tbc = all.match(/TBC/g)?.length ?? 0;
console.log(`info ${tbc} TBC placeholder(s) in text: practitioner must confirm before launch`);
for (let i = 1; i < page.sections.length; i += 1) {
	if (page.sections[i].type === page.sections[i - 1].type) console.log(`warn S${i} and S${i + 1} use the same layout (${page.sections[i].type}) back to back`);
}

if (kwFile) {
	const rows = readFileSync(kwFile, 'utf8').split(/\r?\n/).slice(1).filter(Boolean);
	const present = [];
	const missing = [];
	for (const line of rows) {
		const term = line.match(/^("([^"]|"")*"|[^,]*)/)[0].replace(/^"|"$/g, '');
		(count(term) ? present : missing).push(term);
	}
	console.log(`\nkeyword terms present ${present.length}, absent ${missing.length}`);
	console.log('absent (give each a reason code: NOT-HIRE, OUT-OF-NICHE, OWNED, BRAND, FOREIGN, UNNATURAL, BUDGET, HOLD):\n  ' + missing.join(' | '));
}
console.log(fails ? `\n${fails} FAIL` : '\nall pre-flight checks passed');
process.exit(fails ? 1 : 0);
