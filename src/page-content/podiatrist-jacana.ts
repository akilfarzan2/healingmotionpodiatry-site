/**
 * /podiatrist-jacana: suburb page, cluster G pilot batch. Front matter in src/content/page/podiatrist-jacana.mdx. Generated from
 * research/suburbs (ABS 2021 Census QuickStats, OSRM road distance from the clinic to the suburb centre, live SERP check).
 * Every number is a Census or routing figure; no landmark, club, school or competitor is named. Phase 0 and Phase 1 notes:
 * research/suburbs/. PRACTITIONER TO CONFIRM: kids age range, Saturday availability for every week, public holiday hours.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry for Jacana',
			art: 'generic',
			artSrc: '/images/hero/podiatrist-jacana.webp',
			artAlt: "Podiatrist Jacana: podiatrist examining a patient's foot at the Craigieburn clinic",
			chips: [{"icon": "clock", "text": "Open Monday to Saturday, 9 to 5"}, {"icon": "shield", "text": "Adults and children seen"}, {"icon": "check", "text": "No referral needed to book"}],
			
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'prose',
			id: 'why-jacana-is-different',
			eyebrow: 'The suburb',
			h2: "Why is foot care in Jacana different?",
			paragraphs: ["Jacana is a small suburb of 2,187 people, and the 2021 Census shows a high number of renters. At 36.8 percent, the share of rented homes is well above the 28.5 percent across Victoria, and households are small, averaging 2.6 people. Only 15.2 percent of residents are under 15, so adults with nail, skin and joint problems make up most of the visits.", "The clinic is about 15.6 km by road from the middle of Jacana, and clinics already operate close to the suburb. A person coming from Jacana should compare distance first, and the Craigieburn clinic suits those who want a Saturday time or a specific problem looked at."],
			aside: {"title": "Jacana at a glance, 2021 Census", "items": ["2,187 residents, median age 35", "36.8 percent of homes are rented", "15.7 percent aged 65 or older", "Median household income $1,387 a week"]},
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'census-facts',
			eyebrow: 'The numbers',
			h2: "What does the Census say about Jacana?",
			intro: "These are the 2021 Census results for the suburb of Jacana, and each one points to the kind of visit that is most likely.",
			tiles: [{"icon": "card", "visual": "check", "value": "36.8%", "label": "Homes rented", "text": "More than a third of homes are rented, so a fee confirmed at booking and no surprises on the day matter."}, {"icon": "people", "visual": "check", "value": "2.6", "label": "People per household", "text": "Small households, so one person often books for themselves, and a lift from a friend or relative may help."}, {"icon": "people", "visual": "check", "value": "56.1%", "label": "Speak another language at home", "text": "Arabic, Nepali and Urdu are the main home languages, so a relative is welcome at the visit."}],
		},
		{
			type: 'cards',
			id: 'what-we-treat',
			eyebrow: 'What we see',
			h2: "Which foot problems do Jacana patients book for?",
			intro: "With adult foot problems in mind, these six pages cover what Jacana patients ask about most, and each one explains the visit.",
			cards: [{"icon": "scissors", "title": "Toenail cutting", "text": "Thick, curved or hard to reach nails are trimmed and shaped safely.", "href": "/toenail-cutting"}, {"icon": "pain", "title": "Corn removal", "text": "A small, hard, painful spot under or between the toes is treated and its cause found.", "href": "/corn-removal"}, {"icon": "flat", "title": "Flat feet in adults", "text": "Arches that have dropped and tire the legs, with options to support them.", "href": "/flat-feet-treatment"}, {"icon": "flat", "title": "Foot arch pain", "text": "An aching arch after standing or walking, and what is behind it.", "href": "/foot-arch-pain"}, {"icon": "heel", "title": "Heel spur treatment", "text": "Sharp pain under the heel that lingers for months, and what usually helps it settle.", "href": "/heel-spur-treatment"}, {"icon": "firstaid", "title": "Ankle sprains", "text": "A rolled ankle is treated early, with advice to lower the chance of another.", "href": "/ankle-sprain-treatment"}],
		},
		{
			type: 'band',
			id: 'getting-here',
			eyebrow: 'Getting here',
			h2: "Getting from Jacana to the clinic",
			text: "The clinic is about 15.6 km by road from the middle of Jacana, at 70 Central Park Avenue, Craigieburn, and it is open Monday to Saturday, 9am to 5pm. Book online, choose a time that suits your transport and say what the visit is for.",
			items: ["The shoes you wear most", "Work footwear if it is part of the problem", "Medicare card and health fund details", "A GP plan, if one has been prepared"],
			cta: { label: 'Book online', kind: 'book' },
		},
		{
			type: 'panels',
			id: 'right-clinic',
			eyebrow: 'Honest advice',
			h2: 'Is the Craigieburn clinic the right one for you?',
			intro: "Because clinics operate close to Jacana, the lists below say honestly where the Craigieburn clinic is worth the longer trip and where a closer service is the better call.",
			yes: {"title": "The clinic is a good fit for", "items": ["A corn or callus that rubs in every shoe", "Nails too thick or hard to cut at home", "An arch or heel that aches after a day on your feet", "A fee you want to hear before treatment"]},
			no: {"title": "Another service is better for", "items": ["Fever with spreading redness or swelling, which needs a GP or emergency care", "A sudden injury where weight cannot go through the foot", "A simple nail trim, where a clinic close to Jacana is far nearer", "A bone or joint problem that needs surgery, which is referred on"]},
			strip: [{"value": "15.6 km", "label": "by road from the middle of Jacana"}, {"value": "Saturdays", "label": "when weekday clinics are shut"}, {"value": "No referral", "label": "to book online"}],
			link: { label: 'Contact and directions', href: '/contact' },
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: "Jacana patients see Husein Al Zurifi, a podiatrist with a Bachelor of Podiatry from the University of South Australia. Each visit begins with a talk about what has changed, then an assessment of the foot, the leg and how you walk.",
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
			photo: { src: '/images/husein-al-zurifi.jpeg', alt: 'Husein Al Zurifi, podiatrist at Healing Motion Podiatry in Craigieburn' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: "Quick answers for Jacana patients, before you book." },
		{
			type: 'related',
			eyebrow: 'Related pages',
			h2: 'Related pages',
			cards: [{"icon": "pin", "title": "Podiatrist Craigieburn", "text": "Home page: services at the Craigieburn clinic.", "href": "/"}, {"icon": "people", "title": "Podiatrist Westmeadows", "text": "An older, settled suburb about 14.6 km by road.", "href": "/podiatrist-westmeadows"}, {"icon": "pin", "title": "Podiatrist Dallas", "text": "A young family suburb about 12.7 km by road.", "href": "/podiatrist-dallas"}],
		},
	],
};

export default page;
