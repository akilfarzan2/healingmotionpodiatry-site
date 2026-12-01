/**
 * /foot-neuropathy-treatment: section copy and layout order (service page, eleventh designed page). Front matter (title,
 * description, H1, capsule, FAQ, quick facts) lives in src/content/page/foot-neuropathy-treatment.mdx.
 * {{keys}} are filled from facts.json. No price figures (price rule).
 * Angle: be honest about scope. A podiatrist protects and monitors feet with nerve damage; the cause and nerve pain
 * medicines belong to the GP or a specialist. No cure or reversal claims anywhere.
 * Evidence, read November 2026: Mayo Clinic (symptoms, more than half of people with diabetes develop neuropathy, exercise
 * three times a week, quit smoking, soft cotton socks), Cleveland Clinic (treatments, temporary or permanent), Healthdirect
 * (causes, allied health including podiatrists, foot care, falls), NIDDK (symptoms, unnoticed injuries, annual foot exam),
 * Cancer Council (podiatrist trims nails, treats skin problems, checks for injuries), NDSS (nerve damage versus blood vessel
 * damage signs, daily checks, exercise advice), MBS item 10962. Sources are named in plain text, never linked.
 * Layout: hero, prose, cards (grid), compare, band, steps (soft), facts, panels, funding, profile, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/foot-neuropathy-treatment-craigieburn.webp',
			artAlt: "Foot neuropathy treatment in Craigieburn: black and white photo of hands gripping a painful leg",
			chips: [
				{ icon: 'pain', text: 'Feeling, skin and shoes checked' },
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
			id: 'what-is-foot-neuropathy',
			eyebrow: 'What it is',
			h2: 'What is foot neuropathy?',
			paragraphs: [
				'Foot neuropathy, also called peripheral neuropathy of the feet or neuropathy of the feet, is damage to the nerves that carry feeling and movement signals to the feet. Healthdirect says the damage may come from disease, infection, injury, medicines or long-term heavy alcohol use, and sometimes no cause is found. Mayo Clinic names diabetes as one of the most common causes.',
				'Foot numbness, tingling feet and burning feet are the usual first complaints, and Mayo Clinic also lists sharp pain and extreme sensitivity to touch. NIDDK says that when feeling is lost you may not notice pressure or injuries that lead to blisters and sores.',
				'Healing Motion Podiatry in Craigieburn provides foot care for people with neuropathy in Melbourne’s north. Finding and treating the cause stays with your GP or specialist, and your podiatrist works alongside them.',
			],
			aside: {
				title: 'Common symptoms',
				items: [
					'Numbness in the feet',
					'Tingling or pins and needles',
					'Burning or stabbing pain',
					'Pain from light touch',
					'Weakness or poor balance',
				],
			},
		},
		{
			type: 'cards',
			id: 'how-podiatry-care-helps-with-neuropathy',
			tone: 'soft',
			eyebrow: 'How podiatry helps',
			h2: 'Foot neuropathy treatment: how podiatry care helps',
			intro: 'Foot neuropathy treatment from a podiatrist focuses on protecting feet that cannot feel well. These are the ways your podiatrist helps, and what is passed to your doctor.',
			cards: [
				{ icon: 'search', title: 'Feeling and circulation checks', text: 'Sensation, pulses, skin and foot shape are checked, so changes are caught early.', href: '/diabetic-foot-check' },
				{ icon: 'scissors', title: 'Skin and nail care', text: 'Cancer Council says a podiatrist can trim toenails, treat skin problems such as corns and blisters, and check for injuries you may not have noticed.', href: '/toenail-cutting' },
				{ icon: 'shoe', title: 'Footwear advice', text: 'Shoes that fit well and do not rub protect feet that cannot feel pressure, and padded shoes and soft socks are often advised.' },
				{ icon: 'insole', title: 'Orthotics and padding', text: 'When your assessment finds a pressure point, orthotics or padding can spread the load away from it.', href: '/custom-orthotics' },
				{ icon: 'people', title: 'Falls and balance advice', text: 'Numb feet raise the risk of falls, so footwear is reviewed and a falls program is suggested through your GP when needed.' },
				{ icon: 'doctor', title: 'Cause and pain medicines', text: 'Treating the cause and prescribing medicines for foot nerve pain are decisions for your GP or specialist, so you are referred on.' },
			],
		},
		{
			type: 'compare',
			id: 'nerve-damage-vs-poor-circulation',
			eyebrow: 'The difference',
			h2: 'Nerve damage or poor circulation in the feet?',
			intro: 'Nerve damage and reduced blood flow can both change how your feet feel, and they often occur together. This table shows how the signs differ, and your assessment checks both.',
			left: { title: 'Nerve damage', tag: 'Neuropathy' },
			right: { title: 'Reduced blood flow', tag: 'Circulation' },
			rows: [
				{ label: 'Typical signs', left: 'Numbness, burning or pain', right: 'Tingling, muscle cramps, cold or scaly skin' },
				{ label: 'Cause', left: 'Damaged nerves, for example from diabetes', right: 'Narrowed or damaged blood vessels' },
				{ label: 'The risk', left: 'Injuries and sores go unnoticed', right: 'Injuries and ulcers heal more slowly' },
				{ label: 'Foot care focus', left: 'Protect the skin, check daily, wear protective footwear', right: 'Stay active, avoid tight socks, check circulation' },
				{ label: 'Who investigates', left: 'Your GP, with examination and tests', right: 'Your GP, with pulse and circulation tests' },
			],
			note: 'General information only. The NDSS lists tingling under blood vessel damage, while Mayo Clinic and NIDDK list it as a nerve symptom, and the two often occur together, so your own signs are judged in your assessment.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist-for-neuropathy',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist about neuropathy?',
			text: 'See your GP first for new numbness, tingling or burning, then book a foot assessment if any of these sound familiar.',
			items: [
				'Numb feet, tingly feet or burning feet',
				'You cannot feel injuries to your feet',
				'Calluses, corns or thick nails',
				'Shoes that rub or no longer fit well',
				'Diabetes and a foot check is due',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'foot-care-for-neuropathy-step-by-step',
			eyebrow: 'The process',
			h2: 'Foot care for neuropathy, step by step',
			intro: 'Foot care follows five steps: history, feeling and circulation check, skin and footwear check, plan, then review. Your podiatrist explains each one as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'History', text: 'Your symptoms, any diabetes or other cause already found, past foot problems and medicines are recorded.' },
				{ icon: 'pulse', title: 'Feeling and circulation', text: 'Sensation is tested, commonly with a monofilament neuropathy test, and pulses are felt, so the level of foot risk is understood.' },
				{ icon: 'foot', title: 'Skin, nails and shoes', text: 'Skin, nails, foot shape and the fit of your shoes are checked for dryness, pressure points and early damage.' },
				{ icon: 'check', title: 'Plan', text: 'Care may include skin and nail treatment, footwear advice, orthotics or padding, and a daily foot check routine you can follow.' },
				{ icon: 'calendar', title: 'Review', text: 'How often you are seen depends on your foot risk, and your GP is updated if something needs medical attention.' },
			],
		},
		{
			type: 'panels',
			id: 'what-podiatry-can-and-cannot-do-for-neuropathy',
			eyebrow: 'Honest advice',
			h2: 'What podiatry can and cannot do for neuropathy',
			intro: 'A podiatrist protects and monitors your feet, but finding the cause of neuropathy and prescribing nerve pain medicine sit with your GP or specialist.',
			yes: {
				title: 'Your podiatrist can help with',
				items: [
					'Checking feeling, circulation and skin',
					'Treating corns, calluses and nail problems',
					'Advice on shoes, socks and insoles',
					'Setting how often your feet need checking',
				],
			},
			no: {
				title: 'Your GP or specialist handles',
				items: [
					'Finding and treating the cause',
					'Blood tests and nerve tests',
					'Medicines for nerve pain',
					'New weakness, falls or loss of balance',
				],
			},
			strip: [
				{ value: 'Feet protected', label: 'whatever the cause' },
				{ value: 'Cause left to your GP', label: 'with referral both ways' },
				{ value: 'Scope stated up front', label: 'before any plan' },
			],
			link: { label: 'Read about the diabetic foot check', href: '/diabetic-foot-check' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'foot-neuropathy-facts',
			eyebrow: 'Good to know',
			h2: 'Foot neuropathy facts worth knowing before you book',
			intro: 'These three published points show why foot protection matters. Your own plan depends on your assessment and your doctor’s advice.',
			tiles: [
				{ icon: 'heart', visual: 'check', value: 'More than half', label: 'People with diabetes', text: 'Mayo Clinic says more than half of people with diabetes develop some type of neuropathy.' },
				{ icon: 'steps', visual: 'range', range: { from: 0, to: 3, max: 7, unit: 'times a week' }, value: '3 times a week', label: 'Walking', text: 'Mayo Clinic says regular exercise, such as walking three times a week, can lower neuropathy pain. Check with your doctor first.' },
				{ icon: 'search', visual: 'steps', value: 'Every day', label: 'Foot checks', text: 'The NDSS advises checking your feet every day for cuts, blisters, redness or swelling when feeling is reduced.' },
			],
		},
		{
			type: 'funding',
			id: 'foot-neuropathy-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Foot neuropathy treatment cost and rebates',
			intro: 'The cost of foot care for neuropathy depends on the visits your plan needs. Your fee is confirmed when you book, before care starts, and rebates may reduce it.',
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
			text: 'Husein Al Zurifi is the podiatrist for neuropathy foot care at Healing Motion Podiatry in Craigieburn. Each assessment starts with your history and an examination of your feet, and the scope of podiatry care is explained up front.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Chronic condition management and general foot care', 'Musculoskeletal foot and lower limb conditions'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'pulse', title: 'Diabetic foot check', text: 'Nerves, blood flow and skin checked, with your foot risk and how often to be seen.', href: '/diabetic-foot-check' },
				{ icon: 'scissors', title: 'Toenail cutting', text: 'Safe nail care when thick or hard-to-reach nails are a risk to the skin.', href: '/toenail-cutting' },
				{ icon: 'insole', title: 'Custom orthotics', text: 'When pressure points need offloading, orthotics are one option, matched to your feet and shoes.', href: '/custom-orthotics' },
			],
		},
	],
};

export default page;
