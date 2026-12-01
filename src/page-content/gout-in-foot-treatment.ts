/**
 * /gout-in-foot-treatment: section copy and layout order (condition page, cluster D). Front matter lives in
 * src/content/page/gout-in-foot-treatment.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: gout is diagnosed and treated medically, so the page is honest about that, sends first attacks to a doctor, and owns the foot-care role: footwear, joint protection and checks between attacks. No diet advice and no claim to treat or cure.
 * PRACTITIONER TO CONFIRM before launch: gout-related foot care wording; orthotic and footwear services offered.
 * Evidence, read November 2026: Better Health Channel gout page, healthdirect gout page, NIAMS gout pages, CDC gout page, Arthritis Australia podiatry page, a 2011 paper on why gout targets the foot, MBS item 10962.
 * Sources are named in plain text, never linked.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/gout-in-foot-treatment-craigieburn.webp',
			artAlt: "Gout in foot treatment in Craigieburn: red, swollen big toe in a gout flare",
			chips: [
				{ icon: 'foot', text: 'Big toe joint pain assessed' },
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
			id: 'what-is-gout-in-the-foot',
			eyebrow: 'What it is',
			h2: 'What is gout in the foot?',
			paragraphs: [
				'Gout is a type of arthritis caused by uric acid building up in the blood and forming urate crystals in a joint. Better Health Channel says the big toe is the most commonly affected joint, and that an attack usually happens suddenly, often overnight, with extreme pain, swelling and redness.',
				'Healthdirect says gout is more common in males and in older people, and that repeated attacks can permanently damage the joints. Gout is diagnosed and treated by your doctor. Podiatry has a supporting role in footwear, foot protection and checking the rest of the foot.',
				'A podiatrist examines the painful joint, foot and walking pattern, reviews your shoes, and refers for imaging or medical care when the problem needs it.',
			],
			aside: {
				title: 'Signs of a gout attack',
				items: [
					'Sudden, severe pain in a joint',
					'The big toe joint most often',
					'Swelling and redness',
					'The joint hot and tender to touch',
					'Pain that wakes you at night',
				],
			},
		},
		{
			type: 'cards',
			id: 'gout-foot-care-options',
			tone: 'soft',
			eyebrow: 'Where podiatry fits',
			h2: 'How can a podiatrist help with gout in the foot?',
			intro: 'Gout in foot treatment is led by your doctor, and a podiatrist supports it with footwear, joint protection and foot checks, so you can look after your feet between attacks.',
			cards: [
				{ icon: 'shoe', title: 'Roomy footwear', text: 'Soft shoes with space avoid pressure on a swollen, tender big toe joint.' },
				{ icon: 'heart', title: 'Joint protection', text: 'Padding and advice reduce rubbing and knocks on a sore joint.' },
				{ icon: 'search', title: 'Foot assessment', text: 'The whole foot is examined, since gout can affect the big toe, midfoot and ankle.' },
				{ icon: 'prints', title: 'Walking check', text: 'Changes in how you walk after repeated attacks are assessed.' },
				{ icon: 'insole', title: 'Orthotics', text: 'Inserts may help where gout has left joint damage or other foot problems.', href: '/custom-orthotics' },
				{ icon: 'cross', title: 'Medical referral', text: 'Tests and medicines to lower uric acid come from your doctor or a specialist.' },
			],
		},
		{
			type: 'compare',
			id: 'gout-or-other-foot-arthritis',
			eyebrow: 'Which one?',
			h2: 'Gout or another cause of a hot, swollen joint: who to see first',
			intro: 'A hot, red, swollen joint should be seen by a doctor first, and this table shows how gout care splits between your doctor and a podiatrist.',
			left: { title: 'Doctor', tag: 'Diagnosis and medicines' },
			right: { title: 'Podiatrist', tag: 'Foot care and footwear' },
			rows: [
				{ label: 'Diagnosis', left: 'Examines you, tests joint fluid and blood', right: 'Assesses the foot and refers if needed' },
				{ label: 'During an attack', left: 'Medicines and a plan to settle it', right: 'Footwear and pressure advice' },
				{ label: 'Long term', left: 'Medicines to lower uric acid', right: 'Foot protection and checks' },
				{ label: 'Joint damage', left: 'Imaging and specialist referral', right: 'Orthotics and footwear for damaged joints' },
				{ label: 'Fever or feeling unwell', left: 'See a doctor first', right: 'Refers you to a doctor' },
				{ label: 'Referral', left: 'Not needed to see a GP', right: 'Not needed to book' },
			],
			note: 'General information only. Healthdirect says to see a doctor if a joint suddenly becomes painful, swollen, stiff or inflamed, or if you have a fever or feel generally unwell.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for gout in the foot?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'You have a gout diagnosis and sore feet',
				'Shoes press on a tender big toe joint',
				'Joints stay stiff between attacks',
				'You walk differently after repeated attacks',
				'You want your feet checked as a whole',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'gout-in-foot-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Gout in foot treatment, step by step',
			intro: 'Gout in foot treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, diagnosis, medicines and shoes are recorded, then the big toe joint, foot, ankle and walking pattern are examined.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The joints affected by gout are assessed, with referral to your doctor for tests and medicines if there is no diagnosis yet.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include footwear changes, padding, orthotics and advice for managing flare-ups, matched to your joints.' },
				{ icon: 'check', title: 'Review', text: 'Pain, movement and walking are rechecked between attacks. If gout in foot treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-gout-in-foot-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When gout in foot treatment is not the next step',
			intro: 'It is not the next step when a joint suddenly becomes hot, red and very painful, or you have a fever. Those signs need a doctor first.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'You have a diagnosis of gout',
					'Shoes are uncomfortable on sore joints',
					'Joints are stiff between attacks',
					'You want your feet checked and protected',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'A joint is suddenly hot, red and swollen',
					'You have a fever or feel unwell',
					'The first-ever attack has no diagnosis',
					'You cannot put weight on the foot',
				],
			},
			strip: [
				{ value: 'No referral needed', label: 'to book a podiatrist' },
				{ value: 'Doctor leads', label: 'medicines and tests' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about foot arthritis', href: '/arthritis-in-foot-treatment' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'gout-in-foot-facts',
			eyebrow: 'Good to know',
			h2: 'Gout facts worth knowing before you book',
			intro: 'Gout facts worth knowing before you book show how gout behaves in the foot and where podiatry fits, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'foot', visual: 'check', value: 'Big toe joint', label: 'Most affected', text: 'Healthdirect says the big toe is the joint most affected by gout.' },
				{ icon: 'clock', visual: 'steps', value: 'Overnight', label: 'Typical onset', text: 'Better Health Channel says an attack of gout usually happens suddenly, often overnight.' },
				{ icon: 'cross', visual: 'check', value: 'Permanent damage', label: 'Repeated attacks', text: 'Healthdirect says over time, repeated attacks of gout can cause permanent damage to your joints.' },
			],
		},
		{
			type: 'funding',
			id: 'gout-in-foot-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Gout in foot treatment cost and rebates',
			intro: 'The cost of gout foot care depends on the visits and any orthotics your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for orthotics.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and orthotics, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether gout foot care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for foot care for gout at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the big toe joint, the whole foot and how you move, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about gout in the foot and its treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'pain', title: 'Arthritis in foot treatment', text: 'Stiff, swollen and painful joints, and what can help.', href: '/arthritis-in-foot-treatment' },
				{ icon: 'insole', title: 'Custom orthotics', text: 'Devices made to change how load passes through the foot.', href: '/custom-orthotics' },
				{ icon: 'foot', title: 'Foot pain treatment', text: 'Pain somewhere else in the foot? Start with the area that hurts.', href: '/foot-pain-treatment' },
			],
		},
	],
};

export default page;
