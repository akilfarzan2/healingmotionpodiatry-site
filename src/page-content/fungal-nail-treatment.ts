/**
 * /fungal-nail-treatment: section copy and layout order (condition page, cluster E). Front matter lives in
 * src/content/page/fungal-nail-treatment.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: the SERP is dominated by laser and product pages; this page is honest that diagnosis comes first, treatment is slow, and prescription medicine is the doctor. No laser claim (laser page is separate and last), no cure claim, no price figures.
 * PRACTITIONER TO CONFIRM before launch: nail sampling offered or referred; nail reduction offered; any topical products supplied.
 * Evidence, read November 2026: healthdirect toenail infection page, Podiatry Australia fungal and nail infections page, DermNet fungal nail infections, 2013 review of onychomycosis (10%, 20%, 50%), 2020 review (microscopy and culture), 2023 German S1 guideline, MBS item 10962.
 * Sources are named in plain text, never linked.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/fungal-nail-treatment-craigieburn.webp',
			artAlt: "Nail fungal treatment in Craigieburn: big toe with a thick, yellow fungal nail",
			chips: [
				{ icon: 'toenail', text: 'Thick, yellow and crumbly nails' },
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
			id: 'what-is-a-fungal-nail',
			eyebrow: 'What it is',
			h2: 'What is a fungal nail infection?',
			paragraphs: [
				'A fungal nail infection, called onychomycosis, happens when a fungus grows on or in a nail. Healthdirect says toenail infections are common, especially in older people. DermNet says fungal infection accounts for over 50% of all nail disease, and Podiatry Australia says dermatophytes cause yellow or brownish discolouration.',
				'The nail may thicken, lift and stay crumbly when cut, and the skin underneath can become sore. Other conditions such as psoriasis can look the same, so confirming the cause is the first step. Treatment is slow because toenails grow slowly.',
				'A podiatrist examines the nails, skin and feet, reviews your shoes, and refers for imaging or medical care when the problem needs it.',
			],
			aside: {
				title: 'Signs of a fungal nail',
				items: [
					'A yellow or brown nail',
					'A thick, crumbly nail',
					'A nail lifting from the skin',
					'A musty smell',
					'Pain in shoes or when walking',
				],
			},
		},
		{
			type: 'cards',
			id: 'fungal-nail-treatment-options',
			tone: 'soft',
			eyebrow: 'What can help',
			h2: 'How is a fungal nail treated?',
			intro: 'Fungal nail treatment combines confirming the cause, reducing the thick nail, topical or oral treatment from your doctor, and foot hygiene, and it takes months because the nail grows slowly.',
			cards: [
				{ icon: 'search', title: 'Confirming the cause', text: 'Microscopy and culture of nail samples show whether it is fungus, as a 2020 review explains.' },
				{ icon: 'scissors', title: 'Nail reduction', text: 'Thick, hard nails are reduced so shoes and walking are more comfortable.', href: '/toenail-cutting' },
				{ icon: 'drop', title: 'Topical treatment', text: 'Antifungal nail paint is recommended for mild to moderate infection in a 2023 German guideline.' },
				{ icon: 'cross', title: 'Oral medicine', text: 'For moderate to severe infection, a doctor can consider oral treatment.' },
				{ icon: 'heart', title: 'Foot hygiene', text: 'Washing feet, drying between the toes and not sharing clippers lower the risk of spread.' },
				{ icon: 'shoe', title: 'Footwear care', text: 'Breathable shoes and clean socks help keep feet dry.' },
			],
		},
		{
			type: 'compare',
			id: 'fungal-nail-or-other-nail-problem',
			eyebrow: 'Which one?',
			h2: 'Fungal nail or another nail problem: how can you tell?',
			intro: 'Several nail conditions look like fungus, and this table shows the usual differences, though only a test or an examination can confirm which one you have.',
			left: { title: 'Fungal nail', tag: 'Often slow and thickening' },
			right: { title: 'Other nail change', tag: 'Injury, psoriasis, ingrowing' },
			rows: [
				{ label: 'Colour', left: 'Yellow, white or brown, often spreading', right: 'Dark line or patch after a knock, or pitting' },
				{ label: 'Texture', left: 'Thick, crumbly, lifting', right: 'Smooth or pitted, depending on the cause' },
				{ label: 'Onset', left: 'Slow, over months', right: 'Often after injury or with a skin condition' },
				{ label: 'Pain', left: 'Usually mild until thick', right: 'Sharp pain suggests an ingrown nail or injury' },
				{ label: 'Tests', left: 'Nail sample for microscopy and culture', right: 'Examination, sometimes referral' },
				{ label: 'Referral', left: 'Not needed to book', right: 'Not needed to book' },
			],
			note: 'General information only. A 2020 review says microscopy and fungal culture are the standard tests for onychomycosis. A dark line or spot under a nail that is new or changing should be seen by a doctor promptly.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for a fungal nail?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'A nail has turned yellow, white or brown',
				'A nail is thick, crumbly or lifting',
				'A nail is painful in shoes',
				'It is spreading to other nails',
				'You have diabetes or poor circulation',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'fungal-nail-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Fungal nail treatment, step by step',
			intro: 'Fungal nail treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, medicines, health conditions and nail changes are recorded, then the nails, skin and feet are examined.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The nail is assessed for signs of fungus or another cause, with a sample or referral to a doctor when a test is needed.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include nail reduction, advice on topical treatment, foot hygiene and footwear, with prescription medicine through your doctor if suitable.' },
				{ icon: 'check', title: 'Review', text: 'Nail growth and comfort are rechecked over the following months. If fungal nail treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-fungal-nail-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When fungal nail treatment is not the next step',
			intro: 'It is not the next step when a nail has a new dark line or spot, the toe is red, hot and swollen, or you have a wound with diabetes. Those signs need a doctor first.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'A nail is yellow, thick or crumbly',
					'Nails are hard to cut or sore',
					'You want the cause confirmed',
					'You want advice on treatment options',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'A dark line or spot is new or changing',
					'The toe is red, hot and swollen',
					'There is pus or a fever',
					'You have diabetes and a wound',
				],
			},
			strip: [
				{ value: 'No referral needed', label: 'to book a podiatrist' },
				{ value: 'Cause confirmed first', label: 'before long treatment' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about toenail cutting', href: '/toenail-cutting' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'fungal-nail-facts',
			eyebrow: 'Good to know',
			h2: 'Fungal nail facts worth knowing before you book',
			intro: 'Fungal nail facts worth knowing before you book show how common fungal nails are and how they are diagnosed, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'people', visual: 'range', range: { from: 0, to: 50, max: 100, unit: '%' }, value: '50%', label: 'Of people over 70', text: 'A 2013 review says onychomycosis occurs in 50% of persons older than 70, and 10% of the general population.' },
				{ icon: 'search', visual: 'check', value: 'Nail sample', label: 'Standard test', text: 'A 2020 review says microscopy and fungal culture are the standard diagnostic techniques.' },
				{ icon: 'clock', visual: 'steps', value: 'Months', label: 'Treatment time', text: 'Treatment takes months because the toenail grows slowly, so early assessment helps.' },
			],
		},
		{
			type: 'funding',
			id: 'fungal-nail-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Fungal nail treatment cost and rebates',
			intro: 'The cost of nail care depends on the visits and any nail treatments your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for nail treatments.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and nail treatments, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether nail care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for nail care at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the nails and skin, the whole foot and how you move, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about fungal nails and their treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'scissors', title: 'Toenail cutting', text: 'Safe, routine nail care for thick, hard or hard-to-reach nails.', href: '/toenail-cutting' },
				{ icon: 'toenail', title: 'Ingrown toenail treatment', text: 'When a nail digs in, the options are explained here.', href: '/ingrown-toenail-treatment' },
				{ icon: 'drop', title: 'Diabetic foot check', text: 'A yearly check of feeling, circulation and skin for people with diabetes.', href: '/diabetic-foot-check' },
			],
		},
	],
};

export default page;
