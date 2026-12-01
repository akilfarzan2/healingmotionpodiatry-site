/**
 * /sports-podiatrist: section copy and layout order (service page, ninth designed page). Front matter (title, description,
 * H1, capsule, FAQ, quick facts) lives in src/content/page/sports-podiatrist.mdx. {{keys}} are filled from facts.json.
 * Angle: the foot, ankle and lower leg are assessed as part of how you train and play, with a graded return to sport.
 * Evidence, read November 2026: Better Health Channel sports injuries fact sheet (causes, ankle sprain may be a fracture,
 * 48 to 72 hours rest, see a doctor if pain persists, previous injury the biggest soft tissue risk factor), a 2021
 * systematic review of running injury risk factors, MBS item 10962. Sources are named in plain text, never linked.
 * No price figures (price rule). Layout: hero, prose, band, cards (bento), compare, steps, facts (soft), panels, funding,
 * profile, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/sports-podiatrist-craigieburn.webp',
			artAlt: "Sports podiatrist in Craigieburn: athlete's foot being strapped before sport",
			chips: [
				{ icon: 'sport', text: 'Sports injuries assessed' },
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
			id: 'what-does-a-sports-podiatrist-do',
			eyebrow: 'What it is',
			h2: 'What does a sports podiatrist do?',
			paragraphs: [
				'A sports podiatrist is a podiatrist who works with foot, ankle and lower leg problems caused by sport and exercise. Better Health Channel says sports injuries are commonly caused by overuse, direct impact, or force greater than the body part can withstand.',
				'Some sports injuries are sudden, such as a rolled ankle, and others build from repeated load, such as heel or shin pain. Better Health Channel also warns that what seems like an ankle sprain may actually be a bone fracture, so an assessment checks for signs that need imaging or a doctor first.',
				'Healing Motion Podiatry in Craigieburn offers sports podiatry as a sports injury clinic for the foot, ankle and lower leg, and as a podiatrist for athletes of every level.',
			],
			aside: {
				title: 'Who sees a sports podiatrist',
				items: [
					'Runners and walkers',
					'Footballers and netballers',
					'Gym and fitness training',
					'Weekend and social players',
					'Young athletes, with growing feet in mind',
					'People returning after injury',
				],
			},
		},
		{
			type: 'band',
			id: 'when-to-see-a-sports-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a sports podiatrist?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Pain that does not settle with rest',
				'An injury that keeps coming back',
				'Pain that stops you training or playing',
				'Foot or ankle pain after a rolled ankle',
				'Pain that changes how you walk or run',
				'Returning to sport after injury',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'cards',
			id: 'sports-injuries-a-sports-podiatrist-assesses',
			tone: 'soft',
			layout: 'bento',
			eyebrow: 'Sports injuries',
			h2: 'Sports injuries assessed in sports podiatry',
			intro: 'Sports podiatry covers sports foot injuries, and injuries of the ankle and lower leg. These are the problems that bring people in most often, and each has its own page where one exists.',
			cards: [
				{ icon: 'heel', art: 'heel-pain', title: 'Heel pain', text: 'Plantar fasciitis, Achilles tendon pain and heel pain from training load are assessed and treated.', href: '/heel-pain-treatment' },
				{ icon: 'bandage', title: 'Ankle sprains', text: 'Once a fracture is ruled out, ankle stability, footwear and prevention are assessed.', href: '/ankle-sprain-treatment' },
				{ icon: 'leg', title: 'Shin splints', text: 'Pain along the inner shin that builds with training, linked to load, footwear and foot position.', href: '/shin-splints-treatment' },
				{ icon: 'heel', title: 'Achilles tendon pain', text: 'Pain at the back of the heel or up the tendon, often after a sudden change in training.', href: '/achilles-tendon-pain-treatment' },
				{ icon: 'bone', title: 'Foot stress fractures', text: 'Bone pain that builds with each session needs imaging, then a plan for load and return.', href: '/stress-fracture-foot' },
				{ icon: 'foot', title: 'Foot injury treatment', text: 'Strains, bruising and overuse injuries of the foot are assessed so rest, strapping or referral can be planned.' },
			],
		},
		{
			type: 'compare',
			id: 'sports-podiatrist-vs-physio',
			eyebrow: 'Who to see',
			h2: 'Sports podiatrist or physio: who should you see?',
			intro: 'A sports podiatrist focuses on the foot, ankle and lower limb, while a physiotherapist often focuses on rehabilitation across the whole body. Many injuries benefit from both.',
			left: { title: 'Sports podiatrist', tag: 'Foot, ankle and lower limb' },
			right: { title: 'Physiotherapist', tag: 'Rehabilitation and movement' },
			rows: [
				{ label: 'Focus', left: 'Foot, ankle and lower leg, and how they load', right: 'Strength, mobility and movement across the body' },
				{ label: 'Often seen for', left: 'Heel, arch, ankle and shin pain from training', right: 'Muscle, joint and rehabilitation programs' },
				{ label: 'Footwear and orthotics', left: 'Assessed and prescribed where needed', right: 'May refer to a podiatrist' },
				{ label: 'Funding', left: 'Medicare with a GP plan, private extras', right: 'Medicare with a GP plan, private extras' },
			],
			note: 'General information only. Better Health Channel says returning to sport after injury depends on your doctor’s or physiotherapist’s assessment, so your podiatrist works alongside them and refers on when that suits you better.',
		},
		{
			type: 'steps',
			id: 'how-a-sports-podiatry-assessment-works',
			eyebrow: 'The process',
			h2: 'How a sports podiatry assessment works',
			intro: 'A sports podiatry assessment follows four steps: history and goals, assessment, diagnosis and plan, then review and return to sport.',
			steps: [
				{ icon: 'clipboard', title: 'History and goals', text: 'Your injury, sport, training load, past injuries and goals are recorded, so care fits your sport.' },
				{ icon: 'search', title: 'Assessment', text: 'The foot, ankle and lower leg are examined, along with how you move and the shoes you train in.' },
				{ icon: 'prints', title: 'Diagnosis and plan', text: 'The cause is identified and a plan set, which may include taping, footwear, strengthening or orthotics, with referral for imaging if needed.' },
				{ icon: 'check', title: 'Review and return', text: 'Progress is rechecked and a graded return to sport is planned with you, working with your doctor or physio where needed.' },
			],
		},
		{
			type: 'panels',
			id: 'when-a-sports-podiatrist-is-not-first',
			eyebrow: 'Honest advice',
			h2: 'When sports podiatry is not the first call',
			intro: 'Sports podiatry is not the first call when you may have a broken bone or a serious injury. Those need a doctor or emergency care first.',
			yes: {
				title: 'Book a sports podiatry assessment when',
				items: [
					'Foot, heel or ankle pain follows training',
					'An injury keeps coming back',
					'A doctor has ruled out a fracture and pain remains',
					'You want help with footwear, taping or orthotics',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'You suspect a broken bone or cannot put weight on it',
					'There is a head, neck or spine injury',
					'There is severe swelling, deformity or numbness',
					'Heat, redness or a fever comes with the injury',
				],
			},
			strip: [
				{ value: 'Cause found', label: 'not only the sore spot' },
				{ value: 'Graded return', label: 'planned with you' },
				{ value: 'Referral when needed', label: 'GP, physio or sports doctor' },
			],
			link: { label: 'Read about running gait analysis', href: '/running-gait-analysis' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'sports-injury-facts',
			eyebrow: 'Good to know',
			h2: 'Sports injury facts worth knowing before you book',
			intro: 'These three published points explain why an assessment comes first. Your own plan depends on your assessment.',
			tiles: [
				{ icon: 'sport', visual: 'steps', value: 'Overuse or impact', label: 'Why they happen', text: 'Better Health Channel says sports injuries are commonly caused by overuse, direct impact, or force greater than the body part can withstand.' },
				{ icon: 'clock', visual: 'range', range: { from: 48, to: 72, max: 96, unit: 'hours' }, value: '48 to 72 hours', label: 'First-aid rest', text: 'For sprains, strains and joint injuries, Better Health Channel advises rest for 48 to 72 hours and seeing a doctor as soon as possible.' },
				{ icon: 'search', visual: 'check', value: 'Previous injury', label: 'Biggest risk', text: 'Better Health Channel names a previous injury as the biggest single risk factor for soft tissue injury, so your history matters.' },
			],
		},
		{
			type: 'funding',
			id: 'sports-podiatrist-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Sports podiatrist cost and rebates',
			intro: 'How much does a sports podiatrist cost? The cost depends on the visits and care your injury needs. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'Rebates need a GP chronic condition management plan, which covers up to 5 allied health visits a year. The rebate is for the consultation, not for devices such as orthotics.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras cover includes podiatry and orthotics, and how much of your annual limit remains. Cover and limits differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether care fits within your plan. DVA and compensable patients should ask about referral requirements first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the sports podiatrist at Healing Motion Podiatry in Craigieburn, with a clinical interest in sports injuries, injury management and rehabilitation. Each assessment starts with your history and goals, so care fits your sport and your return to it.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'sport', title: 'Running gait analysis', text: 'How you land, absorb impact and push off when you run, assessed for recurring injuries.', href: '/running-gait-analysis' },
				{ icon: 'prints', title: 'Gait analysis', text: 'How you walk and run is assessed, which is often the starting point for foot, knee and hip pain.', href: '/gait-analysis' },
				{ icon: 'insole', title: 'Custom orthotics', text: 'When your assessment finds a need, orthotics are one option, matched to your feet and shoes.', href: '/custom-orthotics' },
			],
		},
	],
};

export default page;
