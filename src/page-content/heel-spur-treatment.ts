/**
 * /heel-spur-treatment: section copy and layout order (condition page, fourth designed page). Front matter
 * (title, description, H1, capsule, FAQ, quick facts) lives in src/content/page/heel-spur-treatment.mdx.
 * {{keys}} are filled from facts.json. No price figures on this page (price rule); funding wording only.
 * Angle: a spur is usually a bystander, so treatment follows the tissue around it (plantar fasciitis owns the detail).
 * Evidence, read November 2026: Better Health Channel (spur only seen on X-ray, about 1 in 10 Australians, pain from
 * inflammation nearby), Cleveland Clinic heel spurs page (treated like plantar fasciitis, X-ray, surgery rarely),
 * a 2009 systematic review of imaging in chronic plantar heel pain (spur formation associated with heel pain),
 * a 2014 systematic review of shockwave therapies, MBS item 10962. Sources are named in plain text, never linked.
 * Layout: hero, prose, compare, band, steps, cards (bento), panels, facts (soft), funding, profile, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/heel-spur-treatment-craigieburn.webp',
			artAlt: "Treatment for heel spurs in Craigieburn: foot x-ray on a tablet showing the heel bone",
			chips: [
				{ icon: 'heel', text: 'Pain source found first' },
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
			id: 'what-is-a-heel-spur',
			eyebrow: 'What it is',
			h2: 'What is a heel spur?',
			paragraphs: [
				'A heel spur, also called a calcaneal spur, is a bony growth on the underside of the heel bone. Cleveland Clinic notes most people do not know they have one until they see someone about heel pain. Heel spur treatment therefore starts with working out whether the spur is the problem.',
				'The spur itself is not usually what hurts. Better Health Channel says pain may come from inflammation in the area, and Cleveland Clinic says pain blamed on a spur is usually caused by plantar fasciitis. That is why treating the tissue around the heel matters more than the bone growth.',
				'A podiatrist for heel spur pain examines your heel and foot, reviews your shoes and activity, and refers for X-ray when it will change the plan.',
			],
			aside: {
				title: 'Signs it may be your spur',
				items: [
					'Pain under the heel on first steps',
					'A tender patch on the sole of the heel',
					'Pain that eases, then returns',
					'Heel pain after long periods standing',
					'A spur already seen on an X-ray',
				],
			},
		},
		{
			type: 'compare',
			id: 'heel-spur-vs-plantar-fasciitis',
			eyebrow: 'Spur or fascia?',
			h2: 'Heel spur or plantar fasciitis: what is the difference?',
			intro: 'A heel spur and plantar fasciitis are related but not the same, and they often occur together. This table shows how they differ and why treatment follows the tissue, not the bone.',
			left: { title: 'Heel spur', tag: 'The bone growth' },
			right: { title: 'Plantar fasciitis', tag: 'The tissue band' },
			rows: [
				{ label: 'What it is', left: 'A bony growth on the heel bone', right: 'Irritation of the band along the sole' },
				{ label: 'Pain', left: 'Often none, and the spur is rarely the source', right: 'Sharp pain under the heel, often on first steps' },
				{ label: 'How it is found', left: 'On X-ray', right: 'By examination, sometimes with ultrasound' },
				{ label: 'How it forms', left: 'A response to long-term strain on heel tissues', right: 'Repeated load on the fascia' },
				{ label: 'Treatment focus', left: 'The cause of the pain, not the bone', right: 'Footwear, taping, stretching, strengthening, orthotics' },
				{ label: 'Surgery', left: 'Rarely done to remove a spur', right: 'A last resort after other care has not helped' },
			],
			note: 'General information only. Better Health Channel and Cleveland Clinic say the spur itself is not usually the source of pain, while a 2009 systematic review of imaging found spur formation strongly associated with pain beneath the heel. An association is not a cause, so your assessment decides.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist about a heel spur?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Heel pain under the foot for about two weeks or more',
				'The first steps after rest hurt most',
				'A spur has been seen on an X-ray',
				'Pain returns when you stand or walk longer',
				'Rest and cushioned shoes have not settled it',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'heel-spur-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Heel spur treatment, step by step',
			intro: 'Heel spur treatment follows four steps: assessment, diagnosis, treatment plan and review, and your podiatrist explains each one as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, shoes and activity are recorded, and the heel, arch and calf are examined, including the exact spot that is tender.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The source of the pain is identified, often plantar fasciitis, with referral for X-ray when a spur or another bone problem needs confirming.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include taping, footwear advice, heel cushioning, stretching and strengthening, or orthotics, aimed at the tissue around the spur.' },
				{ icon: 'check', title: 'Review', text: 'Pain and walking are rechecked. If treatment for heel spurs is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'cards',
			id: 'treatment-for-heel-spurs',
			tone: 'soft',
			layout: 'bento',
			eyebrow: 'Treatment options',
			h2: 'Treatment for heel spurs: what can help',
			intro: 'Treatment for heel spurs aims to ease the pain around the spur, because the spur itself usually does not hurt. Your podiatrist chooses from these options after your assessment.',
			cards: [
				{ icon: 'shoe', art: 'heel-pain', title: 'Cushioned footwear', text: 'Shoes that support the arch and cushion the heel reduce load on the tissue under the foot.' },
				{ icon: 'bandage', title: 'Taping', text: 'Taping supports the arch and offloads the heel while it settles.' },
				{ icon: 'physio', title: 'Stretching and strengthening', text: 'Calf and foot exercises, matched to your heel, build tolerance for load.' },
				{ icon: 'insole', title: 'Orthotics', text: 'When foot shape adds to the load, orthotics can spread pressure more evenly.', href: '/custom-orthotics' },
				{ icon: 'sport', title: 'Activity changes', text: 'A short break or a lower load on the activities that set the pain off gives the tissue time to recover.' },
				{ icon: 'doctor', title: 'Referral on', text: 'Imaging, injections and surgery are GP or specialist decisions, so you are referred on when they apply.' },
			],
		},
		{
			type: 'panels',
			id: 'when-heel-spur-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When heel spur treatment is not the next step',
			intro: 'It is not the next step when the pain follows an injury, comes with a fever or redness, or you cannot put weight on the heel. Surgery is always a specialist decision.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'Heel pain has lasted about two weeks or more',
					'The first steps after rest hurt most',
					'A spur has shown up on an X-ray',
					'Pain returns with more walking or standing',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'The pain began after a fall or a sudden injury',
					'You cannot put weight on the heel',
					'The heel is hot, red and swollen, or you feel feverish',
					'Numbness or tingling is new, or you have diabetes and heel pain',
				],
			},
			strip: [
				{ value: 'X-ray when it helps', label: 'only if it changes the plan' },
				{ value: 'Pain source found', label: 'not just the spur' },
				{ value: 'Surgery is rare', label: 'and a specialist decision' },
			],
			link: { label: 'Read about plantar fasciitis treatment', href: '/plantar-fasciitis-treatment' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'heel-spur-facts',
			eyebrow: 'Good to know',
			h2: 'Heel spur facts worth knowing before you book',
			intro: 'Treatment focuses on the tissue around the bone because most spurs cause no pain, and these three published points show why. Your own plan depends on your assessment.',
			tiles: [
				{ icon: 'bone', visual: 'range', range: { from: 0, to: 10, max: 100, unit: '%' }, value: 'About 1 in 10', label: 'No symptoms', text: 'Better Health Channel estimates about 1 in 10 Australians have heel spurs without any symptoms.' },
				{ icon: 'scan', visual: 'check', value: 'X-ray', label: 'How a spur is found', text: 'A spur can only be seen on X-ray, and Cleveland Clinic names X-ray as one of the most common tests used to diagnose one.' },
				{ icon: 'cross', visual: 'steps', value: 'Rarely', label: 'Surgery', text: 'Cleveland Clinic says healthcare providers rarely perform surgery to remove heel spurs. Treating the cause of the pain is the usual approach.' },
			],
		},
		{
			type: 'funding',
			id: 'heel-spur-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Heel spur treatment cost and rebates',
			intro: 'The cost of heel spur care depends on the visits and care your plan needs. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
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
			text: 'Husein Al Zurifi is the podiatrist for heel spurs at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the heel, the foot and how you load it, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'heel', title: 'Plantar fasciitis treatment', text: 'The tissue behind most spur pain, and how it is assessed and treated.', href: '/plantar-fasciitis-treatment' },
				{ icon: 'pain', title: 'Heel pain treatment', text: 'Where your heel hurts and which cause it points to, from the Achilles tendon to the fat pad.', href: '/heel-pain-treatment' },
				{ icon: 'fluid', title: 'Heel bursitis treatment', text: 'Swelling at the back of the heel is a different cause with its own care.', href: '/heel-bursitis-treatment' },
			],
		},
	],
};

export default page;
