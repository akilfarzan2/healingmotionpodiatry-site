/**
 * /bulk-billing-podiatrist: section copy and layout order (funding page, cluster A2). Front matter lives in
 * src/content/page/bulk-billing-podiatrist.mdx. {{keys}} are filled from facts.json ({{bulk_billing}} and {{medicare_rebate}}
 * are practitioner-confirm values; leftover TBC fails launch). Price figures appear because this is a funding page: the
 * Medicare rebate only, labelled a general guide, with the guide-only line in the hero note (first 100 words) and again
 * in the funding note. No clinic fees are quoted.
 * Angle: the searcher wants to know if it costs nothing, so the page defines bulk billing, shows the one route to a Medicare
 * rebate (a GP chronic condition management plan), and says what to ask a clinic before booking.
 * PRACTITIONER TO CONFIRM before launch: whether the clinic bulk bills, for whom, and any gap fee.
 * Evidence, read November 2026: Services Australia bulk billing page (definition, not all providers bulk bill, assignment),
 * MBS chronic condition management overview and item 10962, Services Australia GP chronic condition management plan page,
 * healthdirect (no referral needed), a 2009 study of podiatry under the Enhanced Primary Care item 10962.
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
			artSrc: '/images/hero/bulk-billing-podiatrist-craigieburn.webp',
			artAlt: "Bulk billing podiatrist in Craigieburn: podiatrist treating a patient's foot in the clinic",
			chips: [
				{ icon: 'card', text: 'Medicare podiatry rebates explained' },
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
			id: 'medicare-podiatry-rebates',
			eyebrow: 'How it works',
			h2: 'How does a bulk billing podiatrist work with Medicare?',
			intro: 'A bulk billing podiatrist accepts the Medicare rebate as full payment, and for podiatry the rebate also needs a GP care plan, so these are the three things to line up.',
			cols: [
				{ icon: 'doctor', title: 'A GP care plan', text: 'Your GP prepares a chronic condition management plan for a condition lasting six months or more, and refers you to podiatry.' },
				{ icon: 'card', title: 'Medicare rebate', text: 'Medicare rebates up to 5 allied health visits a year under the plan. The rebate covers the consultation, not devices such as orthotics.' },
				{ icon: 'people', title: 'The clinic’s billing', text: '{{bulk_billing}}. We confirm whether your visit is bulk billed or has a gap before you come in.' },
			],
			guides: {
				title: 'General price guides',
				items: [
					{ value: '{{medicare_rebate}}', label: 'Medicare rebate', text: 'The rebate per podiatry visit under a GP chronic condition management plan, as a general guide.', range: { from: 0, to: 63, max: 150 } },
					{ value: 'Up to 5', label: 'Visits a year', text: 'The plan covers up to 5 allied health visits in a calendar year, shared across allied health types.', range: { from: 0, to: 5, max: 10 } },
				],
			},
			note: 'General guides only, not a quote. Fees are confirmed when you book. Sources, read November 2026: Services Australia, Medicare Benefits Schedule item 10962.',
		},
		{
			type: 'compare',
			id: 'bulk-billed-vs-private-fee',
			eyebrow: 'Which one?',
			h2: 'Bulk billed visit or private fee: what is the difference?',
			intro: 'A bulk billed visit costs you nothing at the clinic, while a private fee is paid by you and claimed back, and this table shows how they compare and where private health fits in.',
			left: { title: 'Bulk billed', tag: 'Medicare as full payment' },
			right: { title: 'Private fee', tag: 'You pay, then claim' },
			rows: [
				{ label: 'You pay', left: 'Nothing for the visit', right: 'The clinic’s fee on the day' },
				{ label: 'Medicare', left: 'Rebate goes to the clinic', right: 'Rebate paid to you, with a GP plan' },
				{ label: 'GP plan needed', left: 'Yes, for the Medicare rebate', right: 'Not needed if you claim private health' },
				{ label: 'Private health', left: 'Not used for the same visit', right: 'May rebate part of the fee' },
				{ label: 'Devices', left: 'Not covered by Medicare', right: 'May be rebated by extras cover' },
				{ label: 'Availability', left: 'Only where the clinic chooses to', right: 'Every clinic offers it' },
			],
			note: 'General information only. Services Australia says you can be bulk billed only if you are enrolled in Medicare and your health professional chooses to bulk bill, and not all do.',
		},
		{
			type: 'steps',
			id: 'getting-a-medicare-podiatry-rebate',
			eyebrow: 'How to claim',
			h2: 'Getting a Medicare rebate for podiatry, step by step',
			intro: 'Getting a Medicare rebate for podiatry takes four steps, from your GP to your first visit, and we can help with each one.',
			steps: [
				{ icon: 'doctor', title: 'See your GP', text: 'Ask if you are eligible for a chronic condition management plan and whether podiatry should be on it.' },
				{ icon: 'clipboard', title: 'Get the referral', text: 'Your GP refers you for up to 5 allied health visits in the calendar year, and gives you the plan details.' },
				{ icon: 'calendar', title: 'Book and confirm', text: 'Book online or call, and we confirm whether your visit is bulk billed and what any gap would be.' },
				{ icon: 'check', title: 'Attend and assign', text: 'At the visit you assign your Medicare benefit, and your GP receives a short report of your podiatry care.' },
			],
		},
		{
			type: 'panels',
			id: 'who-gets-a-medicare-rebate-for-podiatry',
			eyebrow: 'Honest advice',
			h2: 'Who can get a Medicare rebate for podiatry?',
			intro: 'Medicare rebates podiatry for people whose GP has set up a care plan for a chronic condition, not for routine care alone, and without a plan private health or a private fee applies. Ask your GP about a plan first.',
			yes: {
				title: 'A rebate is likely when',
				items: [
					'A GP has prepared a chronic condition plan',
					'The plan refers you to podiatry',
					'You have visits left in the calendar year',
					'You bring the plan details to your visit',
				],
			},
			no: {
				title: 'Expect a private fee when',
				items: [
					'You have no GP care plan',
					'You have used all 5 allied health visits',
					'The visit is for a device, not a consultation',
					'You are claiming from private health instead',
				],
			},
			strip: [
				{ value: 'Plan checked first', label: 'before you book' },
				{ value: 'Fee confirmed', label: 'when you book' },
				{ value: 'No referral to book', label: 'only to claim' },
			],
			link: { label: 'Read about NDIS podiatry', href: '/ndis-podiatrist' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'medicare-podiatry-facts',
			eyebrow: 'Good to know',
			h2: 'Medicare podiatry facts worth knowing before you book',
			intro: 'Medicare podiatry facts worth knowing before you book explain how the rebate works, and your own eligibility depends on your GP and your plan.',
			tiles: [
				{ icon: 'card', visual: 'check', value: 'Full payment', label: 'Bulk billing', text: 'Services Australia says bulk billing means the provider accepts the Medicare benefit as full payment.' },
				{ icon: 'calendar', visual: 'steps', value: 'Up to 5', label: 'Visits a year', text: 'Medicare items for chronic condition management cover up to 5 allied health services a calendar year.' },
				{ icon: 'doctor', visual: 'range', range: { from: 0, to: 6, max: 12, unit: ' mo' }, value: '6 months', label: 'Condition length', text: 'A chronic condition is one that has lasted, or is likely to last, six months or longer.' },
			],
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Your fee and any rebate are explained before your first visit, so the cost of care is clear from the start.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about bulk billing and Medicare for podiatry, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related funding',
			h2: 'Related funding and services',
			cards: [
				{ icon: 'people', title: 'NDIS podiatrist', text: 'How NDIS plan funding can be used for podiatry, and what to ask first.', href: '/ndis-podiatrist' },
				{ icon: 'scissors', title: 'Toenail cutting', text: 'Routine nail care, with the funding options explained.', href: '/toenail-cutting' },
				{ icon: 'insole', title: 'Custom orthotics', text: 'Devices are not covered by the Medicare rebate, and this page explains the cost.', href: '/custom-orthotics' },
			],
		},
	],
};

export default page;
