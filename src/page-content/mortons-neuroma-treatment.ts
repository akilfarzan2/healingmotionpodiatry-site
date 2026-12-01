/**
 * /mortons-neuroma-treatment: section copy and layout order (condition page, cluster C). Front matter lives in
 * src/content/page/mortons-neuroma-treatment.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: a nerve problem between the toes, so the page shows the nerve pattern (burning, numbness, stone feeling), first-line
 * care, and an honest line on injections, surgery and the roughly 30% who do not respond to conservative care.
 * Evidence, read November 2026: Mayo Clinic Morton neuroma pages (symptoms, causes, treatment ladder), Cleveland Clinic
 * Morton's neuroma page (prognosis, can come back, two weeks), NHS ball of the foot page (differentials), a 2005 randomised
 * trial of footwear modification with orthoses versus steroid injection (82 patients), a 2023 JAMA review of common painful
 * foot and ankle conditions, MBS item 10962. Sources are named in plain text, never linked.
 * Layout: hero, prose, steps, compare, band, cards, panels, facts, funding, profile, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/mortons-neuroma-treatment-craigieburn.webp',
			artAlt: "Morton’s neuroma treatment in Craigieburn: feet and toes being examined for pain between the toes",
			chips: [
				{ icon: 'forefoot', text: 'Forefoot nerve pain assessed' },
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
			id: 'what-is-mortons-neuroma',
			eyebrow: 'What it is',
			h2: 'What is Morton’s neuroma?',
			paragraphs: [
				'Morton’s neuroma is a damaged, enlarged nerve in the forefoot, usually behind and between the third and fourth toes, that causes sharp or burning pain, according to Mayo Clinic. Despite the name, it is thickened nerve tissue, not a tumour.',
				'The exact cause is not known, but Mayo Clinic says it is likely related to pressure on the nerve, and high-heeled or narrow shoes can worsen it. Cleveland Clinic says it can feel like a stone in your shoe or like stepping on a marble.',
				'A podiatrist for Morton’s neuroma examines the forefoot, checks your shoes and activity, and refers for imaging when it will change the plan.',
			],
			aside: {
				title: 'Signs it may be a neuroma',
				items: [
					'Burning or shooting pain in the ball of the foot',
					'A feeling of standing on a marble or stone',
					'Tingling or numbness in two neighbouring toes',
					'Pain that builds with activity',
					'Relief when you rest or take your shoes off',
				],
			},
		},
		{
			type: 'cards',
			id: 'mortons-neuroma-treatment-options',
			tone: 'soft',
			eyebrow: 'Treatment options',
			h2: 'Treatment for Morton’s neuroma: what can help',
			intro: 'Treatment for Morton’s neuroma starts with avoiding aggravating activity and changing footwear, Mayo Clinic says, and your podiatrist chooses from these options after your assessment.',
			cards: [
				{ icon: 'shoe', title: 'Wider footwear', text: 'Shoes with a wide toe box and a low heel stop the toes squeezing the nerve.' },
				{ icon: 'insole', title: 'Padding and inserts', text: 'A padded insert cushions and supports the forefoot, easing pressure on the nerve.' },
				{ icon: 'ruler', title: 'Orthotics', text: 'Custom orthotics can shift load away from the sore space for longer-term care.', href: '/custom-orthotics' },
				{ icon: 'sport', title: 'Activity changes', text: 'Cutting back running, jumping and dancing for a few weeks lets the nerve settle.' },
				{ icon: 'bandage', title: 'Injection referral', text: 'A guided corticosteroid injection is a GP or specialist decision, and you are referred when it is suitable.' },
				{ icon: 'doctor', title: 'Surgery referral', text: 'Mayo Clinic says surgery is for when other treatments fail, and it can leave permanent numbness in the toes.' },
			],
		},
		{
			type: 'steps',
			id: 'mortons-neuroma-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Morton’s neuroma treatment, step by step',
			intro: 'Morton’s neuroma treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, shoes and activity are recorded, then the forefoot is examined, including pressing between the toes to find the sore space.' },
				{ icon: 'search', title: 'Diagnosis', text: 'A neuroma is separated from other forefoot problems, with referral for ultrasound or MRI when the picture is unclear.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'First-line care is wider footwear, padding or orthotics and activity changes, with referral for injection if needed.' },
				{ icon: 'check', title: 'Review', text: 'Pain and numbness are rechecked. If Morton’s neuroma treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'compare',
			id: 'mortons-neuroma-vs-metatarsalgia',
			eyebrow: 'Nerve or load?',
			h2: 'Morton’s neuroma or metatarsalgia: how do they differ?',
			intro: 'Morton’s neuroma is a nerve problem and metatarsalgia is general overload, and both cause pain in the ball of the foot, so only an examination can tell them apart.',
			left: { title: 'Morton’s neuroma', tag: 'Irritated nerve' },
			right: { title: 'Metatarsalgia', tag: 'Overloaded forefoot' },
			rows: [
				{ label: 'What it is', left: 'A thickened nerve between two toes', right: 'Pain and inflammation under the metatarsal heads' },
				{ label: 'Feels like', left: 'Burning, shooting, a stone or marble', right: 'Aching, sharp or burning, like a pebble' },
				{ label: 'Toes', left: 'Numbness or tingling in two toes', right: 'Sometimes tingling' },
				{ label: 'Typical spot', left: 'Between the third and fourth toes', right: 'Under one or more metatarsal heads' },
				{ label: 'Relief', left: 'Rest or taking shoes off', right: 'Rest and softer, roomier shoes' },
				{ label: 'Imaging', left: 'Ultrasound or MRI when needed', right: 'X-ray to rule out a fracture' },
			],
			note: 'General information only. Mayo Clinic and Cleveland Clinic describe the nerve pattern above, and NHS lists a neuroma among several causes of ball of foot pain, so your examination decides.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist about Morton’s neuroma?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Forefoot pain has lasted two weeks or more',
				'Burning pain between the toes is getting worse',
				'Tingling or numbness in two toes',
				'It feels like a stone under the ball of the foot',
				'Wider shoes have not settled it',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'panels',
			id: 'when-mortons-neuroma-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When Morton’s neuroma treatment is not the next step',
			intro: 'It is not the next step when the pain follows an injury, or you cannot walk. Numbness that spreads, or pain with fever or redness, needs a medical assessment first.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'Burning pain sits in the ball of the foot',
					'Two neighbouring toes tingle or feel numb',
					'Narrow shoes bring the pain on',
					'Pain has not eased after two weeks of self-care',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'You cannot put weight on the foot',
					'The foot is hot, red and swollen',
					'Pain began after a fall or a snap',
					'Numbness is spreading beyond the toes',
				],
			},
			strip: [
				{ value: 'Footwear first', label: 'before anything invasive' },
				{ value: 'Imaging when needed', label: 'ultrasound or MRI' },
				{ value: 'Review point', label: 'if care is not working' },
			],
			link: { label: 'Read about ball of foot pain', href: '/ball-of-foot-pain-treatment' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'mortons-neuroma-facts',
			eyebrow: 'Good to know',
			h2: 'Morton’s neuroma facts worth knowing before you book',
			intro: 'Morton’s neuroma facts worth knowing before you book show what to expect from care, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'foot', visual: 'range', range: { from: 0, to: 30, max: 100, unit: '%' }, value: 'About 30%', label: 'May not respond', text: 'A 2023 review says about 30% of people may not respond to conservative treatment, so review points matter.' },
				{ icon: 'scan', visual: 'check', value: 'Ultrasound or MRI', label: 'Imaging', text: 'A 2015 meta-analysis compared ultrasound with MRI for diagnosis, and imaging is used when an examination is unclear.' },
				{ icon: 'shield', visual: 'steps', value: '82 patients', label: 'Trial', text: 'In a 2005 trial, 82% had full or partial relief at 12 months after injection, against 63% with footwear changes alone.' },
			],
		},
		{
			type: 'funding',
			id: 'mortons-neuroma-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Morton’s neuroma treatment cost and rebates',
			intro: 'What you pay depends on the visits and any devices your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'Rebates need a GP chronic condition management plan covering up to 5 allied health visits a year. The rebate is for the consultation, not for orthotics.' },
				{ icon: 'shield', title: 'Private health', text: 'Check if your extras policy includes podiatry and orthotics and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether forefoot care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for forefoot nerve pain at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the forefoot, the whole foot and how you load it, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about Morton’s neuroma and its treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'forefoot', title: 'Ball of foot pain treatment', text: 'A neuroma is one cause of forefoot pain, and this page sorts the others.', href: '/ball-of-foot-pain-treatment' },
				{ icon: 'insole', title: 'Custom orthotics', text: 'Devices made to offload the forefoot when load is behind the pain.', href: '/custom-orthotics' },
				{ icon: 'foot', title: 'Foot pain treatment', text: 'Pain somewhere else in the foot? Start with the area that hurts.', href: '/foot-pain-treatment' },
			],
		},
	],
};

export default page;
