/**
 * /about: the practitioner page (trust cluster H). Front matter in src/content/page/about.mdx.
 * Only facts from config.json are used (name, qualification, university, interests, host centre, hours).
 * PRACTITIONER TO CONFIRM: AHPRA number (add to config.json once checked on the register), years in practice,
 * kids age range, a better photo, anything about earlier roles. Nothing here is invented.
 * Layout: hero, profile, facts, cards, steps, band, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'The podiatrist',
			art: 'generic',
			artSrc: '/images/hero/about-craigieburn.webp',
			artAlt: "Podiatrist Craigieburn Husein Al Zurifi: podiatrist treating a patient's foot in the clinic",
			chips: [
				{ icon: 'doctor', text: 'Bachelor of Podiatry' },
				{ icon: 'clock', text: 'Open Monday to Saturday, 9 to 5' },
				{ icon: 'pin', text: '70 Central Park Avenue, Craigieburn' },
			],
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'profile',
			id: 'husein-al-zurifi',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist at Healing Motion Podiatry in Craigieburn, in Melbourne’s north, with a Bachelor of Podiatry from the University of South Australia. Visits cover foot and lower limb pain, sports injuries and ongoing conditions.',
			bullets: ['Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation', 'Chronic condition management and general foot care', 'Mobility and function'],
			cta: { label: 'Book with Husein', kind: 'book' },
			photo: { src: '/images/husein-al-zurifi.jpeg', alt: 'Husein Al Zurifi, podiatrist at Healing Motion Podiatry in Craigieburn' },
			hostNote: true,
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'at-a-glance',
			eyebrow: 'At a glance',
			h2: 'Podiatrist in Craigieburn: the short version',
			intro: 'These are the facts people ask about first, and each one can be checked on the contact page or the public AHPRA register.',
			tiles: [
				{ icon: 'doctor', visual: 'check', value: 'Podiatry degree', label: 'Qualification', text: 'Bachelor of Podiatry from the University of South Australia.' },
				{ icon: 'calendar', visual: 'steps', value: 'Six days', label: 'Opening days', text: 'Monday to Saturday, 9am to 5pm, at 70 Central Park Avenue, Craigieburn.' },
				{ icon: 'check', visual: 'check', value: 'No referral', label: 'To book', text: 'Book online without a referral. A GP plan is only needed to claim a Medicare rebate.' },
			],
		},
		{
			type: 'cards',
			id: 'what-the-podiatrist-treats',
			eyebrow: 'What is treated',
			h2: 'What does the podiatrist in Craigieburn treat?',
			intro: 'Most visits start with a sore foot, heel or toenail, and each page below explains one problem and what a visit involves.',
			cards: [
				{ icon: 'heel', title: 'Heel pain', text: 'Sharp or aching heel pain, including plantar fasciitis, assessed and treated.', href: '/heel-pain-treatment' },
				{ icon: 'sport', title: 'Sports injuries', text: 'Running, football and netball injuries, and the load behind them.', href: '/sports-podiatrist' },
				{ icon: 'child', title: 'Children’s feet', text: 'Growing feet, heel pain and toe walking, with clear advice for parents.', href: '/kids-podiatrist' },
				{ icon: 'toenail', title: 'Ingrown toenails', text: 'Sore, red nail edges treated early, before they get worse.', href: '/ingrown-toenail-treatment' },
				{ icon: 'insole', title: 'Custom orthotics', text: 'Devices made from your own assessment, not a shelf insole.', href: '/custom-orthotics' },
				{ icon: 'shield', title: 'Diabetic foot check', text: 'Skin, feeling and circulation checked to catch problems early.', href: '/diabetic-foot-check' },
			],
		},
		{
			type: 'steps',
			id: 'your-first-visit',
			eyebrow: 'Your first visit',
			h2: 'What happens at a first podiatry appointment?',
			intro: 'A first visit follows four steps, and the fee is explained before any treatment starts.',
			steps: [
				{ icon: 'calendar', title: 'Book online', text: 'Choose a time and say what the visit is for. No referral is needed.' },
				{ icon: 'clipboard', title: 'Talk it through', text: 'Your history, the pain, your shoes and your activity are discussed.' },
				{ icon: 'scan', title: 'Assessment', text: 'Feet, lower legs and the way you stand and walk are checked.' },
				{ icon: 'check', title: 'A clear plan', text: 'Findings, options and the cost are explained before treatment begins.' },
			],
		},
		{
			type: 'band',
			id: 'when-to-book',
			eyebrow: 'When to book',
			h2: 'When is it time to see a podiatrist?',
			text: 'Book when a problem has lasted more than a few days, keeps returning, or stops you doing what you want to do.',
			items: ['Foot or heel pain lasting several days', 'A sports injury that keeps returning', 'A child who limps or has sore feet', 'A toenail that is red, thick or sore', 'A diabetic foot check that is due'],
			cta: { label: 'Book online', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about the podiatrist and the clinic, before you book.' },
		{
			type: 'related',
			eyebrow: 'Next steps',
			h2: 'Where to go next',
			cards: [
				{ icon: 'pin', title: 'Contact and directions', text: 'Address, opening hours, phone and how to get here.', href: '/contact' },
				{ icon: 'card', title: 'Bulk billing and Medicare', text: 'How the Medicare rebate works for podiatry.', href: '/bulk-billing-podiatrist' },
				{ icon: 'clipboard', title: 'How we review content', text: 'How the pages on this site are written and checked.', href: '/how-we-review-content' },
			],
		},
	],
};

export default page;
