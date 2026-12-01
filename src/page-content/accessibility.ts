/**
 * /accessibility (trust cluster H). Front matter in src/content/page/accessibility.mdx.
 * Claims here match what the site does (semantic headings, visible focus, always-open FAQ, contrast checked, motion off under
 * prefers-reduced-motion). PRACTITIONER TO CONFIRM: {{clinic_access}} (parking, step-free entry, accessible toilet) and the
 * phone number. Before launch, run a keyboard and screen reader pass and update the "aim" wording to match the result.
 * Layout: hero, cards, panels, steps, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Use the site your way',
			art: 'generic',
			artSrc: '/images/hero/accessibility-craigieburn.webp',
			artAlt: "Website accessibility statement: podiatrist treating a patient's foot in the clinic",
			chips: [
				{ icon: 'check', text: 'Works with a keyboard' },
				{ icon: 'search', text: 'Text can be enlarged' },
				{ icon: 'phone', text: 'Phone booking always available' },
			],
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'cards',
			tone: 'soft',
			id: 'what-we-built',
			eyebrow: 'What is built in',
			h2: 'How is this website built to be accessible?',
			intro: 'These features are part of every page, not an add-on.',
			cards: [
				{ icon: 'check', title: 'Keyboard use', text: 'Every link and button can be reached with the keyboard, with a clear focus outline.' },
				{ icon: 'search', title: 'Readable text', text: 'Strong colour contrast, plain words, and text that reflows when you zoom.' },
				{ icon: 'clipboard', title: 'Clear structure', text: 'One main heading, ordered sub-headings and labelled links for screen readers.' },
				{ icon: 'pulse', title: 'Reduced motion', text: 'Animations switch off when your device asks for less motion, and nothing is hidden.' },
				{ icon: 'people', title: 'Answers in view', text: 'Question and answer lists are always open, with no tabs or menus to operate.' },
				{ icon: 'phone', title: 'Phone as a backup', text: 'Any booking can be made by phone instead of the website.' },
			],
		},
		{
			type: 'panels',
			id: 'what-we-know',
			eyebrow: 'Being honest',
			h2: 'What may still not work for you?',
			intro: 'No website is perfect, and these are the known limits, so you can plan around them.',
			yes: {
				title: 'Built and checked',
				items: ['Headings, links and buttons by keyboard', 'Colour contrast on text', 'Text enlarged to 200 percent', 'Animations off on request'],
			},
			no: {
				title: 'Outside our control',
				items: ['The booking pop-up is provided by HotDoc', 'Maps and links to other sites', 'Older browsers and old devices', 'Files supplied by other organisations'],
			},
			strip: [
				{ value: 'WCAG 2.2 AA', label: 'the standard aimed for' },
				{ value: 'By phone', label: 'every booking possible' },
				{ value: 'We listen', label: 'tell us what is hard' },
			],
			link: { label: 'Contact the clinic', href: '/contact' },
		},
		{
			type: 'steps',
			id: 'report-a-problem',
			eyebrow: 'Tell us',
			h2: 'What do I do if something does not work?',
			intro: 'A problem you report is looked at, and you can still book by phone while it is fixed.',
			steps: [
				{ icon: 'phone', title: 'Call or write', text: 'Use the contact page or call the clinic during opening hours.' },
				{ icon: 'clipboard', title: 'Say what happened', text: 'Name the page, what went wrong, and your device and browser if you know.' },
				{ icon: 'calendar', title: 'Book another way', text: 'The clinic books your visit by phone while the problem is looked at.' },
				{ icon: 'check', title: 'It gets fixed', text: 'The problem is corrected and the page checked again.' },
			],
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about using this website and visiting the clinic.' },
		{
			type: 'related',
			eyebrow: 'Related pages',
			h2: 'Related pages',
			cards: [
				{ icon: 'pin', title: 'Contact and directions', text: 'Address, phone and how to book by phone.', href: '/contact' },
				{ icon: 'shield', title: 'Privacy policy', text: 'How your information is collected and protected.', href: '/privacy-policy' },
				{ icon: 'clipboard', title: 'Site map', text: 'Every page on this site in one list.', href: '/site-map' },
			],
		},
	],
};

export default page;
