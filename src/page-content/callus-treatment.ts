/**
 * /callus-treatment: section copy and layout order (condition page, cluster E). Front matter lives in
 * src/content/page/callus-treatment.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: broad hard skin on heels and soles, distinct from the small focused corn page. The page says calluses are symptoms, so the cause is assessed, and sends infected or diabetic wounds to a doctor. No price figures; fee confirmed at booking.
 * PRACTITIONER TO CONFIRM before launch: fee; scalpel debridement offered; padding and orthoses supplied.
 * Evidence, read November 2026: Podiatry Australia corns and calluses page, NHS corns and calluses page, Cleveland Clinic corns and calluses page, a 2007 plantar pressure study of 292 older people, MBS item 10962.
 * Sources are named in plain text, never linked.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/callus-treatment-craigieburn.webp',
			artAlt: "Treatment for callus on foot in Craigieburn: sole of a foot with thick, hard skin",
			chips: [
				{ icon: 'foot', text: 'Thick, hard skin treated safely' },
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
			id: 'what-is-a-callus',
			eyebrow: 'What it is',
			h2: 'What is a callus?',
			paragraphs: [
				'A callus is a broad area of thick, hard skin that builds up where the skin is under repeated pressure or friction, most often on the heels, the balls of the feet and the sides of the toes. Cleveland Clinic says corns and calluses are a buildup of hard, thick areas of skin, usually seen on the feet or hands.',
				'Podiatry Australia says calluses are part of the body\'s defence system, and can be early warnings of more complex foot disorders or bone shape problems. A callus that is thick, painful or cracking is worth having treated, and the pressure that caused it assessed.',
				'A podiatrist examines the callus, foot pressure and walking pattern, reviews your shoes, and refers for imaging or medical care when the problem needs it.',
			],
			aside: {
				title: 'Signs of a callus',
				items: [
					'A broad patch of thick skin',
					'Yellow, grey or dry skin',
					'Pain or burning when walking',
					'Cracks at the edge of the heel',
					'Skin that feels hard and rough',
				],
			},
		},
		{
			type: 'cards',
			id: 'callus-treatment-options',
			tone: 'soft',
			eyebrow: 'What can help',
			h2: 'How is a callus treated?',
			intro: 'Callus treatment removes the thick skin and then relieves the pressure behind it, because the callus returns if the cause stays, and your podiatrist matches the care to where the callus sits.',
			cards: [
				{ icon: 'scissors', title: 'Safe reduction', text: 'The hard skin is gently reduced, which takes pressure off the tender layer beneath.' },
				{ icon: 'heart', title: 'Padding and strapping', text: 'Soft padding spreads load away from the callus and protects the skin.' },
				{ icon: 'insole', title: 'Orthotics', text: 'Orthoses that fit into your shoes redistribute pressure on the foot.', href: '/custom-orthotics' },
				{ icon: 'shoe', title: 'Footwear review', text: 'Shoe fit, heel height and room for the forefoot are checked.' },
				{ icon: 'drop', title: 'Skin care', text: 'Moisturising keeps the skin supple between visits, as Podiatry Australia advises.' },
				{ icon: 'prints', title: 'Walking check', text: 'How you load the foot is assessed to find where pressure builds.', href: '/gait-analysis' },
			],
		},
		{
			type: 'compare',
			id: 'callus-or-corn-or-cracked-heel',
			eyebrow: 'What is it?',
			h2: 'Callus, corn or cracked heel: how do they differ?',
			intro: 'A callus, a corn and a cracked heel all involve hard skin, and this table shows how they differ, since each needs a slightly different approach.',
			left: { title: 'Callus', tag: 'Broad patch of hard skin' },
			right: { title: 'Corn', tag: 'Small area with a hard core' },
			rows: [
				{ label: 'Size', left: 'Broad, spread out', right: 'Small and focused' },
				{ label: 'Pain', left: 'Often mild, can burn or ache', right: 'Often sharp when pressed' },
				{ label: 'Where', left: 'Heels, balls of feet, toe sides', right: 'On and between toes' },
				{ label: 'Cause', left: 'Pressure and friction', right: 'Pressure on a small spot' },
				{ label: 'Care', left: 'Reduce skin, relieve pressure', right: 'Remove core, relieve pressure' },
				{ label: 'Referral', left: 'Not needed to book', right: 'Not needed to book' },
			],
			note: 'General information only. NHS covers corns and calluses together and says both are caused by pressure or rubbing of the skin. A podiatrist can tell which you have and why.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for a callus?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'A callus is thick, hard or painful',
				'The skin is cracking or bleeding',
				'Calluses keep coming back',
				'Your foot burns when you walk',
				'You have diabetes or poor circulation',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'callus-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Callus treatment, step by step',
			intro: 'Callus treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, shoes and the callus are recorded, then the skin, foot pressure points and walking pattern are examined.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The callus is assessed for depth, cracks or infection, and for the pressure that caused it.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include reducing the callus, padding, orthotics or footwear advice, matched to the cause.' },
				{ icon: 'check', title: 'Review', text: 'The skin is rechecked and a schedule for regular care is suggested. If callus treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-callus-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When callus treatment is not the next step',
			intro: 'It is not the next step when the callus is hot, red, swollen or oozing, or has a wound underneath, especially with diabetes. NHS says a GP can give antibiotics if one is infected.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'A callus is thick or painful',
					'Calluses keep coming back',
					'You want the pressure cause found',
					'You want regular foot skin care',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'The area is hot, red and swollen',
					'There is pus or an open wound',
					'You have a fever or feel unwell',
					'You have diabetes and the skin has broken',
				],
			},
			strip: [
				{ value: 'No referral needed', label: 'to book a podiatrist' },
				{ value: 'Cause found first', label: 'not just trimmed' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about corn removal', href: '/corn-removal' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'callus-facts',
			eyebrow: 'Good to know',
			h2: 'Callus facts worth knowing before you book',
			intro: 'Callus facts worth knowing before you book show why calluses form and what podiatry care involves, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'foot', visual: 'check', value: 'Early warning', label: 'Underlying problems', text: 'Podiatry Australia says calluses can be early warnings of more complex foot disorders.' },
				{ icon: 'insole', visual: 'steps', value: 'Pressure relief', label: 'Padding and orthoses', text: 'Podiatry Australia says a podiatrist may redistribute pressure with padding, strapping or orthoses.' },
				{ icon: 'people', visual: 'check', value: '292 people', label: 'Pressure study', text: 'A 2007 study of 292 older people found plantar pressures were higher under callused regions of the foot.' },
			],
		},
		{
			type: 'funding',
			id: 'callus-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Callus treatment cost and rebates',
			intro: 'The cost of callus care depends on the visits and any insoles your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for insoles.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and insoles, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether callus care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for callus care at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the skin and foot pressure, the whole foot and how you move, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about calluses and their treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'foot', title: 'Corn removal', text: 'Painful corns removed safely, with pressure relief.', href: '/corn-removal' },
				{ icon: 'heel', title: 'Cracked heels treatment', text: 'Dry, split heels and what can be done.', href: '/cracked-heels-treatment' },
				{ icon: 'insole', title: 'Custom orthotics', text: 'Devices made to change how load passes through the foot.', href: '/custom-orthotics' },
			],
		},
	],
};

export default page;
