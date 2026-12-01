/**
 * /kids-podiatrist: section copy and layout order (service page, cluster A2). Front matter lives in
 * src/content/page/kids-podiatrist.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: most children's foot concerns are normal development, so the page reassures first, then shows the signs that
 * do need a podiatrist, and links to the child condition pages (flat feet, Sever's disease, toe walking) that own the detail.
 * PRACTITIONER TO CONFIRM before launch: the age range seen, and whether children's orthotics are offered.
 * Evidence, read November 2026: healthdirect podiatrist page (some podiatrists focus on children, reasons to see one),
 * Mayo Clinic flatfeet page (normal in infants and toddlers), a 2016 state-of-the-art review of paediatric pes planus,
 * a 2010 review of flexible flatfoot, a 2012 Swedish prevalence study of toe walking (1,436 children), a 2007 gait
 * classification of toe walking, a 2018 Delphi survey of 15 podiatry experts on orthoses for children, MBS item 10962.
 * Sources are named in plain text, never linked.
 * Layout: hero, cards, band, steps, compare, panels, facts, funding, profile, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/kids-podiatrist-craigieburn.webp',
			artAlt: "Kids podiatrist in Craigieburn: child being checked by a clinician with a stethoscope",
			chips: [
				{ icon: 'child', text: 'Children’s feet and walking assessed' },
				{ icon: 'clock', text: 'Open Monday to Saturday, 9 to 5' },
				{ icon: 'pin', text: '70 Central Park Avenue, Craigieburn' },
			],
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'cards',
			id: 'what-a-kids-podiatrist-treats',
			eyebrow: 'What we see',
			h2: 'What does a kids podiatrist look at?',
			intro: 'A kids podiatrist looks at how a child’s feet and legs are developing and how they walk, and these are the concerns parents bring most often, each with its own page.',
			cards: [
				{ icon: 'flat', title: 'Flat feet', text: 'Common in children, and often normal while the arch develops. A visit tells you whether it is.', href: '/childrens-flat-feet-treatment' },
				{ icon: 'heel', title: 'Heel pain in growing feet', text: 'Pain at the back of the heel in active, growing children, often called Sever’s disease.', href: '/severs-disease-treatment' },
				{ icon: 'prints', title: 'Toe walking', text: 'Walking on the toes past the toddler years is worth an assessment.', href: '/toe-walking-children' },
				{ icon: 'leg', title: 'Leg and foot pain', text: 'Aches after sport or at the end of the day, and pain that keeps returning.' },
				{ icon: 'steps', title: 'Tripping and falling', text: 'A child who trips or falls more than others can have a foot or walking cause.' },
				{ icon: 'shoe', title: 'Shoe fit and wear', text: 'Uneven shoe wear and growing feet change what a child needs in footwear.' },
			],
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should a child see a podiatrist?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Your child complains of foot, heel or leg pain',
				'They trip, fall or tire more than other children',
				'They walk on their toes past the toddler years',
				'Their shoes wear down unevenly',
				'One foot looks different from the other',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'kids-podiatrist-appointment-step-by-step',
			eyebrow: 'The first visit',
			h2: 'What happens at a kids podiatrist appointment',
			intro: 'A kids podiatrist appointment follows four steps: history, examination, plan and review, and your podiatrist explains each one to you and your child.',
			steps: [
				{ icon: 'clipboard', title: 'History', text: 'Your concerns, your child’s activities, their shoes and any family history are recorded.' },
				{ icon: 'search', title: 'Examination', text: 'The feet, legs and hips are checked standing and sitting, and your child’s walk is watched.' },
				{ icon: 'prints', title: 'Plan', text: 'You are told what is normal growth and what needs care, with simple steps for home, shoes and activity.' },
				{ icon: 'check', title: 'Review', text: 'A recheck is booked when it is needed, and a referral is arranged if a problem is outside podiatry.' },
			],
		},
		{
			type: 'compare',
			id: 'normal-vs-needs-assessment',
			eyebrow: 'Normal or not?',
			h2: 'Normal growing feet or time for an assessment?',
			intro: 'Many things that worry parents are normal development, and this table shows the usual pattern and what tips it toward an assessment. If you are unsure, a kids podiatrist can tell you which applies.',
			left: { title: 'Usually normal', tag: 'Watch and wait' },
			right: { title: 'Worth an assessment', tag: 'Book a visit' },
			rows: [
				{ label: 'Flat feet', left: 'Painless, flexible, in a young child', right: 'Painful, stiff or tiring the child' },
				{ label: 'Toe walking', left: 'Occasional, in a toddler', right: 'Persistent past about age 3' },
				{ label: 'Walking', left: 'Steady and keeps up with others', right: 'Limping, tripping or falling often' },
				{ label: 'Pain', left: 'None, or brief after play', right: 'Repeated heel or leg pain after sport' },
				{ label: 'Shoes', left: 'Even wear and a good fit', right: 'Uneven wear or marks from pressure' },
				{ label: 'Two feet', left: 'Matching in shape and posture', right: 'One foot different from the other' },
			],
			note: 'General information only. A 2016 review says flexible flat feet in children are usually painless and often resolve by adolescence, and a gait classification study calls toe walking abnormal after age 3. Your child’s assessment decides.',
		},
		{
			type: 'panels',
			id: 'when-a-kids-podiatrist-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When a kids podiatrist is not the first step',
			intro: 'A podiatry visit is not the first step after an injury, or when your child is unwell. Pain that wakes a child at night, or any fever with a sore limb, needs a doctor first.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'Foot or heel pain keeps returning after sport',
					'Your child toe walks or limps without an injury',
					'Flat feet cause pain or tiredness',
					'You want advice on shoes for growing feet',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'Your child cannot put weight on the foot',
					'The foot is hot, red and swollen, or there is a fever',
					'Pain began after a fall or a twist',
					'Pain wakes your child at night',
				],
			},
			strip: [
				{ value: 'Normal explained', label: 'what needs no care' },
				{ value: 'Plain language', label: 'for you and your child' },
				{ value: 'Referral when it fits', label: 'GP or specialist' },
			],
			link: { label: 'Read about children’s flat feet', href: '/childrens-flat-feet-treatment' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'kids-podiatrist-facts',
			eyebrow: 'Good to know',
			h2: 'Children’s foot facts worth knowing before you book',
			intro: 'Children’s foot facts worth knowing before you book explain why many children need only watching, and your own child’s plan depends on their assessment.',
			tiles: [
				{ icon: 'flat', visual: 'check', value: 'Often resolves', label: 'Flat feet', text: 'A 2016 review says flexible flat feet in children often resolve by adolescence and are usually painless.' },
				{ icon: 'prints', visual: 'range', range: { from: 0, to: 2, max: 10, unit: '%' }, value: '2.1%', label: 'Toe walking at 5.5', text: 'A Swedish study of 1,436 children found 2.1% still toe walked at age 5.5, and more than half had stopped by then.' },
				{ icon: 'insole', visual: 'steps', value: 'Pain first', label: 'Orthotics', text: 'A 2018 survey of podiatry experts agreed pain, fatigue and an abnormal walk direct when to act on flat feet.' },
			],
		},
		{
			type: 'funding',
			id: 'kids-podiatrist-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Kids podiatrist cost and rebates',
			intro: 'The cost of a visit depends on what your child needs. Your fee is confirmed when you book, before the appointment, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for orthotics.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your family extras policy includes podiatry for children, and how much of the yearly limit remains. Funds differ on cover and caps.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether your child’s foot care fits within their plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the kids podiatrist at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the child’s feet, legs and walking, and explains what is normal, so care is recommended only when it is needed.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about a kids podiatrist and your child’s feet, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'flat', title: 'Children’s flat feet', text: 'When flat feet are normal, when they hurt, and what helps.', href: '/childrens-flat-feet-treatment' },
				{ icon: 'heel', title: 'Sever’s disease', text: 'Heel pain in active, growing children, and how it is managed.', href: '/severs-disease-treatment' },
				{ icon: 'insole', title: 'Custom orthotics', text: 'Devices made for growing feet when pain or load needs them.', href: '/custom-orthotics' },
			],
		},
	],
};

export default page;
