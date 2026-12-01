/**
 * /smelly-feet-treatment: section copy and layout order (condition page, cluster E). Front matter lives in
 * src/content/page/smelly-feet-treatment.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: the SERP is product and home-remedy led; the page owns cause-finding: sweat, fungal or bacterial skin, footwear, with referral for medicines. No cure claim, no price figures, no diet advice.
 * PRACTITIONER TO CONFIRM before launch: pitted keratolysis assessment and treatment; any products supplied.
 * Evidence, read November 2026: NHS smelly feet and excessive sweating pages, DermNet pitted keratolysis and hyperhidrosis pages, a 2006 study of foot odour, MBS item 10962.
 * Sources are named in plain text, never linked.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/smelly-feet-treatment-craigieburn.webp',
			artAlt: "Smelly feet treatment in Craigieburn: feet in colourful odd socks",
			chips: [
				{ icon: 'foot', text: 'Foot odour and sweating assessed' },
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
			id: 'what-causes-smelly-feet',
			eyebrow: 'What it is',
			h2: 'What causes smelly feet?',
			paragraphs: [
				'Smelly feet, or bromodosis, come from bacteria on the skin breaking down sweat. A 2006 study traced foot odour to isovaleric acid, produced when Staphylococcus epidermidis, a normal skin bacterium, breaks down leucine in sweat. The soles have about 700 sweat glands per square centimetre, according to DermNet.',
				'Damp, enclosed shoes and synthetic socks make it worse. A fungal infection, pitted keratolysis or excessive sweating can add to it, and each is treated differently, so finding the cause comes before products. Persistent odour with skin changes is worth a podiatrist\'s assessment.',
				'A podiatrist examines the skin of the soles, toes and nails, reviews your shoes, and refers for imaging or medical care when the problem needs it.',
			],
			aside: {
				title: 'Signs to look for',
				items: [
					'Odour that returns after washing',
					'Very sweaty or damp feet',
					'Pits or white, soft skin on the soles',
					'Itching or peeling between the toes',
					'Odour from shoes that lingers',
				],
			},
		},
		{
			type: 'cards',
			id: 'smelly-feet-treatment-options',
			tone: 'soft',
			eyebrow: 'What can help',
			h2: 'How are smelly feet treated?',
			intro: 'Smelly feet treatment finds the cause first, then treats it with skin care, sweat control and footwear changes, and your podiatrist refers on to your doctor when a medicine is needed.',
			cards: [
				{ icon: 'search', title: 'Finding the cause', text: 'Fungal infection, pitted skin, sweating or footwear are checked in turn.' },
				{ icon: 'drop', title: 'Skin and nail care', text: 'Infected or macerated skin, and any fungal nail, are assessed and treated.', href: '/fungal-nail-treatment' },
				{ icon: 'shield', title: 'Sweat management', text: 'NHS lists absorbent socks changed at least twice a day, and stronger antiperspirants from a doctor.' },
				{ icon: 'shoe', title: 'Footwear changes', text: 'Leather or breathable shoes, rotated daily, let shoes dry out.' },
				{ icon: 'heart', title: 'Daily foot care', text: 'Washing and drying well between the toes every day lowers bacteria.' },
				{ icon: 'cross', title: 'Medical referral', text: 'Persistent sweating or infection that is not clearing goes to your doctor.' },
			],
		},
		{
			type: 'compare',
			id: 'smelly-feet-causes',
			eyebrow: 'What is behind it?',
			h2: 'Sweat, fungus or skin infection: what is behind smelly feet?',
			intro: 'Several causes can make feet smell, and this table shows how they differ and what each needs, which is why a podiatrist looks at the skin before suggesting products.',
			left: { title: 'Sweat and shoes', tag: 'Damp, enclosed feet' },
			right: { title: 'Infection', tag: 'Fungal or bacterial skin' },
			rows: [
				{ label: 'Feel', left: 'Damp, clammy feet', right: 'Itchy, peeling or pitted skin' },
				{ label: 'Skin', left: 'Looks normal or soft', right: 'Red, cracked or crater-like pits' },
				{ label: 'Cause', left: 'Sweating, socks and shoes', right: 'Fungus or bacteria on the skin' },
				{ label: 'Care', left: 'Dry feet, absorbent socks, rotating shoes', right: 'Treatment of the infection' },
				{ label: 'Medicines', left: 'Stronger antiperspirant from a doctor', right: 'Antifungal or antibacterial from a doctor' },
				{ label: 'Referral', left: 'Not needed to book', right: 'Not needed to book' },
			],
			note: 'General information only. DermNet says pitted keratolysis is a superficial bacterial skin infection characterised by crater-like pits and bad odour, and that it is very treatable.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for smelly feet?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Odour returns despite daily washing',
				'Feet are very sweaty or damp',
				'Skin on the soles is pitted or soft',
				'Skin between the toes is itchy or peeling',
				'You have diabetes or poor circulation',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'smelly-feet-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Smelly feet treatment, step by step',
			intro: 'Smelly feet treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, sweating, socks and shoes are recorded, then the soles, toes, nails and skin between the toes are examined.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The likely cause is identified, such as a fungal infection, pitted skin, sweating or footwear, with referral to a doctor when a medicine is needed.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include skin and nail treatment, hygiene, sock and footwear advice, matched to the cause.' },
				{ icon: 'check', title: 'Review', text: 'The skin and smell are rechecked after a few weeks. If smelly feet treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-smelly-feet-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When smelly feet treatment is not the next step',
			intro: 'It is not the next step when the foot is hot, red, swollen or has pus, or you have a fever. Those signs need a doctor first, and so does any wound with diabetes.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'Foot odour keeps returning',
					'The soles look pitted or soft',
					'Skin between the toes is itchy',
					'You want the cause found',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'The foot is hot, red and swollen',
					'There is pus or an open wound',
					'You have a fever or feel unwell',
					'You have diabetes and broken skin',
				],
			},
			strip: [
				{ value: 'No referral needed', label: 'to book a podiatrist' },
				{ value: 'Cause found first', label: 'before products' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about athlete\'s foot', href: '/athletes-foot-treatment' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'smelly-feet-facts',
			eyebrow: 'Good to know',
			h2: 'Smelly feet facts worth knowing before you book',
			intro: 'Smelly feet facts worth knowing before you book show what causes foot odour and what helps, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'drop', visual: 'check', value: 'Isovaleric acid', label: 'Source of the smell', text: 'A 2006 study found foot odour is derived from isovaleric acid made by skin bacteria breaking down sweat.' },
				{ icon: 'people', visual: 'range', range: { from: 1, to: 3, max: 100, unit: '%' }, value: '1 to 3%', label: 'Primary hyperhidrosis', text: 'DermNet says primary hyperhidrosis is reported to affect 1 to 3% of the US population.' },
				{ icon: 'shield', visual: 'steps', value: 'Twice a day', label: 'Sock changes', text: 'NHS suggests changing absorbent socks at least twice a day if possible.' },
			],
		},
		{
			type: 'funding',
			id: 'smelly-feet-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Smelly feet treatment cost and rebates',
			intro: 'The cost of foot odour care depends on the visits and any treatment products your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for treatment products.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and treatment products, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether foot odour care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for foot odour and foot skin care at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the skin and nails, the whole foot and how you move, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about smelly feet and their treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'drop', title: 'Athlete\'s foot treatment', text: 'Itchy, peeling skin between the toes and how it is managed.', href: '/athletes-foot-treatment' },
				{ icon: 'toenail', title: 'Fungal nail treatment', text: 'Thick, yellow or crumbly nails, and what can be done about them.', href: '/fungal-nail-treatment' },
				{ icon: 'drop', title: 'Diabetic foot check', text: 'A yearly check of feeling, circulation and skin for people with diabetes.', href: '/diabetic-foot-check' },
			],
		},
	],
};

export default page;
