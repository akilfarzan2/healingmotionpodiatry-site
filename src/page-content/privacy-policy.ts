/**
 * /privacy-policy (trust cluster H). Front matter in src/content/page/privacy-policy.mdx.
 * General Australian clinic wording (Privacy Act 1988 and the Australian Privacy Principles, Health Records Act 2001 Vic).
 * PRACTITIONER TO CONFIRM before launch, and ideally have it read by someone qualified: the retention periods, a privacy
 * contact email (config.json email is empty), what the clinic actually stores and where, whether Google Analytics is
 * switched on, and who receives reports.
 * Layout: hero, cards, prose, panels, steps, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Your information',
			art: 'generic',
			artSrc: '/images/hero/privacy-policy-craigieburn.webp',
			artAlt: "Podiatry clinic privacy policy: podiatrist treating a patient's foot in the clinic",
			chips: [
				{ icon: 'shield', text: 'Records kept securely' },
				{ icon: 'check', text: 'Shared only with your consent or by law' },
				{ icon: 'clipboard', text: 'You can ask to see your records' },
			],
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'cards',
			tone: 'soft',
			id: 'what-we-collect',
			eyebrow: 'What we collect',
			h2: 'What personal information does the clinic collect?',
			intro: 'The clinic collects only what it needs to book you in, treat you and claim for your visit.',
			cards: [
				{ icon: 'people', title: 'Who you are', text: 'Name, contact details, date of birth, and Medicare, private health or NDIS details.' },
				{ icon: 'clipboard', title: 'Your health information', text: 'History, assessment findings, treatment notes, and any scans or letters you share.' },
				{ icon: 'search', title: 'Your website visit', text: 'Pages viewed and device type, counted in a general way. No health details are taken from the site.' },
			],
		},
		{
			type: 'prose',
			id: 'how-we-use-and-share',
			eyebrow: 'Use and sharing',
			h2: 'How is my information used and who sees it?',
			paragraphs: [
				'Your information is used to book your visit, assess and treat you, keep your record, claim from Medicare, your health fund or the NDIS, and contact you about your care. It is not sold, and it is not used for marketing without your consent.',
				'Information is shared only when you agree, when it is needed to claim, or when the law requires it. A report to your GP is sent only with your consent.',
			],
			aside: {
				title: 'Who may receive information',
				items: ['Your GP, with your consent', 'Medicare, health funds and the NDIS, to claim', 'The booking platform, to manage appointments', 'Regulators or courts, where the law requires'],
			},
		},
		{
			type: 'panels',
			id: 'our-commitments',
			eyebrow: 'Our commitments',
			h2: 'How is my information protected?',
			intro: 'Records are kept in secure systems, and access is limited to the people who need it for your care.',
			yes: {
				title: 'The clinic will',
				items: ['Keep your record secure', 'Check your identity before releasing records', 'Correct information that is wrong', 'Destroy records securely when the law allows'],
			},
			no: {
				title: 'The clinic will not',
				items: ['Sell your information', 'Use it for marketing without consent', 'Share it without a legal reason or your consent', 'Store payment card details on this website'],
			},
			strip: [
				{ value: 'At least 7 years', label: 'adult health records kept' },
				{ value: 'Until age 25', label: 'records started in childhood' },
				{ value: 'On request', label: 'access and correction' },
			],
			link: { label: 'Contact and directions', href: '/contact' },
		},
		{
			type: 'steps',
			id: 'your-rights',
			eyebrow: 'Your rights',
			h2: 'How do I see my records or make a complaint?',
			intro: 'You can ask to see or correct your records at any time, and you can complain if something goes wrong.',
			steps: [
				{ icon: 'phone', title: 'Ask the clinic', text: 'Call or write and say which records you want, or what needs correcting.' },
				{ icon: 'shield', title: 'Prove it is you', text: 'Your identity is checked first, so your record stays private.' },
				{ icon: 'check', title: 'Get your copy', text: 'You receive a copy, or the correction is made and noted on your record.' },
				{ icon: 'clipboard', title: 'Escalate if needed', text: 'If you are not satisfied, complain to the OAIC or the Victorian Health Complaints Commissioner.' },
			],
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about how your information is handled.' },
		{
			type: 'related',
			eyebrow: 'Related pages',
			h2: 'Related pages',
			cards: [
				{ icon: 'pin', title: 'Contact and directions', text: 'How to reach the clinic with a privacy question.', href: '/contact' },
				{ icon: 'clipboard', title: 'How we review content', text: 'How the information on this site is written and checked.', href: '/how-we-review-content' },
				{ icon: 'check', title: 'Accessibility', text: 'How this website is built to be usable by everyone.', href: '/accessibility' },
			],
		},
	],
};

export default page;
