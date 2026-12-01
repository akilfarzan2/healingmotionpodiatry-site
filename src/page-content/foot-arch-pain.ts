/**
 * /foot-arch-pain: section copy and layout order (condition page, cluster C). Front matter lives in
 * src/content/page/foot-arch-pain.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: the arch is a place where three problems overlap (plantar fascia, flat feet, the tendon that holds the arch up),
 * so the page sorts them and sends heel-led pain to the plantar fasciitis page.
 * Evidence, read November 2026: Cleveland Clinic plantar fasciitis page (arch pain a symptom, first steps, shoe causes),
 * Mayo Clinic flatfeet page (often painless, pain in arch and inside of ankle), NHS flat feet page (podiatrist advice,
 * surgery rarely needed), healthdirect flat feet page, a 2009 randomised trial of orthoses and resistance exercise for
 * tibialis posterior tendinopathy (36 adults, 12 weeks), MBS item 10962. Sources are named in plain text, never linked.
 * Layout: hero, prose, cards, compare, band, steps, panels, facts, funding, profile, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/foot-arch-pain-craigieburn.webp',
			artAlt: "Foot arch pain treatment in Craigieburn: bare feet standing on rock showing the arch of the foot",
			chips: [
				{ icon: 'arch', text: 'Arch, tendon and fascia sorted' },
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
			id: 'what-is-foot-arch-pain',
			eyebrow: 'What it is',
			h2: 'What is foot arch pain?',
			paragraphs: [
				'Foot arch pain is pain anywhere along the curve on the inside of the foot between the heel and the ball, and Cleveland Clinic lists it among the most common symptoms of plantar fasciitis, along with heel pain and stiffness.',
				'Flat feet are another source. Mayo Clinic says most people with flat feet feel nothing, but some have pain in the arch area or along the inside of the foot and ankle, often worse in unsupportive footwear or barefoot. Tendon strain and thin-soled shoes add to the load.',
				'A podiatrist for arch pain examines the foot, ankle and walking pattern, reviews your shoes, and refers for imaging when it will change the plan.',
			],
			aside: {
				title: 'Where arch pain can show up',
				items: [
					'Along the inside of the foot',
					'First steps after sleeping or sitting',
					'Swelling inside the ankle',
					'A weak feeling when pushing off',
					'Pain that builds as the day goes on',
				],
			},
		},
		{
			type: 'cards',
			id: 'causes-of-foot-arch-pain',
			tone: 'soft',
			eyebrow: 'Common causes',
			h2: 'What causes pain in the arch of the foot?',
			intro: 'Pain in the arch of the foot usually comes from plantar fasciitis, flat feet, tendon strain, high arches or unsupportive shoes, and they overlap, so an examination separates them.',
			cards: [
				{ icon: 'heel', title: 'Plantar fasciitis', text: 'The band under the foot is irritated, with heel and arch pain on the first steps of the day.', href: '/plantar-fasciitis-treatment' },
				{ icon: 'flat', title: 'Flat feet', text: 'A low arch can strain the tissues along the inside of the foot, though many flat feet hurt not at all.' },
				{ icon: 'pulse', title: 'Tendon strain', text: 'The tibialis posterior tendon holds the arch up, and when it is overloaded, the inside of the foot aches.' },
				{ icon: 'arch', title: 'High arches', text: 'Cleveland Clinic lists high arches as a risk factor for plantar fasciitis, as they load the heel and ball.' },
				{ icon: 'shoe', title: 'Unsupportive shoes', text: 'Flip flops and flat, flexible sneakers, or walking barefoot at home, can irritate the arch.' },
				{ icon: 'people', title: 'Time on your feet', text: 'Standing all day, hard floors and a sudden rise in exercise all add load to the arch.' },
			],
		},
		{
			type: 'compare',
			id: 'plantar-fasciitis-vs-tendon-arch-pain',
			eyebrow: 'Which one?',
			h2: 'Plantar fasciitis or tendon pain: how can arch pain differ?',
			intro: 'Plantar fasciitis hurts the heel and sole and tendon strain hurts the inside of the arch, and only an examination can tell them apart, because many people have both.',
			left: { title: 'Plantar fasciitis', tag: 'Band under the foot' },
			right: { title: 'Tendon strain', tag: 'Inside of the arch' },
			rows: [
				{ label: 'Where', left: 'Heel and along the sole', right: 'Along the inside of the foot and ankle' },
				{ label: 'Worst time', left: 'First steps after rest', right: 'During and after activity' },
				{ label: 'Swelling', left: 'Around the heel', right: 'Inside the ankle' },
				{ label: 'Push off', left: 'Usually normal', right: 'The foot may feel weak' },
				{ label: 'Often linked to', left: 'Hard floors, thin shoes, tight calves', right: 'Flat feet and overload' },
				{ label: 'Care starts with', left: 'Footwear, stretching, orthotics', right: 'Orthotics, stretching, strengthening' },
			],
			note: 'General information only. Cleveland Clinic describes the plantar fasciitis pattern and Mayo Clinic describes pain and swelling along the inside of the foot and ankle in flat feet. Many people have both, so your assessment decides.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for arch pain?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Arch pain has lasted two weeks or more',
				'Pain is worse on your first steps of the day',
				'The inside of the ankle is swollen',
				'Pain limits what you want to do',
				'Supportive shoes have not settled it',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'foot-arch-pain-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Foot arch pain treatment, step by step',
			intro: 'Foot arch pain treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, shoes and activity are recorded, then the arch, heel, ankle and calf are examined, standing and walking.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The painful structure is identified, with referral for ultrasound or X-ray when a tendon tear or bone problem is possible.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include footwear changes, taping, stretching, strengthening or orthotics, matched to the cause.' },
				{ icon: 'check', title: 'Review', text: 'Pain and walking are rechecked. If foot arch pain treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-foot-arch-pain-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When foot arch pain treatment is not the next step',
			intro: 'It is not the next step when the pain follows a fall or you cannot put weight on the foot. Flat feet without pain need no treatment, as Mayo Clinic says.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'Arch pain has lasted two weeks or more',
					'Pain is on the inside of the foot and ankle',
					'It is worse in unsupportive shoes or barefoot',
					'Your arch seems to be getting lower',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'Pain began after a fall or a sudden injury',
					'You cannot put weight on the foot',
					'The foot has changed shape or looks bruised',
					'The area is hot, red and swollen, or you feel feverish',
				],
			},
			strip: [
				{ value: 'Cause found first', label: 'before any treatment' },
				{ value: 'Painless is fine', label: 'flat feet need no treatment' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about flat feet', href: '/flat-feet-treatment' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'foot-arch-pain-facts',
			eyebrow: 'Good to know',
			h2: 'Foot arch pain facts worth knowing before you book',
			intro: 'Foot arch pain facts worth knowing before you book show what to expect from care, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'flat', visual: 'check', value: 'Often painless', label: 'Flat feet', text: 'Mayo Clinic says most people with flat feet have no symptoms, and without pain, no treatment is necessary.' },
				{ icon: 'insole', visual: 'steps', value: '12 weeks', label: 'Trial length', text: 'In a randomised trial of 36 adults, 12 weeks of orthoses and stretching reduced tendon-related foot pain.' },
				{ icon: 'cross', visual: 'range', range: { from: 0, to: 10, max: 100, unit: '%' }, value: 'Rarely', label: 'Surgery', text: 'NHS says surgery for flat feet is rarely needed, and is considered when other treatments have not worked.' },
			],
		},
		{
			type: 'funding',
			id: 'foot-arch-pain-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Foot arch pain treatment cost and rebates',
			intro: 'The cost of arch care depends on the visits and any devices your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for orthotics.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and orthotics, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether arch care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for arch and flat foot pain at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the arch, the whole foot and how you load it, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about arch pain and its treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'heel', title: 'Plantar fasciitis treatment', text: 'Heel-led pain that spreads along the arch, and how it is assessed and treated.', href: '/plantar-fasciitis-treatment' },
				{ icon: 'insole', title: 'Custom orthotics', text: 'Devices made to support the arch when foot shape or load is behind the pain.', href: '/custom-orthotics' },
				{ icon: 'foot', title: 'Foot pain treatment', text: 'Pain somewhere else in the foot? Start with the area that hurts.', href: '/foot-pain-treatment' },
			],
		},
	],
};

export default page;
