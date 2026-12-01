/**
 * /podiatrist-campbellfield: suburb page, cluster G pilot batch. Front matter in src/content/page/podiatrist-campbellfield.mdx. Generated from
 * research/suburbs (ABS 2021 Census QuickStats, OSRM road distance from the clinic to the suburb centre, live SERP check).
 * Every number is a Census or routing figure; no landmark, club, school or competitor is named. Phase 0 and Phase 1 notes:
 * research/suburbs/. PRACTITIONER TO CONFIRM: kids age range, Saturday availability for every week, public holiday hours.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry for Campbellfield',
			art: 'generic',
			artSrc: '/images/hero/podiatrist-campbellfield.webp',
			artAlt: "Podiatrist Campbellfield: podiatrist examining a patient's foot at the Craigieburn clinic",
			chips: [{"icon": "card", "text": "Fees explained before you book"}, {"icon": "clock", "text": "Open Monday to Saturday, 9 to 5"}, {"icon": "check", "text": "No referral needed to book"}],
			
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'prose',
			id: 'why-campbellfield-is-different',
			eyebrow: 'The suburb',
			h2: "Why is foot care in Campbellfield different?",
			paragraphs: ["Campbellfield is a settled suburb of 4,977 people, and the 2021 Census shows how long many have stayed. Some 39.5 percent of homes are owned outright, well above the Victorian 32.2 percent, and 19.2 percent of residents are 65 or older, against 16.8 percent across Victoria. Arabic is spoken at home by 27.3 percent of residents, and only 23.7 percent speak English alone, so the conversation about a foot problem often happens in two languages.", "The clinic is about 12.3 km by road from the middle of Campbellfield. From Campbellfield you can bring a relative to the visit, and ask for the fee and any rebate to be explained at booking."],
			aside: {"title": "Campbellfield at a glance, 2021 Census", "items": ["4,977 residents, median age 38", "39.5 percent of homes owned outright", "19.2 percent aged 65 or older", "Median household income $1,110 a week"]},
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'census-facts',
			eyebrow: 'The numbers',
			h2: "What does the Census say about Campbellfield?",
			intro: "These are the 2021 Census results for the suburb of Campbellfield, and each one points to the kind of visit that is most likely.",
			tiles: [{"icon": "shield", "visual": "check", "value": "39.5%", "label": "Homes owned outright", "text": "Four in ten homes have no mortgage, which points to long settled residents with problems that built up over years."}, {"icon": "people", "visual": "check", "value": "19.2%", "label": "Aged 65 or older", "text": "Nearly one in five residents is a senior, so bunions, arthritic joints and nerve changes are regular reasons to book."}, {"icon": "people", "visual": "check", "value": "27.3%", "label": "Speak Arabic at home", "text": "More than a quarter of residents speak Arabic, and a relative who can help explain is welcome at the visit."}],
		},
		{
			type: 'cards',
			id: 'what-we-treat',
			eyebrow: 'What we see',
			h2: "Which foot problems do Campbellfield patients book for?",
			intro: "With long standing foot problems in mind, these six pages cover what Campbellfield patients ask about most, and each one explains the visit.",
			cards: [{"icon": "heel", "title": "Bunion treatment", "text": "A bump at the base of the big toe that rubs in shoes, with ways to reduce the pressure.", "href": "/bunion-treatment"}, {"icon": "joint", "title": "Foot arthritis", "text": "Stiff, aching joints in the foot and ankle, with ways to share the load and keep moving.", "href": "/arthritis-in-foot-treatment"}, {"icon": "neuro", "title": "Foot neuropathy", "text": "Numb, tingling or burning feet, and how nerve changes are assessed.", "href": "/foot-neuropathy-treatment"}, {"icon": "scissors", "title": "Toenail cutting", "text": "Thick, hard or hard to reach nails are cut and shaped safely, with the cause looked at.", "href": "/toenail-cutting"}, {"icon": "heel", "title": "Plantar fasciitis", "text": "Sharp heel pain with the first steps of the day, and what usually helps it settle.", "href": "/plantar-fasciitis-treatment"}, {"icon": "people", "title": "NDIS podiatrist", "text": "How NDIS plan funding can be used for foot care, and who to ask first.", "href": "/ndis-podiatrist"}],
		},
		{
			type: 'band',
			id: 'getting-here',
			eyebrow: 'Getting here',
			h2: "Getting from Campbellfield to the clinic",
			text: "The clinic is about 12.3 km by road from the middle of Campbellfield, at 70 Central Park Avenue, Craigieburn, and it is open Monday to Saturday, 9am to 5pm. Book online or call, and ask for a time that suits your transport.",
			items: ["The shoes you wear most", "A list of your medicines", "Medicare card and health fund details", "A GP plan or NDIS plan details if they apply"],
			cta: { label: 'Book online', kind: 'book' },
		},
		{
			type: 'panels',
			id: 'right-clinic',
			eyebrow: 'Honest advice',
			h2: 'Is the Craigieburn clinic the right one for you?',
			intro: "Picking a podiatrist is partly about the trip, so the lists below say where the Craigieburn clinic helps and where a closer service is the better call.",
			yes: {"title": "The clinic is a good fit for", "items": ["A bunion that rubs in every shoe", "Aching foot joints that slow your walking", "Numb or tingling feet that need checking", "A fee or NDIS question to answer first"]},
			no: {"title": "Another service is better for", "items": ["Fever with spreading redness or swelling, which needs a GP or emergency care", "A foot sore that is not healing, which needs your GP promptly", "A simple nail trim, where a clinic nearer to Campbellfield saves the trip", "A joint problem that needs surgery, which is referred on"]},
			strip: [{"value": "12.3 km", "label": "by road from the middle of Campbellfield"}, {"value": "Long standing", "label": "foot problems assessed"}, {"value": "No referral", "label": "to book online"}],
			link: { label: 'Contact and directions', href: '/contact' },
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: "Campbellfield patients see Husein Al Zurifi, a podiatrist with a Bachelor of Podiatry from the University of South Australia. Long standing problems get a patient hearing first, and the plan is built around what you can manage at home between visits.",
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
			photo: { src: '/images/husein-al-zurifi.jpeg', alt: 'Husein Al Zurifi, podiatrist at Healing Motion Podiatry in Craigieburn' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: "Quick answers for Campbellfield patients, before you book." },
		{
			type: 'related',
			eyebrow: 'Related pages',
			h2: 'Related pages',
			cards: [{"icon": "pin", "title": "Podiatrist Craigieburn", "text": "Home page: all services at the Craigieburn clinic.", "href": "/"}, {"icon": "people", "title": "Podiatrist Coolaroo", "text": "A small neighbouring suburb, with funding explained.", "href": "/podiatrist-coolaroo"}, {"icon": "pin", "title": "Podiatrist Broadmeadows", "text": "A neighbouring suburb about 13.0 km by road.", "href": "/podiatrist-broadmeadows"}],
		},
	],
};

export default page;
