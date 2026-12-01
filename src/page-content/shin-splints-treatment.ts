/**
 * /shin-splints-treatment: section copy and layout order (condition page, cluster F). Front matter lives in
 * src/content/page/shin-splints-treatment.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: the SERP is physio and first-aid led, so the page owns the podiatry role (footwear, foot position, load, running assessment) and is clear about stress fractures and other causes. No vitamin or deficiency claims.
 * PRACTITIONER TO CONFIRM before launch: running assessment offered; orthotics for shin pain; return-to-running programme.
 * Evidence, read November 2026: healthdirect shin splints page, OrthoInfo shin splints page, NHS shin splints page, Better Health Channel shin splints page, Sports Medicine Australia shin pain fact sheet, MBS item 10962.
 * Sources are named in plain text, never linked.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/shin-splints-treatment-craigieburn.webp',
			artAlt: "Shin splints treatment in Craigieburn: runners on a track, where shin pain builds with training",
			chips: [
				{ icon: 'leg', text: 'Shin pain in runners assessed' },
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
			id: 'what-are-shin-splints',
			eyebrow: 'What it is',
			h2: 'What are shin splints?',
			paragraphs: [
				'Shin splints are pain in the lower leg caused by repeated stress on the shin bone, or tibia. Healthdirect says they are also known as tibial stress syndrome and are common in athletes such as runners and dancers. Better Health Channel says the medical term is medial tibial stress syndrome.',
				'OrthoInfo says the most common symptom is pain along the border of the shin bone, sometimes with mild swelling, which can be sharp or dull, occurs during and after exercise, and hurts when touched. Several other conditions cause shin pain, so an accurate diagnosis is important.',
				'A podiatrist examines the shins, feet and running or walking pattern, reviews your shoes, and refers for imaging or medical care when the problem needs it.',
			],
			aside: {
				title: 'Signs of shin splints',
				items: [
					'Pain along the inner shin bone',
					'Pain that starts as you begin exercise',
					'Sore to press along the shin',
					'Pain worse after running',
					'Mild swelling along the shin',
				],
			},
		},
		{
			type: 'cards',
			id: 'shin-splints-treatment-options',
			tone: 'soft',
			eyebrow: 'What can help',
			h2: 'How are shin splints treated?',
			intro: 'Shin splints treatment calms the pain and then fixes what overloaded the shin, through load management, footwear, orthotics and strengthening, and your podiatrist tailors it to your sport.',
			cards: [
				{ icon: 'clock', title: 'Load management', text: 'Rest from the painful activity, then a graded return, as Better Health Channel advises.' },
				{ icon: 'shoe', title: 'Footwear review', text: 'Worn-out or unsuitable shoes are a common contributor and are checked.' },
				{ icon: 'insole', title: 'Orthotics', text: 'Where foot position adds to the load on the shin, orthotics may help.', href: '/custom-orthotics' },
				{ icon: 'prints', title: 'Running assessment', text: 'How you run, land and load the leg is reviewed.', href: '/running-gait-analysis' },
				{ icon: 'pulse', title: 'Strengthening', text: 'Calf, foot and hip strengthening supports the shin.' },
				{ icon: 'cross', title: 'Stress fracture check', text: 'Localised, persistent pain is checked and referred for imaging if needed.' },
			],
		},
		{
			type: 'compare',
			id: 'shin-splints-or-stress-fracture',
			eyebrow: 'Which one?',
			h2: 'Shin splints or a stress fracture: how do they differ?',
			intro: 'Shin splints and a stress fracture both hurt the shin, and this table shows how they usually differ, though only an examination, and sometimes imaging, can tell them apart.',
			left: { title: 'Shin splints', tag: 'Spread-out shin pain' },
			right: { title: 'Stress fracture', tag: 'Small crack in the bone' },
			rows: [
				{ label: 'Pain area', left: 'Along the inner border of the tibia', right: 'A localised spot on the shin' },
				{ label: 'Warm-up', left: 'Often eases as you warm up', right: 'Usually does not ease' },
				{ label: 'Pain at rest', left: 'Settles with rest', right: 'May continue at rest or night' },
				{ label: 'Touch', left: 'Tender over a stretch of bone', right: 'Very tender at one point' },
				{ label: 'Imaging', left: 'Usually not needed', right: 'May be needed to confirm' },
				{ label: 'Care', left: 'Load management and podiatry', right: 'Rest from loading and medical advice' },
			],
			note: 'General information only. Sports Medicine Australia describes shin pain types including medial tibial stress syndrome and stress fracture, and OrthoInfo lists stress fractures among conditions that can cause shin pain.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for shin splints?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Shin pain starts as you begin to run',
				'Pain along the inner shin lasts weeks',
				'Pain returns after rest',
				'Your training or shoes have changed',
				'You want a safe return-to-running plan',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'shin-splints-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Shin splints treatment, step by step',
			intro: 'Shin splints treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, training, shoes and surfaces are recorded, then the shins, calves, feet and how you walk and run are examined.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The cause of the shin pain is identified, with referral for imaging when a stress fracture or other cause is suspected.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include load management, footwear changes, orthotics and strengthening, matched to the cause.' },
				{ icon: 'check', title: 'Review', text: 'Pain and training are rechecked, and running is built back up in stages. If shin splints treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-shin-splints-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When shin splints treatment is not the next step',
			intro: 'It is not the next step when the shin pain is severe, follows an injury, or comes with swelling and warmth. NHS says to get help promptly in those cases.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'Shin pain with running or walking',
					'Pain along the inner shin',
					'Pain keeps returning',
					'You want a return-to-running plan',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'Pain is severe or came on suddenly',
					'You injured your shin',
					'The shin is hot, red and swollen',
					'Pain at night or at rest',
				],
			},
			strip: [
				{ value: 'No referral needed', label: 'to book a podiatrist' },
				{ value: 'Cause found first', label: 'before treatment' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about stress fractures', href: '/stress-fracture-foot' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'shin-splints-facts',
			eyebrow: 'Good to know',
			h2: 'Shin splints facts worth knowing before you book',
			intro: 'Shin splints facts worth knowing before you book show who gets shin splints and what contributes, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'leg', visual: 'check', value: 'Runners and dancers', label: 'Common in athletes', text: 'Healthdirect says shin splints are common in athletes such as runners and dancers.' },
				{ icon: 'prints', visual: 'steps', value: 'Too much, too soon', label: 'Main cause', text: 'NHS says you are more likely to get shin splints if you started exercising after not being active for some time.' },
				{ icon: 'cross', visual: 'check', value: 'Other causes', label: 'To rule out', text: 'OrthoInfo lists stress fractures, tendinitis and chronic exertional compartment syndrome as other causes of shin pain.' },
			],
		},
		{
			type: 'funding',
			id: 'shin-splints-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Shin splints treatment cost and rebates',
			intro: 'The cost of shin pain care depends on the visits and any orthotics your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for orthotics.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and orthotics, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether shin pain care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for shin pain and running injuries at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the shins and feet, the whole foot and how you move, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about shin splints and their treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'prints', title: 'Running gait analysis', text: 'How you run can explain shin pain that keeps returning.', href: '/running-gait-analysis' },
				{ icon: 'insole', title: 'Custom orthotics', text: 'Devices made to change how load passes through the foot.', href: '/custom-orthotics' },
				{ icon: 'people', title: 'Sports podiatrist', text: 'Injury assessment and a return-to-sport plan for active people.', href: '/sports-podiatrist' },
			],
		},
	],
};

export default page;
