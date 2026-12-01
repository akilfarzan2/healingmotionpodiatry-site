/**
 * STARTER for a new designed page. Copy to src/page-content/<slug>.ts (the file name must equal the page slug) and
 * replace every sample. Files starting with "_" are never served. Recipe, rules and checklist: docs/PAGE-RECIPE.md.
 *
 * Front matter (title 200 to 230 chars, meta, H1, answer capsule, 6 to 10 FAQ, quick facts, review date) stays in
 * src/content/page/<slug>.mdx. Put every changeable fact (fees, turnaround) in facts.json and write {{key}} here.
 * Word caps in the comments are for the copy inside each slot, so the layout never turns into a wall of text.
 * Never put two sections of the same type next to each other, and alternate light, soft and dark backgrounds.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		// S1 hero. Capsule (front matter) must carry the target phrase AND one hard fact. Chips max 3, 6 words each.
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic', // 'orthotic' or 'generic'; add art in public/images/art/ first
			artAlt: 'PRIMARY KEYWORD plus Craigieburn, then a short description of the picture',
			chips: [
				{ icon: 'scan', text: 'Assessment first' },
				{ icon: 'clock', text: 'Open Monday to Saturday, 9 to 5' },
				{ icon: 'pin', text: '70 Central Park Avenue, Craigieburn' },
			],
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
			// note: 'Prices on this page are general guides only, not a quote. Your final fee is confirmed after your assessment.', // required when any $ figure is on the page
		},
		// split: definition beside a drawn diagram. 2 paragraphs, max 60 words each; 3 points, title 3 words, text 12 words.
		{
			type: 'split',
			id: 'what-it-is',
			eyebrow: 'What it is',
			h2: 'What is TOPIC and how does it work?',
			paragraphs: ['Answer in the first sentence.', 'Second paragraph.'],
			art: 'orthotic-parts', // add a new diagram key in SplitSection.astro for other topics
			artAlt: 'Describe the diagram',
			points: [
				{ icon: 'heel', title: 'Part one', text: 'Short line.' },
				{ icon: 'arch', title: 'Part two', text: 'Short line.' },
				{ icon: 'foot', title: 'Part three', text: 'Short line.' },
			],
		},
		// cards: 3 or 6 cards, title 5 words, text 20 words, each card links to its own page. tone: 'light' | 'soft' | 'dark'.
		{
			type: 'cards',
			id: 'who-it-helps',
			tone: 'soft',
			// layout: 'bento', // exactly 6 cards: first card is the large lead (add art: 'heel-pain' or a new CardArt key)
			eyebrow: 'Who it helps',
			h2: 'Who needs TOPIC?',
			intro: 'One or two sentences, max 35 words.',
			cards: [
				{ icon: 'heel', title: 'Card one', text: 'About twenty words.', href: '/some-page' },
				{ icon: 'flat', title: 'Card two', text: 'About twenty words.', href: '/some-page' },
				{ icon: 'arch', title: 'Card three', text: 'About twenty words.', href: '/some-page' },
			],
		},
		// band: dark checklist plus booking button. 4 to 6 items, max 9 words each.
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to see a podiatrist',
			h2: 'When should you see a podiatrist about TOPIC?',
			text: 'One or two sentences, max 35 words.',
			items: ['Sign one', 'Sign two', 'Sign three', 'Sign four'],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		// steps: 3 to 5 steps, title 3 words, text 22 words. The intro must answer the H2 in its first sentence.
		{
			type: 'steps',
			id: 'the-process',
			eyebrow: 'The process',
			h2: 'How TOPIC works, step by step',
			intro: 'It happens in N steps: name them. Max 35 words.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'About twenty words.' },
				{ icon: 'prints', title: 'Gait check', text: 'About twenty words.' },
				{ icon: 'check', title: 'Review', text: 'About twenty words.' },
			],
		},
		// compare: 4 to 6 rows, cell max 12 words. Note: name sources in plain text, never link them.
		{
			type: 'compare',
			id: 'compare',
			eyebrow: 'The difference',
			h2: 'OPTION A vs OPTION B',
			intro: 'One sentence, max 35 words.',
			left: { title: 'Option A', tag: 'Tag' },
			right: { title: 'Option B', tag: 'Tag' },
			rows: [{ label: 'Made from', left: 'Short.', right: 'Short.' }],
			note: 'Evidence note with the source named.',
		},
		// facts: exactly 3 tiles. value max 3 words, text max 22 words. Optional tone: 'soft'.
		{
			type: 'facts',
			id: 'facts',
			eyebrow: 'Good to know',
			h2: 'Heading',
			tiles: [
				{ icon: 'clock', visual: 'range', range: { from: 1, to: 5, max: 6, unit: 'years' }, value: '1 to 5 years', label: 'Label', text: 'About twenty words.' },
				{ icon: 'shoe', visual: 'steps', value: 'Gradual', label: 'Label', text: 'About twenty words.' },
				{ icon: 'search', visual: 'check', value: 'Review', label: 'Label', text: 'About twenty words.' },
			],
		},
		// panels: honest scoping. 4 items per side, max 16 words each; strip of 3 facts; one link.
		{
			type: 'panels',
			id: 'when-not',
			eyebrow: 'Honest advice',
			h2: 'When TOPIC is not the answer',
			intro: 'First sentence answers the heading. Max 35 words.',
			yes: { title: 'It can suit you when', items: ['Item', 'Item'] },
			no: { title: 'Something else may suit better when', items: ['Item', 'Item'] },
			strip: [
				{ value: 'Assessment first', label: 'before any prescription' },
				{ value: 'Several options', label: 'explained' },
			],
			link: { label: 'Learn about another option', href: '/some-page' },
		},
		// funding: only on pages with a cost H2. 3 columns, text max 30 words. Figures: labelled general guides, sources named
		// in the note (plain text), never linked. The hero note above is required when figures appear.
		{
			type: 'funding',
			id: 'cost',
			eyebrow: 'Cost and rebates',
			h2: 'TOPIC cost and rebates',
			intro: 'Disclaimer in the intro: general guides only, not a quote. Max 45 words.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'Verified wording only.' },
				{ icon: 'shield', title: 'Private health', text: 'Verified wording only.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'Verified wording only.' },
			],
			guides: {
				title: 'General price guides',
				items: [
					{ label: 'Published guides', value: '$000 to $000', range: { from: 0, to: 0, max: 1200 }, text: 'Published by Australian podiatry clinics.' },
					{ label: 'Our price', value: '{{fee_key}}', text: 'Confirmed after your assessment.' },
				],
			},
			note: 'Guide only, not a quote or a fixed price. Sources, read MONTH YEAR: generic wording, never a clinic name.',
		},
		// profile: monogram card, no stock photo, no testimonials. Bullets come from the practitioner config only.
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Max 45 words. No pronouns for the practitioner.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		// faq: renders the front matter FAQ, always open. 6 to 10 questions, answers 40 to 80 words, first sentence answers.
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers before you book.' },
		// related: 3 cards that link to real pages.
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'bolt', title: 'Page one', text: 'About twenty words.', href: '/some-page' },
				{ icon: 'prints', title: 'Page two', text: 'About twenty words.', href: '/some-page' },
				{ icon: 'heel', title: 'Page three', text: 'About twenty words.', href: '/some-page' },
			],
		},
		// Also available: { type: 'prose', eyebrow, h2, paragraphs: [...], aside: { title, items: [...] } } for condition pages
		// ("what it is" with a symptoms card). Not used on the pilot, so check its layout on /design-sections first.
	],
};

export default page;
