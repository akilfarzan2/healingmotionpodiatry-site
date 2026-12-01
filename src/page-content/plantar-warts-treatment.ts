/**
 * /plantar-warts-treatment: section copy and layout order (condition page, cluster E). Front matter lives in
 * src/content/page/plantar-warts-treatment.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: the SERP is cost-led and treatment-led (laser, SWIFT, cryotherapy). This page is honest that no treatment works for everyone, confirms the lesion first, and makes no cure claim. No laser claim (laser page last), no price figures.
 * PRACTITIONER TO CONFIRM before launch: which wart treatments are offered in clinic (freezing, acids, others); fee.
 * Evidence, read November 2026: Better Health Channel warts page, healthdirect warts page, a 2021 systematic review of topical treatments, a 2022 meta-analysis of cryotherapy, the 2011 EVerT randomised trial, MBS item 10962.
 * Sources are named in plain text, never linked.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/plantar-warts-treatment-craigieburn.webp',
			artAlt: "Plantar warts treatment in Craigieburn: close view of a wart on the sole of the foot",
			chips: [
				{ icon: 'foot', text: 'Warts on the sole assessed' },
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
			id: 'what-are-plantar-warts',
			eyebrow: 'What it is',
			h2: 'What are plantar warts?',
			paragraphs: [
				'Plantar warts are warts on the sole of the foot. Better Health Channel says warts are infections in the skin caused by the human papillomavirus, and that there are more than 100 types. Plantar warts are common in childhood, and some estimates suggest up to one in five children have warts.',
				'On the sole, pressure pushes a wart inwards, so it can feel like walking on a stone, and it can look like a corn. Healthdirect says warts are usually harmless and most do not cause pain, but a painful plantar wart is worth assessing, and so is any growth you are unsure about.',
				'A podiatrist examines the wart, sole of the foot and skin, reviews your shoes, and refers for imaging or medical care when the problem needs it.',
			],
			aside: {
				title: 'Signs of a plantar wart',
				items: [
					'A rough lump on the sole',
					'Pain pressing from the sides',
					'Tiny black dots in the lump',
					'A lump that interrupts skin lines',
					'Several small warts in a cluster',
				],
			},
		},
		{
			type: 'cards',
			id: 'plantar-wart-treatment-options',
			tone: 'soft',
			eyebrow: 'What can help',
			h2: 'How are plantar warts treated?',
			intro: 'Plantar warts treatment ranges from watching a painless wart to topical treatment or other options in clinic, and your podiatrist chooses what suits the wart, your age and your health.',
			cards: [
				{ icon: 'search', title: 'Confirming it is a wart', text: 'A wart, a corn and a callus can look alike, so the lesion is examined first.', href: '/corn-removal' },
				{ icon: 'drop', title: 'Topical treatment', text: 'A 2021 systematic review covers a wide variety of topical treatments for plantar warts.' },
				{ icon: 'shield', title: 'Freezing', text: 'A 2011 trial compared liquid nitrogen with 50% salicylic acid used daily.' },
				{ icon: 'heart', title: 'Pressure relief', text: 'Padding takes pressure off a painful wart on the sole.' },
				{ icon: 'people', title: 'Children and adults', text: 'Treatment is matched to age, as warts are common in childhood and tolerance differs.' },
				{ icon: 'cross', title: 'Medical referral', text: 'Stubborn, spreading or unusual lesions are referred to a doctor.' },
			],
		},
		{
			type: 'compare',
			id: 'plantar-wart-or-corn',
			eyebrow: 'Wart or corn?',
			h2: 'Plantar wart or corn: how can you tell?',
			intro: 'A plantar wart and a corn both hurt on the sole, and this table shows how they differ, though only an examination can say which one you have.',
			left: { title: 'Plantar wart', tag: 'Viral growth' },
			right: { title: 'Corn', tag: 'Pressure thickening' },
			rows: [
				{ label: 'Cause', left: 'Human papillomavirus', right: 'Pressure and rubbing' },
				{ label: 'Surface', left: 'Rough, may show small dark dots', right: 'Smooth, hard, with a dense core' },
				{ label: 'Pain', left: 'Pain when squeezed from the sides', right: 'Pain when pressed straight down' },
				{ label: 'Spread', left: 'Can spread or appear in clusters', right: 'Does not spread' },
				{ label: 'Care', left: 'Wart treatment options', right: 'Removal and pressure relief' },
				{ label: 'Referral', left: 'Not needed to book', right: 'Not needed to book' },
			],
			note: 'General information only. Better Health Channel says warts are skin infections caused by HPV, and that without medical treatment many go away by themselves.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for a plantar wart?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'A lump on the sole hurts when you walk',
				'A wart is spreading or has several nearby',
				'You are not sure it is a wart',
				'A wart has not cleared with home care',
				'You have diabetes or a weak immune system',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'plantar-warts-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Plantar warts treatment, step by step',
			intro: 'Plantar warts treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, how long the lump has been there and what you have tried are recorded, then the lesion and the sole of the foot are examined.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The lesion is assessed to confirm whether it is a wart, a corn or something else, with referral if it looks unusual.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include a treatment option for the wart and padding or advice to ease pressure, matched to your age and health.' },
				{ icon: 'check', title: 'Review', text: 'The wart is rechecked over the following weeks, since clearing is slow. If plantar warts treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-plantar-warts-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When plantar warts treatment is not the next step',
			intro: 'It is not the next step when a growth bleeds without cause, changes colour or shape, or you have diabetes and any wound on the foot. Those need a doctor first.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'A lump on the sole hurts to walk on',
					'You are unsure if it is a wart or a corn',
					'A wart is spreading',
					'Home treatment has not worked',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'A growth is bleeding or changing colour',
					'You have diabetes and a wound on the foot',
					'There is pus, redness or fever',
					'You have a weak immune system',
				],
			},
			strip: [
				{ value: 'No referral needed', label: 'to book a podiatrist' },
				{ value: 'Wart confirmed first', label: 'before treatment' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about corn removal', href: '/corn-removal' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'plantar-warts-facts',
			eyebrow: 'Good to know',
			h2: 'Plantar wart facts worth knowing before you book',
			intro: 'Plantar wart facts worth knowing before you book show how common warts are and what the evidence says about treatment, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'people', visual: 'range', range: { from: 0, to: 20, max: 100, unit: '%' }, value: '1 in 5', label: 'Children with warts', text: 'Better Health Channel says some estimates suggest up to one in five children have warts.' },
				{ icon: 'search', visual: 'check', value: '100 plus types', label: 'Of HPV', text: 'Better Health Channel says more than 100 types of HPV cause the different kinds of warts.' },
				{ icon: 'shield', visual: 'steps', value: 'No single treatment', label: 'Works for everyone', text: 'A 2021 systematic review says none of the treatments for plantar warts has been shown to be effective in all patients.' },
			],
		},
		{
			type: 'funding',
			id: 'plantar-warts-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Plantar warts treatment cost and rebates',
			intro: 'The cost of wart care depends on the visits and any dressings your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for dressings.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and dressings, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether wart care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for plantar warts at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the sole of the foot, the whole foot and how you move, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about plantar warts and their treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'foot', title: 'Corn removal', text: 'Painful corns removed safely, with pressure relief.', href: '/corn-removal' },
				{ icon: 'heart', title: 'Callus treatment', text: 'Broad patches of thick, hard skin on the heels and soles.', href: '/callus-treatment' },
				{ icon: 'foot', title: 'Foot pain treatment', text: 'Pain somewhere else in the foot? Start with the area that hurts.', href: '/foot-pain-treatment' },
			],
		},
	],
};

export default page;
