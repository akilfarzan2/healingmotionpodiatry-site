/**
 * /claw-toes-treatment: section copy and layout order (condition page, cluster D). Front matter lives in
 * src/content/page/claw-toes-treatment.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: claw toes are often a nerve or muscle problem, so the page puts the cause first, separates flexible from rigid, and offers honest conservative care.
 * PRACTITIONER TO CONFIRM before launch: padding, orthotics and corn care offered; surgical referral pathway; nerve testing offered or referred.
 * Evidence, read November 2026: FootCareMD claw toe page, OrthoInfo claw toe page, Cleveland Clinic claw toes page, a 2011 review of lesser toe deformities, a 2025 review of shoe modifications and foot orthoses for lesser toe deformities, MBS item 10962.
 * Sources are named in plain text, never linked.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/claw-toes-treatment-craigieburn.webp',
			artAlt: "Claw toes treatment in Craigieburn: black and white photo of toes curling under",
			chips: [
				{ icon: 'foot', text: 'Curled and painful toes assessed' },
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
			id: 'what-are-claw-toes',
			eyebrow: 'What it is',
			h2: 'What are claw toes?',
			paragraphs: [
				'Claw toes are toes that curl into a claw-like shape, bent upwards at the joint at the ball of the foot and downwards at the middle joints. Cleveland Clinic says they can happen in any toe but are most common in the middle three, and that the joints can stick in the bent position over time.',
				'FootCareMD says the toes dig into the soles of shoes and cause painful calluses on top of or at the tips of the toes. Symptoms may include stiff toes, corns and difficulty fitting shoes. The cause is often nerve or muscle weakness, so the toes need an assessment and not only a roomier shoe.',
				'A podiatrist examines the toes, foot and walking pattern, reviews your shoes, and refers for imaging or medical care when the problem needs it.',
			],
			aside: {
				title: 'Signs of claw toes',
				items: [
					'Toes curled like a claw',
					'Corns on top of or under the toes',
					'Pain in shoes or when walking',
					'Stiff toes that are hard to move',
					'Toes digging into the sole of the shoe',
				],
			},
		},
		{
			type: 'cards',
			id: 'claw-toes-treatment-options',
			tone: 'soft',
			eyebrow: 'What can help',
			h2: 'What helps claw toes without surgery?',
			intro: 'Claw toes treatment without surgery relieves pressure and protects the skin through footwear, padding, orthotics and corn care, while the cause is checked, and it suits toes that are still flexible.',
			cards: [
				{ icon: 'shoe', title: 'Roomy footwear', text: 'A deep toe box stops curled toes pressing against the top of the shoe.' },
				{ icon: 'heart', title: 'Padding', text: 'Soft pads over the knuckle of a curled toe reduce rubbing and pressure.' },
				{ icon: 'insole', title: 'Orthotics', text: 'Inserts and toe supports can ease pressure under the forefoot and at the tips of the toes.', href: '/custom-orthotics' },
				{ icon: 'scissors', title: 'Corn and callus care', text: 'Hard skin over a curled toe can be reduced to ease pain.', href: '/corn-removal' },
				{ icon: 'pulse', title: 'Cause checked', text: 'Nerve, muscle and joint causes are considered, including diabetes.', href: '/foot-neuropathy-treatment' },
				{ icon: 'cross', title: 'Surgical referral', text: 'If the toes are rigid or pain continues, a surgeon can discuss surgery with you.' },
			],
		},
		{
			type: 'compare',
			id: 'claw-toe-or-hammer-toe',
			eyebrow: 'Which toe?',
			h2: 'Claw toe or hammer toe: how do they differ?',
			intro: 'A claw toe curls at more than one joint and a hammer toe bends at the middle joint, and this table shows how they differ, although both are managed in a similar way before surgery.',
			left: { title: 'Claw toe', tag: 'Curls at several joints' },
			right: { title: 'Hammer toe', tag: 'Bends at the middle joint' },
			rows: [
				{ label: 'Shape', left: 'Up at the ball of the foot, down at the middle joints', right: 'Bent upwards at the middle joint' },
				{ label: 'Common toes', left: 'Often the middle three toes', right: 'Often the second toe' },
				{ label: 'Cause', left: 'Often nerve or muscle weakness', right: 'Often footwear and muscle imbalance' },
				{ label: 'Skin', left: 'Corns on top of and under the toes', right: 'A corn on top of the middle joint' },
				{ label: 'Early care', left: 'Footwear, padding, orthotics', right: 'Footwear, padding, orthotics' },
				{ label: 'Cause check', left: 'Nerve and muscle causes ruled out', right: 'Joint flexibility checked' },
			],
			note: 'General information only. OrthoInfo says it is important to determine whether the clawing is flexible or rigid, and that understanding the underlying cause will affect treatment options.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for claw toes?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Toes are curling or digging into shoes',
				'Corns keep forming on the toes',
				'You have diabetes or numb feet',
				'The toes are getting stiffer',
				'Pain limits the shoes you can wear',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'claw-toes-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Claw toes treatment, step by step',
			intro: 'Claw toes treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, shoes and symptoms are recorded, then the toes, forefoot, feeling and walking pattern are examined to see whether the joints are flexible or rigid.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The likely cause is identified, with referral for tests when a nerve, muscle or medical cause is possible.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include footwear changes, padding, orthotics and corn care, matched to the cause, or a referral to discuss surgery.' },
				{ icon: 'check', title: 'Review', text: 'Pain, skin and shoe comfort are rechecked. If claw toes treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-claw-toes-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When claw toes treatment is not the next step',
			intro: 'It is not the next step when a toe has an open sore, is hot, red and swollen, or you have a fever. Those signs need a doctor first.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'Toes are curled and sore in shoes',
					'Corns keep coming back on the toes',
					'You have diabetes and want a foot check',
					'You want the cause found and a plan',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'A toe has an open sore or wound',
					'The area is hot, red and swollen',
					'You have a fever or feel unwell',
					'Weakness or numbness is spreading fast',
				],
			},
			strip: [
				{ value: 'No referral needed', label: 'to book a podiatrist' },
				{ value: 'Cause found first', label: 'before any treatment' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about neuropathy treatment', href: '/foot-neuropathy-treatment' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'claw-toes-facts',
			eyebrow: 'Good to know',
			h2: 'Claw toe facts worth knowing before you book',
			intro: 'Claw toe facts worth knowing before you book show what causes claw toes and what conservative care can do, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'pulse', visual: 'check', value: 'Often nerve damage', label: 'Common cause', text: 'FootCareMD says claw toes are often the result of nerve damage from diseases such as diabetes.' },
				{ icon: 'foot', visual: 'steps', value: 'Middle three toes', label: 'Most affected', text: 'Cleveland Clinic says claw toes are most common in the middle three toes.' },
				{ icon: 'shoe', visual: 'check', value: 'Shoes and orthoses', label: 'Conservative care', text: 'A 2025 review says shoe modifications and orthoses may alleviate symptoms in lesser toe deformities.' },
			],
		},
		{
			type: 'funding',
			id: 'claw-toes-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Claw toes treatment cost and rebates',
			intro: 'The cost of claw toe care depends on the visits and any orthotics your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for orthotics.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and orthotics, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether claw toe care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for claw toes at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the toes and feeling in the foot, the whole foot and how you move, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about claw toes and their treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'pulse', title: 'Foot neuropathy treatment', text: 'Numbness, tingling and burning in the feet, and what can be done.', href: '/foot-neuropathy-treatment' },
				{ icon: 'insole', title: 'Custom orthotics', text: 'Devices made to change how load passes through the foot.', href: '/custom-orthotics' },
				{ icon: 'scissors', title: 'Corn removal', text: 'Hard skin over a curled toe can be reduced to ease pressure.', href: '/corn-removal' },
			],
		},
	],
};

export default page;
