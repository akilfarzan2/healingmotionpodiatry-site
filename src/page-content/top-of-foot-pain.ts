/**
 * /top-of-foot-pain: section copy and layout order (condition page, cluster C). Front matter lives in
 * src/content/page/top-of-foot-pain.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: a location with many possible causes, so the page is a sorting page: tendon, shoe, joint, bone, gout. Medical
 * red flags are stated plainly, because several causes (fracture, gout, sciatica) are not podiatry-only problems.
 * Evidence, read November 2026: NHS pain in the top of the foot page (causes table, self-care, when to see a GP, urgent
 * signs), Hospital for Special Surgery foot pain causes page (navicular stress fracture, Lisfranc injury, midfoot
 * arthritis worse with tight laces, anterior tibial tendonitis, hallux rigidus), Cleveland Clinic foot pain page (find the
 * cause first), MBS item 10962. Sources are named in plain text, never linked.
 * Layout: hero, prose, cards, compare, band, steps, panels, facts, funding, profile, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/top-of-foot-pain-craigieburn.webp',
			artAlt: "Foot pain on top of foot in Craigieburn: bandaged foot resting on a bed after pain across the top of the foot",
			chips: [
				{ icon: 'foot', text: 'Tendon, joint and bone causes sorted' },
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
			id: 'what-causes-top-of-foot-pain',
			eyebrow: 'What it is',
			h2: 'What does pain on top of the foot mean?',
			paragraphs: [
				'Pain on top of the foot, also called dorsal foot pain, is pain on the upper surface of the foot between the toes and the ankle, and it is a location, not a diagnosis. Cleveland Clinic says the first step with any foot pain is to identify the underlying cause.',
				'NHS lists a fracture, a sprain or strain, tendonitis or osteoarthritis, gout and sciatica as possible causes of pain in the top of the foot. Hospital for Special Surgery adds a stress fracture near the ankle, a midfoot ligament injury and arthritis of the big toe joint.',
				'A podiatrist examines the foot, checks your shoes and how you walk, and refers for imaging or medical care when the pattern needs it.',
			],
			aside: {
				title: 'Questions that help narrow it down',
				items: [
					'Did it start after an injury or hard exercise?',
					'Is the area red, hot or swollen?',
					'Is it worse when you tie your shoes?',
					'Does it hurt to lift your foot or toes?',
					'Is there tingling or numbness?',
				],
			},
		},
		{
			type: 'cards',
			id: 'causes-of-top-of-foot-pain',
			tone: 'soft',
			eyebrow: 'Common causes',
			h2: 'What causes pain on top of the foot?',
			intro: 'Pain on top of the foot is caused by tendon irritation, tight shoes, a stress fracture, midfoot arthritis, gout or a nerve problem, according to NHS and Hospital for Special Surgery, and an examination separates them.',
			cards: [
				{ icon: 'pulse', title: 'Tendon irritation', text: 'Tendonitis causes long-lasting pain, swelling and stiffness, sometimes a lump along the tendon.' },
				{ icon: 'shoe', title: 'Shoes and laces', text: 'Tight laces and narrow shoes press on the top of the foot and make arthritis pain worse.' },
				{ icon: 'bone', title: 'Stress fracture', text: 'Repetitive force can crack a bone such as the navicular, more often in athletes.' },
				{ icon: 'foot', title: 'Midfoot arthritis', text: 'Loss of cartilage in the small midfoot bones causes pain on top of the middle of the foot.' },
				{ icon: 'heat', title: 'Gout', text: 'Red, hot, swollen skin and severe pain on touch, usually starting near the big toe, needs a GP.' },
				{ icon: 'heart', title: 'Nerve referral', text: 'Tingling or numbness in the upper foot can come from sciatica, so the back is checked too.' },
			],
		},
		{
			type: 'compare',
			id: 'tendonitis-vs-gout-top-of-foot',
			eyebrow: 'Which one?',
			h2: 'Tendonitis or gout: how do they differ on top of the foot?',
			intro: 'Tendonitis comes from overuse and gout is a medical flare, and both can swell the top of the foot, but gout needs a GP, so only an examination can tell them apart.',
			left: { title: 'Tendonitis', tag: 'Overused tendon' },
			right: { title: 'Gout', tag: 'Medical flare' },
			rows: [
				{ label: 'Onset', left: 'After intense or repetitive use', right: 'Often sudden' },
				{ label: 'Skin', left: 'Swelling, stiffness that lasts', right: 'Red, hot and swollen' },
				{ label: 'Touch', left: 'Tender along the tendon', right: 'Severe pain when anything touches it' },
				{ label: 'Where', left: 'Along the top of the foot', right: 'Usually near the base of the big toe' },
				{ label: 'First step', left: 'Footwear, load and rest', right: 'See a GP promptly' },
			],
			note: 'General information only. NHS describes both patterns, and says to ask for medical advice first if you are unsure how serious a foot injury is.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for pain on top of the foot?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Pain has not improved after two weeks at home',
				'Pain stops you doing normal activities',
				'It is getting worse or keeps coming back',
				'Tight shoes or laces make it hurt',
				'You have diabetes and foot pain',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'top-of-foot-pain-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Top of foot pain treatment, step by step',
			intro: 'Treatment for pain on top of the foot follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, shoes, lacing and activity are recorded, then the foot, ankle and joints are examined to find the tender structure.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The likely cause is identified, with referral for X-ray, ultrasound or blood tests when a fracture, tendon tear or gout is possible.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include lacing and footwear changes, padding, taping, load changes or orthotics, matched to the cause.' },
				{ icon: 'check', title: 'Review', text: 'Pain and walking are rechecked. If treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-top-of-foot-pain-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When top of foot pain treatment is not the next step',
			intro: 'It is not the next step when pain is severe or you cannot walk. NHS says contact urgent care for severe pain, a changed foot shape, or a snap, grinding or popping at the time of injury.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'Pain on top of the foot has lasted two weeks or more',
					'It is worse in tight shoes or with laces done up',
					'Pain follows running, jumping or a training increase',
					'You are unsure what is causing it',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'Pain is severe or you cannot walk',
					'The foot has changed shape or sits at an odd angle',
					'You heard a snap, grinding or popping',
					'The skin is red, hot and very tender to touch',
				],
			},
			strip: [
				{ value: 'Cause found first', label: 'before any treatment' },
				{ value: 'Imaging when needed', label: 'only if it changes the plan' },
				{ value: 'Referral when it fits', label: 'GP for gout or sciatica' },
			],
			link: { label: 'Read about foot pain treatment', href: '/foot-pain-treatment' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'top-of-foot-pain-facts',
			eyebrow: 'Good to know',
			h2: 'Pain on top of the foot: facts worth knowing before you book',
			intro: 'Pain on top of the foot has three published facts worth knowing before an appointment, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'clock', visual: 'steps', value: '2 weeks', label: 'Home care window', text: 'NHS advises seeing a GP if the pain has not improved after two weeks of treating it at home.' },
				{ icon: 'heat', visual: 'range', range: { from: 0, to: 20, max: 60, unit: ' min' }, value: '20 minutes', label: 'Ice, then rest', text: 'NHS suggests an ice pack for up to 20 minutes every 2 to 3 hours, wrapped so it does not touch skin.' },
				{ icon: 'bone', visual: 'check', value: 'Navicular', label: 'Stress fracture', text: 'Hospital for Special Surgery says a navicular stress fracture causes pain near the ankle, more often in athletes.' },
			],
		},
		{
			type: 'funding',
			id: 'top-of-foot-pain-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Treatment cost and rebates for pain on top of the foot',
			intro: 'The cost of care depends on the visits and any devices your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, covering up to 5 allied health visits a year. The rebate is for the consultation, not for orthotics.' },
				{ icon: 'shield', title: 'Private health', text: 'Look at whether your extras policy includes podiatry and orthotics, and how much of the yearly limit is left. Funds differ on cover and caps.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether foot care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for foot pain at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the sore area, the whole foot and how you load it, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about pain on top of the foot and its treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'foot', title: 'Foot pain treatment', text: 'Pain somewhere else in the foot? Start with the area that hurts.', href: '/foot-pain-treatment' },
				{ icon: 'arch', title: 'Foot arch pain', text: 'Pain along the inside of the foot, from the arch to the ankle, and how it is treated.', href: '/foot-arch-pain' },
				{ icon: 'insole', title: 'Custom orthotics', text: 'Devices made to change how load passes through the foot.', href: '/custom-orthotics' },
			],
		},
	],
};

export default page;
