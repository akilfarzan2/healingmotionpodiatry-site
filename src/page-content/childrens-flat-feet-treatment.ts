/**
 * /childrens-flat-feet-treatment: section copy and layout order (condition page, cluster F). Front matter lives in
 * src/content/page/childrens-flat-feet-treatment.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: parents want to know if it is normal. The page leads with the RCH position (most are normal, painless flexible flat feet need no treatment, orthotics do not form an arch) and is honest about when to assess. This is a deliberate honesty page, no upsell.
 * PRACTITIONER TO CONFIRM before launch: kids age range; whether insoles are offered for children and the wording used.
 * Evidence, read November 2026: Royal Children's Hospital orthopaedics flat feet page, healthdirect flat feet page, Better Health Channel children's feet, a 2018 systematic review of foot orthoses for paediatric flexible pes planus, MBS item 10962.
 * Sources are named in plain text, never linked.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/childrens-flat-feet-treatment-craigieburn.webp',
			artAlt: "Children's flat feet treatment in Craigieburn: child sitting with the soles of both feet toward the camera",
			chips: [
				{ icon: 'arch', text: 'Children\'s arches checked' },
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
			id: 'what-are-flat-feet-in-children',
			eyebrow: 'What it is',
			h2: 'What are flat feet in children?',
			paragraphs: [
				'Flat feet in children means the arch on the inside of the foot is low or not yet visible. The Royal Children\'s Hospital says most children under age three have flat feet, and that most develop an arch by age six. Healthdirect says it is normal for babies and young children to have flat feet.',
				'Most flat feet in children are flexible and painless and need no treatment. Healthdirect lists pain or tiredness in the feet, legs or ankles, uneven shoe wear on the inside heel and tripping or falling more than other children as signs worth checking.',
				'A podiatrist examines the child\'s arches, ankles and walking pattern, reviews your shoes, and refers for imaging or medical care when the problem needs it.',
			],
			aside: {
				title: 'Signs worth checking',
				items: [
					'Foot, leg or ankle pain',
					'Tiredness after activity',
					'Tripping or falling often',
					'Shoes wearing on the inside heel',
					'A stiff foot or one flat foot',
				],
			},
		},
		{
			type: 'cards',
			id: 'childrens-flat-feet-options',
			tone: 'soft',
			eyebrow: 'What can help',
			h2: 'What helps flat feet in children?',
			intro: 'Flat feet in children usually need watching and not treating, and care is offered when there is pain or tiredness, through footwear, activity and, where it will help, insoles and exercises.',
			cards: [
				{ icon: 'clock', title: 'Watch and wait', text: 'Painless flexible flat feet require no treatment, according to the Royal Children\'s Hospital.' },
				{ icon: 'shoe', title: 'Comfortable footwear', text: 'Supportive, well-fitted shoes, and some barefoot time at home, suit growing feet.' },
				{ icon: 'prints', title: 'Exercises and activity', text: 'Active play and simple foot and calf exercises build strength.' },
				{ icon: 'insole', title: 'Insoles for pain', text: 'Considered for pain or tiredness, with honest advice on what they can and cannot do.', href: '/custom-orthotics' },
				{ icon: 'search', title: 'Rigid foot check', text: 'A stiff flat foot is examined and may need imaging and a specialist.' },
				{ icon: 'cross', title: 'Specialist referral', text: 'Rigid or painful feet that do not settle are referred to a paediatric specialist.' },
			],
		},
		{
			type: 'compare',
			id: 'flexible-or-rigid-flat-feet-children',
			eyebrow: 'Flexible or rigid?',
			h2: 'Flexible or rigid flat feet in children: how can you tell?',
			intro: 'Flexible flat feet are common and need no treatment, and this table shows how they differ from a rigid foot that needs a closer look, using the simple checks parents can do.',
			left: { title: 'Flexible flat foot', tag: 'Arch appears with movement' },
			right: { title: 'Rigid flat foot', tag: 'Arch stays flat' },
			rows: [
				{ label: 'Tiptoe test', left: 'An arch appears on tiptoes', right: 'The arch stays flat on tiptoes' },
				{ label: 'Sitting', left: 'An arch can be seen with the foot off the ground', right: 'The foot stays flat' },
				{ label: 'Movement', left: 'Ankle and foot move freely', right: 'The foot feels stiff' },
				{ label: 'Pain', left: 'Usually painless', right: 'Often painful' },
				{ label: 'Care', left: 'Watch, sometimes support', right: 'Imaging and specialist' },
				{ label: 'Referral', left: 'Not needed to book', right: 'Referral usually needed' },
			],
			note: 'General information only. The Royal Children\'s Hospital says that if the arch corrects when the child stands on tiptoes, the foot is flexible and requires no treatment, and that imaging is only for a rigid flatfoot.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist about your child\'s flat feet?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Your child has foot, leg or ankle pain',
				'Your child trips or tires easily',
				'Shoes wear unevenly on the inside',
				'The foot looks stiff or only one is flat',
				'You want reassurance and a plan',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'childrens-flat-feet-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Children\'s flat feet treatment, step by step',
			intro: 'Children\'s flat feet treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your child\'s history, activity and shoes are recorded, then the arches, ankles and walking pattern are examined, including the tiptoe check.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The foot is classed as flexible or rigid, with referral for imaging and a specialist if it is rigid or painful.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include footwear advice, activity and exercises, and insoles where they will help, matched to your child.' },
				{ icon: 'check', title: 'Review', text: 'Pain and walking are rechecked as your child grows. If children\'s flat feet is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-childrens-flat-feet-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When children\'s flat feet treatment is not the next step',
			intro: 'It is not the next step when pain follows a fall, your child will not put weight on the foot, or the foot is hot and swollen. Those signs need a doctor first.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'Flat feet with pain or tiredness',
					'Frequent tripping or falls',
					'Shoes wearing on the inside',
					'You want a clear answer on what is normal',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'Pain began after a fall',
					'Your child will not put weight on the foot',
					'The foot is hot, red and swollen',
					'The foot is stiff and rigid',
				],
			},
			strip: [
				{ value: 'No referral needed', label: 'to book a podiatrist' },
				{ value: 'Honest advice', label: 'what is normal' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about kids podiatry', href: '/kids-podiatrist' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'childrens-flat-feet-facts',
			eyebrow: 'Good to know',
			h2: 'Flat feet in children facts worth knowing before you book',
			intro: 'Flat feet in children facts worth knowing before you book show how common flat feet are in children and what the evidence says, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'foot', visual: 'check', value: 'Most under three', label: 'Have flat feet', text: 'The Royal Children\'s Hospital says most children under age three have flat feet.' },
				{ icon: 'arch', visual: 'steps', value: 'By age six', label: 'Arch develops', text: 'The Royal Children\'s Hospital says most children develop an arch by age six.' },
				{ icon: 'insole', visual: 'check', value: 'Not recommended', label: 'Orthotics to form an arch', text: 'The Royal Children\'s Hospital says orthotics do not help form an arch and are not recommended.' },
			],
		},
		{
			type: 'funding',
			id: 'childrens-flat-feet-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Children\'s flat feet treatment cost and rebates',
			intro: 'The cost of flat feet care depends on the visits and any insoles your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for insoles.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and insoles, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether flat feet care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for children\'s feet at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the arches and ankles, the whole foot and how you move, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about flat feet in children, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'people', title: 'Kids podiatrist', text: 'Assessment of children\'s feet, legs and walking.', href: '/kids-podiatrist' },
				{ icon: 'prints', title: 'Toe walking in children', text: 'Children who walk on their toes, and when to assess.', href: '/toe-walking-children' },
				{ icon: 'arch', title: 'Flat feet treatment', text: 'Flat feet in adults, and when they need treatment.', href: '/flat-feet-treatment' },
			],
		},
	],
};

export default page;
