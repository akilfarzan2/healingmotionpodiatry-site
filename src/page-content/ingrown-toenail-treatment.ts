/**
 * /ingrown-toenail-treatment: section copy and layout order (condition page, cluster E). Front matter lives in
 * src/content/page/ingrown-toenail-treatment.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: the SERP is directory-led and cost-led, so the page answers who treats it, what a podiatrist does, when a doctor comes first, and what stops it coming back. No price figures; fee confirmed at booking.
 * PRACTITIONER TO CONFIRM before launch: whether partial nail avulsion with local anaesthetic is offered; fee; nail brace or splint offered.
 * Evidence, read November 2026: healthdirect ingrown toenails page, NHS ingrown toenail page, RACGP Australian Family Physician 2015, 2019 review of onychocryptosis, 2009 review of management, 2012 Cochrane review of interventions, MBS item 10962.
 * Sources are named in plain text, never linked.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/ingrown-toenail-treatment-craigieburn.webp',
			artAlt: "Ingrown toenail treatment in Craigieburn: close view of an ingrown toenail edge",
			chips: [
				{ icon: 'toenail', text: 'Painful nail edges assessed' },
				{ icon: 'clock', text: 'Open Monday to Saturday, 9 to 5' },
				{ icon: 'pin', text: '70 Central Park Avenue, Craigieburn' },
			],
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'prose',
			id: 'what-is-an-ingrown-toenail',
			eyebrow: 'What it is',
			h2: 'What is an ingrown toenail?',
			paragraphs: [
				'An ingrown toenail is when the side of the nail curls down and grows into the skin around it. Healthdirect says any toe can be affected but it most commonly happens to the big toe, at any age. The toe can become painful, red, swollen and surrounded by hardened skin.',
				'Sometimes the nail edge gets infected, and healthdirect says untreated infection can spread. A 2019 review lists trauma, weight changes, poor nail-cutting technique and excessive sweating as risk factors. Early treatment is easier, so a nail that is starting to hurt is worth having looked at.',
				'A podiatrist examines the toe, nail edge and surrounding skin, reviews your shoes, and refers for imaging or medical care when the problem needs it.',
			],
			aside: {
				title: 'Signs of an ingrown nail',
				items: [
					'Pain at the side of the nail',
					'Redness and swelling',
					'Hard skin beside the nail',
					'Pus or fluid from the toe',
					'Pain pressing on the nail edge',
				],
			},
		},
		{
			type: 'cards',
			id: 'ingrown-toenail-treatment-options',
			tone: 'soft',
			eyebrow: 'What can help',
			h2: 'How is an ingrown toenail treated?',
			intro: 'Ingrown toenail treatment ranges from careful nail care for early cases to treating the nail edge for painful or repeat cases, and your podiatrist chooses the option that fits your toe.',
			cards: [
				{ icon: 'scissors', title: 'Careful nail cutting', text: 'Nails cut straight across, not too short, keep the corners clear of the skin.', href: '/toenail-cutting' },
				{ icon: 'heart', title: 'Relieving pressure', text: 'Lifting the nail edge or protecting the skin takes pressure off the sore side.' },
				{ icon: 'toenail', title: 'Treating the nail edge', text: 'NHS says a podiatrist may cut away part of the nail or remove the whole nail.' },
				{ icon: 'shoe', title: 'Footwear advice', text: 'Roomy shoes stop the toe being squeezed against the nail.' },
				{ icon: 'drop', title: 'Infection check', text: 'Redness, pus and swelling are assessed, with referral to a doctor if antibiotics are needed.' },
				{ icon: 'check', title: 'Prevention plan', text: 'Cutting technique and nail care to help stop it coming back.' },
			],
		},
		{
			type: 'compare',
			id: 'podiatrist-or-gp-for-ingrown-toenail',
			eyebrow: 'Who to see?',
			h2: 'Podiatrist or GP for an ingrown toenail: which first?',
			intro: 'A podiatrist treats the nail itself and a GP prescribes antibiotics, and this table shows where each one is the better first call for an ingrown toenail.',
			left: { title: 'Podiatrist', tag: 'Treats the nail' },
			right: { title: 'GP', tag: 'Treats infection' },
			rows: [
				{ label: 'Nail edge care', left: 'Treats the nail edge directly', right: 'May refer a badly ingrown nail' },
				{ label: 'Nail removal', left: 'Part or whole nail, sometimes with local anaesthetic', right: 'Refers to a podiatrist or surgeon' },
				{ label: 'Antibiotics', left: 'Refers if the toe is infected', right: 'Can prescribe them' },
				{ label: 'Prevention', left: 'Nail cutting and footwear advice', right: 'General advice' },
				{ label: 'Fever or spreading redness', left: 'Refers you to a doctor', right: 'See a doctor first' },
				{ label: 'Referral', left: 'Not needed to book', right: 'Not needed to book' },
			],
			note: 'General information only. NHS says a GP can check the toe and give antibiotics if infected, and that a podiatrist may offer treatments such as cutting away part of the nail or removing the whole nail.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for an ingrown toenail?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'The side of a nail is sore or tender',
				'The toe is red or swollen',
				'Hard skin has built up beside the nail',
				'It keeps coming back',
				'You have diabetes or poor circulation',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'ingrown-toenail-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Ingrown toenail treatment, step by step',
			intro: 'Ingrown toenail treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, shoes and nail-cutting habits are recorded, then the toe, nail edge and surrounding skin are examined for redness, swelling and infection.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The stage of the ingrown nail is assessed, with referral to a doctor if the toe is infected or you have diabetes and a wound.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include careful nail care, relieving pressure, or treating the nail edge, matched to how bad it is, with advice to stop it returning.' },
				{ icon: 'check', title: 'Review', text: 'The toe is rechecked for healing and comfort. If ingrown toenail treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-ingrown-toenail-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When ingrown toenail treatment is not the next step',
			intro: 'It is not the next step when the toe is hot with spreading redness, has pus, or you have a fever. Those signs need a doctor first, and healthdirect says untreated infection could spread.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'A nail edge is sore, tender or red',
					'Hard skin sits beside the nail',
					'You have had ingrown nails before',
					'You want a prevention plan',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'Redness is spreading up the toe',
					'There is pus and you feel unwell',
					'You have a fever',
					'You have diabetes and a wound on the toe',
				],
			},
			strip: [
				{ value: 'No referral needed', label: 'to book a podiatrist' },
				{ value: 'Nail edge treated', label: 'not just trimmed' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about toenail cutting', href: '/toenail-cutting' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'ingrown-toenail-facts',
			eyebrow: 'Good to know',
			h2: 'Ingrown toenail facts worth knowing before you book',
			intro: 'Ingrown toenail facts worth knowing before you book show who gets ingrown toenails and what care involves, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'toenail', visual: 'check', value: 'Big toe', label: 'Most affected', text: 'Healthdirect says any toe can be affected but it most commonly happens to the big toe.' },
				{ icon: 'people', visual: 'steps', value: 'Second and fifth decades', label: 'Peak ages', text: 'A 2019 review says ingrown toenails are most common in the second and fifth decades of life.' },
				{ icon: 'scissors', visual: 'check', value: 'Straight across', label: 'Cutting', text: 'Healthdirect says to cut toenails straight across and not too short.' },
			],
		},
		{
			type: 'funding',
			id: 'ingrown-toenail-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Ingrown toenail treatment cost and rebates',
			intro: 'The cost of nail care depends on the visits and any nail treatments your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for nail treatments.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and nail treatments, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether nail care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for ingrown toenails at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the nail edge and toe, the whole foot and how you move, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about ingrown toenails and their treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'scissors', title: 'Toenail cutting', text: 'Safe, routine nail care for thick, hard or hard-to-reach nails.', href: '/toenail-cutting' },
				{ icon: 'drop', title: 'Diabetic foot check', text: 'A yearly check of feeling, circulation and skin for people with diabetes.', href: '/diabetic-foot-check' },
				{ icon: 'toenail', title: 'Fungal nail treatment', text: 'Thick, yellow or crumbly nails, and what can be done about them.', href: '/fungal-nail-treatment' },
			],
		},
	],
};

export default page;
