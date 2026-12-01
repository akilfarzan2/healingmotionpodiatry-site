/**
 * /flat-feet-treatment: section copy and layout order (condition page, cluster F). Front matter lives in
 * src/content/page/flat-feet-treatment.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: adult flat feet; the kids page (childrens-flat-feet-treatment) owns children. Honest that painless flat feet need no treatment and nothing here changes foot shape.
 * PRACTITIONER TO CONFIRM before launch: orthotic types and fee; exercise programmes offered.
 * Evidence, read November 2026: healthdirect flat feet page, NHS flat feet page, Mayo Clinic flatfeet page, Cleveland Clinic pes planus page, a 2014 systematic review of foot orthoses for adults with flexible pes planus, a 2023 review of adult acquired flatfoot, MBS item 10962.
 * Sources are named in plain text, never linked.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/flat-feet-treatment-craigieburn.webp',
			artAlt: "Flat feet treatment in Craigieburn: side view of a flat foot standing on the floor",
			chips: [
				{ icon: 'arch', text: 'Fallen arches and arch pain assessed' },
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
			id: 'what-are-flat-feet',
			eyebrow: 'What it is',
			h2: 'What are flat feet?',
			paragraphs: [
				'Flat feet means the arch on the inside of the foot is lower than normal, and in some people it touches the ground. Healthdirect says this is also called fallen arches or pes planus, and that it is normal for babies and young children to have flat feet. Many flat feet cause no problems at all.',
				'In some adults flat feet bring pain in the arch or along the inside of the ankle, tired feet, and swelling inside the ankle, as Mayo Clinic describes. Cleveland Clinic says flat feet can also cause ankle instability. A podiatrist assesses whether yours are causing your symptoms.',
				'A podiatrist examines the arch, feet and walking pattern, reviews your shoes, and refers for imaging or medical care when the problem needs it.',
			],
			aside: {
				title: 'Signs flat feet may be a problem',
				items: [
					'Pain in the arch or heel',
					'Aching along the inside of the ankle',
					'Swelling inside the ankle',
					'Tired feet and legs',
					'Shoes wearing down on the inside',
				],
			},
		},
		{
			type: 'cards',
			id: 'flat-feet-treatment-options',
			tone: 'soft',
			eyebrow: 'What can help',
			h2: 'What helps flat feet?',
			intro: 'Flat feet treatment eases pain and supports the foot through footwear, insoles, exercises and activity advice, and it does not change the shape of the arch, so the goal is comfort and function.',
			cards: [
				{ icon: 'shoe', title: 'Supportive footwear', text: 'NHS says wide, comfortable shoes with a low heel suit most people.' },
				{ icon: 'insole', title: 'Insoles and orthotics', text: 'Supportive insoles ease strain on the arch and the ankle.', href: '/custom-orthotics' },
				{ icon: 'prints', title: 'Stretches and exercises', text: 'NHS lists foot stretches and exercises to ease pain and stiffness.' },
				{ icon: 'pulse', title: 'Tendon strengthening', text: 'Where the tibialis posterior tendon is overloaded, strengthening is part of care.', href: '/foot-arch-pain' },
				{ icon: 'people', title: 'Activity advice', text: 'Load is built up gradually, and hard surfaces and long days on the feet are managed.' },
				{ icon: 'cross', title: 'Surgical referral', text: 'NHS says surgery is rarely needed and is considered when other treatments have not worked.' },
			],
		},
		{
			type: 'compare',
			id: 'flat-feet-painless-or-painful',
			eyebrow: 'Painless or painful?',
			h2: 'Painless flat feet or flat feet that need treatment?',
			intro: 'Flat feet that cause no trouble need no treatment, and this table shows the signs that mean a podiatry assessment is worthwhile.',
			left: { title: 'Painless flat feet', tag: 'No treatment needed' },
			right: { title: 'Painful flat feet', tag: 'Assessment worthwhile' },
			rows: [
				{ label: 'Pain', left: 'None', right: 'Arch, heel or ankle pain' },
				{ label: 'Swelling', left: 'None', right: 'Swelling inside the ankle' },
				{ label: 'Fatigue', left: 'Feet feel normal', right: 'Feet and legs tire quickly' },
				{ label: 'Change', left: 'Always been flat', right: 'Arch has lowered over time or suddenly' },
				{ label: 'Shoes', left: 'Wear normally', right: 'Wear unevenly on the inside' },
				{ label: 'Care', left: 'Nothing needed', right: 'Footwear, insoles, exercises' },
			],
			note: 'General information only. Mayo Clinic says most people with flat feet have no symptoms, and that without pain no treatment is necessary. A sudden change in one arch needs assessment.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for flat feet?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Your arch or inner ankle aches',
				'Your feet tire quickly',
				'The inside of your ankle is swollen',
				'One arch has changed or dropped',
				'Shoes wear down on the inner side',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'flat-feet-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Flat feet treatment, step by step',
			intro: 'Flat feet treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, shoes and activity are recorded, then the arch, heel, ankle and calf are examined, standing and walking.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The foot posture and any painful structure are identified, with referral for imaging when a tendon or bone problem is possible.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include footwear changes, insoles or orthotics, stretches and strengthening, matched to the cause.' },
				{ icon: 'check', title: 'Review', text: 'Pain and walking are rechecked. If flat feet treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-flat-feet-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When flat feet treatment is not the next step',
			intro: 'It is not the next step when the pain follows a fall, you cannot put weight on the foot, or the foot is hot, red and swollen. Those signs need a doctor first.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'Flat feet are causing arch or ankle pain',
					'Feet and legs tire quickly',
					'Shoes wear unevenly on the inside',
					'You want a plan for support',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'Pain began after a fall or injury',
					'You cannot put weight on the foot',
					'The foot is hot, red and swollen',
					'One arch collapsed suddenly',
				],
			},
			strip: [
				{ value: 'No referral needed', label: 'to book a podiatrist' },
				{ value: 'Painless is fine', label: 'no treatment needed' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about foot arch pain', href: '/foot-arch-pain' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'flat-feet-facts',
			eyebrow: 'Good to know',
			h2: 'Flat feet facts worth knowing before you book',
			intro: 'Flat feet facts worth knowing before you book show how often flat feet cause trouble and what care can do, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'arch', visual: 'check', value: 'Often painless', label: 'Flat feet', text: 'Mayo Clinic says most people with flat feet have no symptoms.' },
				{ icon: 'insole', visual: 'steps', value: 'Not reshaped', label: 'Insoles and exercises', text: 'NHS says insoles, stretches and painkillers will not change the shape of your feet but can help with pain or stiffness.' },
				{ icon: 'cross', visual: 'check', value: 'Rarely needed', label: 'Surgery', text: 'NHS says surgery is rarely needed for flat feet.' },
			],
		},
		{
			type: 'funding',
			id: 'flat-feet-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Flat feet treatment cost and rebates',
			intro: 'The cost of flat feet care depends on the visits and any orthotics your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for orthotics.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and orthotics, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether flat feet care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for flat feet at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the arch, the whole foot and how you move, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about flat feet and their treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'arch', title: 'Foot arch pain', text: 'Pain along the inside of the foot, and which cause it points to.', href: '/foot-arch-pain' },
				{ icon: 'insole', title: 'Custom orthotics', text: 'Devices made to change how load passes through the foot.', href: '/custom-orthotics' },
				{ icon: 'prints', title: 'Gait analysis', text: 'How you walk can explain pain that keeps returning.', href: '/gait-analysis' },
			],
		},
	],
};

export default page;
