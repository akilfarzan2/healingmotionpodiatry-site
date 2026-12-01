/**
 * /diabetic-foot-check: section copy and layout order (service page, tenth designed page). Front matter (title, description,
 * H1, capsule, FAQ, quick facts) lives in src/content/page/diabetic-foot-check.mdx. {{keys}} are filled from facts.json.
 * Angle: the check finds your foot risk, and your foot risk sets how often you are checked. Urgent signs are named plainly.
 * Evidence, read November 2026: NDSS fact sheet Foot health and diabetes (version 1.0.0, 1 June 2026: how diabetes affects
 * feet, four foot risk levels and check frequency, urgent signs), Diabetes Australia foot care page (at least yearly,
 * amputations 15 times more common, callus removal, Medicare, high-risk foot clinics), Diabetes Victoria foot health page
 * (cycle of care, nails), MedlinePlus diabetic foot exam (monofilament, tuning fork, pulses, footwear), US CDC (about 12%
 * lifetime ulcer risk, overseas), an Australian diabetes educator guide (high risk 1 to 2 months, differs from NDSS),
 * MBS item 10962. Sources are named in plain text, never linked. No price figures. Wound care is NOT claimed as a service.
 * Layout: hero, prose, steps, compare (soft), cards (grid), band, facts (soft), panels, funding, profile, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/diabetic-foot-check-craigieburn.webp',
			artAlt: "Diabetic foot check in Craigieburn: hand holding a blood glucose meter",
			chips: [
				{ icon: 'pulse', text: 'Nerves, blood flow and skin checked' },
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
			id: 'what-is-a-diabetic-foot-check',
			eyebrow: 'What it is',
			h2: 'What is a diabetic foot check?',
			paragraphs: [
				'A diabetic foot check, also called a diabetic foot assessment, diabetic foot exam or diabetes foot screening, is a structured check of your feet for the problems diabetes can cause. The NDSS says diabetes can damage the nerves in your feet, causing loss of feeling, and can narrow blood vessels, reducing blood flow.',
				'Your podiatrist checks your nerves, your blood supply and the general health of your feet, then tells you your foot risk. That risk level sets how often you need a check. Diabetes Australia says amputations are 15 times more common in people with diabetes, which is why early checks matter.',
				'Healing Motion Podiatry in Craigieburn provides diabetic foot care in Melbourne’s north. A podiatrist for diabetes can check your feet, explain your risk and keep your skin, nails and shoes under review.',
			],
			aside: {
				title: 'What the check covers',
				items: [
					'Nerve sensation in the feet',
					'Blood flow and foot pulses',
					'Skin, nails and calluses',
					'Foot shape and pressure points',
					'How your shoes fit',
				],
			},
		},
		{
			type: 'compare',
			id: 'how-often-diabetic-foot-check',
			eyebrow: 'How often',
			h2: 'How often should you have a diabetic foot check?',
			intro: 'How often depends on your foot risk, from at least once a year to every 1 to 3 months. Your podiatrist or GP works out your risk and sets your schedule.',
			left: { title: 'What it means', tag: 'Your foot risk' },
			right: { title: 'How often', tag: 'Foot check' },
			rows: [
				{ label: 'Very low risk', left: 'No nerve damage or loss of blood flow to the feet', right: 'At least once a year' },
				{ label: 'Low risk', left: 'Some reduced feeling or blood flow, no change in skin or shape', right: 'Every 6 to 12 months' },
				{ label: 'Moderate risk', left: 'Reduced feeling, reduced blood flow or a change in shape or colour', right: 'Every 3 to 6 months' },
				{ label: 'High risk', left: 'Reduced feeling or blood flow, plus an ulcer, amputation or kidney disease history', right: 'Every 1 to 3 months' },
			],
			note: 'Source: the NDSS fact sheet Foot health and diabetes, version 1.0.0, June 2026. An Australian diabetes educator guide gives every 1 to 2 months for high risk, so your own schedule is set by your podiatrist or GP.',
		},
		{
			type: 'steps',
			id: 'what-happens-in-a-diabetic-foot-check',
			eyebrow: 'The process',
			h2: 'What happens in a diabetic foot check',
			intro: 'A diabetic foot check follows five steps: history, nerve check, blood flow check, skin and footwear check, then your foot risk and plan.',
			steps: [
				{ icon: 'clipboard', title: 'History', text: 'Your diabetes, past foot problems, symptoms such as tingling or numbness, and any earlier ulcers are recorded.' },
				{ icon: 'pulse', title: 'Nerve check', text: 'Feeling in your feet is tested, commonly with a monofilament test, a soft nylon strand brushed over the foot, and sometimes a vibrating tuning fork.' },
				{ icon: 'heart', title: 'Blood flow check', text: 'Pulses in the foot are felt, and further tests can be arranged if circulation looks reduced.' },
				{ icon: 'foot', title: 'Skin and footwear', text: 'Skin, nails, calluses, foot shape and the fit of your shoes are checked for dryness, cracks and pressure points.' },
				{ icon: 'check', title: 'Risk and plan', text: 'You are told your foot risk, how often to be checked and what to do daily, and referral is arranged when needed.' },
			],
		},
		{
			type: 'cards',
			id: 'foot-problems-a-diabetic-foot-check-catches',
			tone: 'soft',
			eyebrow: 'What it helps catch',
			h2: 'Foot problems a diabetic foot check helps catch early',
			intro: 'A diabetic foot check aims to find small problems before they become serious ones. These are the foot problems it looks for, and each has its own page where one exists.',
			cards: [
				{ icon: 'foot', title: 'Calluses and corns', text: 'Diabetes Australia says a podiatrist can remove calluses or corns before they become ulcers.', href: '/corn-removal' },
				{ icon: 'toenail', title: 'Thick or ingrown nails', text: 'Diabetic toenail care matters because thick or poorly cut nails can injure the skin when feeling is reduced.', href: '/toenail-cutting' },
				{ icon: 'heel', title: 'Cracked heels and dry skin', text: 'Dry skin can crack and become infected, so skin care is part of every check.', href: '/cracked-heels-treatment' },
				{ icon: 'pain', title: 'Numbness, burning or tingling', text: 'These can signal nerve damage, which is assessed and managed with foot protection.', href: '/foot-neuropathy-treatment' },
				{ icon: 'bunion', title: 'Foot shape changes', text: 'Hammer toes, bunions and other changes can make shoes rub and raise pressure on the skin.', href: '/hammer-toes-treatment' },
				{ icon: 'bandage', title: 'Diabetic foot ulcers', text: 'Ulcers need prompt medical care. Diabetic foot ulcer treatment starts with your GP or a high-risk foot service.' },
			],
		},
		{
			type: 'band',
			id: 'urgent-diabetic-foot-signs',
			eyebrow: 'Do not wait',
			h2: 'When should you get a diabetic foot problem checked straight away?',
			text: 'Do not wait for your next regular check. The NDSS says to contact your health professional urgently, even if an injury seems minor. For signs of infection, see your doctor straight away.',
			items: [
				'Signs of diabetic foot infection: discharge, heat, pain',
				'An ulcer, bleeding or deeply cracked skin',
				'New pain, swelling or redness',
				'A hot, swollen foot, which can signal Charcot foot',
				'A cut or blister that is not healing',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'panels',
			id: 'when-a-diabetic-foot-check-is-not-enough',
			eyebrow: 'Honest advice',
			h2: 'When a diabetic foot check is not enough',
			intro: 'A foot check is not enough when you have an open sore, signs of infection or a hot, swollen foot. Those need urgent medical care first.',
			yes: {
				title: 'Book a diabetic foot check when',
				items: [
					'You are due your yearly foot check',
					'You have numbness, tingling or burning',
					'You notice calluses, corns or thick nails',
					'Your shoes rub or no longer fit well',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'You have an ulcer, discharge or deeply cracked skin',
					'The foot is hot, red, swollen or newly painful',
					'A cut or blister is not healing',
					'A fever comes with any foot problem',
				],
			},
			strip: [
				{ value: 'Foot risk explained', label: 'and checks scheduled' },
				{ value: 'Daily care advice', label: 'for between visits' },
				{ value: 'Referral when needed', label: 'GP or high-risk foot service' },
			],
			link: { label: 'Read about foot neuropathy treatment', href: '/foot-neuropathy-treatment' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'diabetic-foot-facts',
			eyebrow: 'Good to know',
			h2: 'Diabetic foot facts worth knowing before you book',
			intro: 'These three published points show why regular foot checks are part of diabetes care. Your own schedule depends on your foot risk.',
			tiles: [
				{ icon: 'foot', visual: 'steps', value: '15 times', label: 'Amputations', text: 'Diabetes Australia says amputations are 15 times more common in people with diabetes, which is why foot checks are part of diabetes care.' },
				{ icon: 'calendar', visual: 'check', value: 'At least yearly', label: 'Thorough foot exam', text: 'Diabetes Australia advises a thorough foot exam by your doctor or podiatrist at least once a year, and more often if your risk is higher.' },
				{ icon: 'search', visual: 'range', range: { from: 0, to: 12, max: 100, unit: '%' }, value: 'About 12%', label: 'Lifetime ulcer risk', text: 'The US Centers for Disease Control reports about 12% of people with diabetes develop a foot ulcer during their lifetime.' },
			],
		},
		{
			type: 'funding',
			id: 'diabetic-foot-check-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Diabetic foot check cost, Medicare and rebates',
			intro: 'How much does a diabetic foot check cost, and is it covered? Medicare may rebate podiatry for people with diabetes through a GP plan. Your fee is confirmed when you book, before the check starts.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'Rebates need a GP chronic condition management plan, which covers up to 5 allied health visits a year. Diabetes Australia says Medicare may rebate podiatrists’ fees for people with a chronic condition who are referred by their doctor.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras cover includes podiatry, and how much of your annual limit remains. Cover and limits differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether care fits within your plan. DVA and compensable patients should ask about referral requirements first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Sources, read November 2026: Diabetes Australia, the NDSS, and the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the diabetic podiatrist at Healing Motion Podiatry in Craigieburn. Each foot check starts with your history and an examination of your feet, so your foot risk and your plan are tied to what is found.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Chronic condition management and general foot care', 'Musculoskeletal foot and lower limb conditions'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'pain', title: 'Foot neuropathy treatment', text: 'Foot care and protection when numbness, tingling or burning has changed how your feet feel.', href: '/foot-neuropathy-treatment' },
				{ icon: 'scissors', title: 'Toenail cutting', text: 'Safe nail care when thick or hard-to-reach nails are a risk to the skin.', href: '/toenail-cutting' },
				{ icon: 'foot', title: 'Corn removal', text: 'Corns and calluses are removed before they can break down the skin.', href: '/corn-removal' },
			],
		},
	],
};

export default page;
