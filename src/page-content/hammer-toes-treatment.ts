/**
 * /hammer-toes-treatment: section copy and layout order (condition page, cluster D). Front matter lives in
 * src/content/page/hammer-toes-treatment.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: hammer toes are a deformity, so the page sorts flexible from rigid, offers honest non-surgical care, and refers for surgery when the joint is rigid.
 * PRACTITIONER TO CONFIRM before launch: padding, taping, spacers and corn care offered; surgical referral pathway.
 * Evidence, read November 2026: OrthoInfo (AAOS) hammer toe page (symptoms, flexible or rigid, non-surgical care, surgery), Cleveland Clinic hammertoes page, a 2011 review of lesser toe deformities, a 2009 falls study of 312 people, MBS item 10962.
 * Sources are named in plain text, never linked.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/hammer-toes-treatment-craigieburn.webp',
			artAlt: "Hammer toes treatment in Craigieburn: close view of toes bent at the middle joint",
			chips: [
				{ icon: 'foot', text: 'Bent and painful toes assessed' },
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
			id: 'what-are-hammer-toes',
			eyebrow: 'What it is',
			h2: 'What are hammer toes?',
			paragraphs: [
				'Hammer toes are changes in the toe joints that make a toe bend upwards at the middle joint instead of lying flat. Cleveland Clinic says they are one of the most common foot issues, and that they develop when something pushes the toes out of their natural position for a long time.',
				'OrthoInfo lists the symptoms as pain when moving the toe or wearing shoes, swelling or redness, difficulty straightening the toe, and a corn or callus on top of the joint or at the tip of the toe. Whether the joint is still flexible or has become rigid decides the treatment.',
				'A podiatrist examines the toes, foot and walking pattern, reviews your shoes, and refers for imaging or medical care when the problem needs it.',
			],
			aside: {
				title: 'Signs of hammer toes',
				items: [
					'A toe bent at the middle joint',
					'Pain in shoes or when walking',
					'A corn on top of the toe',
					'Redness or swelling',
					'A toe that will not straighten',
				],
			},
		},
		{
			type: 'cards',
			id: 'hammer-toes-treatment-options',
			tone: 'soft',
			eyebrow: 'What can help',
			h2: 'What helps hammer toes before surgery?',
			intro: 'Hammer toes treatment before surgery relieves pressure and gives the toes room through footwear, padding, spacers, orthotics and exercises, and it suits a joint that is still flexible.',
			cards: [
				{ icon: 'shoe', title: 'Roomy footwear', text: 'A wide, deep toe box takes pressure off the toes, and a shoe repair shop may be able to stretch shoes you own.' },
				{ icon: 'heart', title: 'Pads and taping', text: 'Cleveland Clinic lists toe pads to cushion the area, and medical tape to hold a toe in position.' },
				{ icon: 'insole', title: 'Orthotics and spacers', text: 'Inserts and a spacer between toes can support the foot and keep the toes aligned.', href: '/custom-orthotics' },
				{ icon: 'prints', title: 'Toe exercises', text: 'OrthoInfo describes toe stretches and towel curls to strengthen the toes and restore muscle balance.' },
				{ icon: 'scissors', title: 'Corn care', text: 'A corn or callus over the joint can be reduced to ease pressure and pain.', href: '/corn-removal' },
				{ icon: 'cross', title: 'Surgical referral', text: 'If the joint is rigid or pain continues, a surgeon can discuss surgery with you.' },
			],
		},
		{
			type: 'compare',
			id: 'flexible-or-rigid-hammer-toe',
			eyebrow: 'Flexible or rigid?',
			h2: 'Flexible or rigid hammer toe: how does treatment differ?',
			intro: 'Treatment depends on whether the toe joint still moves, and this table shows how care differs between a flexible and a rigid hammer toe, which is why an examination comes first.',
			left: { title: 'Flexible joint', tag: 'Still moves' },
			right: { title: 'Rigid joint', tag: 'No longer moves' },
			rows: [
				{ label: 'Movement', left: 'The toe can be straightened by hand', right: 'The toe cannot be straightened' },
				{ label: 'Early care', left: 'Footwear, exercises, padding', right: 'Footwear and padding for comfort' },
				{ label: 'Orthotics', left: 'May hold the toe in position', right: 'Mainly relieve pressure' },
				{ label: 'Exercises', left: 'Stretching and towel curls', right: 'Aimed at flexible toes' },
				{ label: 'Surgery', left: 'Not the first step', right: 'May be recommended' },
				{ label: 'Referral', left: 'Not needed to book', right: 'A surgeon can be involved' },
			],
			note: 'General information only. OrthoInfo says treatment in the early stage, while the joint is still flexible, usually consists of simple measures, and that surgery may be considered if the joint is rigid or other treatment has not helped.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for hammer toes?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'A toe is bent and painful in shoes',
				'A corn keeps forming over the joint',
				'The toe is red, swollen or stiff',
				'The toe is getting harder to straighten',
				'You have diabetes or poor circulation',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'hammer-toes-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Hammer toes treatment, step by step',
			intro: 'Hammer toes treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, shoes and symptoms are recorded, then the toes, forefoot and walking pattern are examined to see whether the joint is flexible or rigid.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The toe deformity is assessed, with referral for X-ray when a closer look at the bones is needed.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include footwear changes, padding, taping, spacers, orthotics or exercises, matched to the joint, or a referral to discuss surgery.' },
				{ icon: 'check', title: 'Review', text: 'Pain and shoe comfort are rechecked. If hammer toes treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-hammer-toes-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When hammer toes treatment is not the next step',
			intro: 'It is not the next step when a toe is hot, red and swollen, has an open sore, or you have a fever. Those signs need a doctor first.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'A toe is bent and sore in shoes',
					'A corn keeps coming back over the joint',
					'Shoes are limiting what you wear',
					'You want options before considering surgery',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'A toe is hot, red and swollen',
					'There is an open sore or wound',
					'You have a fever or feel unwell',
					'You have diabetes and any wound on the foot',
				],
			},
			strip: [
				{ value: 'No referral needed', label: 'to book a podiatrist' },
				{ value: 'Joint checked first', label: 'flexible or rigid' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about corn removal', href: '/corn-removal' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'hammer-toes-facts',
			eyebrow: 'Good to know',
			h2: 'Hammer toe facts worth knowing before you book',
			intro: 'Hammer toe facts worth knowing before you book show how common the problem is and what early care involves, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'foot', visual: 'check', value: 'One of the most common', label: 'Foot issues', text: 'Cleveland Clinic says hammertoes are one of the most common foot issues.' },
				{ icon: 'shoe', visual: 'steps', value: 'Half an inch', label: 'Shoe length', text: 'OrthoInfo says shoes should be one-half inch longer than your longest toe, with a soft, roomy toe box.' },
				{ icon: 'people', visual: 'check', value: '312 adults', label: 'Falls study', text: 'A 2009 study of 312 people aged 60 to 90 found toe weakness and deformity increased the risk of falls.' },
			],
		},
		{
			type: 'funding',
			id: 'hammer-toes-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Hammer toes treatment cost and rebates',
			intro: 'The cost of hammer toe care depends on the visits and any orthotics your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for orthotics.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and orthotics, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether hammer toe care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for hammer toes at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the toe joints, the whole foot and how you move, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about hammer toes and their treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'insole', title: 'Custom orthotics', text: 'Devices made to change how load passes through the foot.', href: '/custom-orthotics' },
				{ icon: 'scissors', title: 'Corn removal', text: 'Hard skin over a bent toe can be reduced to ease pressure.', href: '/corn-removal' },
				{ icon: 'foot', title: 'Foot pain treatment', text: 'Pain somewhere else in the foot? Start with the area that hurts.', href: '/foot-pain-treatment' },
			],
		},
	],
};

export default page;
