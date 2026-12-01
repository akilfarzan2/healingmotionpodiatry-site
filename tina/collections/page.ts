import type { Collection } from 'tinacms';

const NAV_GROUPS = [
	'Heel & Foot Pain',
	'Toes & Joints',
	'Nails & Skin',
	'Orthotics & Gait',
	'Sports',
	'Kids',
	'Diabetic Care',
	'Funding & Fees',
	'Areas We Serve',
	'The Clinic',
];

// Every page of the site. The filename is the URL: heel-pain.mdx is served at /heel-pain (flat, one segment).
// The home page is the "home" document served at "/".
export const PageCollection: Collection = {
	name: 'page',
	label: 'Pages',
	path: 'src/content/page',
	format: 'mdx',
	ui: {
		router: ({ document }) => (document._sys.filename === 'home' ? '/' : `/${document._sys.filename}`),
	},
	fields: [
		{
			type: 'string',
			name: 'seoTitle',
			label: 'Browser and search title',
			isTitle: true,
			required: true,
			description: 'Shown in the tab and in Google. 200 to 230 characters, main term first, brand last (project rule).',
		},
		{ type: 'string', name: 'seoDescription', label: 'Search description', required: true, ui: { component: 'textarea' }, description: '150 to 160 characters.' },
		{ type: 'string', name: 'h1', label: 'Main heading (H1)', required: true },
		{ type: 'string', name: 'primaryTerm', label: 'Main search term this page targets' },
		{
			type: 'string',
			name: 'kind',
			label: 'Page type',
			required: true,
			options: ['home', 'category', 'service', 'condition', 'funding', 'suburb', 'hub', 'trust'],
		},
		{ type: 'string', name: 'category', label: 'Parent category (slug, services only)' },
		{ type: 'string', name: 'navGroup', label: 'Menu group', options: NAV_GROUPS },
		{ type: 'string', name: 'navLabel', label: 'Menu label' },
		{ type: 'number', name: 'navOrder', label: 'Menu order' },
		{ type: 'string', name: 'wave', label: 'Build wave', options: ['A', 'B', 'C', 'D', 'L'] },
		{
			type: 'string',
			name: 'status',
			label: 'Status',
			options: ['stub', 'draft', 'live'],
			description: 'A stub is an empty placeholder. The launch check fails while any stub or draft remains.',
		},
		{ type: 'string', name: 'quickFacts', label: 'Quick facts (bold snapshot at the top)', list: true },
		{ type: 'string', name: 'answerCapsule', label: 'Answer capsule (40 to 60 words)', ui: { component: 'textarea' } },
		{
			type: 'object',
			name: 'faq',
			label: 'Questions and answers (always shown open)',
			list: true,
			ui: { itemProps: (item: Record<string, string>) => ({ label: item?.question }) },
			fields: [
				{ type: 'string', name: 'question', label: 'Question', required: true },
				{ type: 'string', name: 'answer', label: 'Answer (40 to 80 words)', required: true, ui: { component: 'textarea' } },
			],
		},
		{ type: 'string', name: 'related', label: 'Related pages (slugs)', list: true },
		{ type: 'datetime', name: 'lastReviewed', label: 'Last clinically reviewed' },
		{
			type: 'rich-text',
			name: 'body',
			label: 'Page content',
			isBody: true,
		},
	],
};
