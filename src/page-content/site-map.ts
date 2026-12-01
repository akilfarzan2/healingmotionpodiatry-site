/**
 * /site-map (trust cluster H). The list of links is built from the pages themselves (SiteMapSection), so it never drifts.
 * Layout: hero, sitemap, faq.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Find your way',
			art: 'generic',
			artSrc: '/images/hero/site-map-craigieburn.webp',
			artAlt: "Podiatry site map: podiatrist treating a patient's foot in the clinic",
			chips: [
				{ icon: 'search', text: 'Every page in one list' },
				{ icon: 'clock', text: 'Open Monday to Saturday, 9 to 5' },
				{ icon: 'pin', text: '70 Central Park Avenue, Craigieburn' },
			],
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'sitemap',
			id: 'all-pages',
			eyebrow: 'All pages',
			h2: 'Every page on the Healing Motion Podiatry website',
			intro: 'Pages are grouped the same way as the menu, so a problem, a service or a suburb is easy to find.',
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about finding your way around the site.' },
	],
};

export default page;
