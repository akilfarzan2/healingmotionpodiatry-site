/**
 * /arthritis-in-foot-treatment: section copy and layout order (condition page, cluster D). Front matter lives in
 * src/content/page/arthritis-in-foot-treatment.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: the SERP is medical and surgical, so the page owns the podiatry part: footwear, orthotics, activity advice and joint protection, with medical care left to the GP or specialist.
 * PRACTITIONER TO CONFIRM before launch: whether joint mobilisation or injections are offered or referred; arthritis care wording.
 * Evidence, read November 2026: Arthritis Australia podiatry for arthritis page, NYU Langone medical treatment page, CreakyJoints, a 2018 review of foot osteoarthritis (17% of adults 50 and over), a 2002 analysis of 772 patients with hallux limitus, MBS item 10962.
 * Sources are named in plain text, never linked.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/arthritis-in-foot-treatment-craigieburn.webp',
			artAlt: "Arthritis in foot treatment in Craigieburn: clinician holding a model of the foot and ankle joints",
			chips: [
				{ icon: 'foot', text: 'Stiff and painful foot joints assessed' },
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
			id: 'what-is-foot-arthritis',
			eyebrow: 'What it is',
			h2: 'What is arthritis in the foot?',
			paragraphs: [
				'Arthritis in the foot is inflammation or wear in one or more of the many joints of the foot and ankle. CreakyJoints says each foot contains more than 30 joints, so arthritis often shows up there. The three main types are osteoarthritis, rheumatoid arthritis and gout, and each behaves differently.',
				'Typical signs are joint pain, swelling, stiffness, changes in the way you walk and difficulty fitting shoes. A 2018 review says the big toe joint is the most commonly affected in foot osteoarthritis. Early assessment helps you protect movement and plan care.',
				'A podiatrist examines the foot joints, ankle and walking pattern, reviews your shoes, and refers for imaging or medical care when the problem needs it.',
			],
			aside: {
				title: 'Signs of foot arthritis',
				items: [
					'Stiff, painful joints',
					'Swelling or warmth around a joint',
					'Pain worse after rest',
					'A sore, stiff big toe',
					'Trouble fitting shoes',
				],
			},
		},
		{
			type: 'cards',
			id: 'foot-arthritis-treatment-options',
			tone: 'soft',
			eyebrow: 'What can help',
			h2: 'What helps arthritis in the foot?',
			intro: 'Arthritis in foot treatment combines footwear, orthotics, activity advice and joint protection with medical care where needed, and it aims to reduce pain and keep you moving.',
			cards: [
				{ icon: 'shoe', title: 'Supportive footwear', text: 'Shoes with room, cushioning and a firm sole reduce load on painful joints.' },
				{ icon: 'insole', title: 'Orthotics', text: 'Inserts and toe supports change how load passes through the sore joints.', href: '/custom-orthotics' },
				{ icon: 'heart', title: 'Padding and protection', text: 'Cushioning protects corns, calluses and prominent joints from rubbing.' },
				{ icon: 'people', title: 'Activity advice', text: 'NYU Langone says limiting force on the foot, for example with low-impact activity, may relieve pain early on.' },
				{ icon: 'prints', title: 'Movement and exercise', text: 'Gentle exercises keep the joints moving, matched to your type of arthritis.' },
				{ icon: 'cross', title: 'Medical care', text: 'Medication, injections and surgery are discussed with your doctor or a specialist.' },
			],
		},
		{
			type: 'compare',
			id: 'osteoarthritis-or-inflammatory-arthritis',
			eyebrow: 'Which type?',
			h2: 'Osteoarthritis or rheumatoid arthritis in the foot: how do they differ?',
			intro: 'Osteoarthritis wears the joints and rheumatoid arthritis is an inflammatory condition, and this table shows how foot care differs, which is why your diagnosis matters.',
			left: { title: 'Osteoarthritis', tag: 'Wear of the joint' },
			right: { title: 'Rheumatoid arthritis', tag: 'Inflammatory condition' },
			rows: [
				{ label: 'Cause', left: 'Wear and strain over time', right: 'The immune system inflames the joints' },
				{ label: 'Common site', left: 'Big toe joint and midfoot', right: 'Often several joints on both feet' },
				{ label: 'Pattern', left: 'Pain worse with use and after rest', right: 'Swelling and stiffness, often in the morning' },
				{ label: 'Podiatry care', left: 'Footwear, orthotics, activity advice', right: 'Footwear, orthotics and foot protection' },
				{ label: 'Medical care', left: 'Pain relief, injections, surgery', right: 'Disease-modifying medicines from a specialist' },
				{ label: 'Referral', left: 'Not needed to book', right: 'Your doctor manages the medicines' },
			],
			note: 'General information only. Arthritis Australia says podiatrists can help people with osteoarthritis, rheumatoid arthritis, psoriatic arthritis and gout. Your doctor decides on medicines and tests.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for foot arthritis?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Foot joints are stiff, sore or swollen',
				'Pain is worse after rest or at first steps',
				'Your big toe is stiff and painful',
				'Shoes no longer fit comfortably',
				'You already have an arthritis diagnosis',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'arthritis-in-foot-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Arthritis in foot treatment, step by step',
			intro: 'Arthritis in foot treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your symptoms, medical history and shoes are recorded, then the foot joints, ankle and lower leg are examined, standing and walking, to see where pressure builds.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The painful joints and likely type of arthritis are considered, with referral for imaging or blood tests when a medical diagnosis is needed.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include footwear changes, orthotics, padding and activity advice, matched to your joints, alongside your doctor or specialist.' },
				{ icon: 'check', title: 'Review', text: 'Pain, movement and walking are rechecked. If arthritis in foot treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-arthritis-in-foot-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When foot arthritis treatment is not the next step',
			intro: 'It is not the next step when a joint is suddenly hot, red and very swollen, or you have a fever. Those signs need a doctor first.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'Foot joints are stiff and sore',
					'Pain is limiting walking or shoes',
					'You want footwear and orthotic advice',
					'You have arthritis and want your feet checked',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'A joint is suddenly hot, red and swollen',
					'You have a fever or feel unwell',
					'Pain began after a fall or injury',
					'You have diabetes and a wound on the foot',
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
			id: 'arthritis-in-foot-facts',
			eyebrow: 'Good to know',
			h2: 'Foot arthritis facts worth knowing before you book',
			intro: 'Foot arthritis facts worth knowing before you book show how common foot arthritis is and what conservative care can achieve, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'people', visual: 'range', range: { from: 0, to: 17, max: 100, unit: '%' }, value: '17%', label: 'Adults 50 and over', text: 'A 2018 review says symptomatic radiographic foot osteoarthritis affects 17% of adults aged 50 and over.' },
				{ icon: 'foot', visual: 'steps', value: 'Big toe joint', label: 'Most affected', text: 'The same review says the first metatarsophalangeal joint, at the base of the big toe, is most commonly affected.' },
				{ icon: 'insole', visual: 'check', value: '55% treated', label: 'Without surgery', text: 'In a study of 772 patients with a stiff big toe joint, 55% were successfully treated with conservative care alone.' },
			],
		},
		{
			type: 'funding',
			id: 'arthritis-in-foot-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Arthritis in foot treatment cost and rebates',
			intro: 'The cost of arthritis care depends on the visits and any orthotics your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for orthotics.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and orthotics, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether arthritis care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for foot arthritis at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the foot joints, the whole foot and how you move, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about arthritis in the foot and its treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'insole', title: 'Custom orthotics', text: 'Devices made to change how load passes through the foot.', href: '/custom-orthotics' },
				{ icon: 'foot', title: 'Gout in the foot', text: 'Sudden, hot, swollen joint pain at the base of the big toe.', href: '/gout-in-foot-treatment' },
				{ icon: 'forefoot', title: 'Foot pain treatment', text: 'Pain somewhere else in the foot? Start with the area that hurts.', href: '/foot-pain-treatment' },
			],
		},
	],
};

export default page;
