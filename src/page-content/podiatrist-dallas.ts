/**
 * /podiatrist-dallas: suburb page, cluster G pilot batch. Front matter in src/content/page/podiatrist-dallas.mdx. Generated from
 * research/suburbs (ABS 2021 Census QuickStats, OSRM road distance from the clinic to the suburb centre, live SERP check).
 * Every number is a Census or routing figure; no landmark, club, school or competitor is named. Phase 0 and Phase 1 notes:
 * research/suburbs/. PRACTITIONER TO CONFIRM: kids age range, Saturday availability for every week, public holiday hours.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry for Dallas',
			art: 'generic',
			artSrc: '/images/hero/podiatrist-dallas.webp',
			artAlt: "Podiatrist Dallas: podiatrist examining a patient's foot at the Craigieburn clinic",
			chips: [{"icon": "child", "text": "Families and children welcome"}, {"icon": "card", "text": "Fees explained before you book"}, {"icon": "check", "text": "No referral needed to book"}],
			
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'prose',
			id: 'why-dallas-is-different',
			eyebrow: 'The suburb',
			h2: "Why is foot care in Dallas different?",
			paragraphs: ["Dallas packs a lot of people into a small footprint. The 2021 Census counts 6,762 residents in households that average 3.1 people, well above the Victorian norm, and 23.6 percent of residents are under 15. Three in four households use a language other than English, and Turkish, at 22.3 percent, is the most common. A visit from Dallas is often a family event, with a child's heel, a parent's nails and a grandparent's advice in the same car.", "The clinic is about 12.7 km by road from the middle of Dallas. From Dallas you can ask for back to back times, and for the fee and any Medicare rebate to be explained when you book."],
			aside: {"title": "Dallas at a glance, 2021 Census", "items": ["6,762 residents, median age 32", "3.1 people in the average household", "Median household income $1,088 a week", "22.8 percent speak only English at home"]},
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'census-facts',
			eyebrow: 'The numbers',
			h2: "What does the Census say about Dallas?",
			intro: "These are the 2021 Census results for the suburb of Dallas, and each one shapes how a visit is planned.",
			tiles: [{"icon": "people", "visual": "check", "value": "3.1", "label": "People per household", "text": "Large households mean several people with foot questions under one roof, so back to back times save a second trip."}, {"icon": "child", "visual": "check", "value": "23.6%", "label": "Under 15", "text": "Nearly a quarter of residents are children, so growing heels, flat feet and school sport injuries come up often."}, {"icon": "people", "visual": "check", "value": "22.3%", "label": "Speak Turkish at home", "text": "Turkish and Arabic are the main home languages, and a relative is welcome to help explain the problem."}],
		},
		{
			type: 'cards',
			id: 'what-we-treat',
			eyebrow: 'What we see',
			h2: "Which foot problems do Dallas patients book for?",
			intro: "With a whole family in mind, these six pages cover what Dallas households ask about most, and each one explains the visit.",
			cards: [{"icon": "child", "title": "Kids podiatrist", "text": "A calm check of a child's feet, legs and walking, with the findings explained to parent and child.", "href": "/kids-podiatrist"}, {"icon": "flat", "title": "Children's flat feet", "text": "A flat arch is normal in young children, so the question is pain, tiring or tripping.", "href": "/childrens-flat-feet-treatment"}, {"icon": "heel", "title": "Heel pain", "text": "Pain under or behind the heel that has lasted weeks, in a child, teenager or adult.", "href": "/heel-pain-treatment"}, {"icon": "toenail", "title": "Ingrown toenails", "text": "A red, tender nail edge is treated early, before it turns into an infection.", "href": "/ingrown-toenail-treatment"}, {"icon": "pain", "title": "Callus treatment", "text": "Hard, thick skin under the heel or ball of the foot is reduced and its cause found.", "href": "/callus-treatment"}, {"icon": "card", "title": "Bulk billing and Medicare", "text": "How the Medicare rebate works for podiatry, and what to ask before you book.", "href": "/bulk-billing-podiatrist"}],
		},
		{
			type: 'band',
			id: 'getting-here',
			eyebrow: 'Getting here',
			h2: "Getting from Dallas to the clinic",
			text: "The clinic is about 12.7 km by road from the middle of Dallas, at 70 Central Park Avenue, Craigieburn, and it is open Monday to Saturday, 9am to 5pm. Book online and ask for back to back times if more than one person is coming.",
			items: ["Each person's most worn shoes", "A child's school shoes", "Medicare cards and health fund details", "A GP plan for anyone who has one"],
			cta: { label: 'Book online', kind: 'book' },
		},
		{
			type: 'panels',
			id: 'right-clinic',
			eyebrow: 'Honest advice',
			h2: 'Is the Craigieburn clinic the right one for you?',
			intro: "Using a podiatrist for a whole family takes planning, so the lists below say where the Craigieburn clinic helps and where another service is the better call.",
			yes: {"title": "The clinic is a good fit for", "items": ["Two or three family members needing a check", "A child with heel pain or flat feet", "Hard skin that hurts when you walk", "A fee you want to hear before anyone is treated"]},
			no: {"title": "Another service is better for", "items": ["Fever with spreading redness or swelling, which needs a GP or emergency care", "A sudden injury where weight cannot go through the foot", "A simple nail trim, where a clinic nearer to Dallas saves the trip", "A bone or joint problem that needs surgery, which is referred on"]},
			strip: [{"value": "12.7 km", "label": "by road from the middle of Dallas"}, {"value": "Back to back", "label": "times for families"}, {"value": "No referral", "label": "to book online"}],
			link: { label: 'Contact and directions', href: '/contact' },
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: "Dallas families see Husein Al Zurifi, a podiatrist with a Bachelor of Podiatry from the University of South Australia. Each person is assessed separately, from the youngest child to the oldest relative, and the advice is explained to whoever is in the room.",
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
			photo: { src: '/images/husein-al-zurifi.jpeg', alt: 'Husein Al Zurifi, podiatrist at Healing Motion Podiatry in Craigieburn' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: "Quick answers for Dallas patients, before you book." },
		{
			type: 'related',
			eyebrow: 'Related pages',
			h2: 'Related pages',
			cards: [{"icon": "pin", "title": "Podiatrist Craigieburn", "text": "Home page: the Craigieburn clinic, hours and services.", "href": "/"}, {"icon": "people", "title": "Podiatrist Broadmeadows", "text": "A neighbouring suburb, with funding explained.", "href": "/podiatrist-broadmeadows"}, {"icon": "pin", "title": "Podiatrist Coolaroo", "text": "A small suburb about 12.0 km by road.", "href": "/podiatrist-coolaroo"}],
		},
	],
};

export default page;
