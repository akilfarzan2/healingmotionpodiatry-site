/**
 * /running-gait-analysis: section copy and layout order (service page, eighth designed page). Front matter (title,
 * description, H1, capsule, FAQ, quick facts) lives in src/content/page/running-gait-analysis.mdx. {{keys}} come from facts.json.
 * Angle: running injuries have many causes, so the assessment covers load, strength, footwear and technique together.
 * Evidence, read November 2026: a 2018 randomised trial of gait retraining in 320 novice runners (up to 85% of novice
 * runners injured a year, 62% lower injury risk in the trained group), a 2021 systematic review of risk factors (29 studies),
 * a 2016 mixed-methods review of running retraining (limited clinical evidence, tailor to the individual), a 2011 trial of
 * patellofemoral pain in runners, price guides published by Australian clinics, MBS item 10962. Sources are named in plain
 * text, never linked. Recording equipment (video, treadmill, 3D) and running retraining as a service are NOT claimed.
 * Layout: hero, prose, cards (bento), compare, band, steps, facts (soft), panels, funding, profile, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/running-gait-analysis-craigieburn.webp',
			artAlt: "Running gait analysis in Craigieburn: running shoe striking a treadmill belt",
			chips: [
				{ icon: 'sport', text: 'Runners of every level' },
				{ icon: 'clock', text: 'Open Monday to Saturday, 9 to 5' },
				{ icon: 'pin', text: '70 Central Park Avenue, Craigieburn' },
			],
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
			note: 'Prices on this page are general guides only, not a quote. Your final fee is confirmed when you book.',
		},
		{
			type: 'prose',
			id: 'what-is-running-gait-analysis',
			eyebrow: 'What it is',
			h2: 'What is running gait analysis?',
			paragraphs: [
				'Running gait analysis, also called a running assessment or running form analysis, checks your running biomechanics, meaning how your body moves when you run: how your foot lands, how your leg absorbs impact, how your hip and trunk stay in control and how you push off.',
				'Running injuries rarely have one cause. A 2021 systematic review of 29 studies found a previous injury was the strongest risk factor for long-distance runners, and described running injuries as multifactorial. That is why a running assessment also covers training load, strength, footwear and injury history, not only technique.',
				'Healing Motion Podiatry in Craigieburn offers gait analysis for runners, new and experienced. A podiatrist for runners explains what your running shows and what is worth changing.',
			],
			aside: {
				title: 'What your podiatrist looks at',
				items: [
					'How your foot lands',
					'Step rate and overstriding',
					'Hip, knee and trunk control',
					'Calf, foot and hip strength',
					'Your running shoes and wear',
					'Training load and injury history',
				],
			},
		},
		{
			type: 'cards',
			id: 'running-injuries-a-running-assessment-explains',
			tone: 'soft',
			layout: 'bento',
			eyebrow: 'Running injuries',
			h2: 'Running injuries a running assessment can help explain',
			intro: 'A running assessment explains why an injury keeps returning. These are the running injuries it is used for most often, and each has its own page where one exists.',
			cards: [
				{ icon: 'heel', art: 'heel-pain', title: 'Running and heel pain', text: 'Heel pain in runners is often plantar fasciitis or Achilles tendon pain, and your running load is part of the cause.', href: '/heel-pain-treatment' },
				{ icon: 'leg', title: 'Shin splints', text: 'Pain along the inner shin that builds with running, linked to load, footwear and how the foot lands.', href: '/shin-splints-treatment' },
				{ icon: 'pain', title: 'Runner’s knee', text: 'Pain around the kneecap is described as the most common overuse injury in runners, and hip and foot control play a part.' },
				{ icon: 'heel', title: 'Achilles tendon pain', text: 'Pain at the back of the heel or up the tendon, often after a sudden change in training.', href: '/achilles-tendon-pain-treatment' },
				{ icon: 'arch', title: 'Plantar fasciitis', text: 'Pain under the heel on first steps, common in runners and tied to load on the sole.', href: '/plantar-fasciitis-treatment' },
				{ icon: 'bone', title: 'Foot stress fractures', text: 'Bone pain that builds with each run needs assessment and imaging before running resumes.', href: '/stress-fracture-foot' },
			],
		},
		{
			type: 'compare',
			id: 'running-shoe-gait-analysis-vs-clinical-assessment',
			eyebrow: 'The difference',
			h2: 'Running shoe gait analysis vs a clinical running assessment',
			intro: 'A running shoe gait analysis in a store matches you to a shoe, while a clinical running assessment looks for the cause of an injury. This table shows how they differ.',
			left: { title: 'Shoe-store gait check', tag: 'Retail fitting' },
			right: { title: 'Clinical running assessment', tag: 'Podiatry' },
			rows: [
				{ label: 'Aim', left: 'Match you to a running shoe', right: 'Find why you get injured and plan care' },
				{ label: 'Done by', left: 'Retail staff, often after a short treadmill run', right: 'A podiatrist who examines you' },
				{ label: 'Looks at', left: 'Foot shape and a brief sample of running', right: 'History, strength, joint movement, training and shoes' },
				{ label: 'Result', left: 'A shoe suggestion', right: 'A diagnosis, an explanation and a plan' },
				{ label: 'Rebates', left: 'Retail purchase, so health rebates generally do not apply', right: 'A podiatry consultation, so rebates may apply' },
			],
			note: 'General information only. A brief treadmill sample may not reproduce fatigue, hills or longer distances, where pain often starts, and running mechanics vary naturally between runners, so there is no single ideal form.',
		},
		{
			type: 'band',
			id: 'when-to-book-a-running-assessment',
			eyebrow: 'When to book',
			h2: 'When should you book a running assessment?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'The same running injury keeps returning',
				'Pain starts after a set distance or pace',
				'You are returning to running after injury',
				'You are new to running and building distance',
				'Your running shoes wear down unevenly',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'how-a-running-gait-analysis-works',
			eyebrow: 'The process',
			h2: 'How a running assessment works, step by step',
			intro: 'A running gait analysis follows five steps: history, standing and strength check, running check, findings, then plan and review.',
			steps: [
				{ icon: 'clipboard', title: 'History', text: 'Your running history, training load, past injuries and shoes are recorded, so the assessment starts from your problem.' },
				{ icon: 'physio', title: 'Standing and strength check', text: 'Foot posture, joint movement and the strength of the calf, foot and hip are examined before you run.' },
				{ icon: 'sport', title: 'Running check', text: 'You are watched running, and your podiatrist notes how your foot lands, your step rate and how the hip, knee and trunk stay in control.' },
				{ icon: 'search', title: 'Findings', text: 'What your running shows is explained in plain language and tied back to your injury, your training and your shoes.' },
				{ icon: 'check', title: 'Plan and review', text: 'A plan is set, which may include training changes, footwear advice, strength work or orthotics, with a review to check progress.' },
			],
		},
		{
			type: 'panels',
			id: 'when-a-running-assessment-is-not-the-answer',
			eyebrow: 'Honest advice',
			h2: 'When a running assessment is not the answer',
			intro: 'A running assessment is not the answer when a sudden injury or a bone problem needs medical care first.',
			yes: {
				title: 'Book a running assessment when',
				items: [
					'The same injury keeps returning',
					'Pain builds at a set distance or pace',
					'You are returning to running after injury',
					'You are building distance as a new runner',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'You felt a pop, or cannot put weight on the leg',
					'Pain is pinpoint on a bone and builds with each run',
					'The calf or leg is swollen, hot or red',
					'You have numbness, weakness or loss of balance',
				],
			},
			strip: [
				{ value: 'Whole runner assessed', label: 'not just the foot' },
				{ value: 'Training load reviewed', label: 'alongside your history' },
				{ value: 'Referral when needed', label: 'for imaging or medical care' },
			],
			link: { label: 'Read about sports podiatry', href: '/sports-podiatrist' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'running-gait-analysis-facts',
			eyebrow: 'Good to know',
			h2: 'Running injury facts worth knowing before you book',
			intro: 'These three published points show why a running assessment looks at more than technique. Your own plan depends on your assessment.',
			tiles: [
				{ icon: 'sport', visual: 'range', range: { from: 0, to: 85, max: 100, unit: '%' }, value: 'Up to 85%', label: 'Novice runners injured', text: 'A 2018 randomised trial reports that up to 85% of novice runners incur an injury in a given year.' },
				{ icon: 'search', visual: 'steps', value: 'Many causes', label: 'Why injuries return', text: 'A 2021 review of 29 studies found a previous injury was the strongest risk factor for long-distance runners, and called injuries multifactorial.' },
				{ icon: 'check', visual: 'check', value: 'Limited evidence', label: 'Running retraining', text: 'One 2018 trial found 62% lower injury risk after gait retraining, but a 2016 review found clinical evidence limited and advised tailoring it.' },
			],
		},
		{
			type: 'funding',
			id: 'running-gait-analysis-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Running gait analysis cost and rebates',
			intro: 'How much does a running gait analysis cost? Fees differ between clinics and sessions, so the figures below are general guides only, not a quote. Your fee is confirmed when you book, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan can rebate podiatry visits at {{medicare_rebate}} each, up to 5 allied health visits a year. It rebates the consultation, not equipment or devices.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras cover includes podiatry consultations, and how much of your annual limit remains. Cover and limits differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether an assessment fits within your plan. DVA and compensable patients should ask about referral requirements first.' },
			],
			guides: {
				title: 'General guides to the price of a running assessment',
				items: [
					{ label: 'Running assessments in published guides', value: '$120 to $265', range: { from: 120, to: 265, max: 300 }, text: 'Published by Australian clinics. Longer sessions that add strength testing sit at the top.' },
					{ label: 'Podiatry consultation fees in published guides', value: '$90 to $140', range: { from: 90, to: 140, max: 300 }, text: 'Initial and standard consultation fees published by Australian podiatry clinics.' },
					{ label: 'Our running assessment fee', value: '{{fee_running}}', text: 'Confirmed when you book, before anything starts.' },
				],
			},
			note: 'Guide only, not a quote or a fixed price: the cost of a running assessment depends on the session, what it includes and your funding. Sources, read November 2026: fees published by Australian podiatry and physiotherapy clinics, and the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for runners at Healing Motion Podiatry in Craigieburn. Each assessment starts with your running history and an examination of your feet and legs, so what your running shows is tied to your injury.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'prints', title: 'Gait analysis', text: 'How you walk is assessed too, which is the starting point for foot, knee and hip pain.', href: '/gait-analysis' },
				{ icon: 'sport', title: 'Sports podiatrist', text: 'Assessment and care for sports injuries of the foot, ankle and lower leg.', href: '/sports-podiatrist' },
				{ icon: 'insole', title: 'Custom orthotics', text: 'When running shows a need, orthotics are one option, matched to your feet and shoes.', href: '/custom-orthotics' },
			],
		},
	],
};

export default page;
