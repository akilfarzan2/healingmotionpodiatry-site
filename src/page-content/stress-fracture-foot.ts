/**
 * /stress-fracture-foot: section copy and layout order (condition page, cluster F). Front matter lives in
 * src/content/page/stress-fracture-foot.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: the SERP is clinical and cautious. A podiatrist cannot diagnose a fracture without imaging, so the page says assess, refer for imaging, then offload and return. No claim to heal; diabetes and neuropathy flagged. No price figures.
 * PRACTITIONER TO CONFIRM before launch: imaging referral pathway; offloading devices supplied; return-to-running programme.
 * Evidence, read November 2026: Cleveland Clinic stress fractures page, an NHS hospital patient leaflet on caring for a stress fracture, a 2014 review of bone stress injuries in runners, a 1997 review of metatarsal stress fractures, a 2007 report on silent bone stress injuries in diabetic feet, MBS item 10962.
 * Sources are named in plain text, never linked.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/stress-fracture-foot-craigieburn.webp',
			artAlt: "Stress fracture foot treatment in Craigieburn: runners on a road, where repeated load builds in the foot",
			chips: [
				{ icon: 'foot', text: 'Suspected stress fractures checked' },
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
			id: 'what-is-a-stress-fracture',
			eyebrow: 'What it is',
			h2: 'What is a stress fracture in the foot?',
			paragraphs: [
				'A stress fracture is a small crack in a bone caused by repeated stress rather than one injury. Cleveland Clinic describes it as a small crack in one of your bones, and an NHS hospital patient leaflet says the most common stress fracture seen in an emergency department is in the foot.',
				'A 2014 review describes bone stress injury as a continuum that begins with a stress reaction and can progress to a stress fracture. The usual signs are pain that builds with activity, a tender spot on a bone and swelling. Diagnosis often needs imaging, so early assessment matters.',
				'A podiatrist examines the foot, the painful bone and how you load it, reviews your shoes, and refers for imaging or medical care when the problem needs it.',
			],
			aside: {
				title: 'Signs of a stress fracture',
				items: [
					'Pain that builds with activity',
					'A tender spot on one bone',
					'Swelling on top of the foot',
					'Pain that eases with rest',
					'A recent jump in training',
				],
			},
		},
		{
			type: 'cards',
			id: 'stress-fracture-care-options',
			tone: 'soft',
			eyebrow: 'What can help',
			h2: 'How is a stress fracture in the foot managed?',
			intro: 'Stress fracture foot care confirms the diagnosis, takes load off the bone while it heals, and then fixes what overloaded it, and your podiatrist works alongside your doctor on the medical side.',
			cards: [
				{ icon: 'search', title: 'Assessment', text: 'The painful bone, your training and footwear are reviewed.' },
				{ icon: 'cross', title: 'Imaging referral', text: 'X-ray, MRI or a bone scan can confirm a stress fracture, and a referral is arranged.' },
				{ icon: 'clock', title: 'Offloading', text: 'Reducing weight-bearing, sometimes with a boot or crutches, lets the bone heal.' },
				{ icon: 'shoe', title: 'Footwear and orthotics', text: 'Supportive shoes and, where it helps, orthotics reduce load on the bone.', href: '/custom-orthotics' },
				{ icon: 'prints', title: 'Return to activity', text: 'A gradual, staged return to walking and running protects the bone.' },
				{ icon: 'heart', title: 'Cause correction', text: 'Training load, surfaces, foot position and bone health are reviewed.' },
			],
		},
		{
			type: 'compare',
			id: 'stress-fracture-or-other-foot-pain',
			eyebrow: 'Which one?',
			h2: 'Stress fracture or another cause of foot pain: how do they differ?',
			intro: 'A stress fracture can be mistaken for tendon or fascia pain, and this table shows the usual differences, though imaging is often needed to confirm which one you have.',
			left: { title: 'Stress fracture', tag: 'Pain on one bone' },
			right: { title: 'Soft tissue pain', tag: 'Tendon or fascia' },
			rows: [
				{ label: 'Pain spot', left: 'One tender point on a bone', right: 'Spread along a tendon or band' },
				{ label: 'Activity', left: 'Builds with activity, then limits it', right: 'Often eases once warmed up' },
				{ label: 'Rest', left: 'Eases with rest, may ache at night', right: 'Settles with rest' },
				{ label: 'Swelling', left: 'Often local swelling', right: 'Often little swelling' },
				{ label: 'Imaging', left: 'Often needed to confirm', right: 'Often not needed' },
				{ label: 'Care', left: 'Offload the bone, then staged return', right: 'Load management and rehab' },
			],
			note: 'General information only. A stress fracture needs a medical diagnosis. A 2007 report found stress injuries in the feet of diabetic patients with neuropathy can be silent, with little pain, so those with reduced feeling should have any swelling checked.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for a suspected stress fracture?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Foot pain builds with activity',
				'One spot on a bone is very tender',
				'There is swelling on top of the foot',
				'You increased training recently',
				'Pain has not eased with rest',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'stress-fracture-foot-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Stress fracture foot assessment, step by step',
			intro: 'Stress fracture foot assessment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, training, footwear and pain pattern are recorded, then the foot is examined, including pressing along the bones and walking.' },
				{ icon: 'search', title: 'Diagnosis', text: 'A stress fracture is considered, with referral for imaging to confirm and a doctor involved where needed.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include reducing load on the bone, footwear and orthotic changes, and a staged return, agreed with your doctor.' },
				{ icon: 'check', title: 'Review', text: 'Pain and walking are rechecked as the bone heals. If stress fracture foot is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-stress-fracture-foot-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When a stress fracture assessment is not the next step',
			intro: 'It is not the next step when pain follows a fall or injury, you cannot put weight on the foot, or the foot looks out of shape. Those signs need a doctor or emergency care first.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'Foot pain builds with running or walking',
					'One bone is tender to press',
					'Swelling has appeared on the foot',
					'You want an imaging referral and a plan',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'Pain began after a fall or injury',
					'You cannot put weight on the foot',
					'The foot is out of shape or very swollen',
					'You have diabetes with numb feet and swelling',
				],
			},
			strip: [
				{ value: 'No referral needed', label: 'to book a podiatrist' },
				{ value: 'Bone checked first', label: 'imaging when needed' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about sports podiatry', href: '/sports-podiatrist' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'stress-fracture-foot-facts',
			eyebrow: 'Good to know',
			h2: 'Stress fracture facts worth knowing before you book',
			intro: 'Stress fracture facts worth knowing before you book show how stress fractures develop and what treatment involves, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'foot', visual: 'check', value: 'Most common', label: 'In the foot', text: 'An NHS hospital patient leaflet says the most common stress fracture seen in an emergency department is in the foot.' },
				{ icon: 'pulse', visual: 'steps', value: 'A continuum', label: 'Stress reaction to fracture', text: 'A 2014 review says bone stress injury begins as a stress reaction and can progress to a stress fracture.' },
				{ icon: 'shield', visual: 'check', value: 'Usually successful', label: 'Non-operative care', text: 'A 1997 review says non-operative treatment of metatarsal stress fractures is usually successful.' },
			],
		},
		{
			type: 'funding',
			id: 'stress-fracture-foot-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Stress fracture foot assessment cost and rebates',
			intro: 'The cost of stress fracture care depends on the visits and any orthotics your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for orthotics.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and orthotics, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether stress fracture care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for foot pain and bone stress injuries at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the painful bone, the whole foot and how you move, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about stress fractures in the foot, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'people', title: 'Sports podiatrist', text: 'Injury assessment and a return-to-sport plan for active people.', href: '/sports-podiatrist' },
				{ icon: 'prints', title: 'Shin splints treatment', text: 'Shin pain in runners, and how it differs from a stress fracture.', href: '/shin-splints-treatment' },
				{ icon: 'forefoot', title: 'Ball of foot pain treatment', text: 'Aching under the toes, often linked to forefoot load.', href: '/ball-of-foot-pain-treatment' },
			],
		},
	],
};

export default page;
