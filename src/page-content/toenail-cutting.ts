/**
 * /toenail-cutting: section copy and layout order (service page, cluster A2). Front matter lives in
 * src/content/page/toenail-cutting.mdx. {{keys}} are filled from facts.json. No price figures on this page (price rule);
 * the fee is confirmed at booking.
 * Angle: a routine, repeat service, so the page speaks to the people who book it (seniors, diabetes, thick or hard nails,
 * people who cannot reach their feet) and says plainly when nail care needs more than a trim (infection, discolouration).
 * PRACTITIONER TO CONFIRM before launch: the fee, visit length, and whether home visits are offered (none claimed here).
 * Evidence, read November 2026: healthdirect ingrown toenails page (causes, how to trim, regular care with diabetes),
 * healthdirect foot care page, a 2004 community study of 784 adults aged 65 and over (toenail disorders 74.9%), a 2019 review
 * of ingrown toenails (poor cutting technique a risk factor), MBS item 10962. Sources are named in plain text, never linked.
 * Layout: hero, cards, steps, band, compare, facts, panels, funding, profile, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/toenail-cutting-craigieburn.webp',
			artAlt: "Toenail cutting in Craigieburn: hands trimming a toenail with clippers",
			chips: [
				{ icon: 'toenail', text: 'Thick, hard and ingrown nails' },
				{ icon: 'clock', text: 'Open Monday to Saturday, 9 to 5' },
				{ icon: 'pin', text: '70 Central Park Avenue, Craigieburn' },
			],
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'cards',
			id: 'who-toenail-cutting-helps',
			tone: 'soft',
			eyebrow: 'Who it helps',
			h2: 'Who books toenail cutting with a podiatrist?',
			intro: 'Anyone can book toenail cutting with a podiatrist, and most people come because cutting their own nails has become hard or risky, so these are the people a podiatrist sees most for nail care.',
			cards: [
				{ icon: 'people', title: 'Older adults', text: 'Reaching, seeing and holding clippers get harder, and nails thicken with age.' },
				{ icon: 'drop', title: 'People with diabetes', text: 'Healthdirect advises regular care from a health professional when feeling or circulation is affected.', href: '/diabetic-foot-check' },
				{ icon: 'toenail', title: 'Thick or hard nails', text: 'Nails that clippers cannot cut, or that look yellow, crumbly or changed in colour.' },
				{ icon: 'scissors', title: 'Curved or ingrown nails', text: 'Nails that curl or dig in need careful shaping, and sometimes more care.', href: '/ingrown-toenail-treatment' },
				{ icon: 'heart', title: 'Limited mobility', text: 'People with stiff hips, poor vision or tremor, or who cannot bend to reach their feet.' },
				{ icon: 'foot', title: 'Anyone with sore nails', text: 'A nail that hurts, catches on socks or presses on the next toe is worth a visit.' },
			],
		},
		{
			type: 'steps',
			id: 'toenail-cutting-appointment-step-by-step',
			eyebrow: 'The visit',
			h2: 'What happens at a toenail cutting appointment',
			intro: 'A toenail cutting appointment follows four steps: check, trim, advice and next visit, and your podiatrist tells you what they see as they go.',
			steps: [
				{ icon: 'clipboard', title: 'Check', text: 'Your feet, nails, skin and any health conditions are reviewed, including feeling and circulation where it matters.' },
				{ icon: 'scissors', title: 'Trim', text: 'The nails are cut and shaped safely, and thick or hard nails are reduced without damaging the nail bed.' },
				{ icon: 'search', title: 'Advice', text: 'Corns, calluses, ingrown edges and shoe fit are checked, with simple home care steps you can use.' },
				{ icon: 'calendar', title: 'Next visit', text: 'A sensible gap before your next visit is suggested, so nails are cared for before they cause trouble.' },
			],
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist for toenail cutting?',
			text: 'Book a visit if any of these sound familiar.',
			items: [
				'You cannot reach or see your toenails',
				'Your nails are too thick or hard to cut',
				'A nail digs into the skin or catches',
				'You have diabetes or poor circulation',
				'A nail looks different in colour or shape',
			],
			cta: { label: 'Book a visit', kind: 'book' },
		},
		{
			type: 'compare',
			id: 'cutting-at-home-vs-podiatrist',
			eyebrow: 'Home or clinic?',
			h2: 'Cutting toenails at home or with a podiatrist?',
			intro: 'Cutting toenails at home is fine for healthy, easy nails, and this table shows when a podiatrist is the safer choice.',
			left: { title: 'At home', tag: 'Healthy, easy nails' },
			right: { title: 'With a podiatrist', tag: 'Safer when nails are difficult' },
			rows: [
				{ label: 'Nail type', left: 'Thin and straight', right: 'Thick, hard, curved or crumbly' },
				{ label: 'Technique', left: 'Straight across, corners left square', right: 'Shaped to suit the nail and skin' },
				{ label: 'Reach and sight', left: 'You can see and reach your feet', right: 'You cannot, or your hands shake' },
				{ label: 'Health', left: 'No diabetes or circulation problems', right: 'Diabetes, poor circulation or numb feet' },
				{ label: 'Problems found', left: 'Only if you spot them', right: 'Corns, ingrown edges and skin changes checked' },
				{ label: 'Risk', left: 'Cutting too short can cause ingrown nails', right: 'Lower risk of cuts and infection' },
			],
			note: 'General information only. Healthdirect advises cutting straight across without rounding the corners, and lists cutting nails too short or not straight across as a cause of ingrown toenails.',
		},
		{
			type: 'facts',
			id: 'toenail-cutting-facts',
			eyebrow: 'Good to know',
			h2: 'Toenail facts worth knowing before you book',
			intro: 'Toenail facts worth knowing before you book show why nail care is a common reason to see a podiatrist, and your own plan depends on your visit.',
			tiles: [
				{ icon: 'people', visual: 'range', range: { from: 0, to: 75, max: 100, unit: '%' }, value: '74.9%', label: 'Of adults 65 plus', text: 'In a study of 784 older adults, toenail disorders were the most common foot condition, found in 74.9%.' },
				{ icon: 'scissors', visual: 'check', value: 'Straight across', label: 'Home cutting', text: 'Healthdirect says to cut straight across, not taper or round the corners, and not to cut toenails too short.' },
				{ icon: 'drop', visual: 'steps', value: 'Regular care', label: 'With diabetes', text: 'Healthdirect says people with diabetes or ongoing foot problems should see a health professional regularly.' },
			],
		},
		{
			type: 'panels',
			id: 'when-toenail-cutting-is-not-enough',
			eyebrow: 'Honest advice',
			h2: 'When toenail cutting is not enough',
			intro: 'Some nail problems need more than a trim. An infected nail, a nail that has lifted or turned dark, or a wound needs treatment or a medical check, and your podiatrist can tell which.',
			yes: {
				title: 'Book toenail cutting when',
				items: [
					'Nails are thick, hard or hard to reach',
					'You want safe, routine nail care',
					'Nails catch on socks or press on a toe',
					'You want your feet checked as well',
				],
			},
			no: {
				title: 'Ask for a treatment visit when',
				items: [
					'A nail edge is red, swollen or has pus',
					'A dark line or spot has appeared under a nail',
					'Nails are crumbly, yellow and thickening fast',
					'You have diabetes and any wound or numb patch',
				],
			},
			strip: [
				{ value: 'Safe trimming', label: 'without cutting the skin' },
				{ value: 'Feet checked', label: 'skin, corns and nails' },
				{ value: 'Next visit planned', label: 'before nails cause trouble' },
			],
			link: { label: 'Read about ingrown toenail treatment', href: '/ingrown-toenail-treatment' },
		},
		{
			type: 'funding',
			id: 'toenail-cutting-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Toenail cutting cost and rebates',
			intro: 'The cost of toenail cutting depends on the visit and the condition of your nails. Your fee is confirmed when you book, before the appointment, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. Routine nail care must suit your plan.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy includes podiatry, and how much of the annual limit is left. Funds differ on cover and caps.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether nail care fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for nail care at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each visit checks the nails, the skin and the whole foot, so problems are found early and advice fits your feet.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about toenail cutting and nail care, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'toenail', title: 'Ingrown toenail treatment', text: 'When a nail digs in and a trim is not enough, the options are explained here.', href: '/ingrown-toenail-treatment' },
				{ icon: 'drop', title: 'Diabetic foot check', text: 'A yearly check of feeling, circulation and skin for people with diabetes.', href: '/diabetic-foot-check' },
				{ icon: 'foot', title: 'Fungal nail treatment', text: 'Thick, yellow or crumbly nails, and what can be done about them.', href: '/fungal-nail-treatment' },
			],
		},
	],
};

export default page;
