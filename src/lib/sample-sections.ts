/**
 * LAYOUT SAMPLE ONLY. Realistic lengths so the section library can be judged, shown on /design-sections (noindex,
 * not linked, not in the sitemap). This is not page copy and makes no claims about the clinic.
 */
import type { Section } from './sections';

const CARD = 'Sample card text of about twenty words showing how a condition card reads, with the icon above the title.';
const STEP = 'Sample step text of about twenty words so the timeline columns can be judged for balance and wrapping.';
const COL = 'Sample column text of about twenty words for one funding source and how it works.';
const REL = 'Sample related card text of about twenty words showing how the link cards sit at the end of a page.';
const ROW_A = 'Sample text for the first option in this row.';
const ROW_B = 'Sample text for the second option in this row.';

export const SAMPLE_H1 = 'Custom Orthotics';
export const SAMPLE_CAPSULE =
	'Custom orthotics are shoe inserts made from an assessment of your feet and how you walk. Sample capsule text of about fifty words shows how the hero copy block sits beside the illustration, with the quick facts under it and the buttons below.';
export const SAMPLE_FAQ = [
	{
		question: 'Sample question one about the topic?',
		answer: 'Sample answer of about fifty words so the always-open question and answer list can be judged for rhythm, spacing and line length. This text is a layout stand-in and is replaced by sourced copy on the real page. It makes no claims about the clinic or its services at all.',
	},
	{
		question: 'Sample question two, a little longer so wrapping can be checked?',
		answer: 'Another sample answer of about fifty words. The rule under each item, the heading weight and the answer colour are what matter here. Nothing in this paragraph is a statement about orthotics, rebates, prices or results, and none of it will be published.',
	},
	{
		question: 'Sample question three?',
		answer: 'A third sample answer, about fifty words long, to show three items stacked beside the heading block. On phones the heading sits above the list. Layout stand-in text only, with no clinical or commercial claims, and never published on the live site.',
	},
];

