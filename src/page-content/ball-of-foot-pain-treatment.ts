/**
 * /ball-of-foot-pain-treatment: section copy and layout order (condition page, cluster C). Front matter (title,
 * description, H1, capsule, FAQ, quick facts) lives in src/content/page/ball-of-foot-pain-treatment.mdx.
 * {{keys}} are filled from facts.json. No price figures on this page (price rule); funding wording only.
 * Angle: "ball of foot pain" is a location, not a diagnosis, so the page sorts the usual causes and shows how care follows the cause.
 * Evidence, read November 2026: Cleveland Clinic metatarsalgia page (symptoms, primary and secondary causes, treatment
 * starts conservatively, see a provider after two weeks), NHS pain in the ball of the foot page (causes table, self-care),
 * NHS Lanarkshire podiatry metatarsalgia page (about 80% of people, fat pad thins from about age 30), a 2018 systematic
 * review of custom-made foot orthoses for forefoot pain (nine trials, 487 participants), MBS item 10962.
 * Sources are named in plain text, never linked.
 * Layout: hero, prose, cards, band, steps, compare, panels, facts, funding, profile, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/ball-of-foot-pain-treatment-craigieburn.webp',
			artAlt: "Ball of foot pain treatment in Craigieburn: person standing barefoot with weight through the front of the foot",
			chips: [
				{ icon: 'forefoot', text: 'Forefoot pressure assessed' },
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
			id: 'what-is-ball-of-foot-pain',
			eyebrow: 'What it is',
			h2: 'What is pain in the ball of the foot?',
			paragraphs: [
				'Pain in the ball of the foot, called metatarsalgia, is pain and inflammation in the padded area under the base of your toes. Cleveland Clinic says it centres under one or more of the five metatarsal heads. Ball of foot pain is a location, not a diagnosis, so treatment starts by finding what is overloading that area.',
				'NHS Lanarkshire says metatarsalgia affects around 80% of people at some point, and that a sudden rise in pressure or activity is the most common trigger. Tight or thin-soled shoes, high arches, bunions, hammer toes and a thinning fat pad all add load to the forefoot.',
				'A podiatrist for ball of foot pain examines your foot, reviews your shoes and activity, and refers for imaging when it will change the plan.',
			],
			aside: {
				title: 'What it can feel like',
				items: [
					'Sharp, aching or burning pain under the toes',
					'Feeling like a pebble in your shoe',
					'Pain that builds as you stand, walk or run',
					'Numbness or tingling in the toes',
					'Pain that is worse barefoot on hard floors',
				],
			},
		},
		{
			type: 'cards',
			id: 'causes-of-ball-of-foot-pain',
			tone: 'soft',
			eyebrow: 'Common causes',
			h2: 'What causes pain in the ball of the foot?',
			intro: 'Pain in the ball of the foot usually comes from load, foot shape, a nerve, a joint or a medical condition, and they feel alike, so an examination separates them.',
			cards: [
				{ icon: 'shoe', title: 'Footwear and load', text: 'Narrow, high-heeled or worn shoes, and sudden jumps in running or standing time, overload the forefoot.' },
				{ icon: 'bunion', title: 'Foot shape', text: 'High arches, bunions, hammer toes and a longer second toe shift pressure under the metatarsal heads.' },
				{ icon: 'pain', title: 'Nerve irritation', text: 'Morton’s neuroma gives burning pain and a stone feeling between the toes.', href: '/mortons-neuroma-treatment' },
				{ icon: 'bone', title: 'Sesamoid and joint', text: 'Inflamed sesamoids, joint capsules and plantar plates hurt under the big toe joint.', href: '/sesamoiditis-treatment' },
				{ icon: 'foot', title: 'Fat pad thinning', text: 'NHS Lanarkshire says the forefoot fat pad thins from about age 30, so cushioning drops.' },
				{ icon: 'heart', title: 'Medical conditions', text: 'Gout, arthritis and diabetes can add forefoot pain, and need a medical review.' },
			],
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for ball of foot pain?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Pain has not eased after two weeks of self-care',
				'Pain stops you walking, working or training',
				'Pain keeps returning or is getting worse',
				'Numbness or tingling in the toes',
				'You have diabetes and forefoot pain',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'ball-of-foot-pain-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Ball of foot pain treatment, step by step',
			intro: 'Ball of foot pain treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, shoes and activity are recorded, then the toes, forefoot, arch and calf are examined, pinpointing the sore spot.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The structure behind the pain is identified, with referral for X-ray or ultrasound when a fracture or soft tissue injury is possible.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include footwear changes, padding, taping, stretching and strengthening, or orthotics, matched to the cause.' },
				{ icon: 'check', title: 'Review', text: 'Pain and walking are rechecked. If treatment for ball of foot pain is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'compare',
			id: 'metatarsalgia-vs-mortons-neuroma',
			eyebrow: 'Which one?',
			h2: 'Metatarsalgia or Morton’s neuroma: how do they differ?',
			intro: 'Metatarsalgia is general overload under the toes, while Morton’s neuroma is an irritated nerve between them, and only an examination can tell them apart.',
			left: { title: 'Metatarsalgia', tag: 'Overloaded forefoot' },
			right: { title: 'Morton’s neuroma', tag: 'Irritated nerve' },
			rows: [
				{ label: 'What it is', left: 'Pain and inflammation under the metatarsal heads', right: 'A thickened nerve between two toes' },
				{ label: 'Feels like', left: 'Aching, sharp or burning, like a pebble', right: 'Burning, shooting, like a lump or stone' },
				{ label: 'Worse with', left: 'Standing, walking, running, hard floors', right: 'Narrow shoes and pressure across the forefoot' },
				{ label: 'Care starts with', left: 'Load, footwear, padding, orthotics', right: 'Wider footwear, padding, orthotics' },
				{ label: 'Imaging', left: 'X-ray to rule out a fracture', right: 'Ultrasound or MRI when needed' },
			],
			note: 'General information only. NHS describes Morton’s neuroma as sharp, burning or shooting pain near the toes that feels like a lump or small stone. Many forefoot problems overlap, so your assessment decides.',
		},
		{
			type: 'panels',
			id: 'when-ball-of-foot-pain-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When ball of foot pain treatment is not the next step',
			intro: 'It is not the next step when the pain follows an injury, or you cannot walk. Cleveland Clinic says severe pain, a change in foot shape or a snap at the time of injury needs urgent care.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'Forefoot pain has lasted two weeks or more',
					'Pain returns after rest or shoe changes',
					'It hurts to push off or stand for long',
					'You have a bunion, hammer toes or high arches',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'You cannot put weight on the foot',
					'The foot has changed shape or looks bruised and swollen',
					'You heard a snap or grinding noise when it started',
					'Pain brings faintness, dizziness or nausea',
				],
			},
			strip: [
				{ value: 'Cause found first', label: 'before any treatment' },
				{ value: 'Imaging when needed', label: 'only if it changes the plan' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about custom orthotics', href: '/custom-orthotics' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'ball-of-foot-pain-facts',
			eyebrow: 'Good to know',
			h2: 'Ball of foot pain facts worth knowing before you book',
			intro: 'Three published facts show why the cause of ball of foot pain matters more than the label, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'people', visual: 'range', range: { from: 0, to: 80, max: 100, unit: '%' }, value: 'Around 80%', label: 'Of people', text: 'NHS Lanarkshire says metatarsalgia affects around 80% of the population at some point in life.' },
				{ icon: 'clock', visual: 'steps', value: 'Two weeks', label: 'Self-care window', text: 'Cleveland Clinic advises seeing a provider if metatarsalgia has not improved after two weeks of home treatment.' },
				{ icon: 'insole', visual: 'check', value: '9 trials', label: 'Orthoses review', text: 'A 2018 review of 487 participants found custom-made orthoses reduced forefoot pain most in most studies.' },
			],
		},
		{
			type: 'funding',
			id: 'ball-of-foot-pain-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Ball of foot pain treatment cost and rebates',
			intro: 'What you pay depends on how many visits and which care your plan needs. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'Rebates need a GP chronic condition management plan, which covers up to 5 allied health visits a year. The rebate covers the consultation, not devices such as orthotics.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy includes podiatry and orthotics, and how much of the annual limit is left. Funds differ on cover and caps.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether forefoot care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for forefoot pain at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the forefoot, the whole foot and how you load it, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about forefoot pain and its treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'forefoot', title: 'Morton’s neuroma treatment', text: 'Burning pain and a stone feeling between the toes, and how it is managed.', href: '/mortons-neuroma-treatment' },
				{ icon: 'insole', title: 'Custom orthotics', text: 'Devices made to offload the forefoot when foot shape or load is behind the pain.', href: '/custom-orthotics' },
				{ icon: 'foot', title: 'Foot pain treatment', text: 'Pain somewhere else in the foot? Start with the area that hurts.', href: '/foot-pain-treatment' },
			],
		},
	],
};

export default page;
