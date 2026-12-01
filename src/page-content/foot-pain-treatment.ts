/**
 * /foot-pain-treatment: section copy and layout order (condition hub page, cluster C). Front matter lives in
 * src/content/page/foot-pain-treatment.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: the SERP for "podiatrist for foot pain" is directory-led, so the page is a sorting hub: where does it hurt, what
 * usually causes it, who to see, and which page owns each location. It links out to every foot pain page rather than
 * repeating them (those pages own the detail).
 * Evidence, read November 2026: healthdirect (what podiatrists treat, no referral needed), Better Health Channel (podiatrists
 * assess movement, plantar fasciitis about 10 per cent of running injuries), Podiatry Australia foot and lower limb pain page
 * (causes, no single treatment works for everyone), Cleveland Clinic foot pain page (find the cause first), a 2008 population
 * study in north-west Adelaide (17.4% of 3,206 adults), a 2011 Melbourne randomised trial of a podiatry intervention in 305
 * older people with disabling foot pain (36% fewer falls), MBS item 10962. Sources are named in plain text, never linked.
 * Layout: hero, prose, cards (bento), band, steps, compare, panels, facts, funding, profile, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/foot-pain-treatment-craigieburn.webp',
			artAlt: "Podiatrist for foot pain in Craigieburn: man bending to hold a painful lower leg and foot",
			chips: [
				{ icon: 'foot', text: 'Cause of foot pain found first' },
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
			id: 'what-a-podiatrist-does-for-foot-pain',
			eyebrow: 'What we do',
			h2: 'What does a podiatrist do for foot pain?',
			paragraphs: [
				'A podiatrist for foot pain finds the cause of the pain first, then treats it, which Cleveland Clinic says is the right order. A population study in north-west Adelaide found 17.4% of 3,206 adults had pain, aching or stiffness in a foot on most days.',
				'Better Health Channel says podiatrists assess foot and leg movement, along with technique, surfaces and footwear, when diagnosing the cause and prescribing treatment. Podiatry Australia adds that no single treatment works for everyone, which is why a podiatrist tailors the plan to your foot.',
				'A podiatrist for foot pain examines the foot, ankle and walking pattern, reviews your shoes, and refers for imaging or medical care when the problem needs it.',
			],
			aside: {
				title: 'Foot pain we assess',
				items: [
					'Heel and arch pain',
					'Ball of foot and toe pain',
					'Top of foot and ankle pain',
					'Shin, calf and Achilles pain',
					'Pain linked to diabetes or arthritis',
				],
			},
		},
		{
			type: 'cards',
			id: 'where-does-it-hurt',
			tone: 'soft',
			layout: 'bento',
			eyebrow: 'Where it hurts',
			h2: 'Foot pain treatment: start with where it hurts',
			intro: 'Foot pain treatment depends on where it hurts, because each part of the foot has its own usual causes and its own page, so pick the area that hurts.',
			cards: [
				{ icon: 'heel', art: 'heel-pain', title: 'Heel pain', text: 'Pain under or behind the heel, often worst on first steps. Plantar fasciitis is the most common cause.', href: '/heel-pain-treatment' },
				{ icon: 'arch', title: 'Arch pain', text: 'Pain along the inside of the foot, from plantar fascia, flat feet or tendon strain.', href: '/foot-arch-pain' },
				{ icon: 'forefoot', title: 'Ball of foot pain', text: 'Aching, burning pain under the toes, often called metatarsalgia.', href: '/ball-of-foot-pain-treatment' },
				{ icon: 'foot', title: 'Top of foot pain', text: 'Tendon, joint, bone and shoe causes sorted.', href: '/top-of-foot-pain' },
				{ icon: 'pain', title: 'Burning between toes', text: 'Nerve pain and numbness, often a Morton’s neuroma.', href: '/mortons-neuroma-treatment' },
				{ icon: 'leg', title: 'Achilles pain', text: 'Pain at the back of the heel and above it.', href: '/achilles-tendon-pain-treatment' },
			],
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for foot pain?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Foot pain has lasted two weeks or more',
				'It keeps returning after rest or new shoes',
				'It limits walking, work or sport',
				'You notice swelling, tingling or numbness',
				'You have diabetes or arthritis and foot pain',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'foot-pain-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Foot pain treatment, step by step',
			intro: 'Foot pain treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, shoes and activity are recorded, then the foot, ankle and lower leg are examined standing and walking.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The structure behind the pain is identified, with referral for imaging or tests when a fracture, nerve or medical cause is possible.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include footwear changes, padding, taping, exercises or orthotics, matched to the cause.' },
				{ icon: 'check', title: 'Review', text: 'Pain and walking are rechecked. If foot pain treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'compare',
			id: 'podiatrist-vs-gp-for-foot-pain',
			eyebrow: 'Who to see',
			h2: 'Podiatrist or GP for foot pain: which first?',
			intro: 'Either a podiatrist or a GP can be your first call for foot pain, and this table shows where each one is the better start, and when to go straight to a doctor.',
			left: { title: 'Podiatrist', tag: 'Foot and lower limb' },
			right: { title: 'GP', tag: 'Whole-body medicine' },
			rows: [
				{ label: 'Referral', left: 'Not needed to book', right: 'Writes referrals and care plans' },
				{ label: 'Good first call for', left: 'Heel, arch, toe and nail pain', right: 'Injury, fever, redness or illness' },
				{ label: 'Examines', left: 'Foot, ankle, walking and shoes', right: 'General health and medicines' },
				{ label: 'Treats', left: 'Footwear, padding, orthotics, nails', right: 'Medicines, tests, injections' },
				{ label: 'Medicare', left: 'Rebate with a GP care plan', right: 'Rebate for the consultation' },
				{ label: 'Imaging', left: 'Refers when it changes the plan', right: 'Orders scans and tests' },
			],
			note: 'General information only. Healthdirect says you do not need a referral to see a podiatrist, and to ask a doctor for one if you have a chronic condition, as you may be able to claim some costs.',
		},
		{
			type: 'panels',
			id: 'when-foot-pain-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When podiatry is not the first step for foot pain',
			intro: 'It is not the first step when the pain follows a fall or you cannot put weight on the foot. Fever, a hot red swollen area, or numbness with diabetes also need a doctor first.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'Pain is in the heel, arch, toes or forefoot',
					'It has lasted two weeks or more',
					'It comes back after rest or new shoes',
					'You want to know the cause and a plan',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'You cannot put weight on the foot',
					'The foot has changed shape or looks bruised',
					'The area is hot, red and swollen, or you have a fever',
					'Pain began after a fall or you heard a snap',
				],
			},
			strip: [
				{ value: 'No referral needed', label: 'to book a podiatrist' },
				{ value: 'Cause found first', label: 'before any treatment' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about custom orthotics', href: '/custom-orthotics' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'foot-pain-facts',
			eyebrow: 'Good to know',
			h2: 'Foot pain facts worth knowing before you book',
			intro: 'Foot pain facts worth knowing before you book show how common it is and what podiatry care can do, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'people', visual: 'range', range: { from: 0, to: 17, max: 100, unit: '%' }, value: '17.4%', label: 'Of adults', text: 'A north-west Adelaide study of 3,206 adults found 17.4% had foot pain, aching or stiffness on most days.' },
				{ icon: 'heel', visual: 'steps', value: 'About 10%', label: 'Of running injuries', text: 'Better Health Channel says plantar fasciitis accounts for about 10 per cent of running injuries.' },
				{ icon: 'shield', visual: 'check', value: '36% fewer', label: 'Falls in a trial', text: 'In a Melbourne trial of 305 older people with disabling foot pain, a podiatry programme cut the fall rate by 36%.' },
			],
		},
		{
			type: 'funding',
			id: 'foot-pain-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Foot pain treatment cost and rebates',
			intro: 'What a podiatrist costs varies between practices and treatments. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for orthotics.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and orthotics, and how much of the yearly limit remains. Funds differ on cover and caps.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether foot care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for foot pain at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the sore area, the whole foot and how you move, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about foot pain and seeing a podiatrist, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'insole', title: 'Custom orthotics', text: 'Devices made to change how load passes through the foot.', href: '/custom-orthotics' },
				{ icon: 'prints', title: 'Gait analysis', text: 'How you walk and run can explain pain that keeps returning.', href: '/gait-analysis' },
				{ icon: 'heel', title: 'Heel pain treatment', text: 'Where your heel hurts and which cause it points to.', href: '/heel-pain-treatment' },
			],
		},
	],
};

export default page;