export const SAMPLE_SECTIONS: Section[] = [
	{
		type: 'hero',
		eyebrow: 'Layout sample',
		art: 'orthotic',
		artAlt: 'Exploded view of a custom orthotic: top cover, shell and heel support',
		chips: [
			{ icon: 'scan', text: 'Assessment first' },
			{ icon: 'card', text: 'Sample chip two' },
			{ icon: 'shield', text: 'Sample chip three' },
		],
		ctas: [
			{ label: 'Book online', kind: 'book' },
			{ label: '', kind: 'call' },
		],
	},
	{
		type: 'split',
		eyebrow: 'Layout sample',
		h2: 'Sample heading beside a labelled diagram?',
		paragraphs: ['Sample paragraph of about forty words so the copy column and the drawn diagram can be judged together. Layout stand-in only.'],
		art: 'orthotic-parts',
		artAlt: 'Top view of a custom orthotic with the heel cup, arch contour and forefoot zone marked',
		points: [{ icon: 'heel', title: 'Sample part one', text: 'Sample line.' }, { icon: 'arch', title: 'Sample part two', text: 'Sample line.' }, { icon: 'foot', title: 'Sample part three', text: 'Sample line.' }],
	},
	{
		type: 'band',
		eyebrow: 'Layout sample',
		h2: 'Sample dark band heading?',
		text: 'Sample line that introduces the checklist and the booking button.',
		items: ['Sample sign one', 'Sample sign two', 'Sample sign three', 'Sample sign four'],
		cta: { label: 'Book an assessment', kind: 'book' },
	},
	{
		type: 'facts',
		eyebrow: 'Layout sample',
		h2: 'Sample fact tiles heading',
		tiles: [{ icon: 'clock', value: 'Sample 1', label: 'Label one', text: COL }, { icon: 'shoe', value: 'Sample 2', label: 'Label two', text: COL }, { icon: 'search', value: 'Sample 3', label: 'Label three', text: COL }],
	},
	{
		type: 'panels',
		eyebrow: 'Layout sample',
		h2: 'Sample two-panel heading',
		yes: { title: 'Sample suits you when', items: [ROW_A, ROW_B] },
		no: { title: 'Sample something else when', items: [ROW_A, ROW_B] },
		strip: [{ value: 'Sample fact', label: 'sample label' }, { value: 'Sample fact two', label: 'sample label' }],
		link: { label: 'Sample link', href: '/custom-orthotics' },
	},
	{
		type: 'cards',
		id: 'who-needs',
		eyebrow: 'Who it helps',
		h2: 'Who needs custom orthotics?',
		intro: 'Sample intro line that introduces the six cards below and links each one to its own condition page.',
		cards: [
			{ icon: 'heel', title: 'Plantar fasciitis', text: CARD, href: '/plantar-fasciitis-treatment' },
			{ icon: 'flat', title: 'Flat feet', text: CARD, href: '/flat-feet-treatment' },
			{ icon: 'arch', title: 'Heel pain', text: CARD, href: '/heel-pain-treatment' },
			{ icon: 'bunion', title: 'Bunions', text: CARD, href: '/bunion-treatment' },
			{ icon: 'shoe', title: 'Running and sport', text: CARD, href: '/running-gait-analysis' },
			{ icon: 'child', title: 'Children', text: CARD, href: '/kids-podiatrist' },
		],
	},
	{
		type: 'compare',
		id: 'vs-insoles',
		eyebrow: 'The difference',
		h2: 'Custom orthotics vs off-the-shelf insoles',
		intro: 'Sample intro for the comparison table.',
		left: { title: 'Off-the-shelf insoles', tag: 'Sample option A' },
		right: { title: 'Custom orthotics', tag: 'Sample option B' },
		rows: [
			{ label: 'Made from', left: ROW_A, right: ROW_B },
			{ label: 'Fit', left: ROW_A, right: ROW_B },
			{ label: 'Review', left: ROW_A, right: ROW_B },
			{ label: 'Cost', left: ROW_A, right: ROW_B },
		],
		note: 'Sample note line: named sources go here when the real page is written.',
	},
	{
		type: 'steps',
		id: 'how-made',
		eyebrow: 'The process',
		h2: 'How custom orthotics are made',
		intro: 'Sample intro line for the five-step timeline.',
		steps: [
			{ icon: 'clipboard', title: 'Assessment', text: STEP },
			{ icon: 'prints', title: 'Gait check', text: STEP },
			{ icon: 'scan', title: 'Scan', text: STEP },
			{ icon: 'ruler', title: 'Design', text: STEP },
			{ icon: 'check', title: 'Fit and review', text: STEP },
		],
	},
	{
		type: 'funding',
		id: 'cost',
		eyebrow: 'Cost and rebates',
		h2: 'Custom orthotics cost and rebates',
		intro: 'Sample intro line for the funding panel. Real figures appear only as labelled general guides with a guide-only note.',
		cols: [
			{ icon: 'card', title: 'Private health', text: COL },
			{ icon: 'people', title: 'NDIS', text: COL },
			{ icon: 'shield', title: 'DVA and other', text: COL },
		],
		note: 'Sample guide-only note: figures are general guides, not a quote. Named sources are never linked.',
	},
	{
		type: 'prose',
		id: 'when-to-see',
		eyebrow: 'When to see a podiatrist',
		h2: 'Sample question-style heading for a condition page?',
		paragraphs: [
			'Sample paragraph one of about forty words so the prose column, line length and the symptom card beside it can be judged. This is a layout stand-in only.',
			'Sample paragraph two of about forty words. It shows the spacing between paragraphs and how the heading and copy sit against the aside card on desktop and tablet.',
		],
		aside: { title: 'Sample signs to watch for', items: ['Sample sign one', 'Sample sign two', 'Sample sign three', 'Sample sign four'] },
	},
	{
		type: 'profile',
		eyebrow: 'Your podiatrist',
		h2: 'Seen by Husein Al Zurifi',
		text: 'Sample profile text of about forty words. Credentials come from the practice settings; the registration number is shown only once it has been verified. No testimonials or ratings appear anywhere on the site.',
		bullets: ['Sample point one', 'Sample point two', 'Sample point three'],
		cta: { label: 'Book with Husein', kind: 'book' },
	},
	{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers before you book.' },
	{
		type: 'related',
		eyebrow: 'Related care',
		h2: 'Related treatments and conditions',
		cards: [
			{ icon: 'bolt', title: 'Custom orthotics', text: REL, href: '/custom-orthotics' },
			{ icon: 'prints', title: 'Gait analysis', text: REL, href: '/gait-analysis' },
			{ icon: 'heel', title: 'Heel pain', text: REL, href: '/heel-pain-treatment' },
		],
	},
];
