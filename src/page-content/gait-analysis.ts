/**
 * /gait-analysis: section copy and layout order (service page, seventh designed page). Front matter (title, description,
 * H1, capsule, FAQ, quick facts) lives in src/content/page/gait-analysis.mdx. {{keys}} are filled from facts.json.
 * Angle: a podiatrist reads how the whole leg moves, not only the foot, then ties the finding to the pain.
 * Evidence, read November 2026: Australian Podiatry Association gait analysis fact sheet (what gait analysis is, what it
 * studies, what happens), a 2009 systematic review of the reliability of 3D kinematic gait measurement, price guides
 * published by Australian clinics, MBS item 10962. Sources are named in plain text, never linked.
 * No claim is made about recording equipment (video, treadmill, 3D, pressure plate): not confirmed, listed in the report.
 * Layout: hero, prose, steps, cards (bento), band, compare, facts, panels, funding, profile, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/gait-analysis-craigieburn.webp',
			artAlt: "Gait analysis podiatrist in Craigieburn: walking shoes on a boardwalk during a gait check",
			chips: [
				{ icon: 'prints', text: 'Walking and running assessed' },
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
			id: 'what-is-gait-analysis',
			eyebrow: 'What it is',
			h2: 'What is gait analysis?',
			paragraphs: [
				'Gait is the way you walk. Gait analysis is an assessment in which your movement is observed, measured and recorded, so a cause can be found for pain that keeps coming back. The Australian Podiatry Association describes it as a system podiatrists use to study how the body moves and the effects on the feet, hips, lower back and limbs.',
				'A podiatrist does not study the feet alone. Hip pain can be linked to how you walk, such as turning your feet inwards or outwards, and the muscles that compensate can then be overloaded. Gait abnormalities can come from one or more parts of the body underperforming, and a biomechanical gait assessment looks for those patterns.',
				'Healing Motion Podiatry in Craigieburn offers podiatrist gait analysis for walking, and for running where it matters to your problem.',
			],
			aside: {
				title: 'What your podiatrist looks at',
				items: [
					'Foot posture and arch shape',
					'Pronation and supination',
					'Knee and hip alignment',
					'Stride, balance and symmetry',
					'Joint movement and muscle strength',
					'How your shoes wear',
				],
			},
		},
		{
			type: 'cards',
			id: 'what-gait-analysis-can-explain',
			tone: 'soft',
			layout: 'bento',
			eyebrow: 'What it helps explain',
			h2: 'What a gait assessment can help explain',
			intro: 'The assessment does not treat anything by itself. It explains why a problem keeps returning, and these are the problems it is used for most often.',
			cards: [
				{ icon: 'pain', art: 'heel-pain', title: 'Heel and foot pain', text: 'How you load the foot can explain heel and arch pain, and the findings shape the treatment plan.', href: '/heel-pain-treatment' },
				{ icon: 'flat', title: 'Knee pain from flat feet', text: 'Looking for a podiatrist for knee pain? Feet that roll in can change how the knee tracks, so both are assessed.', href: '/flat-feet-treatment' },
				{ icon: 'leg', title: 'Hip and lower back pain', text: 'In-toeing, out-toeing and uneven stride can overload the hip and back.' },
				{ icon: 'sport', title: 'Running injuries', text: 'Shin, knee and heel pain in runners is often tied to how the foot lands and the leg controls the load.', href: '/running-gait-analysis' },
				{ icon: 'shoe', title: 'Uneven shoe wear', text: 'Shoes that wear down on one side can reveal how your weight moves through each step.' },
				{ icon: 'child', title: 'Children’s walking', text: 'Toe walking or in-turned feet in children are assessed with the growing foot in mind.', href: '/kids-podiatrist' },
			],
		},
		{
			type: 'steps',
			id: 'how-gait-analysis-works',
			eyebrow: 'The process',
			h2: 'How a gait analysis works, step by step',
			intro: 'A gait analysis follows five steps: history, standing check, walking check, findings, then plan and review. Your podiatrist explains each one as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'History', text: 'Your pain, past injuries, activity and shoes are recorded, so the assessment starts from your problem.' },
				{ icon: 'foot', title: 'Standing check', text: 'A biomechanical assessment of foot posture, joint movement, strength and alignment, from the feet up to the hips.' },
				{ icon: 'prints', title: 'Walking check', text: 'You are watched walking, and running where it matters, as your podiatrist notes how your feet land, roll and push off.' },
				{ icon: 'search', title: 'Findings', text: 'What your movement shows is explained in plain language and tied back to your symptoms and your footwear.' },
				{ icon: 'check', title: 'Plan and review', text: 'A plan is set, which may include footwear advice, exercises or orthotics, with a review to check progress.' },
			],
		},
		{
			type: 'band',
			id: 'when-to-book-a-gait-analysis',
			eyebrow: 'When to book',
			h2: 'When should you book a gait assessment?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Foot, knee or hip pain that keeps returning',
				'Pain that builds the further you walk or run',
				'Shoes that wear down unevenly',
				'Feet that roll in or out as you walk',
				'An injury that healed but pain returned',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'compare',
			id: 'walking-vs-running-gait-analysis',
			eyebrow: 'The difference',
			h2: 'Walking gait analysis vs running assessment',
			intro: 'Walking gait analysis looks at everyday movement, while a running assessment looks at how you handle impact and speed. Many people need only one, and some need both.',
			left: { title: 'Walking gait analysis', tag: 'Everyday movement' },
			right: { title: 'Running assessment', tag: 'Impact and speed' },
			rows: [
				{ label: 'What it shows', left: 'How load moves through the foot and leg as you walk', right: 'How you land, absorb impact and push off at speed' },
				{ label: 'Suits', left: 'Foot, knee, hip or back pain in daily life', right: 'Running injuries and runners returning from injury' },
				{ label: 'Common findings', left: 'Overpronation, in-toeing, uneven stride', right: 'Overstriding, impact load, step rate' },
				{ label: 'Next step', left: 'Footwear advice, exercises or orthotics', right: 'Training changes, footwear, strength and technique cues' },
			],
			note: 'General information only. A 2009 systematic review of three-dimensional gait measurement found clinically acceptable errors are possible but not always achieved, which is why your findings are read alongside your examination and history, not on their own.',
		},
		{
			type: 'panels',
			id: 'when-gait-analysis-is-not-the-answer',
			eyebrow: 'Honest advice',
			h2: 'When a gait assessment is not the answer',
			intro: 'It is not the answer when your symptoms point away from how you move, or when an injury needs medical care first.',
			yes: {
				title: 'Book an assessment when',
				items: [
					'Foot, knee or hip pain keeps returning',
					'Pain follows how far or fast you walk or run',
					'Your shoes wear unevenly',
					'An injury has healed but the pain comes back',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'You have had a fall or a sudden injury',
					'There is new numbness, weakness or loss of balance',
					'You cannot put weight on the leg',
					'Pain and swelling come with redness or a fever',
				],
			},
			strip: [
				{ value: 'Assessment first', label: 'before any plan' },
				{ value: 'Movement explained', label: 'in plain language' },
				{ value: 'Referral when needed', label: 'to a GP or specialist' },
			],
			link: { label: 'Read about custom orthotics', href: '/custom-orthotics' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'gait-analysis-facts',
			eyebrow: 'Good to know',
			h2: 'Facts worth knowing before you book',
			intro: 'These three points explain what an assessment can and cannot tell you. Your own plan depends on your assessment.',
			tiles: [
				{ icon: 'leg', visual: 'check', value: 'Feet to hips', label: 'What is assessed', text: 'The Australian Podiatry Association says it studies how the body moves and its effects on the feet, hips, lower back and limbs.' },
				{ icon: 'search', visual: 'range', range: { from: 0, to: 5, max: 10, unit: 'degrees' }, value: 'Under 5 degrees', label: 'Measurement error', text: 'In a 2009 review of 3D gait measurement, most studies reported errors under 5 degrees, except for hip and knee rotation.' },
				{ icon: 'clipboard', visual: 'steps', value: 'Plan and review', label: 'After the analysis', text: 'Findings become a plan, and a review checks how your pain and movement respond.' },
			],
		},
		{
			type: 'funding',
			id: 'gait-analysis-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Gait analysis cost and rebates',
			intro: 'How much does it cost? Fees differ between clinics and between sessions, so the figures below are general guides only, not a quote. Your fee is confirmed when you book.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan can rebate podiatry visits at {{medicare_rebate}} each, up to 5 allied health visits a year. It rebates the consultation, not equipment or devices.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras cover includes podiatry consultations, and how much of your annual limit remains. Cover and limits differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether an assessment fits within your plan. DVA and compensable patients should ask about referral requirements first.' },
			],
			guides: {
				title: 'General guides to the price of a podiatry or gait assessment',
				items: [
					{ label: 'Podiatry consultation fees in published guides', value: '$90 to $140', range: { from: 90, to: 140, max: 300 }, text: 'Initial and standard consultation fees published by Australian podiatry clinics.' },
					{ label: 'Gait and running assessments in published guides', value: '$120 to $265', range: { from: 120, to: 265, max: 300 }, text: 'Published by Australian clinics. Longer sessions that add strength testing sit at the top.' },
					{ label: 'Our fee', value: '{{fee_gait}}', text: 'Confirmed when you book, before anything starts.' },
				],
			},
			note: 'Guide only, not a quote or a fixed price: the cost depends on the session, what it includes and your funding. Sources, read November 2026: fees published by Australian podiatry and physiotherapy clinics, and the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for gait analysis at Healing Motion Podiatry in Craigieburn. Each assessment starts with your history and an examination of your feet and legs, so what your movement shows is tied to your symptoms.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'sport', title: 'Running gait analysis', text: 'A closer look at how you land, absorb impact and push off when you run.', href: '/running-gait-analysis' },
				{ icon: 'insole', title: 'Custom orthotics', text: 'When the assessment finds a need, orthotics are one option, matched to your feet and shoes.', href: '/custom-orthotics' },
				{ icon: 'heel', title: 'Heel pain treatment', text: 'Where your heel hurts and which cause it points to, from the plantar fascia to the Achilles tendon.', href: '/heel-pain-treatment' },
			],
		},
	],
};

export default page;
