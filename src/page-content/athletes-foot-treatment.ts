/**
 * /athletes-foot-treatment: section copy and layout order (condition page, cluster E). Front matter lives in
 * src/content/page/athletes-foot-treatment.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: the SERP is product-led (creams, sprays), so the page owns diagnosis, hygiene and referral: confirm it is fungal, treat with pharmacist products as directed, check the nails. No cure claim, no price figures.
 * PRACTITIONER TO CONFIRM before launch: skin scraping offered or referred; any products supplied.
 * Evidence, read November 2026: Cleveland Clinic athlete's foot page, healthdirect podiatrist page, a 2016 review of the management of tinea corporis, cruris and pedis, MBS item 10962.
 * Sources are named in plain text, never linked.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/athletes-foot-treatment-craigieburn.webp',
			artAlt: "Athlete's foot treatment in Craigieburn: red, flaking skin on the top of a foot",
			chips: [
				{ icon: 'foot', text: 'Itchy, peeling foot skin assessed' },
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
			id: 'what-is-athletes-foot',
			eyebrow: 'What it is',
			h2: 'What is athlete\'s foot?',
			paragraphs: [
				'Athlete\'s foot, or tinea pedis, is a common fungal infection of the skin of the feet. Cleveland Clinic says it causes an itchy, stinging, burning rash on one or both feet, most often between the toes, with red, cracked or peeling skin. It thrives in warm, damp, enclosed shoes.',
				'A 2016 review says superficial fungal infections affect 20 to 25% of people worldwide. The infection can spread to the nails and to other people, and other skin conditions look similar, so a rash that does not settle is worth having examined.',
				'Looking for a podiatrist for athlete\'s foot? A podiatrist examines the skin, toes and feet, reviews your shoes, and refers for imaging or medical care when the problem needs it.',
			],
			aside: {
				title: 'Signs of athlete\'s foot',
				items: [
					'Itching between the toes',
					'Red, peeling or cracked skin',
					'A burning or stinging feeling',
					'Dry scaling on the sole',
					'Blisters or weeping skin',
				],
			},
		},
		{
			type: 'cards',
			id: 'athletes-foot-treatment-options',
			tone: 'soft',
			eyebrow: 'What can help',
			h2: 'How is athlete\'s foot treated?',
			intro: 'Athlete\'s foot treatment confirms the cause, uses an antifungal product as directed and keeps the feet dry, and your podiatrist refers on to your doctor when the rash is severe, recurring or unclear.',
			cards: [
				{ icon: 'search', title: 'Confirming the rash', text: 'Eczema, psoriasis and other conditions look alike, so the skin is examined.' },
				{ icon: 'drop', title: 'Antifungal products', text: 'Creams, sprays or powders from a pharmacist, used as directed, treat mild infection.' },
				{ icon: 'shield', title: 'Foot hygiene', text: 'Washing, drying between the toes and changing socks daily keep feet dry.' },
				{ icon: 'shoe', title: 'Footwear care', text: 'Breathable shoes and rotating pairs let them dry out between wears.' },
				{ icon: 'toenail', title: 'Nail check', text: 'The nails are checked, since the infection can spread to them.', href: '/fungal-nail-treatment' },
				{ icon: 'cross', title: 'Medical referral', text: 'Severe, spreading or unclear rashes are referred to a doctor.' },
			],
		},
		{
			type: 'compare',
			id: 'athletes-foot-or-other-rash',
			eyebrow: 'Which rash?',
			h2: 'Athlete\'s foot or another foot rash: how can you tell?',
			intro: 'Several foot rashes look like athlete\'s foot, and this table shows the usual differences, though only an examination, and sometimes a skin scraping, can confirm which one you have.',
			left: { title: 'Athlete\'s foot', tag: 'Fungal infection' },
			right: { title: 'Other foot rash', tag: 'Eczema, reaction, psoriasis' },
			rows: [
				{ label: 'Cause', left: 'A fungus, often from damp shoes', right: 'Skin allergy, irritation or a skin condition' },
				{ label: 'Where', left: 'Often between the toes, may spread to soles', right: 'Anywhere on the foot, often both feet evenly' },
				{ label: 'Feel', left: 'Itchy, stinging and burning', right: 'Itchy, dry or weeping' },
				{ label: 'Response', left: 'Improves with antifungal treatment', right: 'Does not respond to antifungals' },
				{ label: 'Test', left: 'Skin scraping can confirm', right: 'Examination, sometimes patch tests' },
				{ label: 'Referral', left: 'Not needed to book', right: 'Not needed to book' },
			],
			note: 'General information only. Cleveland Clinic describes athlete\'s foot as a common fungal infection, and a 2016 review says diagnosis is essentially clinical but should be confirmed by laboratory investigations.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for athlete\'s foot?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Itching and peeling are not settling',
				'The rash keeps coming back',
				'A nail has become thick or yellow',
				'The skin is cracked or weeping',
				'You have diabetes or poor circulation',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'athletes-foot-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Athlete\'s foot treatment, step by step',
			intro: 'Athlete\'s foot treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens. Looking for a podiatrist for athlete\'s foot?',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, footwear, what you have tried and health conditions are recorded, then the skin, toes, nails and soles are examined.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The rash is assessed to see whether it looks fungal or something else, with a scraping or referral when the cause is unclear.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include treatment advice, hygiene and footwear changes, and a nail check, matched to the cause.' },
				{ icon: 'check', title: 'Review', text: 'The skin is rechecked, and prevention steps are agreed. If athlete\'s foot treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-athletes-foot-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When athlete\'s foot treatment is not the next step',
			intro: 'It is not the next step when the foot is hot, red and swollen, has pus, or you have a fever. Those signs need a doctor first, and diabetes raises the stakes.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'Itchy, peeling skin is not settling',
					'The rash keeps returning',
					'You want the cause confirmed',
					'You want prevention advice',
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
				{ value: 'Cause confirmed first', label: 'before treatment' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about fungal nail treatment', href: '/fungal-nail-treatment' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'athletes-foot-facts',
			eyebrow: 'Good to know',
			h2: 'Athlete\'s foot facts worth knowing before you book',
			intro: 'Athlete\'s foot facts worth knowing before you book show how common foot fungus is and why confirming the cause matters, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'people', visual: 'range', range: { from: 0, to: 25, max: 100, unit: '%' }, value: '20 to 25%', label: 'Superficial fungal infection', text: 'A 2016 review says the prevalence of superficial fungal infection worldwide is 20 to 25%.' },
				{ icon: 'search', visual: 'check', value: 'Confirm the cause', label: 'Before treating', text: 'The same review says diagnosis should be confirmed by laboratory-based investigations.' },
				{ icon: 'shield', visual: 'steps', value: 'No referral', label: 'To see a podiatrist', text: 'Healthdirect says you do not need a referral from a doctor to see a podiatrist.' },
			],
		},
		{
			type: 'funding',
			id: 'athletes-foot-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Athlete\'s foot treatment cost and rebates',
			intro: 'The cost of foot skin care depends on the visits and any treatment products your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for treatment products.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and treatment products, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether foot skin care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for foot skin and nail care at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the skin and nails, the whole foot and how you move, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about athlete\'s foot and its treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'toenail', title: 'Fungal nail treatment', text: 'Thick, yellow or crumbly nails, and what can be done about them.', href: '/fungal-nail-treatment' },
				{ icon: 'drop', title: 'Smelly feet treatment', text: 'Persistent foot odour, sweating and what helps.', href: '/smelly-feet-treatment' },
				{ icon: 'drop', title: 'Diabetic foot check', text: 'A yearly check of feeling, circulation and skin for people with diabetes.', href: '/diabetic-foot-check' },
			],
		},
	],
};

export default page;
