/**
 * /toenail-injury: section copy and layout order (condition page, cluster E). Front matter lives in
 * src/content/page/toenail-injury.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: thin evidence base, so the page is cautious: triage first (broken toe, deep wound, infection go to a doctor), then protection and nail care. No claims about regrowth timing beyond general statements; no price figures.
 * PRACTITIONER TO CONFIRM before launch: whether subungual haematoma drainage is offered; dressing and nail trimming services.
 * Evidence, read November 2026: NHS broken toe page, MedlinePlus nail injuries page, a 1991 trephination study of 48 patients, MBS item 10962. Evidence is thinner than for other pages.
 * Sources are named in plain text, never linked.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/toenail-injury-craigieburn.webp',
			artAlt: "Toenail injury care in Craigieburn: red, bruised big toe with an injured nail",
			chips: [
				{ icon: 'toenail', text: 'Bruised, cracked and torn nails' },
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
			id: 'what-is-a-toenail-injury',
			eyebrow: 'What it is',
			h2: 'What is a toenail injury?',
			paragraphs: [
				'A toenail injury is damage to the nail plate or the nail bed beneath it, from a sudden knock, a dropped object, a crush, stubbing the toe or repeated pressure in tight shoes. Blood may collect under the nail, the nail may crack, lift or tear, or it may come away altogether.',
				'MedlinePlus says more serious nail injuries need urgent care, where bleeding is stopped, the wound cleaned and the nail sometimes numbed and treated. Minor injuries often settle with protection and time, and a podiatrist can check the toe, protect the nail and advise on healing.',
				'A podiatrist examines the nail, nail bed and toe, reviews your shoes, and refers for imaging or medical care when the problem needs it.',
			],
			aside: {
				title: 'Signs of a toenail injury',
				items: [
					'A purple or black patch under the nail',
					'A cracked or split nail',
					'A nail lifting from the bed',
					'Pain pressing on the nail',
					'Blood or fluid around the nail',
				],
			},
		},
		{
			type: 'cards',
			id: 'toenail-injury-options',
			tone: 'soft',
			eyebrow: 'What can help',
			h2: 'How is an injured toenail treated?',
			intro: 'Toenail injury treatment starts with checking for a broken toe or deep wound, then protecting the nail and skin while it heals, and your podiatrist matches the care to how badly the nail is hurt.',
			cards: [
				{ icon: 'search', title: 'Injury check', text: 'The toe is examined for a break, a deep cut or a nail bed injury, with referral if needed.' },
				{ icon: 'drop', title: 'Bruise under the nail', text: 'A larger bruise may need pressure relieved, which MedlinePlus says is done by a small hole in the nail.' },
				{ icon: 'scissors', title: 'Nail care', text: 'A lifted, jagged or loose nail edge is trimmed so it does not catch.', href: '/toenail-cutting' },
				{ icon: 'heart', title: 'Protection and dressing', text: 'The area is cleaned and covered, with advice on dressings and padding.' },
				{ icon: 'shoe', title: 'Footwear advice', text: 'Roomy shoes stop the toe being pressed while it recovers.' },
				{ icon: 'cross', title: 'Medical referral', text: 'Fractures, deep wounds and infection are referred to a doctor or urgent care.' },
			],
		},
		{
			type: 'compare',
			id: 'bruised-nail-or-broken-toe',
			eyebrow: 'How serious?',
			h2: 'Bruised toenail or broken toe: how serious is it?',
			intro: 'Most toenail injuries are minor, and this table shows the signs that mean a broken toe or a deeper wound, which need a doctor or urgent care before a podiatrist.',
			left: { title: 'Minor nail injury', tag: 'Podiatry care' },
			right: { title: 'Possible serious injury', tag: 'Doctor or urgent care' },
			rows: [
				{ label: 'Pain', left: 'Sore but manageable', right: 'Severe toe pain' },
				{ label: 'Shape', left: 'The toe looks normal', right: 'The toe points at an odd angle' },
				{ label: 'Skin', left: 'Intact, or a small graze', right: 'A bad cut or exposed bone' },
				{ label: 'Feeling', left: 'Normal', right: 'Numbness or tingling' },
				{ label: 'Nail', left: 'Bruised, cracked or lifting', right: 'Most of the nail torn off with bleeding' },
				{ label: 'Where to go', left: 'Book a podiatrist', right: 'Doctor, urgent care or emergency' },
			],
			note: 'General information only. NHS says to go to the emergency department if you think you have broken your big toe, it is pointing at an odd angle, bone is sticking out, or it is numb or tingling.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for a toenail injury?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'A nail is bruised, cracked or lifting',
				'A nail is catching on socks or shoes',
				'The toe is sore days after the injury',
				'A nail has fallen off and you want it checked',
				'You have diabetes or poor circulation',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'toenail-injury-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Toenail injury treatment, step by step',
			intro: 'Toenail injury treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, how it happened and your shoes are recorded, then the nail, nail bed, toe and surrounding skin are examined.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The injury is assessed for a break, a nail bed injury or infection, with referral to a doctor or for imaging when needed.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include cleaning, trimming the damaged nail, dressing and padding, and footwear advice, matched to how bad the injury is.' },
				{ icon: 'check', title: 'Review', text: 'Healing is rechecked, including signs of infection. If toenail injury treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-toenail-injury-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When toenail injury treatment is not the next step',
			intro: 'It is not the next step when the toe may be broken, has a bad cut, is numb or tingling, or points at an odd angle. NHS says those signs need urgent care.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'A nail is bruised, cracked or lifting',
					'A nail edge is catching or sore',
					'A nail has come off and you want it checked',
					'You want protection and healing advice',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'The toe may be broken or looks out of shape',
					'There is a bad cut or heavy bleeding',
					'The toe is numb or tingling',
					'There is pus, fever or spreading redness',
				],
			},
			strip: [
				{ value: 'No referral needed', label: 'to book a podiatrist' },
				{ value: 'Injury checked first', label: 'before nail care' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about toenail cutting', href: '/toenail-cutting' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'toenail-injury-facts',
			eyebrow: 'Good to know',
			h2: 'Toenail injury facts worth knowing before you book',
			intro: 'Toenail injury facts worth knowing before you book show when a toenail injury needs urgent care and what care involves, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'cross', visual: 'check', value: 'Urgent care', label: 'Odd angle or numb', text: 'NHS says to go to the emergency department if the toe points at an odd angle, bone shows, or it feels numb.' },
				{ icon: 'drop', visual: 'steps', value: 'Drained bruise', label: 'Large bruise', text: 'MedlinePlus says a larger bruise under the nail may be drained by a small hole to relieve pressure.' },
				{ icon: 'people', visual: 'check', value: '48 patients', label: 'Trephination study', text: 'A 1991 study of 48 patients found nail trephination relieved pain from simple bruises under the nail.' },
			],
		},
		{
			type: 'funding',
			id: 'toenail-injury-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Toenail injury treatment cost and rebates',
			intro: 'The cost of nail injury care depends on the visits and any dressings your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for dressings.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and dressings, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether nail injury care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for toenail injuries at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the nail and toe, the whole foot and how you move, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about toenail injuries and their treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'scissors', title: 'Toenail cutting', text: 'Safe, routine nail care for thick, hard or hard-to-reach nails.', href: '/toenail-cutting' },
				{ icon: 'toenail', title: 'Ingrown toenail treatment', text: 'When a nail digs in, the options are explained here.', href: '/ingrown-toenail-treatment' },
				{ icon: 'search', title: 'Dark line on toenail', text: 'A new dark line or spot under a nail and when it needs a doctor.', href: '/dark-line-on-toenail' },
			],
		},
	],
};

export default page;
