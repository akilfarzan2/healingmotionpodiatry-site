/**
 * /toe-walking-children: section copy and layout order (condition page, cluster F). Front matter lives in
 * src/content/page/toe-walking-children.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: parents search worry first (autism, red flag), so the page is calm: most toddlers grow out of it, here is when to assess, and a podiatrist refers on if there are signs of a medical cause. No diagnosis of developmental conditions; no cure claim.
 * PRACTITIONER TO CONFIRM before launch: kids age range; casting or splinting referral pathway; exercise programmes supplied.
 * Evidence, read November 2026: AboutKidsHealth idiopathic toe walking page, healthdirect and KidsHealth toe walking pages, a 2016 review of toe walking, a 2014 systematic review of treatments, MBS item 10962.
 * Sources are named in plain text, never linked.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/toe-walking-children-craigieburn.webp',
			artAlt: "Toe walking children treatment in Craigieburn: toddler walking across grass",
			chips: [
				{ icon: 'foot', text: 'Children who walk on their toes' },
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
			id: 'what-is-toe-walking',
			eyebrow: 'What it is',
			h2: 'What is toe walking in children?',
			paragraphs: [
				'Toe walking is when a child walks on the balls of the feet without the heels touching the ground. AboutKidsHealth says most children begin walking at 12 to 14 months with their feet flat, but some start on their tiptoes, a pattern that normally disappears within three to six months of learning to walk.',
				'Idiopathic toe walking is when a child continues to walk on their toes beyond five years of age with no medical cause found. A 2016 review found it in 2% of normally developing children at age 5.5 years. Tight calves and Achilles tendons are a common finding, and an assessment looks for the cause.',
				'A podiatrist examines the child\'s calves, ankles and walking pattern, reviews your shoes, and refers for imaging or medical care when the problem needs it.',
			],
			aside: {
				title: 'Signs to look for',
				items: [
					'Walking on tiptoes most of the time',
					'Heels that rarely touch the ground',
					'Tight or stiff calves',
					'Tripping or clumsy walking',
					'Walking on toes beyond age five',
				],
			},
		},
		{
			type: 'cards',
			id: 'toe-walking-care-options',
			tone: 'soft',
			eyebrow: 'What can help',
			h2: 'How is toe walking treated?',
			intro: 'Toe walking in children is treated by finding the cause, then using stretches, exercises and, where needed, other care, and your podiatrist matches it to your child\'s age and flexibility.',
			cards: [
				{ icon: 'search', title: 'Assessment', text: 'Calf, ankle and hip movement, and how your child walks and runs, are examined.' },
				{ icon: 'prints', title: 'Calf and Achilles stretches', text: 'Daily stretches, which AboutKidsHealth lists for children younger than six.' },
				{ icon: 'people', title: 'Exercises', text: 'Sit-to-stand, heel walking, squats and uphill walking build strength and heel contact.' },
				{ icon: 'shoe', title: 'Footwear advice', text: 'Shoes that allow the ankle to flex and heels to contact the ground.' },
				{ icon: 'insole', title: 'Orthoses or splints', text: 'Considered where tight tissues limit the ankle, and agreed with you.', href: '/kids-podiatrist' },
				{ icon: 'cross', title: 'Medical referral', text: 'Casting, surgery and developmental review are arranged through a doctor or specialist.' },
			],
		},
		{
			type: 'compare',
			id: 'toddler-toe-walking-or-persistent',
			eyebrow: 'Phase or concern?',
			h2: 'Toddler toe walking or toe walking that needs assessing?',
			intro: 'A passing phase in a toddler is common, and this table shows the signs that mean it is worth an assessment, since toe walking is usually harmless but not always.',
			left: { title: 'Often a phase', tag: 'Typically developing' },
			right: { title: 'Worth assessing', tag: 'Persistent or with other signs' },
			rows: [
				{ label: 'Age', left: 'Under about 3, newly walking', right: 'Still toe walking past 3 to 5' },
				{ label: 'Pattern', left: 'Comes and goes, can stand flat', right: 'Almost always on toes, cannot stand flat' },
				{ label: 'Calves', left: 'Normal flexibility', right: 'Tight calves or stiff ankles' },
				{ label: 'Other signs', left: 'None', right: 'Weakness, clumsiness, stiffness, falls' },
				{ label: 'Sides', left: 'Both sides', right: 'Only one side' },
				{ label: 'Care', left: 'Watch and encourage', right: 'Podiatry assessment' },
			],
			note: 'General information only. AboutKidsHealth says about 80% of toe walkers resolve without treatment by age 10. Toe walking with weakness, stiffness or loss of skills needs a doctor.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist about your child\'s toe walking?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Toe walking continues past age three',
				'Your child walks on toes most of the time',
				'Calves or ankles seem tight',
				'Your child trips or tires easily',
				'Toe walking is on one side only',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'toe-walking-children-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Toe walking in children assessment, step by step',
			intro: 'Toe walking in children assessment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your child\'s walking history, development and shoes are recorded, then the calves, ankles, hips and walking pattern are examined.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The cause is assessed, such as tight calves or habit, with referral to a doctor if there are signs of a medical or neurological cause.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include stretches, exercises, footwear advice and a home programme, matched to age, with referral for other options when needed.' },
				{ icon: 'check', title: 'Review', text: 'Progress is rechecked after a few weeks. If children\'s toe walking is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-toe-walking-children-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When toe walking is not a wait and see matter',
			intro: 'It is not a wait and see matter when toe walking starts after normal walking, affects one side, or comes with weakness, stiffness or loss of skills. Those need a doctor promptly.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'Toe walking continues past age three',
					'Calves feel tight',
					'Your child tires or trips easily',
					'You want a home exercise plan',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'Toe walking began after walking normally',
					'It affects one side only',
					'There is weakness or loss of skills',
					'Your child has pain or stiffness',
				],
			},
			strip: [
				{ value: 'No referral needed', label: 'to book a podiatrist' },
				{ value: 'Cause found first', label: 'before treatment' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about kids podiatry', href: '/kids-podiatrist' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'toe-walking-children-facts',
			eyebrow: 'Good to know',
			h2: 'Toe walking facts worth knowing before you book',
			intro: 'Toe walking facts worth knowing before you book show how common toe walking is and how often it settles, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'people', visual: 'range', range: { from: 0, to: 80, max: 100, unit: '%' }, value: 'About 80%', label: 'Resolve by age 10', text: 'AboutKidsHealth says about 80% of toe walkers resolve without treatment by age 10.' },
				{ icon: 'foot', visual: 'check', value: '2%', label: 'At age 5.5', text: 'A 2016 review found toe walking in 2% of normally developing children at age 5.5 years.' },
				{ icon: 'prints', visual: 'steps', value: 'Calf stretches', label: 'First-line care', text: 'AboutKidsHealth lists calf stretches for children of all ages, with exercises added by age.' },
			],
		},
		{
			type: 'funding',
			id: 'toe-walking-children-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Toe walking in children assessment cost and rebates',
			intro: 'The cost of toe walking care depends on the visits and any orthoses your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for orthoses.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and orthoses, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether toe walking care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for children\'s walking at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the calves and ankles, the whole foot and how you move, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about toe walking in children and its treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'people', title: 'Kids podiatrist', text: 'Assessment of children\'s feet, legs and walking.', href: '/kids-podiatrist' },
				{ icon: 'arch', title: 'Children\'s flat feet treatment', text: 'When flat feet in children need watching or treating.', href: '/childrens-flat-feet-treatment' },
				{ icon: 'heel', title: 'Sever\'s disease treatment', text: 'Growth plate heel pain in active children.', href: '/severs-disease-treatment' },
			],
		},
	],
};

export default page;
