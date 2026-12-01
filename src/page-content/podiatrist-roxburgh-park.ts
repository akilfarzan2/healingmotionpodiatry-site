/**
 * /podiatrist-roxburgh-park: suburb page, cluster G pilot batch. Front matter in src/content/page/podiatrist-roxburgh-park.mdx. Generated from
 * research/suburbs (ABS 2021 Census QuickStats, OSRM road distance from the clinic to the suburb centre, live SERP check).
 * Every number is a Census or routing figure; no landmark, club, school or competitor is named. Phase 0 and Phase 1 notes:
 * research/suburbs/. PRACTITIONER TO CONFIRM: kids age range, Saturday availability for every week, public holiday hours.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry for Roxburgh Park',
			art: 'generic',
			artSrc: '/images/hero/podiatrist-roxburgh-park.webp',
			artAlt: "Podiatrist Roxburgh Park: podiatrist examining a patient's foot at the Craigieburn clinic",
			chips: [{"icon": "child", "text": "Whole households welcome"}, {"icon": "clock", "text": "Open Monday to Saturday, 9 to 5"}, {"icon": "check", "text": "No referral needed to book"}],
			
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'prose',
			id: 'why-roxburgh-park-is-different',
			eyebrow: 'The suburb',
			h2: "Why is foot care in Roxburgh Park different?",
			paragraphs: ["Roxburgh Park is the largest suburb touching Craigieburn, with 24,129 residents in the 2021 Census, and its homes are full. The average household has 3.7 people, the biggest of any suburb we serve, and 22.9 percent of residents are under 15. A single booking often turns into two or three, with a child's heel, a parent's flat feet and a grandparent's nails all waiting for the same free Saturday.", "The clinic is about 8.3 km by road from the middle of Roxburgh Park, a short drive when each household has 2.2 vehicles. From Roxburgh Park you can book back to back times, so a family is seen in one trip rather than three."],
			aside: {"title": "Roxburgh Park at a glance, 2021 Census", "items": ["24,129 residents, median age 31", "3.7 people in the average household", "Median household income $1,629 a week", "24.2 percent speak only English at home"]},
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'census-facts',
			eyebrow: 'The numbers',
			h2: "What does the Census say about Roxburgh Park?",
			intro: "These are the 2021 Census results for the suburb of Roxburgh Park, and each one shapes how a visit is planned.",
			tiles: [{"icon": "people", "visual": "check", "value": "3.7", "label": "People per household", "text": "Large households mean several people with foot questions under one roof, so ask for back to back times when you book."}, {"icon": "child", "visual": "check", "value": "22.9%", "label": "Under 15", "text": "Nearly a quarter of residents are children, so growing heels, flat feet and school sport injuries come up often."}, {"icon": "people", "visual": "check", "value": "75.8%", "label": "Speak another language at home", "text": "Arabic, Turkish and Chaldean are the main home languages, so bring a relative if it helps to explain a problem."}],
		},
		{
			type: 'cards',
			id: 'what-we-treat',
			eyebrow: 'What we see',
			h2: "Which foot problems do Roxburgh Park patients book for?",
			intro: "These six pages cover the problems Roxburgh Park households ask about most, and each one explains the visit.",
			cards: [{"icon": "child", "title": "Kids podiatrist", "text": "Growing feet and legs are checked and explained in plain words to the parent and the child.", "href": "/kids-podiatrist"}, {"icon": "flat", "title": "Children's flat feet", "text": "A low arch is normal in a young child, so the check is for pain, tiring and tripping.", "href": "/childrens-flat-feet-treatment"}, {"icon": "heel", "title": "Plantar fasciitis", "text": "Sharp heel pain with the first steps of the day, common in adults who are on their feet.", "href": "/plantar-fasciitis-treatment"}, {"icon": "toenail", "title": "Ingrown toenails", "text": "A red, sore nail edge is treated early, before it turns into an infection.", "href": "/ingrown-toenail-treatment"}, {"icon": "insole", "title": "Custom orthotics", "text": "Shoe inserts made from your own assessment, for adults and older children.", "href": "/custom-orthotics"}, {"icon": "flat", "title": "Flat feet in adults", "text": "Arches that have dropped can strain the ankles, knees and back, and the page explains the options.", "href": "/flat-feet-treatment"}],
		},
		{
			type: 'band',
			id: 'getting-here',
			eyebrow: 'Getting here',
			h2: "Getting from Roxburgh Park to the clinic",
			text: "The clinic is about 8.3 km by road from the middle of Roxburgh Park, at 70 Central Park Avenue, Craigieburn, and it is open Monday to Saturday, 9am to 5pm. Book online and ask for back to back times if more than one person is coming.",
			items: ["Everyone's most worn shoes, school shoes included", "Orthotics already in use", "Medicare cards and health fund details", "A GP plan for anyone who has one"],
			cta: { label: 'Book online', kind: 'book' },
		},
		{
			type: 'panels',
			id: 'right-clinic',
			eyebrow: 'Honest advice',
			h2: 'Is the Craigieburn clinic the right one for you?',
			intro: "Using a podiatrist for several family members takes some planning, so the lists below say where the Craigieburn clinic helps and where another service is the better call.",
			yes: {"title": "The clinic is a good fit for", "items": ["Two or three family members needing a foot check", "A child with heel pain or flat feet", "Heel pain that has lasted more than a few days", "A fee you want to hear before anyone is treated"]},
			no: {"title": "Another service is better for", "items": ["Fever with spreading redness or swelling, which needs a GP or emergency care", "A sudden injury where weight cannot go through the foot", "A bone or joint problem that needs surgery, which is referred on", "A simple nail trim, where a clinic closer to home saves the trip"]},
			strip: [{"value": "8.3 km", "label": "by road from the middle of Roxburgh Park"}, {"value": "Back to back", "label": "times for families"}, {"value": "No referral", "label": "to book online"}],
			link: { label: 'Contact and directions', href: '/contact' },
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: "Roxburgh Park families see Husein Al Zurifi, a podiatrist with a Bachelor of Podiatry from the University of South Australia. Each person is assessed separately, from the youngest child to the oldest relative, and the advice is explained to whoever is in the room.",
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
			photo: { src: '/images/husein-al-zurifi.jpeg', alt: 'Husein Al Zurifi, podiatrist at Healing Motion Podiatry in Craigieburn' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: "Quick answers for Roxburgh Park patients, before you book." },
		{
			type: 'related',
			eyebrow: 'Related pages',
			h2: 'Related pages',
			cards: [{"icon": "pin", "title": "Podiatrist Craigieburn", "text": "Home page: every service at the Craigieburn clinic.", "href": "/"}, {"icon": "people", "title": "Podiatrist Meadow Heights", "text": "A neighbouring suburb, about 9.8 km by road.", "href": "/podiatrist-meadow-heights"}, {"icon": "pin", "title": "Podiatrist Greenvale", "text": "A family suburb about 10 km by road.", "href": "/podiatrist-greenvale"}],
		},
	],
};

export default page;
