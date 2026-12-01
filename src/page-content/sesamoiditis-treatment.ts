/**
 * /sesamoiditis-treatment: section copy and layout order (condition page, cluster C). Front matter lives in
 * src/content/page/sesamoiditis-treatment.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: two small bones under the big toe joint, usually overloaded; care is offloading, and a fracture is the thing to rule out.
 * Evidence, read November 2026: Cleveland Clinic sesamoiditis page (two bones in the tendons, common cause of ball of foot
 * pain, runners, dancers, high heels, bunions, gradual onset), NHS Lanarkshire podiatry sesamoiditis page (young active
 * people, no quick fix, medial sesamoid more often, contributing factors), OrthoInfo sesamoiditis page (X-ray, bipartite
 * sesamoid, nonsurgical care, several months for a fracture), MBS item 10962. Sources are named in plain text, never linked.
 * Layout: hero, prose, compare, band, cards, steps, panels, facts, funding, profile, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/sesamoiditis-treatment-craigieburn.webp',
			artAlt: "Sesamoiditis treatment in Craigieburn: foot in a protective shoe for pain under the big toe joint",
			chips: [
				{ icon: 'forefoot', text: 'Big toe joint pressure offloaded' },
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
			id: 'what-is-sesamoiditis',
			eyebrow: 'What it is',
			h2: 'What is sesamoiditis?',
			paragraphs: [
				'Sesamoiditis means one or both of the two tiny sesamoid bones under your big toe joint are irritated and inflamed along with their tendons, and Cleveland Clinic calls it a common cause of pain in the ball of the foot. The bones sit inside the tendons and absorb shock each time you push off.',
				'It usually builds slowly from repeated strain. Runners, ballet dancers and people who wear high heels often get it, and NHS Lanarkshire says young active people are most commonly affected and that the inner sesamoid is usually the one that hurts. High arches and bunions add load to the area.',
				'A podiatrist for sesamoid pain examines the joint, reviews your shoes and activity, and refers for X-ray when it will change the plan.',
			],
			aside: {
				title: 'Signs it may be sesamoiditis',
				items: [
					'A dull ache under the big toe joint',
					'Pain that builds with standing or pushing off',
					'Tenderness when you press the spot',
					'Swelling under the big toe joint',
					'Pain that eases when you rest',
				],
			},
		},
		{
			type: 'compare',
			id: 'sesamoiditis-vs-sesamoid-fracture',
			eyebrow: 'Sore or broken?',
			h2: 'Sesamoiditis or a sesamoid fracture: what is the difference?',
			intro: 'Sesamoiditis is an irritated bone and tendon, while a sesamoid fracture is a cracked bone, and a fracture needs different care. This table shows how they usually differ, and why an X-ray is sometimes needed.',
			left: { title: 'Sesamoiditis', tag: 'Irritated bone and tendon' },
			right: { title: 'Sesamoid fracture', tag: 'A cracked bone' },
			rows: [
				{ label: 'How it starts', left: 'Gradually, from repeated strain', right: 'Suddenly, often after bending the toe backward' },
				{ label: 'Pain', left: 'Dull ache that builds over time', right: 'Immediate pain after the injury' },
				{ label: 'Swelling', left: 'Local swelling and tenderness', right: 'Possible swelling and bruising' },
				{ label: 'Big toe movement', left: 'Can be sore to bend', right: 'May be hard to bend and straighten' },
				{ label: 'X-ray', left: 'Normal, or used to rule out a break', right: 'Jagged edges show a fracture' },
				{ label: 'Recovery', left: 'Settles as load is reduced', right: 'May take several months' },
			],
			note: 'General information only. OrthoInfo notes that some people have a sesamoid in two parts with smooth edges, which can look like a fracture, so your examination and imaging decide.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist about sesamoiditis?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Pain under the big toe joint for two weeks or more',
				'It hurts to push off, run or go up on your toes',
				'The spot is swollen or tender to touch',
				'You dance, run or wear heels often',
				'Rest and softer shoes have not settled it',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'cards',
			id: 'sesamoiditis-treatment-options',
			tone: 'soft',
			eyebrow: 'Treatment options',
			h2: 'Sesamoiditis treatment: what can help',
			intro: 'Sesamoiditis treatment aims to take pressure off the sesamoids so the bones and tendons can settle, and your podiatrist chooses from these options after your assessment.',
			cards: [
				{ icon: 'shoe', title: 'Footwear changes', text: 'Soft-soled, low-heeled shoes reduce the push on the big toe joint.' },
				{ icon: 'insole', title: 'Offloading pads', text: 'A dense foam pad under the sesamoids spreads the load away from the sore bone.' },
				{ icon: 'bandage', title: 'Taping', text: 'Taping holds the big toe slightly downward, so the joint is not bent backward.' },
				{ icon: 'sport', title: 'Activity changes', text: 'Cutting back running, jumping or dancing, then building up gradually, lets the area settle.' },
				{ icon: 'ruler', title: 'Orthotics', text: 'Custom orthotics can build the offloading into your shoes for longer-term care.', href: '/custom-orthotics' },
				{ icon: 'doctor', title: 'Referral on', text: 'Imaging, injections and surgery are GP or specialist decisions, so you are referred on when needed.' },
			],
		},
		{
			type: 'steps',
			id: 'sesamoiditis-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Sesamoiditis treatment, step by step',
			intro: 'Sesamoiditis treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, shoes and activity are recorded, then the big toe joint is examined for the exact spot that is tender.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The sore structure is identified, with referral for X-ray when a fracture, gout or arthritis could be the cause.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Offloading, footwear advice, taping or orthotics are chosen to suit the cause, with a safe way back to activity.' },
				{ icon: 'check', title: 'Review', text: 'Pain and walking are rechecked. If sesamoiditis treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-sesamoiditis-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When sesamoiditis treatment is not the next step',
			intro: 'It is not the next step after a sudden injury or when you cannot put weight on the forefoot. A suspected fracture, gout flare or infection needs a medical assessment first.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'Big toe joint pain has built up over weeks',
					'Pain is under the joint and worse pushing off',
					'It eases with rest and returns with activity',
					'You run, dance or wear heels regularly',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'Pain began suddenly after the toe bent backward',
					'You cannot put weight on the forefoot',
					'The joint is hot, red and swollen, or you feel feverish',
					'You have diabetes and a new foot wound or pain',
				],
			},
			strip: [
				{ value: 'Offloading first', label: 'to settle the bones' },
				{ value: 'X-ray when it helps', label: 'to rule out a break' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about ball of foot pain', href: '/ball-of-foot-pain-treatment' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'sesamoiditis-facts',
			eyebrow: 'Good to know',
			h2: 'Sesamoiditis facts worth knowing before you book',
			intro: 'Sesamoiditis facts worth knowing before you book explain why the care is about load and patience, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'bone', value: '2 bones', label: 'The sesamoids', text: 'Two tiny bones sit in the tendon under the big toe joint, and the inner one more often causes pain.' },
				{ icon: 'clock', visual: 'steps', value: 'No quick fix', label: 'Recovery', text: 'NHS Lanarkshire says symptoms will not improve overnight, so care is about steady load changes.' },
				{ icon: 'scan', visual: 'check', value: 'X-ray', label: 'Rules out a break', text: 'OrthoInfo says X-rays of the forefoot help tell sesamoiditis from a fracture or a two-part sesamoid.' },
			],
		},
		{
			type: 'funding',
			id: 'sesamoiditis-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Sesamoiditis treatment cost and rebates',
			intro: 'The cost of sesamoiditis care depends on the visits and any devices your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for orthotics.' },
				{ icon: 'shield', title: 'Private health', text: 'See whether your extras policy covers podiatry and orthotics, and how much of the yearly limit remains. Funds differ on cover and caps.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask if big toe joint care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for sesamoid and big toe joint pain at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the joint, the foot and how you load it, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about sesamoiditis and its treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'forefoot', title: 'Ball of foot pain treatment', text: 'Sesamoid pain is one cause of forefoot pain, and this page sorts the others.', href: '/ball-of-foot-pain-treatment' },
				{ icon: 'insole', title: 'Custom orthotics', text: 'Devices made to offload the big toe joint when load is behind the pain.', href: '/custom-orthotics' },
				{ icon: 'foot', title: 'Foot pain treatment', text: 'Pain somewhere else in the foot? Start with the area that hurts.', href: '/foot-pain-treatment' },
			],
		},
	],
};

export default page;
