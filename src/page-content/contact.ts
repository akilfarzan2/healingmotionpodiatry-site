/**
 * /contact: address, hours, phone and how to book (trust cluster H). Front matter in src/content/page/contact.mdx.
 * PRACTITIONER TO CONFIRM: {{clinic_access}} (parking, step-free access), public holiday hours, and which phone number to
 * show (site config 0415 595 956 versus the centre's own number on HotDoc). Nothing about transport is claimed.
 * Layout: hero, location, facts, steps, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Find the clinic',
			art: 'generic',
			artSrc: '/images/hero/podiatrist-craigieburn-contact.webp',
			artAlt: "Podiatrist Craigieburn contact: smiling podiatrist treating a patient's foot in the clinic",
			chips: [
				{ icon: 'pin', text: '70 Central Park Avenue, Craigieburn' },
				{ icon: 'clock', text: 'Open Monday to Saturday, 9 to 5' },
				{ icon: 'phone', text: 'Call 0415 595 956' },
			],
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'location',
			id: 'find-us',
			eyebrow: 'Address and hours',
			h2: 'Where is the podiatry clinic in Craigieburn?',
			intro: 'The clinic is at 70 Central Park Avenue, Craigieburn, open six days a week, and it serves the suburbs around it.',
			hoursTitle: 'Open six days a week',
			suburbsTitle: 'Suburbs we serve',
			suburbs: [
				{ label: 'Attwood', href: '/podiatrist-attwood' },
				{ label: 'Broadmeadows', href: '/podiatrist-broadmeadows' },
				{ label: 'Campbellfield', href: '/podiatrist-campbellfield' },
				{ label: 'Coolaroo', href: '/podiatrist-coolaroo' },
				{ label: 'Dallas', href: '/podiatrist-dallas' },
				{ label: 'Donnybrook', href: '/podiatrist-donnybrook' },
				{ label: 'Epping', href: '/podiatrist-epping' },
				{ label: 'Gladstone Park', href: '/podiatrist-gladstone-park' },
				{ label: 'Greenvale', href: '/podiatrist-greenvale' },
				{ label: 'Jacana', href: '/podiatrist-jacana' },
				{ label: 'Kalkallo', href: '/podiatrist-kalkallo' },
				{ label: 'Lalor', href: '/podiatrist-lalor' },
				{ label: 'Meadow Heights', href: '/podiatrist-meadow-heights' },
				{ label: 'Mickleham', href: '/podiatrist-mickleham' },
				{ label: 'Roxburgh Park', href: '/podiatrist-roxburgh-park' },
				{ label: 'Tullamarine', href: '/podiatrist-tullamarine' },
				{ label: 'Westmeadows', href: '/podiatrist-westmeadows' },
				{ label: 'Wollert', href: '/podiatrist-wollert' },
			],
			cta: { label: 'Book online', kind: 'book' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'contact-at-a-glance',
			eyebrow: 'At a glance',
			h2: 'Contact details at a glance',
			intro: 'The three things people look for first are where the clinic is, when it is open and how to reach it.',
			tiles: [
				{ icon: 'pin', visual: 'check', value: 'Craigieburn VIC 3064', label: 'Address', text: '70 Central Park Avenue, inside Craigieburn Medical & Dental Centre.' },
				{ icon: 'calendar', visual: 'steps', value: 'Mon to Sat', label: 'Opening hours', text: '9am to 5pm, six days a week, closed on Sundays.' },
				{ icon: 'phone', visual: 'check', value: '0415 595 956', label: 'Phone', text: 'Call during opening hours. Online booking works at any hour.' },
			],
		},
		{
			type: 'steps',
			id: 'how-to-book',
			eyebrow: 'Before you come',
			h2: 'How do I book and what should I bring?',
			intro: 'Booking takes about a minute, and a few things from home make the first visit more useful.',
			steps: [
				{ icon: 'calendar', title: 'Choose a time', text: 'Press Book online, or call, and pick a day from Monday to Saturday.' },
				{ icon: 'clipboard', title: 'Say what it is for', text: 'Tell the clinic if the visit is for you or someone else, and what hurts.' },
				{ icon: 'shoe', title: 'Bring your shoes', text: 'Bring the shoes you wear most and any orthotics you use now.' },
				{ icon: 'card', title: 'Bring your cards', text: 'Bring your Medicare card, private health details and any GP plan.' },
			],
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about finding the clinic and booking a visit.' },
		{
			type: 'related',
			eyebrow: 'Next steps',
			h2: 'Where to go next',
			cards: [
				{ icon: 'doctor', title: 'About Husein Al Zurifi', text: 'Qualifications, interests and what a first visit involves.', href: '/about' },
				{ icon: 'card', title: 'Bulk billing and Medicare', text: 'How the Medicare rebate works for podiatry.', href: '/bulk-billing-podiatrist' },
				{ icon: 'people', title: 'NDIS podiatrist', text: 'How NDIS plan funding can be used for podiatry.', href: '/ndis-podiatrist' },
			],
		},
	],
};

export default page;
