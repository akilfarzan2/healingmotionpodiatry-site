/**
 * /bunion-treatment: section copy and layout order (condition page, cluster D). Front matter lives in
 * src/content/page/bunion-treatment.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: the SERP mixes surgery clinics and product pages, so the page is honest about what a podiatrist can and cannot do:
 * relieve pain and pressure, fit footwear, pad and support, and refer for surgery when it is the right question.
 * No claim that a bunion shrinks or reverses without surgery.
 * PRACTITIONER TO CONFIRM before launch: padding, toe spacers and shoe stretching offered in clinic; surgical referral pathway.
 * Evidence, read November 2026: healthdirect bunions page (definition, most common in females over 45, symptoms, see a doctor),
 * RACGP Australian Journal of General Practice 2020 bunions article (treatment directed by main concern, accommodative footwear
 * with a wide deep toe box and low heel, podiatrist shoe stretching, padding, limited evidence for orthotics, spacers, splints),
 * a 2010 biomechanical perspective (conservative care relieves symptoms but does not reverse deformity), a 2017 systematic review
 * of surgery against conservative care, Cleveland Clinic bunions page, MBS item 10962. Sources are named in plain text, never linked.
 * Layout: hero, prose, cards, compare, band, steps, panels, facts, funding, profile, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/bunion-treatment-craigieburn.webp',
			artAlt: "Bunion treatment in Craigieburn: close view of a big toe angled toward the second toe",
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
			id: 'what-is-a-bunion',
			eyebrow: 'What it is',
			h2: 'What is a bunion?',
			paragraphs: [
				'A bunion, also called hallux valgus, is a bony lump that forms at the joint where the big toe meets the foot. Healthdirect says it forms when the big toe leans towards the other toes, so the joint sticks out over time, and that bunions are most common among females over 45.',
				'Over time a bunion can cause pain and stiffness in shoes, pain when you walk, redness and inflammation over the joint, and hard, thick skin on top of it. The cause is not fully known, and a 2010 review lists environmental, genetic and anatomical factors.',
				'A podiatrist examines the big toe joint, foot and walking pattern, reviews your shoes, and refers for imaging or a surgical opinion when that is the right question.',
			],
			aside: {
				title: 'Signs of a bunion',
				items: [
					'A bony lump on the inside of the big toe joint',
					'The big toe leaning towards the second toe',
					'Pain in shoes or when walking',
					'Red, sore skin over the joint',
					'Hard, thick skin on the lump',
				],
			},
		},
		{
			type: 'cards',
			id: 'bunion-treatment-options',
			tone: 'soft',
			eyebrow: 'What can help',
			h2: 'What helps a bunion without surgery?',
			intro: 'Bunion treatment without surgery eases pain and pressure through footwear, padding, spacers and orthotics, and it does not change the bone, so the goal is comfort and function.',
			cards: [
				{ icon: 'shoe', title: 'Roomy footwear', text: 'The Australian Journal of General Practice recommends a wide, deep toe box and a low heel.' },
				{ icon: 'scissors', title: 'Shoe stretching', text: 'A podiatrist can stretch or modify shoes so you can wear the style you want.' },
				{ icon: 'heart', title: 'Padding', text: 'Cushioning over the lump may give symptom relief, as the same article notes.' },
				{ icon: 'insole', title: 'Orthotics', text: 'There is some evidence for orthotics easing pain in some people, though the research is limited.', href: '/custom-orthotics' },
				{ icon: 'prints', title: 'Toe spacers and splints', text: 'These may relieve symptoms for some patients, and your assessment shows whether they suit you.' },
				{ icon: 'cross', title: 'Surgical referral', text: 'When pain or footwear problems continue, a foot surgeon can discuss surgery with you.' },
			],
		},
		{
			type: 'compare',
			id: 'conservative-care-or-surgery',
			eyebrow: 'Care or surgery?',
			h2: 'Bunion care or bunion surgery: how do they differ?',
			intro: 'Podiatry care manages a bunion and surgery changes the bone, and this table sets out how the two compare, so you can decide what fits your pain and your plans.',
			left: { title: 'Podiatry care', tag: 'Relieves pain and pressure' },
			right: { title: 'Bunion surgery', tag: 'Realigns the joint' },
			rows: [
				{ label: 'Aim', left: 'Comfort and function', right: 'Correct the bone alignment' },
				{ label: 'Bone position', left: 'Not reversed', right: 'Changed by the operation' },
				{ label: 'Methods', left: 'Footwear, padding, orthotics, spacers', right: 'A surgical procedure by a surgeon' },
				{ label: 'Recovery', left: 'Carry on with daily activity', right: 'A recovery period after surgery' },
				{ label: 'Who it suits', left: 'Most people to start with', right: 'Pain or footwear problems that persist' },
				{ label: 'Referral', left: 'Not needed to book', right: 'Arranged through your assessment' },
			],
			note: 'General information only. A 2010 review says conservative care relieves symptoms but does not reverse the deformity, and a 2017 systematic review compared surgery with conservative treatment for adults with hallux valgus.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for a bunion?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'The bunion hurts when you walk or wear shoes',
				'The joint is red, sore or swollen',
				'Hard skin keeps building over the lump',
				'Your big toe is moving over time',
				'You want to know if surgery is worth discussing',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'bunion-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Bunion treatment, step by step',
			intro: 'Bunion treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, shoes and what bothers you most are recorded, then the big toe joint, foot and walking pattern are examined.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The joint is assessed for position and movement, with referral for imaging when a closer look at the bone is needed.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include footwear changes, padding, spacers or orthotics, matched to your main concern, or a referral to discuss surgery.' },
				{ icon: 'check', title: 'Review', text: 'Pain and shoe comfort are rechecked. If bunion treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-bunion-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When bunion treatment is not the next step',
			intro: 'It is not the next step when the big toe is hot, red and swollen, or you have a fever. Those signs need a doctor first.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'A bunion hurts in shoes or when walking',
					'Footwear is limiting what you wear',
					'Hard skin keeps forming over the lump',
					'You want options before considering surgery',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'The joint is hot, red and swollen',
					'You have a fever or feel unwell',
					'Pain began suddenly after an injury',
					'You have diabetes and a wound on the foot',
				],
			},
			strip: [
				{ value: 'No referral needed', label: 'to book a podiatrist' },
				{ value: 'Main concern first', label: 'pain, shoes or appearance' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about custom orthotics', href: '/custom-orthotics' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'bunion-facts',
			eyebrow: 'Good to know',
			h2: 'Bunion facts worth knowing before you book',
			intro: 'Bunion facts worth knowing before you book show who gets them and what care can and cannot do, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'people', visual: 'check', value: 'Over 45', label: 'Most common in females', text: 'Healthdirect says bunions are most common among females over 45 years of age.' },
				{ icon: 'shoe', visual: 'steps', value: 'Wide and deep', label: 'Toe box', text: 'The Australian Journal of General Practice recommends footwear with a wide, deep toe box and a low heel.' },
				{ icon: 'cross', visual: 'check', value: 'Not reversed', label: 'Conservative care', text: 'A 2010 review says conservative care relieves symptoms but does not reverse hallux valgus.' },
			],
		},
		{
			type: 'funding',
			id: 'bunion-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Bunion treatment cost and rebates',
			intro: 'The cost of bunion care depends on the visits and any devices your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for orthotics.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and orthotics, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether bunion care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for bunions at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the big toe joint, the whole foot and how you walk, so care is recommended only when it fits your main concern.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about bunions and their treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'insole', title: 'Custom orthotics', text: 'Devices made to change how load passes through the foot.', href: '/custom-orthotics' },
				{ icon: 'foot', title: 'Foot pain treatment', text: 'Pain somewhere else in the foot? Start with the area that hurts.', href: '/foot-pain-treatment' },
				{ icon: 'forefoot', title: 'Ball of foot pain treatment', text: 'Aching under the toes, often linked to forefoot load.', href: '/ball-of-foot-pain-treatment' },
			],
		},
	],
};

export default page;
