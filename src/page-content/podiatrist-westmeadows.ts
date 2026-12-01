/**
 * /podiatrist-westmeadows: suburb page, cluster G pilot batch. Front matter in src/content/page/podiatrist-westmeadows.mdx. Generated from
 * research/suburbs (ABS 2021 Census QuickStats, OSRM road distance from the clinic to the suburb centre, live SERP check).
 * Every number is a Census or routing figure; no landmark, club, school or competitor is named. Phase 0 and Phase 1 notes:
 * research/suburbs/. PRACTITIONER TO CONFIRM: kids age range, Saturday availability for every week, public holiday hours.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry for Westmeadows',
			art: 'generic',
			artSrc: '/images/hero/podiatrist-westmeadows.webp',
			artAlt: "Podiatrist Westmeadows: podiatrist examining a patient's foot at the Craigieburn clinic",
			chips: [{"icon": "shield", "text": "Diabetic foot checks"}, {"icon": "clock", "text": "Open Monday to Saturday, 9 to 5"}, {"icon": "check", "text": "No referral needed to book"}],
			
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'prose',
			id: 'why-westmeadows-is-different',
			eyebrow: 'The suburb',
			h2: "Why is foot care in Westmeadows different?",
			paragraphs: ["Westmeadows is an older, settled suburb. The 2021 Census counts 6,502 residents with a median age of 39, and 19.1 percent are 65 or older, against 16.8 percent across Victoria. A third of homes, 33.7 percent, are owned outright, and 22.3 percent are semi-detached, well above the 13.9 percent Victorian share. People here have lived in the same street for years, and their feet show it.", "Visits from Westmeadows lean towards long standing problems: a bunion that has widened, a corn under a shoe, nails that are hard to cut, a heel spur that never quite settled. The clinic is about 14.6 km by road away, so anyone looking for a podiatrist from Westmeadows can combine the trip with a Saturday errand."],
			aside: {"title": "Westmeadows at a glance, 2021 Census", "items": ["6,502 residents, median age 39", "19.1 percent aged 65 or older", "33.7 percent of homes owned outright", "Median household income $1,564 a week"]},
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'census-facts',
			eyebrow: 'The numbers',
			h2: "What does the Census say about Westmeadows?",
			intro: "These are the 2021 Census results for the suburb of Westmeadows, and each one changes what a visit is likely to be about.",
			tiles: [{"icon": "people", "visual": "check", "value": "19.1%", "label": "Aged 65 or older", "text": "Almost one in five residents is 65 or older, so nails, joints and circulation checks are a regular reason to book."}, {"icon": "shield", "visual": "check", "value": "33.7%", "label": "Homes owned outright", "text": "A third of homes have no mortgage, which points to long settled residents who value regular, planned foot care."}, {"icon": "people", "visual": "check", "value": "22.3%", "label": "Semi-detached homes", "text": "More semi-detached homes than the state average means older, closer knit streets, where a neighbour or relative can share a lift."}],
		},
		{
			type: 'cards',
			id: 'what-we-treat',
			eyebrow: 'What we see',
			h2: "Which foot problems do Westmeadows patients book for?",
			intro: "With long standing foot problems in mind, these six pages cover what Westmeadows patients most often need, and each one explains the visit.",
			cards: [{"icon": "scissors", "title": "Toenail cutting", "text": "Thick, curved or hard to reach nails are trimmed and shaped safely, with the cause looked at.", "href": "/toenail-cutting"}, {"icon": "shield", "title": "Diabetic foot check", "text": "Feeling, skin and blood flow are tested to catch changes early, and the page says how often.", "href": "/diabetic-foot-check"}, {"icon": "toe", "title": "Bunion treatment", "text": "A bump at the base of the big toe that rubs in shoes, with ways to ease the pressure.", "href": "/bunion-treatment"}, {"icon": "heel", "title": "Heel spur treatment", "text": "Sharp pain under the heel that lingers for months, and what usually helps it settle.", "href": "/heel-spur-treatment"}, {"icon": "joint", "title": "Foot arthritis", "text": "Aching, stiff joints in the foot and ankle, and how to share the load and keep walking.", "href": "/arthritis-in-foot-treatment"}, {"icon": "pain", "title": "Corn removal", "text": "A hard, painful patch of skin under or between the toes is treated and its cause found.", "href": "/corn-removal"}],
		},
		{
			type: 'band',
			id: 'getting-here',
			eyebrow: 'Getting here',
			h2: "Getting from Westmeadows to the clinic",
			text: "The clinic is about 14.6 km by road from the middle of Westmeadows, at 70 Central Park Avenue, Craigieburn, and it is open Monday to Saturday, 9am to 5pm. Book online or call, and ask for a time that suits your transport.",
			items: ["The shoes you wear most", "A list of your medicines", "Medicare card and health fund details", "A GP plan or recent diabetes results"],
			cta: { label: 'Book online', kind: 'book' },
		},
		{
			type: 'panels',
			id: 'right-clinic',
			eyebrow: 'Honest advice',
			h2: 'Is the Craigieburn clinic the right one for you?',
			intro: "Picking a podiatrist is partly about the trip, so the lists below say where the Craigieburn clinic helps and where a service closer to Westmeadows or Tullamarine is the better call.",
			yes: {"title": "The clinic is a good fit for", "items": ["A bunion, corn or callus that rubs in every shoe", "Nails too thick or hard to cut at home", "A foot check that is due for diabetes", "A fee you want to hear before treatment"]},
			no: {"title": "Another service is better for", "items": ["Fever with spreading redness or swelling, which needs a GP or emergency care", "A foot sore that is not healing, which needs your GP promptly", "A simple nail trim, where a closer clinic saves the drive", "A joint problem that needs surgery, which is referred on"]},
			strip: [{"value": "14.6 km", "label": "by road from the middle of Westmeadows"}, {"value": "Diabetic checks", "label": "and long standing foot care"}, {"value": "No referral", "label": "to book online"}],
			link: { label: 'Contact and directions', href: '/contact' },
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: "Westmeadows patients see Husein Al Zurifi, a podiatrist with a Bachelor of Podiatry from the University of South Australia. Long standing problems get a patient hearing first, and the plan is built around what you can manage at home between visits.",
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
			photo: { src: '/images/husein-al-zurifi.jpeg', alt: 'Husein Al Zurifi, podiatrist at Healing Motion Podiatry in Craigieburn' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: "Quick answers for Westmeadows patients, before you book." },
		{
			type: 'related',
			eyebrow: 'Related pages',
			h2: 'Related pages',
			cards: [{"icon": "pin", "title": "Podiatrist Craigieburn", "text": "Home page: services, hours and how to book.", "href": "/"}, {"icon": "people", "title": "Podiatrist Attwood", "text": "A quieter suburb about 13.5 km by road.", "href": "/podiatrist-attwood"}, {"icon": "pin", "title": "Podiatrist Gladstone Park", "text": "A neighbouring suburb with diabetic foot checks in focus.", "href": "/podiatrist-gladstone-park"}],
		},
	],
};

export default page;
