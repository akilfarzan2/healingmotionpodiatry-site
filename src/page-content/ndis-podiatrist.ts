/**
 * /ndis-podiatrist: section copy and layout order (funding page, cluster A2). Front matter lives in
 * src/content/page/ndis-podiatrist.mdx. {{keys}} are filled from facts.json ({{ndis}} is a practitioner-confirm wording).
 * Price figures appear because this is a funding page: one labelled general guide (the NDIS price limit as reported by
 * Podiatry Australia), the guide-only line sits in the hero note (first 100 words) and again in the funding note.
 * Angle: the SERP is provider pages and directories, so this page answers the participant's real questions: can I use my
 * plan, how it is managed, what the price limit is, what to ask first. It does not claim NDIS registration (unconfirmed).
 * PRACTITIONER TO CONFIRM before launch: NDIS registration status and which plan management types are accepted.
 * Evidence, read November 2026: Podiatry Australia NDIS advocacy page (8 to 12 hourly sessions a year, 2026-2027 hourly rate
 * $188.99, 2,671 podiatrists deliver NDIS supports, reforms passed 19 August 2026), NDIS website pages on managing your
 * plan and reasonable and necessary supports, healthdirect (no referral needed), MBS item 10962.
 * Sources are named in plain text, never linked.
 * Layout: hero, funding, steps, compare, panels, facts, profile, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/ndis-podiatrist-craigieburn.webp',
			artAlt: "NDIS podiatrist in Craigieburn: podiatrist treating a patient's foot in the clinic",
			chips: [
				{ icon: 'people', text: 'NDIS podiatry funding explained' },
				{ icon: 'clock', text: 'Open Monday to Saturday, 9 to 5' },
				{ icon: 'pin', text: '70 Central Park Avenue, Craigieburn' },
			],
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
			note: 'Price figures on this page are general guides only. Your fee is confirmed when you book.',
		},
		{
			type: 'funding',
			id: 'ndis-podiatry-funding',
			eyebrow: 'How NDIS funds podiatry',
			h2: 'How does NDIS pay for a podiatrist?',
			intro: 'NDIS pays for a podiatrist from your own plan funding, when the support is reasonable and necessary for your disability, and these are the three things to check first.',
			cols: [
				{ icon: 'clipboard', title: 'Your plan', text: 'Look for funding that covers podiatry or therapy supports, and ask your planner if it is not clear. The NDIS decides what is reasonable and necessary.' },
				{ icon: 'card', title: 'How it is managed', text: 'Your plan may be managed by the NDIA, a plan manager or yourself. That decides which providers you can use and how invoices are paid.' },
				{ icon: 'people', title: 'The provider', text: 'NDIS-friendly service: we confirm whether we can bill your plan before your first visit, so there is no surprise.' },
			],
			guides: {
				title: 'General price guides',
				items: [
					{ value: '$188.99', label: 'Hourly price limit', text: 'The NDIS podiatry hourly rate for 2026 to 2027, as reported by Podiatry Australia. It is a limit, not a fee list.', range: { from: 0, to: 189, max: 250 } },
					{ value: '8 to 12', label: 'Sessions a year', text: 'Podiatry Australia says plans commonly include 8 to 12 hourly podiatry sessions a year, depending on need.', range: { from: 8, to: 12, max: 24 } },
				],
			},
			note: 'General guides only, not a quote. Fees are confirmed when you book. Sources, read November 2026: Podiatry Australia, NDIS website, Medicare Benefits Schedule.',
		},
		{
			type: 'compare',
			id: 'ndis-vs-medicare-podiatry',
			eyebrow: 'Which funding?',
			h2: 'NDIS or Medicare for podiatry: which one applies?',
			intro: 'NDIS and Medicare are separate funding sources with different rules, and this table shows how they differ and why you cannot use both for one service.',
			left: { title: 'NDIS', tag: 'Disability funding' },
			right: { title: 'Medicare', tag: 'GP care plan' },
			rows: [
				{ label: 'Who it is for', left: 'NDIS participants with a plan', right: 'People with a chronic condition and a GP plan' },
				{ label: 'Where funding sits', left: 'In your NDIS plan', right: 'On your Medicare card, up to 5 visits a year' },
				{ label: 'What you need', left: 'Plan funding for podiatry', right: 'A GP chronic condition management plan' },
				{ label: 'Pays for', left: 'Time with the podiatrist, within price limits', right: 'A set rebate per consultation' },
				{ label: 'Devices', left: 'May be funded under other support lines', right: 'Not covered, only the consultation' },
				{ label: 'Referral', left: 'Not needed to book', right: 'GP plan needed to claim' },
			],
			note: 'General information only. Healthdirect says no referral is needed to see a podiatrist. The MBS rebate applies to consultations under a GP chronic condition management plan, item 10962.',
		},
		{
			type: 'steps',
			id: 'using-ndis-for-podiatry',
			eyebrow: 'How to start',
			h2: 'Using your NDIS plan for podiatry, step by step',
			intro: 'Using your NDIS plan for podiatry takes four steps, from your plan to your first visit, and we can help with each one. This is how to start.',
			steps: [
				{ icon: 'clipboard', title: 'Check your plan', text: 'Find the support category that covers therapy, and note how many hours or dollars are available.' },
				{ icon: 'people', title: 'Confirm management', text: 'Tell us whether your plan is NDIA, plan or self managed, so we can confirm how to bill.' },
				{ icon: 'calendar', title: 'Book your visit', text: 'Book online or call. Your fee and how it will be invoiced are confirmed before your first appointment.' },
				{ icon: 'check', title: 'Review and report', text: 'Your podiatrist can write a short report on your foot health to support your next plan review.' },
			],
		},
		{
			type: 'panels',
			id: 'what-ndis-podiatry-covers',
			eyebrow: 'Honest advice',
			h2: 'What NDIS podiatry can and cannot do for you',
			intro: 'NDIS podiatry supports your mobility and foot health when a disability affects your feet or legs, and it is not a way to fund care that has nothing to do with your disability. Check your plan funding first.',
			yes: {
				title: 'Podiatry can help with',
				items: [
					'Nail and skin care you cannot do yourself',
					'Foot pain and changes in foot posture',
					'Reducing the risk of falls and wounds',
					'Advice on footwear and orthotics',
				],
			},
			no: {
				title: 'Check with your planner first when',
				items: [
					'Your plan has no therapy or podiatry funding',
					'The care is not linked to your disability',
					'You want a device that needs a quote',
					'Your plan is NDIA managed and we are not registered',
				],
			},
			strip: [
				{ value: 'Plan checked first', label: 'before your visit' },
				{ value: 'Fee confirmed', label: 'when you book' },
				{ value: 'Report on request', label: 'for plan reviews' },
			],
			link: { label: 'Read about bulk billing and Medicare', href: '/bulk-billing-podiatrist' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'ndis-podiatry-facts',
			eyebrow: 'Good to know',
			h2: 'NDIS podiatry facts worth knowing before you book',
			intro: 'NDIS podiatry facts worth knowing before you book show how podiatry sits within the NDIS, and your own plan decides what you can use. These facts help you ask the right questions.',
			tiles: [
				{ icon: 'people', visual: 'range', range: { from: 0, to: 42, max: 100, unit: '%' }, value: 'About 42%', label: 'Of podiatrists', text: 'Podiatry Australia says 2,671 of over 6,000 podiatrists in Australia deliver NDIS therapy supports.' },
				{ icon: 'calendar', visual: 'steps', value: '8 to 12', label: 'Sessions a year', text: 'Podiatry Australia says plans commonly include 8 to 12 hourly podiatry supports a year, depending on need.' },
				{ icon: 'shield', visual: 'check', value: 'Reforms in stages', label: 'NDIS changes', text: 'A law passed on 19 August 2026 changes eligibility and planning in stages, so check your own plan at each review.' },
			],
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each visit looks at your feet, how you walk and what your plan allows, so care is recommended only when it fits your needs.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about NDIS podiatry, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related funding and services',
			cards: [
				{ icon: 'card', title: 'Bulk billing podiatrist', text: 'How Medicare rebates work with a GP chronic condition management plan.', href: '/bulk-billing-podiatrist' },
				{ icon: 'scissors', title: 'Toenail cutting', text: 'Routine nail care when you cannot reach or cut your own nails.', href: '/toenail-cutting' },
				{ icon: 'drop', title: 'Diabetic foot check', text: 'A yearly check of feeling, circulation and skin for people with diabetes.', href: '/diabetic-foot-check' },
			],
		},
	],
};

export default page;
