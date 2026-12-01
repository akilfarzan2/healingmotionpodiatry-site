/**
 * /how-we-review-content (trust cluster H). Front matter in src/content/page/how-we-review-content.mdx.
 * Describes the process the build actually follows (named primary sources, banned claims, price guides, review date set
 * only after the clinician has read the page). PRACTITIONER TO CONFIRM: that Husein reads every page before launch, and the
 * correction process. The review dates on pages are placeholders until that happens.
 * Layout: hero, steps, panels, facts, profile, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'How this site works',
			art: 'generic',
			artSrc: '/images/hero/how-we-review-content-craigieburn.webp',
			artAlt: "Podiatry content review process: podiatrist treating a patient's foot in the clinic",
			chips: [
				{ icon: 'search', text: 'Sources named in plain text' },
				{ icon: 'doctor', text: 'Read by the podiatrist' },
				{ icon: 'calendar', text: 'Review date on every page' },
			],
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'steps',
			id: 'how-a-page-is-made',
			eyebrow: 'How a page is made',
			h2: 'How is a page on this site written and checked?',
			intro: 'Every page follows the same four steps, so you know what stands behind the information.',
			steps: [
				{ icon: 'search', title: 'Research', text: 'What people ask is collected, then the facts are found in named sources.' },
				{ icon: 'clipboard', title: 'Write', text: 'The page answers the question first, in plain words, with sources in the text.' },
				{ icon: 'doctor', title: 'Podiatrist review', text: 'Husein Al Zurifi reads the page for accuracy and for what the clinic really offers.' },
				{ icon: 'calendar', title: 'Date and update', text: 'The review date is shown, and the page is read again when anything changes.' },
			],
		},
		{
			type: 'panels',
			id: 'what-we-say-and-do-not-say',
			eyebrow: 'Our standards',
			h2: 'What does this site promise, and what does it avoid?',
			intro: 'Health information is easy to oversell, so the rules below apply to every page.',
			yes: {
				title: 'Every page does',
				items: ['Name its sources in plain text', 'Say where research is mixed', 'Show prices only as general guides', 'Say when to see a GP instead'],
			},
			no: {
				title: 'No page uses',
				items: ['Star ratings or patient quotes', 'Promises of a result', 'Claims that one clinic beats another', 'Claims that a treatment always works'],
			},
			strip: [
				{ value: 'Primary sources', label: 'used first' },
				{ value: 'Guide-only prices', label: 'fee confirmed at booking' },
				{ value: 'GP when needed', label: 'referral advice on each page' },
			],
			link: { label: 'Read the privacy policy', href: '/privacy-policy' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'sources-we-use',
			eyebrow: 'Sources',
			h2: 'Which sources does the clinic rely on?',
			intro: 'Funding facts come from government sources, and clinical facts come from published research and public health bodies.',
			tiles: [
				{ icon: 'card', visual: 'check', value: 'Services Australia', label: 'Funding facts', text: 'Medicare, bulk billing and the Medicare Benefits Schedule item numbers.' },
				{ icon: 'search', visual: 'check', value: 'Published research', label: 'Clinical facts', text: 'Journal articles and clinical guidelines, quoted for what they say.' },
				{ icon: 'heart', visual: 'check', value: 'healthdirect', label: 'Public advice', text: 'Australian public health information, used to check plain-language advice.' },
			],
		},
		{
			type: 'profile',
			id: 'who-reviews',
			eyebrow: 'The reviewer',
			h2: 'Reviewed by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist at Healing Motion Podiatry in Craigieburn, with a Bachelor of Podiatry from the University of South Australia. Each page is read against what the clinic actually offers before its review date is shown.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
			photo: { src: '/images/husein-al-zurifi.jpeg', alt: 'Husein Al Zurifi, podiatrist at Healing Motion Podiatry in Craigieburn' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about how the information on this site is made.' },
		{
			type: 'related',
			eyebrow: 'Related pages',
			h2: 'Related pages',
			cards: [
				{ icon: 'doctor', title: 'About Husein Al Zurifi', text: 'Qualifications, interests and what a visit involves.', href: '/about' },
				{ icon: 'pin', title: 'Contact and directions', text: 'Report a mistake or ask a question.', href: '/contact' },
				{ icon: 'shield', title: 'Privacy policy', text: 'How your information is collected, used and protected.', href: '/privacy-policy' },
			],
		},
	],
};

export default page;
