/**
 * /podiatrist-epping: suburb page, cluster G pilot batch. Front matter in src/content/page/podiatrist-epping.mdx. Generated from
 * research/suburbs (ABS 2021 Census QuickStats, OSRM road distance from the clinic to the suburb centre, live SERP check).
 * Every number is a Census or routing figure; no landmark, club, school or competitor is named. Phase 0 and Phase 1 notes:
 * research/suburbs/. PRACTITIONER TO CONFIRM: kids age range, Saturday availability for every week, public holiday hours.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry for Epping',
			art: 'generic',
			artSrc: '/images/hero/podiatrist-epping.webp',
			artAlt: "Podiatrist Epping: podiatrist examining a patient's foot at the Craigieburn clinic",
			chips: [{"icon": "clock", "text": "Saturday times available"}, {"icon": "shield", "text": "Adults and children seen"}, {"icon": "check", "text": "No referral needed to book"}],
			
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'prose',
			id: 'why-epping-is-different',
			eyebrow: 'The suburb',
			h2: "Why is foot care in Epping different?",
			paragraphs: ["Epping is the biggest suburb on our list by a wide margin, with 33,489 residents in the 2021 Census. It is also a working suburb of mortgages and growing families: 41.9 percent of homes carry a mortgage, 20.8 percent of residents are under 15 and 12.5 percent are 65 or older. No single foot problem dominates, so the visits that reach us range from a child's sore heel to an adult's bunion or a runner's recurring injury.", "Epping is also one of the farther suburbs, about 17.5 km by road from the clinic, and several podiatry clinics already operate in and around it. A person coming from Epping should weigh the trip honestly, and the Craigieburn clinic suits those who want Saturday times or a particular problem looked at."],
			aside: {"title": "Epping at a glance, 2021 Census", "items": ["33,489 residents, median age 35", "20.8 percent aged under 15", "Median household income $1,671 a week", "43.1 percent speak only English at home"]},
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'census-facts',
			eyebrow: 'The numbers',
			h2: "What does the Census say about Epping?",
			intro: "These are the 2021 Census results for the suburb of Epping, and each one points to the kind of visit that is most likely.",
			tiles: [{"icon": "people", "visual": "check", "value": "33,489", "label": "Residents", "text": "A large, varied suburb means many different foot problems, so there is no single reason to book and the assessment decides the plan."}, {"icon": "card", "visual": "check", "value": "41.9%", "label": "Homes with a mortgage", "text": "Four in ten homes are paying off a loan, so the fee is confirmed when you book and rebates are worth checking first."}, {"icon": "people", "visual": "check", "value": "56.9%", "label": "Speak another language at home", "text": "Arabic, Punjabi and Macedonian are the main home languages, so a relative is welcome to join the visit."}],
		},
		{
			type: 'cards',
			id: 'what-we-treat',
			eyebrow: 'What we see',
			h2: "Which foot problems do Epping patients book for?",
			intro: "These six pages cover the problems Epping patients bring most often, and each explains what the visit involves.",
			cards: [{"icon": "heel", "title": "Heel pain", "text": "Pain under or behind the heel that has lasted weeks, assessed for its cause and the load behind it.", "href": "/heel-pain-treatment"}, {"icon": "sport", "title": "Sports podiatrist", "text": "Running, football and netball injuries, with the training and footwear that keep them coming back.", "href": "/sports-podiatrist"}, {"icon": "heel", "title": "Bunion treatment", "text": "A bump at the base of the big toe that rubs in shoes, with ways to reduce the pressure.", "href": "/bunion-treatment"}, {"icon": "toenail", "title": "Ingrown toenails", "text": "A tender, curved nail edge is treated early, before infection sets in.", "href": "/ingrown-toenail-treatment"}, {"icon": "insole", "title": "Custom orthotics", "text": "Inserts made from your own assessment, for work, sport and everyday shoes.", "href": "/custom-orthotics"}, {"icon": "child", "title": "Kids podiatrist", "text": "Growing feet are checked and explained to the parent, often after a school or sport concern.", "href": "/kids-podiatrist"}],
		},
		{
			type: 'band',
			id: 'getting-here',
			eyebrow: 'Getting here',
			h2: "Getting from Epping to the clinic",
			text: "The clinic is about 17.5 km by road from the middle of Epping, at 70 Central Park Avenue, Craigieburn, and it is open Monday to Saturday, 9am to 5pm. Book online, choose a time that avoids peak traffic and say what the visit is for.",
			items: ["The shoes you wear most", "Sport or work footwear if it is part of the problem", "Medicare card and health fund details", "A GP plan if one has been prepared"],
			cta: { label: 'Book online', kind: 'book' },
		},
		{
			type: 'panels',
			id: 'right-clinic',
			eyebrow: 'Honest advice',
			h2: 'Is the Craigieburn clinic the right one for you?',
			intro: "Because clinics already operate around Epping, the lists below say honestly where the Craigieburn clinic is worth the longer trip and where a closer service is the better call.",
			yes: {"title": "The clinic is a good fit for", "items": ["A problem you want looked at on a Saturday", "A recurring sports or running injury", "A bunion or heel pain that needs a plan", "A fee you want to hear before treatment"]},
			no: {"title": "Another service is better for", "items": ["Fever with spreading redness or swelling, which needs a GP or emergency care", "A sudden injury where weight cannot go through the foot", "A simple nail trim, where a clinic in Epping is far closer", "A bone or joint problem that needs surgery, which is referred on"]},
			strip: [{"value": "17.5 km", "label": "by road from the middle of Epping"}, {"value": "Saturdays", "label": "when weekday clinics are shut"}, {"value": "No referral", "label": "to book online"}],
			link: { label: 'Contact and directions', href: '/contact' },
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: "Epping patients see Husein Al Zurifi, a podiatrist with a Bachelor of Podiatry from the University of South Australia. Each visit starts with a conversation about the problem, then an assessment of the feet, the legs and the way you move.",
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
			photo: { src: '/images/husein-al-zurifi.jpeg', alt: 'Husein Al Zurifi, podiatrist at Healing Motion Podiatry in Craigieburn' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: "Quick answers for Epping patients, before you book." },
		{
			type: 'related',
			eyebrow: 'Related pages',
			h2: 'Related pages',
			cards: [{"icon": "pin", "title": "Podiatrist Craigieburn", "text": "Home page: every service at the Craigieburn clinic.", "href": "/"}, {"icon": "people", "title": "Podiatrist Wollert", "text": "A large young suburb about 15 km by road.", "href": "/podiatrist-wollert"}, {"icon": "pin", "title": "Podiatrist Lalor", "text": "A large mixed suburb about 17.2 km by road.", "href": "/podiatrist-lalor"}],
		},
	],
};

export default page;
