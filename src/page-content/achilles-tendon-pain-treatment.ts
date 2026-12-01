/**
 * /achilles-tendon-pain-treatment: section copy and layout order (condition page, sixth designed page). Front matter
 * (title, description, H1, capsule, FAQ, quick facts) lives in src/content/page/achilles-tendon-pain-treatment.mdx.
 * {{keys}} are filled from facts.json. No price figures on this page (price rule); funding wording only.
 * Angle: progressive loading is the centre of care; rupture is ruled out first. No shockwave claim here, because the
 * evidence read for this page does not cover Achilles tendons (the 2014 review covers plantar fasciitis).
 * Evidence, read November 2026: Sports Medicine Australia Achilles fact sheet (sudden change in activity, 30 minute
 * stiffness, rupture), Healthdirect heel pain page (Achilles tendinopathy, pop or sudden pain), Cleveland Clinic
 * Achilles tendinitis page (about 24% of athletes, a few months, shoes, heel lifts, orthotics), Mayo Clinic Achilles
 * page (risk factors, fluoroquinolone antibiotics), AAOS OrthoInfo (types, spurs, calf tightness), Physiopedia (2 cm
 * rule), a 2020 clinical review of conservative management (progressive loading), MBS item 10962. Sources are named in
 * plain text, never linked.
 * Layout: hero, prose, compare, band, steps, cards (bento), panels, facts (soft), funding, profile, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/achilles-tendon-pain-treatment-craigieburn.webp',
			artAlt: "Achilles tendon pain treatment in Craigieburn: runner holding the back of the lower leg and Achilles tendon",
			chips: [
				{ icon: 'leg', text: 'Tendon load assessed first' },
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
			id: 'what-is-achilles-tendon-pain',
			eyebrow: 'What it is',
			h2: 'What is Achilles tendon pain?',
			paragraphs: [
				'The Achilles tendon is the band of tissue that joins your calf muscles to your heel bone, and Achilles tendon pain means that tendon is overloaded or irritated. Healthdirect names Achilles tendinopathy, often called Achilles tendonitis, as one of the most common causes of heel pain. Achilles tendon pain treatment begins with finding where in the tendon the pain sits.',
				'Pain, stiffness and swelling are the usual signs. Sports Medicine Australia describes morning pain and stiffness that eases as the tendon warms up. Mid-portion pain sits in the body of the tendon, and insertional pain sits where it meets the heel bone.',
				'A podiatrist for Achilles tendon pain examines the tendon, calf and foot, reviews your shoes and training, and builds a plan around how you load the tendon.',
			],
			aside: {
				title: 'Signs of Achilles tendon pain',
				items: [
					'A sore back of the heel or pain up the tendon',
					'Morning stiffness that eases with movement',
					'Swelling or thickening of the tendon',
					'Pain that builds with running or hills',
					'Pain when rising onto your toes',
				],
			},
		},
		{
			type: 'compare',
			id: 'mid-portion-vs-insertional',
			eyebrow: 'Types',
			h2: 'Mid-portion or insertional Achilles tendinopathy?',
			intro: 'Achilles tendinopathy is described by where it sits on the tendon, and the two types are managed a little differently. This table shows how they differ.',
			left: { title: 'Mid-portion', tag: 'Body of the tendon' },
			right: { title: 'Insertional', tag: 'Where it meets the heel' },
			rows: [
				{ label: 'Where it sits', left: 'Middle of the tendon, above the heel', right: 'Lower end, where the tendon meets the heel bone' },
				{ label: 'Who it affects most', left: 'Younger, active people, especially runners', right: 'Any activity level, still common in runners' },
				{ label: 'Common trigger', left: 'Overload after a sudden change in activity', right: 'Calf tightness and compression at the attachment' },
				{ label: 'Treatment focus', left: 'Progressive loading of the tendon', right: 'Progressive loading, plus shoes and heel lifts' },
			],
			note: 'General information only. Insertional Achilles pain and heel bursitis often overlap, so both are assessed. Physiopedia places insertional pain within 2 cm of the heel bone.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist about Achilles tendon pain?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Back of heel pain for about two weeks or more',
				'Morning stiffness lasting longer than 30 minutes',
				'Pain that builds with running, hills or stairs',
				'A tendon that feels thick or tender to touch',
				'Rest alone has not settled it',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'how-achilles-tendon-pain-treatment-works',
			eyebrow: 'The process',
			h2: 'How Achilles tendon pain treatment works, step by step',
			intro: 'Care for Achilles tendonitis and tendon pain follows four steps: assessment, diagnosis, treatment plan and review. Your Achilles podiatrist explains each one as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, training, shoes and any recent change in activity are recorded, and the tendon, calf, ankle and foot are examined.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The pain is placed in the tendon, at its heel attachment or in nearby tissue, and a rupture is ruled out, with referral for ultrasound, X-ray or a GP review when needed.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care centres on progressive loading, with load management, strengthening, footwear advice, heel lifts, taping or orthotics matched to the cause.' },
				{ icon: 'check', title: 'Review', text: 'Pain, next-morning stiffness and tolerance for walking or running are rechecked, and the loading program is progressed or changed.' },
			],
		},
		{
			type: 'cards',
			id: 'treatment-for-achilles-tendon-pain',
			tone: 'soft',
			layout: 'bento',
			eyebrow: 'Treatment options',
			h2: 'Achilles tendonitis treatment: what can help',
			intro: 'Treatment for Achilles tendon pain is built around gradually rebuilding what the tendon can tolerate. Your podiatrist chooses from these options after your assessment.',
			cards: [
				{ icon: 'sport', art: 'heel-pain', title: 'Progressive loading', text: 'Graded calf and tendon exercises sit at the centre of care, progressed as pain and function allow.' },
				{ icon: 'steps', title: 'Load management', text: 'Changing how much, how fast and on what surface you run or walk lets the tendon settle without stopping everything.' },
				{ icon: 'shoe', title: 'Footwear and heel lifts', text: 'Supportive shoes and a small heel lift may reduce tension at the tendon while it recovers.' },
				{ icon: 'bandage', title: 'Taping', text: 'Taping may offload the tendon during activity.' },
				{ icon: 'insole', title: 'Orthotics', text: 'When foot posture adds to the load on the tendon, orthotics can help spread it.', href: '/custom-orthotics' },
				{ icon: 'doctor', title: 'Referral on', text: 'Imaging, injections and surgery are GP or specialist decisions, so you are referred on when they apply.' },
			],
		},
		{
			type: 'panels',
			id: 'when-achilles-tendon-pain-is-not-a-podiatry-problem-first',
			eyebrow: 'Honest advice',
			h2: 'When Achilles tendon pain is not a podiatry problem first',
			intro: 'Achilles tendon pain needs a GP or urgent care first when it comes on suddenly, with a pop or a loss of strength. Most other Achilles pain suits a podiatry assessment.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'Back of heel pain has lasted about two weeks or more',
					'Morning stiffness is worse after an active day',
					'Pain builds with running, hills or stairs',
					'A change in training or shoes came before the pain',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'You felt a sudden pop, snap or sharp pain in the heel or calf',
					'You cannot walk properly or rise onto your toes after an injury',
					'The heel is red, hot and swollen, or you have a fever',
					'New tendon pain began while taking certain antibiotics, or you have diabetes',
				],
			},
			strip: [
				{ value: 'Rupture ruled out', label: 'before any loading plan' },
				{ value: 'Tendon type identified', label: 'mid-portion or insertional' },
				{ value: 'Sent on promptly', label: 'when it needs a GP or imaging' },
			],
			link: { label: 'Read about heel bursitis treatment', href: '/heel-bursitis-treatment' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'achilles-tendon-facts',
			eyebrow: 'Good to know',
			h2: 'Achilles tendon facts worth knowing before you book',
			intro: 'Achilles tendon pain is common, needs checking when it lingers and can take months to settle, according to these three published figures. Your own timeline depends on the tendon, your load and your footwear.',
			tiles: [
				{ icon: 'sport', visual: 'range', range: { from: 0, to: 24, max: 100, unit: '%' }, value: 'About 24%', label: 'Athletes affected', text: 'Cleveland Clinic says about 24% of athletes will develop an Achilles tendon injury in their lifetimes.' },
				{ icon: 'clock', visual: 'check', value: '30 minutes', label: 'When to get it checked', text: 'Sports Medicine Australia advises seeing a health practitioner if stiffness lasts longer than 30 minutes or pain does not improve with activity.' },
				{ icon: 'calendar', visual: 'steps', value: 'A few months', label: 'Time to improve', text: 'Cleveland Clinic says it may take a few months for pain to improve, especially if symptoms have already lasted for months.' },
			],
		},
		{
			type: 'funding',
			id: 'achilles-tendon-pain-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Achilles tendon pain treatment cost and rebates',
			intro: 'The cost of Achilles tendonitis treatment depends on how many visits your loading plan needs, so your fee is confirmed when you book, before treatment starts. Rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'With a GP chronic condition management plan, Medicare can rebate up to 5 allied health visits a year. The rebate is for the consultation and does not cover devices.' },
				{ icon: 'shield', title: 'Private health', text: 'Many extras policies rebate podiatry visits up to an annual limit, and some rebate orthotics. Check your cover and remaining limit first.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether care fits within your plan. DVA and compensable patients should ask about referral requirements first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for Achilles tendon pain at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the tendon, the foot and how you load them, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'drop', title: 'Heel bursitis treatment', text: 'The bursa beside the tendon, and why it is assessed alongside Achilles pain.', href: '/heel-bursitis-treatment' },
				{ icon: 'pain', title: 'Heel pain treatment', text: 'Where your heel hurts and which cause it points to, from the Achilles tendon to the fat pad.', href: '/heel-pain-treatment' },
				{ icon: 'sport', title: 'Running gait analysis', text: 'How your running pattern loads the tendon, and what to change.', href: '/running-gait-analysis' },
			],
		},
	],
};

export default page;
