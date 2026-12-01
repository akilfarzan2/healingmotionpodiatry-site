/**
 * /heel-bursitis-treatment: section copy and layout order (condition page, fifth designed page). Front matter
 * (title, description, H1, capsule, FAQ, quick facts) lives in src/content/page/heel-bursitis-treatment.mdx.
 * {{keys}} are filled from facts.json. No price figures on this page (price rule); funding wording only.
 * Angle: the bursa sits beside the Achilles tendon and is rarely the only problem, so both are assessed.
 * Evidence, read November 2026: Cleveland Clinic heel bursitis page (two types, shoes, 2 to 3 weeks, 6 to 12 months,
 * steroid injection rare, antibiotics for infection), Healthdirect heel pain page (red flags, fever 38 or higher),
 * Physiopedia retrocalcaneal bursitis (bursa positions, Haglund impingement), Australian Family Physician heel pain
 * review, March 2015 (bursa rarely affected in isolation), MBS item 10962. Sources are named in plain text, never linked.
 * Layout: hero, prose, cards (grid), steps, band, compare, panels, facts (soft), funding, profile, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/heel-bursitis-treatment-craigieburn.webp',
			artAlt: "Heel bursitis treatment in Craigieburn: hands gripping the back of a sore ankle and heel",
			chips: [
				{ icon: 'heel', text: 'Back of heel assessed first' },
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
			id: 'what-is-heel-bursitis',
			eyebrow: 'What it is',
			h2: 'What is heel bursitis?',
			paragraphs: [
				'Heel bursitis is inflammation of a bursa near the heel, a small fluid-filled sac that cushions moving parts. Cleveland Clinic says it causes pain and swelling in or behind the heel. Heel bursitis treatment starts with working out which bursa is sore and which structures around it are involved.',
				'The usual site is the back of the heel, where the Achilles tendon meets the bone, and bursitis there is called retrocalcaneal bursitis. Pain builds with walking, running or tight shoes, and a swollen, tender spot can appear beside the tendon. A bump on the heel bone can add to the rubbing.',
				'A podiatrist examines your heel, ankle and calf, checks your shoes and explains the cause before planning treatment.',
			],
			aside: {
				title: 'Signs it may be bursitis',
				items: [
					'Pain at the back of the heel',
					'A swollen, tender spot beside the tendon',
					'Pain made worse by tight shoes',
					'Pain with walking or running',
					'Warmth or redness over the heel',
				],
			},
		},
		{
			type: 'cards',
			id: 'types-of-heel-bursitis',
			tone: 'soft',
			eyebrow: 'Types',
			h2: 'The two types of bursitis at the back of the heel',
			intro: 'Cleveland Clinic names two main types of bursitis in the heel, retrocalcaneal and subcutaneous calcaneal, depending on which bursa is inflamed. Both sit beside the Achilles tendon, and a bony bump on the heel can irritate either.',
			cards: [
				{ icon: 'drop', title: 'Retrocalcaneal bursitis', text: 'This bursa sits between the Achilles tendon and the heel bone, so it can be squeezed when the ankle bends, especially with a bony bump.' },
				{ icon: 'shoe', title: 'Subcutaneous calcaneal bursitis', text: 'This bursa sits between the skin and the back of the tendon. Tight shoes pressing on the back of the heel can inflame it.' },
				{ icon: 'bone', title: 'A bony bump behind the heel', text: 'A prominent bump on the back of the heel bone, called Haglund’s deformity, can rub the bursa and tendon and add to the pain.' },
			],
		},
		{
			type: 'steps',
			id: 'how-heel-bursitis-treatment-works',
			eyebrow: 'The process',
			h2: 'How heel bursitis treatment works, step by step',
			intro: 'Care follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, footwear and activity are recorded, and the back of the heel, Achilles tendon, ankle and calf are examined for swelling and tender spots.' },
				{ icon: 'search', title: 'Diagnosis', text: 'Bursitis is separated from Achilles tendon pain, a bony bump or a nerve or bone problem, with referral for X-ray, ultrasound or a GP review when needed.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include footwear changes, heel lifts, cushioning, taping, and stretching and strengthening matched to the cause.' },
				{ icon: 'check', title: 'Review', text: 'Swelling, pain and walking are rechecked. If the heel is not settling, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist about a swollen, sore heel?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'The back of the heel has been sore for about two weeks',
				'Pain is worse in tight or stiff-backed shoes',
				'A tender lump has appeared beside the tendon',
				'Pain comes on with walking, running or hills',
				'Rest and softer shoes have not settled it',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'compare',
			id: 'heel-bursitis-vs-achilles-tendon-pain',
			eyebrow: 'Bursa or tendon?',
			h2: 'Bursitis or Achilles tendon pain: how do they differ?',
			intro: 'Bursitis and Achilles tendon pain sit side by side and often occur together, so both are assessed. This table shows how they differ.',
			left: { title: 'Bursitis', tag: 'The cushioning sac' },
			right: { title: 'Achilles tendon pain', tag: 'The tendon' },
			rows: [
				{ label: 'What is affected', left: 'A fluid-filled bursa beside the tendon', right: 'The tendon that joins calf to heel' },
				{ label: 'Where it hurts', left: 'The back of the heel, with a swollen, tender spot', right: 'The back of the heel or up the tendon' },
				{ label: 'Typical pattern', left: 'Pain with tight shoes, walking or running', right: 'Morning stiffness that eases as the tendon warms up' },
				{ label: 'On its own', left: 'Rarely the only problem at the tendon insertion', right: 'Often the main problem at the insertion' },
				{ label: 'Treatment focus', left: 'Reduce pressure and friction, then rebuild', right: 'Progressive loading of the tendon' },
			],
			note: 'General information only. An Australian Family Physician review of heel pain says insertional pain should be treated holistically as a tendinopathy, because the bursa is rarely affected in isolation. Your assessment decides which applies to you.',
		},
		{
			type: 'panels',
			id: 'when-heel-bursitis-is-not-a-podiatry-problem-first',
			eyebrow: 'Honest advice',
			h2: 'When a swollen heel is not a podiatry problem first',
			intro: 'A swollen heel needs a GP or urgent care first when it is hot and red, or comes with a fever, because a bursa can become infected. Most other bursitis suits a podiatry assessment.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'Back of heel pain has lasted about two weeks or more',
					'Tight or stiff shoes make it worse',
					'A swollen, tender spot sits beside the tendon',
					'Pain returns when you run, hike or stand longer',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'The heel is hot, red and swollen, or you have a fever',
					'You felt a sudden pop or sharp pain in the heel or calf during exercise',
					'You cannot walk on the foot after an injury',
					'Numbness or tingling is new, or you have diabetes with heel pain',
				],
			},
			strip: [
				{ value: 'Cause confirmed', label: 'bursa, tendon or bone' },
				{ value: 'Pressure eased', label: 'shoes, lifts and load' },
				{ value: 'Sent on promptly', label: 'when it looks infected' },
			],
			link: { label: 'Read about Achilles tendon pain treatment', href: '/achilles-tendon-pain-treatment' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'heel-bursitis-facts',
			eyebrow: 'Good to know',
			h2: 'Recovery facts worth knowing before you book',
			intro: 'Recovery from bursitis ranges from a few weeks to many months, according to these published figures. Your own timeline depends on the cause, your shoes and how long the heel has been sore.',
			tiles: [
				{ icon: 'calendar', visual: 'check', value: '2 to 3 weeks', label: 'Mild cases', text: 'Cleveland Clinic says most people feel better after two to three weeks of home treatment.' },
				{ icon: 'clock', visual: 'steps', value: '6 to 12 months', label: 'Serious cases', text: 'Cleveland Clinic says more serious cases may take six to 12 months, and a foot and ankle surgeon may be involved if pain has not improved by then.' },
				{ icon: 'doctor', visual: 'check', value: 'Rarely', label: 'Steroid injection', text: 'Cleveland Clinic says a steroid injection is used only in rare cases, and it is a decision for your GP or a specialist.' },
			],
		},
		{
			type: 'funding',
			id: 'heel-bursitis-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Heel bursitis treatment cost and rebates',
			intro: 'The cost of care at the back of the heel depends on how many visits your plan needs, so your fee is confirmed when you book, before treatment starts. Rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan can rebate up to 5 allied health visits a year. The rebate is for the consultation and does not cover devices.' },
				{ icon: 'shield', title: 'Private health', text: 'Extras policies often rebate podiatry consultations up to an annual limit, and some rebate orthotics. Check your fund before you book.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether care fits within your plan. DVA and compensable patients should ask about referral requirements first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for back of heel pain at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the heel, the tendon beside it and how you load them, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'leg', title: 'Achilles tendon pain treatment', text: 'The tendon beside the bursa, and how progressive loading rebuilds it.', href: '/achilles-tendon-pain-treatment' },
				{ icon: 'pain', title: 'Heel pain treatment', text: 'Where your heel hurts and which cause it points to, from the Achilles tendon to the fat pad.', href: '/heel-pain-treatment' },
				{ icon: 'insole', title: 'Custom orthotics', text: 'Prescribed after an assessment, when foot shape adds to the load on the heel.', href: '/custom-orthotics' },
			],
		},
	],
};

export default page;
