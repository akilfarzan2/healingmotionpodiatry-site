/**
 * /ankle-sprain-treatment: section copy and layout order (condition page, cluster D). Front matter lives in
 * src/content/page/ankle-sprain-treatment.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: the SERP is first aid and physio advice, so the page speaks to the part a podiatrist owns: what happened to the
 * ligaments, when to see a doctor first, what recovery looks like, and why sprains recur (instability, footwear, foot position).
 * PRACTITIONER TO CONFIRM before launch: taping and bracing offered, whether rehabilitation exercises are given in clinic.
 * Evidence, read November 2026: healthdirect sprained ankle page (4 to 6 weeks, discomfort up to 12 months, RICE and NO HARM,
 * NSAIDs only first 48 hours, see a doctor if you cannot weight bear or the ankle looks deformed, 3 grades, chronic instability),
 * Better Health Channel ankle sprains (one of the most common sports injuries, ligaments reinforce the joint), a 2020 randomised
 * trial of 60 people with chronic ankle instability (kinesiotape against soft and semi-rigid braces, balance), MBS item 10962.
 * Sources are named in plain text, never linked.
 * Layout: hero, prose, cards, compare, band, steps, panels, facts, funding, profile, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/ankle-sprain-treatment-craigieburn.webp',
			artAlt: "Ankle sprain treatment in Craigieburn: hands gripping a sore ankle above an orange running shoe",
			chips: [
				{ icon: 'foot', text: 'Sprains and unstable ankles assessed' },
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
			id: 'what-is-an-ankle-sprain',
			eyebrow: 'What it is',
			h2: 'What is an ankle sprain?',
			paragraphs: [
				'A sprained ankle happens when you roll the ankle and overstretch or tear one or more ligaments, the bands that hold the joint together. Healthdirect says it most often happens when the foot points down and twists inwards, such as stepping into a hole or changing direction while running.',
				'Better Health Channel calls ankle sprains one of the most common sports injuries. Swelling, bruising, pain and difficulty putting weight on the ankle are the usual signs. You are more likely to sprain an ankle if you play sport, have sprained it before or wear shoes that do not suit the activity.',
				'A podiatrist examines the ankle, foot and walking pattern, checks your shoes, and refers for imaging or medical care when the injury needs it.',
			],
			aside: {
				title: 'Signs of a sprain',
				items: [
					'Pain on the outer side of the ankle',
					'Swelling and bruising',
					'Stiffness moving the ankle',
					'Pain when you put weight on it',
					'A weak, wobbly feeling afterwards',
				],
			},
		},
		{
			type: 'cards',
			id: 'why-ankles-keep-rolling',
			tone: 'soft',
			eyebrow: 'Why it happens',
			h2: 'Why do ankles sprain, and why do they keep rolling?',
			intro: 'Ankles sprain from sport, uneven ground, footwear and an earlier sprain that never fully recovered, and a podiatrist looks at the foot and the way you walk as well as the ankle.',
			cards: [
				{ icon: 'people', title: 'Sport and sudden turns', text: 'Netball, basketball, tennis and running all involve landing, jumping and changing direction.' },
				{ icon: 'pin', title: 'Uneven ground', text: 'Healthdirect lists stepping unexpectedly into a hole as a common cause.' },
				{ icon: 'pulse', title: 'A previous sprain', text: 'Healthdirect says an earlier sprain makes another more likely, and an ankle that does not heal properly can stay unstable.' },
				{ icon: 'shoe', title: 'Unsuitable shoes', text: 'Shoes that do not suit the activity add to the risk, as healthdirect notes.' },
				{ icon: 'arch', title: 'Foot position', text: 'A foot that rolls out or in changes how load reaches the ankle, which an assessment can show.' },
				{ icon: 'heart', title: 'Weak or stiff ankles', text: 'Limited movement and poor balance after an injury are what rehabilitation works on.' },
			],
		},
		{
			type: 'compare',
			id: 'sprain-or-broken-bone',
			eyebrow: 'Sprain or something more?',
			h2: 'Sprained ankle or a broken bone: who to see first',
			intro: 'A sprained ankle can usually start with a podiatrist, and this table shows the signs that mean a doctor comes first, because healthdirect says an x-ray may be needed to rule out broken bones.',
			left: { title: 'Podiatry assessment', tag: 'Sprain, stiffness, recurring rolls' },
			right: { title: 'Doctor first', tag: 'Possible break or serious injury' },
			rows: [
				{ label: 'Weight bearing', left: 'You can put weight on the ankle', right: 'You cannot put weight on it' },
				{ label: 'Shape', left: 'Swollen but the ankle looks normal', right: 'The ankle looks deformed' },
				{ label: 'Progress', left: 'Slowly improving, or a repeat sprain', right: 'Pain and swelling worsening' },
				{ label: 'Imaging', left: 'Referred if it would change the plan', right: 'X-ray to rule out broken bones' },
				{ label: 'Care', left: 'Taping, bracing, exercises, footwear', right: 'Medical treatment as directed' },
				{ label: 'Referral', left: 'Not needed to book', right: 'GP or urgent care' },
			],
			note: 'General information only. Healthdirect says to see a doctor if you cannot put weight on your ankle, it looks deformed, or pain, swelling or stiffness are not getting better or are getting worse.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for a sprained ankle?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'The ankle is still sore after several weeks',
				'It keeps rolling or giving way',
				'You have sprained it more than once',
				'Swelling or stiffness has not settled',
				'You want to return to sport with a plan',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'ankle-sprain-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Ankle sprain treatment, step by step',
			intro: 'Ankle sprain treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, the injury and your footwear are recorded, then the ankle, foot and lower leg are examined, standing and walking.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The injured structures are identified, with referral for imaging when a break or a serious ligament injury is possible.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include taping or bracing, balance and strengthening exercises, footwear changes or orthotics, matched to the cause.' },
				{ icon: 'check', title: 'Review', text: 'Movement, balance and walking are rechecked. If ankle sprain treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-ankle-sprain-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When podiatry is not the first step for an ankle sprain',
			intro: 'It is not the first step when you cannot put weight on the ankle or it looks out of shape. Healthdirect says to see a doctor in either case.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'You can walk but the ankle is still sore',
					'The ankle keeps rolling or feels weak',
					'You have had more than one sprain',
					'You want a plan for returning to sport',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'You cannot put weight on the ankle',
					'The ankle looks deformed or out of shape',
					'Pain, swelling or stiffness is getting worse',
					'You heard a snap or the pain was severe',
				],
			},
			strip: [
				{ value: 'No referral needed', label: 'to book a podiatrist' },
				{ value: 'Cause found first', label: 'before any treatment' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about sports podiatry', href: '/sports-podiatrist' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'ankle-sprain-facts',
			eyebrow: 'Good to know',
			h2: 'Ankle sprain facts worth knowing before you book',
			intro: 'Ankle sprain facts worth knowing before you book show how long recovery can take, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'clock', visual: 'steps', value: '4 to 6 weeks', label: 'Usual healing', text: 'Healthdirect says most ankle sprains take 4 to 6 weeks to heal.' },
				{ icon: 'calendar', visual: 'range', range: { from: 0, to: 12, max: 12, unit: ' months' }, value: 'Up to 12 months', label: 'Lingering discomfort', text: 'Healthdirect says some people continue to feel discomfort in the ankle for up to 12 months.' },
				{ icon: 'cross', visual: 'check', value: 'First 48 hours', label: 'Anti-inflammatories', text: 'Healthdirect says medicines such as ibuprofen should only be taken in the first 48 hours after the injury.' },
			],
		},
		{
			type: 'funding',
			id: 'ankle-sprain-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Ankle sprain treatment cost and rebates',
			intro: 'The cost of ankle care depends on the visits and any taping, braces or devices your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for braces or orthotics.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry, braces and orthotics, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether ankle care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for ankle injuries at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the ankle, the whole foot and how you move, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about sprained ankles and their treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'prints', title: 'Sports podiatrist', text: 'Injury assessment and a return-to-sport plan for active people.', href: '/sports-podiatrist' },
				{ icon: 'insole', title: 'Custom orthotics', text: 'Devices made to change how load passes through the foot and ankle.', href: '/custom-orthotics' },
				{ icon: 'foot', title: 'Foot pain treatment', text: 'Pain somewhere else in the foot? Start with the area that hurts.', href: '/foot-pain-treatment' },
			],
		},
	],
};

export default page;
