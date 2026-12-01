/**
 * /custom-orthotics: section copy and layout order (pilot page). Front matter (title, description, H1, capsule, FAQ,
 * quick facts, review date) lives in src/content/page/custom-orthotics.mdx. {{keys}} are filled from facts.json.
 * Figures: Medicare rebate from MBS item 10962; price guides and lifespan from published clinic pages (read 2026-11-22);
 * evidence from the 2018 BJSM meta-analysis and the Cochrane summary. Sources are named in plain text, never linked.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'orthotic',
			artSrc: '/images/hero/custom-orthotics-craigieburn.webp',
			artAlt: "Custom orthotics in Craigieburn: pair of blue custom orthotic insoles",
			chips: [
				{ icon: 'scan', text: 'Assessment first' },
				{ icon: 'clock', text: 'Open Monday to Saturday, 9 to 5' },
				{ icon: 'pin', text: '70 Central Park Avenue, Craigieburn' },
			],
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
			note: 'Prices on this page are general guides only, not a quote. Your final fee is confirmed after your assessment.',
		},
		{
			type: 'split',
			id: 'what-are-custom-orthotics',
			eyebrow: 'What they are',
			h2: 'What are custom orthotics and how do they work?',
			paragraphs: [
				'Custom foot orthotics, also called custom orthotics or custom foot orthoses, are contoured devices that sit inside your shoe. Custom made orthotics are moulded or milled from an impression of your feet, to a prescription your podiatrist writes after assessing you. Ready-made insoles come in standard shapes. A custom orthotic is made to yours.',
				'They work by changing how load moves through your foot and lower leg: supporting the arch, steadying the heel or taking pressure off a sore spot. Whether that helps depends on what your assessment finds, which is why the assessment comes first.',
			],
			art: 'orthotic-parts',
			artAlt: 'Top view of a custom orthotic with the heel cup, arch contour and forefoot zone marked',
			points: [
				{ icon: 'heel', title: 'Heel cup', text: 'Holds the heel steady so the foot lands more evenly.' },
				{ icon: 'arch', title: 'Arch contour', text: 'Shaped to your arch to share load across the foot.' },
				{ icon: 'forefoot', title: 'Forefoot zone', text: 'Cushions or offloads the ball of the foot where needed.' },
			],
		},
		{
			type: 'cards',
			id: 'who-needs-custom-orthotics',
			tone: 'soft',
			layout: 'bento',
			eyebrow: 'Who it helps',
			h2: 'Who needs custom orthotics?',
			intro: 'Orthotics are prescribed for a reason, not for everyone. These are the problems we assess them for most often.',
			cards: [
				{ icon: 'pain', art: 'heel-pain', title: 'Plantar fasciitis and heel pain', text: 'Orthotics for plantar fasciitis and orthotics for heel pain are one option we weigh against stretching and strapping.', href: '/plantar-fasciitis-treatment' },
				{ icon: 'flat', title: 'Flat feet', text: 'When the arch drops and the foot rolls in, orthotics for flat feet and foot pronation orthotics can support the arch and steady the heel.', href: '/flat-feet-treatment' },
				{ icon: 'arch', title: 'High arches and arch pain', text: 'Custom foot orthotics for high arches can spread load across a rigid foot that does not absorb shock well.', href: '/foot-arch-pain' },
				{ icon: 'bunion', title: 'Bunions', text: 'Bunion orthotics, also called orthotics for bunions, aim to ease the forces on the big toe joint. They do not remove a bunion.', href: '/bunion-treatment' },
				{ icon: 'shoe', title: 'Running and sport', text: 'Orthotics for running and sports orthotics are matched to your gait, your shoes and your training.', href: '/running-gait-analysis' },
				{ icon: 'child', title: 'Children', text: 'Kids orthotics, or orthotics for kids, are considered only when an assessment shows a need, and growing feet are reviewed.', href: '/kids-podiatrist' },
			],
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to see a podiatrist',
			h2: 'When should you see a podiatrist about orthotics?',
			text: 'If something hurts, book an assessment first. Our podiatrist can tell you whether orthotics are the right next step.',
			items: [
				'Heel pain with your first steps in the morning',
				'Arch or foot ache after standing or walking',
				'Shoes that wear down unevenly',
				'Feet that roll in or flatten when you stand',
				'Shin, knee or hip pain linked to how you walk',
				'Foot pain that store-bought insoles have not settled',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'how-custom-orthotics-are-made',
			eyebrow: 'The process',
			h2: 'How custom orthotics are made',
			intro: 'They are made in five steps: assessment, gait check, foot impression, prescription, then fitting and review. Your podiatrist walks you through each one.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, symptoms and foot and leg movement are assessed, so the prescription starts from a real finding.' },
				{ icon: 'prints', title: 'Gait check', text: 'You are watched walking, so your podiatrist can see how your feet load and how far they pronate.' },
				{ icon: 'scan', title: 'Foot impression', text: 'An impression of your feet is taken, so the device is made to your shape and not a standard one.' },
				{ icon: 'ruler', title: 'Prescription', text: 'Your custom foot orthotics prescription sets the shape, firmness, materials and any heel lift to suit your feet, your shoes and your activity.' },
				{ icon: 'check', title: 'Fitting and review', text: 'You collect your orthotics when they are ready ({{orthotic_turnaround}}), and comfort and fit are reviewed once you start wearing them.' },
			],
		},
		{
			type: 'compare',
			id: 'custom-orthotics-vs-insoles',
			eyebrow: 'The difference',
			h2: 'Custom orthotics vs off-the-shelf insoles',
			intro: 'Custom orthotics vs store-bought insoles comes down to fit and assessment: store-bought insoles use a standard shape, while custom made orthotics are made to your feet.',
			left: { title: 'Off-the-shelf insoles', tag: 'Non-custom orthotics' },
			right: { title: 'Custom orthotics', tag: 'Made for you' },
			rows: [
				{ label: 'Made from', left: 'A standard shape, sold in sizes', right: 'An impression of your feet and a written prescription' },
				{ label: 'Fit', left: 'Fits the average foot', right: 'Contoured to your arch and heel' },
				{ label: 'Chosen by', left: 'Usually you, in a shop or online', right: 'A podiatrist, after an assessment' },
				{ label: 'Review', left: 'Not usually included', right: 'Comfort and fit reviewed after you start wearing them' },
				{ label: 'Cost', left: 'Lower upfront', right: 'Higher upfront, see the cost guide below' },
			],
			note: 'Research is mixed. A 2018 review of 19 trials in the British Journal of Sports Medicine found no difference between custom and prefabricated orthoses for plantar heel pain at any time point. Custom devices make the most sense when your assessment finds a specific need that a standard shape cannot meet.',
		},
		{
			type: 'facts',
			id: 'wearing-in-and-lifespan',
			eyebrow: 'Wearing them in',
			h2: 'Wearing in your orthotics and how long they last',
			tiles: [
				{ icon: 'clock', visual: 'range', range: { from: 1, to: 5, max: 6, unit: 'years' }, value: '1 to 5 years', label: 'Typical lifespan', text: 'Custom foot orthotics typically last 1 to 5 years in published clinic guides, depending on how often you wear them and how active you are.' },
				{ icon: 'shoe', visual: 'steps', value: 'Gradual', label: 'Wearing in', text: 'Start with a few hours a day and build up, as your podiatrist advises for your feet and shoes.' },
				{ icon: 'search', visual: 'check', value: 'Review', label: 'Follow-up', text: 'Comfort and fit are checked after you have started wearing them, so small problems are caught early.' },
			],
		},
		{
			type: 'panels',
			id: 'when-orthotics-are-not-the-answer',
			eyebrow: 'Honest advice',
			h2: 'When custom orthotics are not the answer',
			intro: 'Orthotics are not the answer when a ready-made insole, stretching or strapping would address the cause more directly. You should know when something else would suit you better.',
			yes: {
				title: 'Orthotics can suit you when',
				items: [
					'Your assessment finds a foot shape or movement pattern that links to your pain',
					'The pain has lasted, and rest, shoes or a standard insole have not settled it',
					'You are on your feet for long hours, or you train hard',
					'A specific area of the foot needs its load reduced',
				],
			},
			no: {
				title: 'Something else may suit better when',
				items: [
					'Stretching or strapping would address the cause more directly',
					'A ready-made insole would do the job, as research suggests for some heel pain',
					'Your shoes are the main problem',
					'Your symptoms point away from the foot and you need a GP or another clinician',
				],
			},
			strip: [
				{ value: 'Assessment first', label: 'before any prescription' },
				{ value: 'Several options', label: 'explained, not only orthotics' },
				{ value: 'Gait analysis', label: 'when it fits better' },
			],
			link: { label: 'Learn about gait analysis', href: '/gait-analysis' },
		},
		{
			type: 'funding',
			id: 'custom-orthotics-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Custom orthotics cost and rebates',
			intro: 'How much do orthotics cost from a podiatrist? Custom orthotics cost more than store-bought insoles because they are assessed, prescribed and made for you. The figures below are general guides only, not a quote.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan can rebate podiatry visits at {{medicare_rebate}} each, up to 5 allied health visits a year. It rebates the consultation, not the orthotic device.' },
				{ icon: 'shield', title: 'Private health', text: 'Rebates for custom made orthotics depend on your fund and your level of extras cover. Check your annual orthotics limit before you book.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'We are an NDIS-friendly clinic, so ask whether orthotics sit within your plan. DVA and compensable patients should ask us about referral requirements first.' },
			],
			guides: {
				title: 'General guides to the price of custom made orthotics, per pair',
				items: [
					{ label: 'Orthotic prices in published guides', value: '$400 to $1,050', range: { from: 400, to: 1050, max: 1200 }, text: 'Published by Australian podiatry clinics. Some include the assessment.' },
					{ label: 'With scan and follow-ups', value: '$790 to $950', range: { from: 790, to: 950, max: 1200 }, text: 'Some guides bundle the scan and three follow-up visits into the price.' },
					{ label: 'Our custom foot orthotics price', value: '{{fee_orthotics}}', text: 'Confirmed after your assessment, before anything is made.' },
				],
			},
			note: 'Guide only, not a quote or a fixed price: the cost for custom orthotics depends on your assessment, the type prescribed and your funding. Sources, read November 2026: price guides published by Australian podiatry clinics, and the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist at Healing Motion Podiatry in Craigieburn. Every orthotic prescription starts with an assessment of your feet and how you move, and orthotics are recommended only when they fit the problem.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'flat', title: 'Flat feet treatment', text: 'Arch support is a common reason orthotics come up. See when it helps and when it does not.', href: '/flat-feet-treatment' },
				{ icon: 'prints', title: 'Gait analysis', text: 'How you walk and run is assessed, which is also the starting point for any orthotic prescription.', href: '/gait-analysis' },
				{ icon: 'heel', title: 'Heel pain', text: 'Assessment and treatment options for heel pain, including when orthotics help and when they do not.', href: '/heel-pain-treatment' },
			],
		},
	],
};

export default page;
