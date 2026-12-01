/**
 * /cracked-heels-treatment: section copy and layout order (condition page, cluster E). Front matter lives in
 * src/content/page/cracked-heels-treatment.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: thin clinical evidence, so the page is cautious. Dry skin is the usual cause; no vitamin claims; diabetes and infection are flagged. No price figures; fee confirmed at booking.
 * PRACTITIONER TO CONFIRM before launch: fee; scalpel debridement offered; recommended skin products.
 * Evidence, read November 2026: DermNet dry skin page, a 2017 systematic review of moisturisers for foot xerosis, a 1998 randomised trial of salicylic acid and urea, Diabetes Australia foot care page, healthdirect cracked heels page, MBS item 10962.
 * Sources are named in plain text, never linked.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/cracked-heels-treatment-craigieburn.webp',
			artAlt: "Cracked heels treatment in Craigieburn: dry, cracked skin on the soles and heels",
			chips: [
				{ icon: 'heel', text: 'Dry, split heels treated' },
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
			id: 'what-are-cracked-heels',
			eyebrow: 'What it is',
			h2: 'What are cracked heels?',
			paragraphs: [
				'Cracked heels, also called heel fissures, are splits in the thick, dry skin around the edge of the heel. A 2017 systematic review says xerosis, or dryness of the skin of the foot, is common and can lead to discomfort and predispose to infection. Deep cracks can be painful and may bleed.',
				'DermNet says dry skin lacks moisture in the outer layer of the skin, which results in cracks, and that nearly everyone older than 60 has dry skin. The thick hard skin around the heel splits when it is dry and under load, so care involves both the skin and the pressure on the heel.',
				'A podiatrist examines the heels, skin and foot pressure, reviews your shoes, and refers for imaging or medical care when the problem needs it.',
			],
			aside: {
				title: 'Signs of cracked heels',
				items: [
					'Dry, flaky or yellow heel skin',
					'Splits at the edge of the heel',
					'Pain when standing or walking',
					'Bleeding from deep cracks',
					'Thick hard skin around the heel',
				],
			},
		},
		{
			type: 'cards',
			id: 'cracked-heels-treatment-options',
			tone: 'soft',
			eyebrow: 'What can help',
			h2: 'How are cracked heels treated?',
			intro: 'Cracked heels treatment reduces the hard skin, restores moisture and protects the heel, and your podiatrist matches the care to how deep the cracks are and how much pressure the heel takes.',
			cards: [
				{ icon: 'scissors', title: 'Skin reduction', text: 'The thick, hard skin around the cracks is gently reduced so the splits can close.' },
				{ icon: 'drop', title: 'Moisturising', text: 'Regular moisturising keeps the skin supple, and a product suited to your skin is suggested.' },
				{ icon: 'shoe', title: 'Footwear review', text: 'Closed, supportive heels and cushioned shoes reduce the splitting load.' },
				{ icon: 'heart', title: 'Heel padding', text: 'Cushioning and heel cups help control the spread of the heel pad.' },
				{ icon: 'shield', title: 'Infection check', text: 'Deep cracks are checked for infection, with referral to a doctor if needed.' },
				{ icon: 'check', title: 'Skin plan', text: 'A routine for between visits and a schedule for regular care.' },
			],
		},
		{
			type: 'compare',
			id: 'cracked-heels-care-at-home-or-podiatrist',
			eyebrow: 'Home or clinic?',
			h2: 'Cracked heels: home care or a podiatrist?',
			intro: 'Mild dry heels can be managed at home, and this table shows when a podiatrist is the safer choice, particularly for deep cracks or with diabetes.',
			left: { title: 'Home care', tag: 'Mild dry heels' },
			right: { title: 'Podiatrist', tag: 'Deep, painful or diabetic heels' },
			rows: [
				{ label: 'Cracks', left: 'Shallow, not painful', right: 'Deep, painful or bleeding' },
				{ label: 'Skin', left: 'Dry and flaky', right: 'Thick, hard and yellow' },
				{ label: 'Method', left: 'Moisturise, soften, wear closed heels', right: 'Safe reduction of hard skin' },
				{ label: 'Health', left: 'No diabetes or circulation problems', right: 'Diabetes, poor circulation or numb feet' },
				{ label: 'Infection', left: 'No redness or discharge', right: 'Checked and referred if needed' },
				{ label: 'Referral', left: 'Not applicable', right: 'Not needed to book' },
			],
			note: 'General information only. Diabetes Australia recommends regular foot checks, and cracks that are deep, red, hot or draining need prompt attention.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for cracked heels?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Cracks are deep, painful or bleeding',
				'Heels have thick, hard yellow skin',
				'Moisturiser is not helping',
				'Cracks keep returning',
				'You have diabetes or poor circulation',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'cracked-heels-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Cracked heels treatment, step by step',
			intro: 'Cracked heels treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, footwear, skin care and health conditions are recorded, then the heels, skin and foot pressure are examined.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The cracks are assessed for depth and infection, and for the pressure or dryness behind them.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include reducing the hard skin, moisturising advice, heel padding and footwear changes, matched to the cause.' },
				{ icon: 'check', title: 'Review', text: 'The heels are rechecked, and a routine for between visits is agreed. If cracked heels treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-cracked-heels-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When cracked heels treatment is not the next step',
			intro: 'It is not the next step when a crack is hot, red, swollen or draining, or you have a fever. Those signs need a doctor first, and diabetes raises the stakes.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'Heels are dry, thick and splitting',
					'Cracks hurt when you stand or walk',
					'Moisturiser has not helped',
					'You want a skin and footwear plan',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'A crack is hot, red and swollen',
					'There is pus or a wound',
					'You have a fever or feel unwell',
					'You have diabetes and a deep crack',
				],
			},
			strip: [
				{ value: 'No referral needed', label: 'to book a podiatrist' },
				{ value: 'Skin and pressure', label: 'both assessed' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about diabetic foot checks', href: '/diabetic-foot-check' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'cracked-heels-facts',
			eyebrow: 'Good to know',
			h2: 'Cracked heel facts worth knowing before you book',
			intro: 'Cracked heel facts worth knowing before you book show how common dry skin is and what the evidence says, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'people', visual: 'check', value: 'Over 60', label: 'Nearly everyone', text: 'DermNet says nearly everyone older than 60 has dry skin.' },
				{ icon: 'drop', visual: 'check', value: 'No set formulation', label: 'Evidence', text: 'A 2017 systematic review found no evidence-based recommendations on which moisturiser formulation suits foot xerosis.' },
				{ icon: 'people', visual: 'steps', value: '70 patients', label: 'Ointment trial', text: 'A 1998 trial of 70 patients compared a salicylic acid and urea ointment with ammonium lactate lotion for dry feet.' },
			],
		},
		{
			type: 'funding',
			id: 'cracked-heels-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Cracked heels treatment cost and rebates',
			intro: 'The cost of heel care depends on the visits and any heel products your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for heel products.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and heel products, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether heel care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for heel skin care at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the heel skin, the whole foot and how you move, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about cracked heels and their treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'foot', title: 'Callus treatment', text: 'Broad patches of thick, hard skin on the heels and soles.', href: '/callus-treatment' },
				{ icon: 'drop', title: 'Diabetic foot check', text: 'A yearly check of feeling, circulation and skin for people with diabetes.', href: '/diabetic-foot-check' },
				{ icon: 'heel', title: 'Heel pain treatment', text: 'Pain under or behind the heel, and which cause it points to.', href: '/heel-pain-treatment' },
			],
		},
	],
};

export default page;
