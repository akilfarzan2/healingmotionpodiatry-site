/**
 * /dark-line-on-toenail: section copy and layout order (condition page, cluster E). Front matter lives in
 * src/content/page/dark-line-on-toenail.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: safety first. The page never reassures; it says a new or changing dark line must be examined promptly, and that a podiatrist examines and refers. No diagnosis, no treatment claim, no cure. Practitioner must approve this wording before launch.
 * PRACTITIONER TO CONFIRM before launch: referral pathway wording for suspected melanoma; whether dermoscopy is used in clinic.
 * Evidence, read November 2026: Cleveland Clinic melanonychia and subungual melanoma pages, a 2000 study of the ABC rule in subungual melanoma (0.7% to 3.5%), a 2002 dermoscopy study of 148 cases, MBS item 10962.
 * Sources are named in plain text, never linked.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/dark-line-on-toenail-craigieburn.webp',
			artAlt: "Dark line on toenail check in Craigieburn: podiatrist in a mask examining a patient's foot",
			chips: [
				{ icon: 'toenail', text: 'Nail streaks examined, referred promptly' },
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
			id: 'what-is-a-dark-line-on-a-toenail',
			eyebrow: 'What it is',
			h2: 'What is a dark line on a toenail?',
			paragraphs: [
				'A dark line on a toenail is a streak of brown or black running along the length of the nail. Cleveland Clinic calls this melanonychia and says it is caused by a deposit of melanin in the nail plate. It can affect one toe or several, and it has many causes.',
				'Most causes are harmless, such as a knock or a normal pigment band. Cleveland Clinic says subungual melanoma is rare but serious, and usually appears as a dark vertical streak. Because you cannot tell the difference by eye, any new or changing line should be examined promptly.',
				'A podiatrist examines the nail, skin and toe, reviews your shoes, and refers for imaging or medical care when the problem needs it.',
			],
			aside: {
				title: 'Signs to act on',
				items: [
					'A new dark line with no injury',
					'A line that widens or darkens',
					'Dark colour spreading onto the skin',
					'A line on one nail only',
					'A nail that splits or lifts at the line',
				],
			},
		},
		{
			type: 'cards',
			id: 'dark-line-nail-causes',
			tone: 'soft',
			eyebrow: 'Possible causes',
			h2: 'What can cause a dark line on a toenail?',
			intro: 'A dark line on a toenail can come from an injury, a normal pigment band, a mole in the nail, infection, a medicine or, rarely, melanoma, and because they look alike, an examination and sometimes a biopsy are needed.',
			cards: [
				{ icon: 'toenail', title: 'Injury', text: 'A knock or tight shoes can leave blood under the nail, which grows out slowly with the nail.', href: '/toenail-injury' },
				{ icon: 'drop', title: 'Pigment band', text: 'A harmless band of melanin can run along the nail, which only an examination can confirm.' },
				{ icon: 'pulse', title: 'Mole in the nail', text: 'A benign naevus in the nail matrix can produce a band of pigment.' },
				{ icon: 'shield', title: 'Fungal infection', text: 'Some fungal infections darken the nail, which is why the cause is confirmed.', href: '/fungal-nail-treatment' },
				{ icon: 'cross', title: 'Medicines', text: 'A 2002 study found some cases were drug-induced nail pigmentation.' },
				{ icon: 'search', title: 'Melanoma', text: 'Rare but serious, and the reason a new or changing line is checked promptly.' },
			],
		},
		{
			type: 'compare',
			id: 'dark-line-injury-or-melanoma',
			eyebrow: 'How do they differ?',
			h2: 'Bruise under the nail or a line that needs urgent checking?',
			intro: 'A bruise and a worrying line can look alike, and this table shows features that point to a bruise and those that point to a doctor, though only an examination can tell them apart.',
			left: { title: 'More like a bruise', tag: 'Known injury, grows out' },
			right: { title: 'See a doctor promptly', tag: 'New or changing line' },
			rows: [
				{ label: 'Cause', left: 'A knock you remember', right: 'No injury you can recall' },
				{ label: 'Shape', left: 'A blotch under the nail', right: 'A narrow streak along the nail' },
				{ label: 'Change', left: 'Moves forward as the nail grows', right: 'Widens, darkens or does not move' },
				{ label: 'Skin', left: 'Skin beside the nail is normal', right: 'Colour spreads onto the skin' },
				{ label: 'Nails affected', left: 'Often the injured toe only', right: 'One nail, or a new line on an adult' },
				{ label: 'Action', left: 'Watch and have it checked', right: 'Book a GP or skin specialist promptly' },
			],
			note: 'General information only and not a diagnosis. A 2002 study found neither a single clinical sign nor a combination could clearly separate malignant from benign bands, so a new or changing line should always be examined.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you have a dark line on a toenail checked?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'A new dark line has appeared on a nail',
				'A line is widening or getting darker',
				'Colour is spreading onto the skin',
				'A line has no injury behind it',
				'You want a nail examined and referred',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'dark-line-on-toenail-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Dark line on toenail check, step by step',
			intro: 'Dark line on toenail check follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, any injury and how the line has changed are recorded, then the nail, skin and toes are examined.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The line is assessed for features that need a doctor, with a prompt referral if it is new, changing or unexplained.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care depends on the cause: a bruise is watched and protected, and anything suspicious goes to your GP or a skin specialist the same week.' },
				{ icon: 'check', title: 'Review', text: 'The nail is rechecked as it grows. If dark line on toenail is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-dark-line-on-toenail-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When a dark line is not a wait and see matter',
			intro: 'A dark line should not be left to see if it goes away when there is no injury, or if it is changing. See your doctor promptly, and ask for a skin check.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'You know it came from a knock',
					'You want the nail examined and photographed',
					'You want advice on what to watch',
					'You want a referral letter if needed',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'A new line with no injury',
					'The line is widening or darkening',
					'Colour is spreading onto the skin',
					'The nail is splitting or lifting at the line',
				],
			},
			strip: [
				{ value: 'No referral needed', label: 'to book a podiatrist' },
				{ value: 'Examined first', label: 'then referred promptly' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about toenail injuries', href: '/toenail-injury' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'dark-line-on-toenail-facts',
			eyebrow: 'Good to know',
			h2: 'Dark nail line facts worth knowing before you book',
			intro: 'Dark nail line facts worth knowing before you book show why a new dark nail line is checked and how rare nail melanoma is, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'search', visual: 'range', range: { from: 0, to: 4, max: 100, unit: '%' }, value: '0.7% to 3.5%', label: 'Of all melanoma', text: 'A 2000 study says subungual melanoma accounts for between 0.7% and 3.5% of all melanoma cases.' },
				{ icon: 'cross', visual: 'check', value: 'Vertical streak', label: 'Typical look', text: 'Cleveland Clinic says subungual melanoma usually appears as a dark, vertical streak on the nail.' },
				{ icon: 'people', visual: 'steps', value: '148 cases', label: 'Dermoscopy study', text: 'A 2002 study of 148 cases of nail pigmentation found 20 melanomas, 37 naevi and 16 drug-induced cases among them.' },
			],
		},
		{
			type: 'funding',
			id: 'dark-line-on-toenail-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Dark line on toenail check cost and rebates',
			intro: 'The cost of nail checks depends on the visits and any dressings your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for dressings.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and dressings, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether nail checks fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for nail checks at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the nail and toe, the whole foot and how you move, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about dark lines on toenails, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'toenail', title: 'Toenail injury', text: 'Bruised, cracked, lifted or torn nails after a knock.', href: '/toenail-injury' },
				{ icon: 'toenail', title: 'Fungal nail treatment', text: 'Thick, yellow or crumbly nails, and what can be done about them.', href: '/fungal-nail-treatment' },
				{ icon: 'drop', title: 'Diabetic foot check', text: 'A yearly check of feeling, circulation and skin for people with diabetes.', href: '/diabetic-foot-check' },
			],
		},
	],
};

export default page;
