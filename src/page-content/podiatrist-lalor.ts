/**
 * /podiatrist-lalor: suburb page, cluster G pilot batch. Front matter in src/content/page/podiatrist-lalor.mdx. Generated from
 * research/suburbs (ABS 2021 Census QuickStats, OSRM road distance from the clinic to the suburb centre, live SERP check).
 * Every number is a Census or routing figure; no landmark, club, school or competitor is named. Phase 0 and Phase 1 notes:
 * research/suburbs/. PRACTITIONER TO CONFIRM: kids age range, Saturday availability for every week, public holiday hours.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry for Lalor',
			art: 'generic',
			artSrc: '/images/hero/podiatrist-lalor.webp',
			artAlt: "Podiatrist Lalor: podiatrist examining a patient's foot at the Craigieburn clinic",
			chips: [{"icon": "shield", "text": "Adults and children seen"}, {"icon": "clock", "text": "Open Monday to Saturday, 9 to 5"}, {"icon": "check", "text": "No referral needed to book"}],
			
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'prose',
			id: 'why-lalor-is-different',
			eyebrow: 'The suburb',
			h2: "Why is foot care in Lalor different?",
			paragraphs: ["Lalor is a large, mixed suburb. The 2021 Census counts 23,219 residents with a median age of 37, with 18.3 percent under 15 and 18.5 percent aged 65 or older, so children and retirees live side by side. Nearly four in ten homes, 39.1 percent, are owned outright, and only 31.8 percent of residents speak just English at home, with Arabic, Macedonian and Vietnamese the main other languages.", "That mix means no single reason brings Lalor patients in. It can be a bunion, an arthritic toe joint, a burning pain under the toes or a child's flat feet. Lalor is also the farthest suburb on our list, about 17.2 km by road, and it has podiatry clinics of its own, so a podiatrist search from Lalor should compare distance first."],
			aside: {"title": "Lalor at a glance, 2021 Census", "items": ["23,219 residents, median age 37", "18.5 percent aged 65 or older", "39.1 percent of homes owned outright", "Median household income $1,348 a week"]},
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'census-facts',
			eyebrow: 'The numbers',
			h2: "What does the Census say about Lalor?",
			intro: "These are the 2021 Census results for the suburb of Lalor, and each one changes what a visit is likely to be about.",
			tiles: [{"icon": "people", "visual": "check", "value": "18.5%", "label": "Aged 65 or older", "text": "Close to one in five residents is 65 or older, so foot arthritis, bunions and joint stiffness are regular reasons to book."}, {"icon": "child", "visual": "check", "value": "18.3%", "label": "Under 15", "text": "A child population close to the Victorian share, so flat feet and growing heels are seen here too."}, {"icon": "people", "visual": "check", "value": "68.2%", "label": "Speak another language at home", "text": "Arabic, Macedonian and Vietnamese are the main home languages, so bring a relative if it helps to explain the problem."}],
		},
		{
			type: 'cards',
			id: 'what-we-treat',
			eyebrow: 'What we see',
			h2: "Which foot problems do Lalor patients book for?",
			intro: "These six pages cover the problems Lalor patients ask about most, and each one explains the visit.",
			cards: [{"icon": "heel", "title": "Bunion treatment", "text": "A bump at the base of the big toe that rubs in shoes, with ways to ease the pressure.", "href": "/bunion-treatment"}, {"icon": "joint", "title": "Foot arthritis", "text": "Stiff, swollen joints in the foot and ankle, with ways to keep moving and share the load.", "href": "/arthritis-in-foot-treatment"}, {"icon": "pain", "title": "Morton's neuroma", "text": "A burning, tingling feeling between the toes, as if standing on a pebble.", "href": "/mortons-neuroma-treatment"}, {"icon": "flat", "title": "Flat feet in adults", "text": "Arches that have dropped and tire the legs, with options to support them.", "href": "/flat-feet-treatment"}, {"icon": "heel", "title": "Heel pain", "text": "Pain under or behind the heel that has lasted weeks, assessed for its cause.", "href": "/heel-pain-treatment"}, {"icon": "child", "title": "Kids podiatrist", "text": "A children's check of feet, legs and walking, with plain advice for parents.", "href": "/kids-podiatrist"}],
		},
		{
			type: 'band',
			id: 'getting-here',
			eyebrow: 'Getting here',
			h2: "Getting from Lalor to the clinic",
			text: "The clinic is about 17.2 km by road from the middle of Lalor, at 70 Central Park Avenue, Craigieburn, and it is open Monday to Saturday, 9am to 5pm. Book online, choose a time that suits your transport and say what the visit is for.",
			items: ["The shoes you wear most", "A list of your medicines", "Medicare card and health fund details", "A GP plan, if one has been prepared"],
			cta: { label: 'Book online', kind: 'book' },
		},
		{
			type: 'panels',
			id: 'right-clinic',
			eyebrow: 'Honest advice',
			h2: 'Is the Craigieburn clinic the right one for you?',
			intro: "With podiatry clinics in Lalor itself, the lists below say honestly where the Craigieburn clinic is worth the longer trip and where a closer service is the better call.",
			yes: {"title": "The clinic is a good fit for", "items": ["A bunion or arthritic toe that needs a plan", "A burning pain under the toes that keeps returning", "A Saturday time that suits your week", "A fee you want to hear before treatment"]},
			no: {"title": "Another service is better for", "items": ["Fever with spreading redness or swelling, which needs a GP or emergency care", "A foot sore that is not healing, which needs your GP promptly", "A simple nail trim, where a Lalor clinic is much closer", "A joint problem that needs surgery, which is referred on"]},
			strip: [{"value": "17.2 km", "label": "by road from the middle of Lalor"}, {"value": "Saturdays", "label": "when weekday clinics are shut"}, {"value": "No referral", "label": "to book online"}],
			link: { label: 'Contact and directions', href: '/contact' },
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: "Lalor patients see Husein Al Zurifi, a podiatrist with a Bachelor of Podiatry from the University of South Australia. Each visit starts with a conversation about what has changed, then an assessment of the foot, the leg and the way you walk.",
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
			photo: { src: '/images/husein-al-zurifi.jpeg', alt: 'Husein Al Zurifi, podiatrist at Healing Motion Podiatry in Craigieburn' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: "Quick answers for Lalor patients, before you book." },
		{
			type: 'related',
			eyebrow: 'Related pages',
			h2: 'Related pages',
			cards: [{"icon": "pin", "title": "Podiatrist Craigieburn", "text": "Home page: services, hours and how to book.", "href": "/"}, {"icon": "people", "title": "Podiatrist Broadmeadows", "text": "A suburb with funding explained, about 13.0 km by road.", "href": "/podiatrist-broadmeadows"}, {"icon": "pin", "title": "Podiatrist Wollert", "text": "A large young suburb about 15 km from the clinic.", "href": "/podiatrist-wollert"}],
		},
	],
};

export default page;
