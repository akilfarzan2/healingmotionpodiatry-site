/**
 * /corn-removal: section copy and layout order (condition page, cluster E). Front matter lives in
 * src/content/page/corn-removal.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: the SERP is cost-led and directory-led, so the page answers can a podiatrist remove it, does it hurt, can I do it myself, and how to stop it returning, and sends infected corns to a doctor. No price figures; fee confirmed at booking.
 * PRACTITIONER TO CONFIRM before launch: fee; scalpel debridement offered; padding and insoles supplied.
 * Evidence, read November 2026: NHS corns and calluses page, a 2007 plantar pressure study of 292 older people, a 1989 survey of 96 people aged 80 and over, MBS item 10962.
 * Sources are named in plain text, never linked.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/corn-removal-craigieburn.webp',
			artAlt: "Corn removal podiatrist in Craigieburn: close view of a hard spot of skin on the sole of the foot",
			chips: [
				{ icon: 'foot', text: 'Painful corns removed safely' },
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
			id: 'what-is-a-corn',
			eyebrow: 'What it is',
			h2: 'What is a corn?',
			paragraphs: [
				'A corn is a small area of thick, hard skin with a dense core that presses inwards and can be painful. Corns form where the skin is under repeated pressure or rubbing, and they commonly appear on the tops of toes, between the toes and under the ball of the foot.',
				'A 1989 survey of 96 people aged 80 and over found corns or callus were among the most common foot problems. NHS says a podiatrist may cut away the corn and fit soft pads or insoles. The corn is only one part of the problem, so the pressure behind it is assessed too.',
				'A podiatrist examines the corn, toe and foot pressure, reviews your shoes, and refers for imaging or medical care when the problem needs it.',
			],
			aside: {
				title: 'Signs of a corn',
				items: [
					'A small, hard, raised area',
					'Pain when pressed or in shoes',
					'A corn between two toes',
					'Thick skin with a core',
					'Redness around the corn',
				],
			},
		},
		{
			type: 'cards',
			id: 'corn-removal-options',
			tone: 'soft',
			eyebrow: 'What can help',
			h2: 'How are corns removed and prevented?',
			intro: 'Corn removal takes out the hard skin and then relieves the pressure that caused it, so the corn does not return, and your podiatrist matches the care to where the corn sits.',
			cards: [
				{ icon: 'scissors', title: 'Safe removal', text: 'The hard skin and core are carefully removed, which takes pressure off the sore spot.' },
				{ icon: 'heart', title: 'Soft padding', text: 'Pads and cushions spread pressure away from the corn and protect the skin.' },
				{ icon: 'insole', title: 'Insoles and orthotics', text: 'NHS lists specially made soft insoles to take pressure off the painful area.', href: '/custom-orthotics' },
				{ icon: 'shoe', title: 'Footwear advice', text: 'Shoes with room for the toes stop the corn being pressed and rubbed.' },
				{ icon: 'drop', title: 'Skin care', text: 'Softening creams and moisturising keep the skin supple between visits.' },
				{ icon: 'search', title: 'Cause check', text: 'Toe shape, bony areas and the way you walk are assessed.', href: '/hammer-toes-treatment' },
			],
		},
		{
			type: 'compare',
			id: 'corn-or-callus-or-wart',
			eyebrow: 'What is it?',
			h2: 'Corn, callus or plantar wart: how can you tell?',
			intro: 'A corn, a callus and a plantar wart can look alike on the foot, and this table shows the usual differences, though only an examination can say which one you have.',
			left: { title: 'Corn', tag: 'Small and pressed in' },
			right: { title: 'Callus or wart', tag: 'Broad, or a viral growth' },
			rows: [
				{ label: 'Size', left: 'Small, with a hard core', right: 'Callus is broad, a wart can be small' },
				{ label: 'Pain', left: 'Pain when pressed straight down', right: 'Callus is usually less painful' },
				{ label: 'Where', left: 'On and between the toes, ball of foot', right: 'Callus on heels and balls, a wart on the sole' },
				{ label: 'Cause', left: 'Pressure and rubbing', right: 'Callus is pressure, a wart is a virus' },
				{ label: 'Care', left: 'Removal and pressure relief', right: 'Callus is reduced, a wart is treated' },
				{ label: 'Referral', left: 'Not needed to book', right: 'Not needed to book' },
			],
			note: 'General information only. NHS covers corns and calluses together, saying a podiatrist may cut away the corn or callus, use patches or creams, and fit soft pads or insoles.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for a corn?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'A corn hurts when you walk or wear shoes',
				'A corn keeps coming back',
				'A corn is between your toes',
				'The skin around it is red or weeping',
				'You have diabetes or poor circulation',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'corn-removal-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Corn removal, step by step',
			intro: 'Corn removal follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, shoes and the corn are recorded, then the corn, toe and foot pressure points are examined, standing and walking.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The corn is assessed for depth, infection and what is pressing on it, with referral to a doctor if there is infection.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include removing the corn, padding, insoles or footwear advice, matched to why it formed.' },
				{ icon: 'check', title: 'Review', text: 'The area is rechecked for comfort and pressure. If corn removal is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-corn-removal-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When corn removal is not the next step',
			intro: 'It is not the next step when the corn is hot, red, swollen or oozing, or you have a fever. NHS says a GP can give antibiotics if a corn is infected.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'A corn is painful in shoes or on walking',
					'A corn keeps coming back',
					'You want the pressure cause found',
					'You have diabetes and want a safe check',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'The area is hot, red and swollen',
					'There is pus or a wound',
					'You have a fever or feel unwell',
					'You have diabetes and the skin has broken',
				],
			},
			strip: [
				{ value: 'No referral needed', label: 'to book a podiatrist' },
				{ value: 'Cause found first', label: 'not just trimmed' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about callus treatment', href: '/callus-treatment' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'corn-removal-facts',
			eyebrow: 'Good to know',
			h2: 'Corn facts worth knowing before you book',
			intro: 'Corn facts worth knowing before you book show how common corns are and why pressure matters, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'foot', visual: 'check', value: 'Among the most common', label: 'Foot problems at 80 plus', text: 'A 1989 survey of 96 people aged 80 and over found corns or callus among the commonest foot problems.' },
				{ icon: 'people', visual: 'steps', value: '292 people', label: 'Pressure study', text: 'A 2007 study of 292 older people found plantar pressures were higher under callused regions of the foot.' },
				{ icon: 'insole', visual: 'check', value: 'Soft insoles', label: 'Pressure relief', text: 'NHS lists specially made soft pads or insoles to take pressure off the painful area.' },
			],
		},
		{
			type: 'funding',
			id: 'corn-removal-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Corn removal cost and rebates',
			intro: 'The cost of corn care depends on the visits and any insoles your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for insoles.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and insoles, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether corn care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for corn care at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the corn and foot pressure, the whole foot and how you move, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about corns and their removal, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'foot', title: 'Callus treatment', text: 'Broad patches of thick, hard skin on the heels and soles.', href: '/callus-treatment' },
				{ icon: 'insole', title: 'Custom orthotics', text: 'Devices made to change how load passes through the foot.', href: '/custom-orthotics' },
				{ icon: 'toenail', title: 'Hammer toes treatment', text: 'Bent toes that press on shoes and form corns.', href: '/hammer-toes-treatment' },
			],
		},
	],
};

export default page;
