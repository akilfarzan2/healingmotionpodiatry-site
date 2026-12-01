/**
 * /podiatrist-broadmeadows: suburb page, cluster G pilot batch. Front matter in src/content/page/podiatrist-broadmeadows.mdx. Generated from
 * research/suburbs (ABS 2021 Census QuickStats, OSRM road distance from the clinic to the suburb centre, live SERP check).
 * Every number is a Census or routing figure; no landmark, club, school or competitor is named. Phase 0 and Phase 1 notes:
 * research/suburbs/. PRACTITIONER TO CONFIRM: kids age range, Saturday availability for every week, public holiday hours.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry for Broadmeadows',
			art: 'generic',
			artSrc: '/images/hero/podiatrist-broadmeadows.webp',
			artAlt: "Podiatrist Broadmeadows: podiatrist examining a patient's foot at the Craigieburn clinic",
			chips: [{"icon": "card", "text": "Fees explained before you book"}, {"icon": "clock", "text": "Open Monday to Saturday, 9 to 5"}, {"icon": "check", "text": "No referral needed to book"}],
			
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'prose',
			id: 'why-broadmeadows-is-different',
			eyebrow: 'The suburb',
			h2: "Why is foot care in Broadmeadows different?",
			paragraphs: ["Broadmeadows has 12,524 residents, and the 2021 Census shows a suburb where 48.9 percent of homes are rented, against 28.5 percent across Victoria, and where 12.0 percent of dwellings are flats. Households here have an average of 1.6 vehicles, the fewest of any suburb we serve. Getting to a clinic takes planning, and so does paying for it, so a visit is built around both questions from the start.", "The clinic is about 13.0 km by road from the middle of Broadmeadows. From Broadmeadows you can ask for the fee, the Medicare rebate and any NDIS funding to be explained when you call, before a time is chosen."],
			aside: {"title": "Broadmeadows at a glance, 2021 Census", "items": ["12,524 residents, median age 32", "48.9 percent of homes are rented", "1.6 vehicles per dwelling", "Median household income $1,151 a week"]},
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'census-facts',
			eyebrow: 'The numbers',
			h2: "What does the Census say about Broadmeadows?",
			intro: "These are the 2021 Census results for the suburb of Broadmeadows, and each one affects how a podiatry visit is planned.",
			tiles: [{"icon": "card", "visual": "check", "value": "48.9%", "label": "Homes rented", "text": "Nearly half of homes are rented, so a clear fee at booking and no surprises on the day matter to most households."}, {"icon": "people", "visual": "check", "value": "1.6", "label": "Vehicles per dwelling", "text": "Fewer cars per home than anywhere else we serve, so ask a relative for a lift or plan the trip before you book."}, {"icon": "people", "visual": "check", "value": "73.3%", "label": "Speak another language at home", "text": "Arabic, Turkish and Urdu are the main home languages, and a relative is welcome to help explain the problem."}],
		},
		{
			type: 'cards',
			id: 'what-we-treat',
			eyebrow: 'What we see',
			h2: "Which foot problems do Broadmeadows patients book for?",
			intro: "When choosing a podiatrist, funding comes first for many Broadmeadows households, followed by the skin and nail problems that return without regular care.",
			cards: [{"icon": "card", "title": "Bulk billing and Medicare", "text": "How the Medicare rebate works for podiatry, and the questions to ask before you book.", "href": "/bulk-billing-podiatrist"}, {"icon": "people", "title": "NDIS podiatrist", "text": "How NDIS plan funding can be used for foot care, and who to ask first.", "href": "/ndis-podiatrist"}, {"icon": "pain", "title": "Callus treatment", "text": "Thick, hard patches under the heel or ball of the foot are reduced and their cause found.", "href": "/callus-treatment"}, {"icon": "pain", "title": "Corn removal", "text": "A small, hard, painful spot from pressure or friction is treated, with advice on footwear.", "href": "/corn-removal"}, {"icon": "shield", "title": "Diabetic foot check", "text": "Skin, nerve feeling and blood flow are checked to catch changes before they become sores.", "href": "/diabetic-foot-check"}, {"icon": "child", "title": "Kids podiatrist", "text": "A children's check of feet, legs and walking, explained simply to parent and child.", "href": "/kids-podiatrist"}],
		},
		{
			type: 'funding',
			id: 'funding',
			eyebrow: 'Fees and funding',
			h2: "How do Medicare, bulk billing and NDIS work for a Broadmeadows visit?",
			intro: "The cost is worked out before the visit, and the three routes below cover most Broadmeadows patients.",
			cols: [{"icon": "doctor", "title": "A GP care plan", "text": "Your GP prepares a chronic condition management plan, and Medicare then rebates up to 5 allied health visits a year."}, {"icon": "card", "title": "Private health", "text": "Many extras covers rebate podiatry, so check your annual limit before you book."}, {"icon": "people", "title": "NDIS funding", "text": "Foot care can sit within some NDIS plans, so ask your plan manager or support coordinator first."}],
			note: "General information only, and the fee for your own visit is confirmed when you book. Read the bulk billing and NDIS pages for the detail.",
			links: [{"label": "Bulk billing podiatrist", "href": "/bulk-billing-podiatrist"}, {"label": "NDIS podiatrist", "href": "/ndis-podiatrist"}],
		},
		{
			type: 'band',
			id: 'getting-here',
			eyebrow: 'Getting here',
			h2: "Getting from Broadmeadows to the clinic",
			text: "The clinic is about 13.0 km by road from the middle of Broadmeadows, at 70 Central Park Avenue, Craigieburn, and it is open Monday to Saturday, 9am to 5pm. Call or book online, ask about the fee and arrange your transport before the day.",
			items: ["Medicare card and private health details", "A GP plan, if one has been prepared", "NDIS plan details, if they apply", "The shoes you wear most"],
			cta: { label: 'Book online', kind: 'book' },
		},
		{
			type: 'panels',
			id: 'right-clinic',
			eyebrow: 'Honest advice',
			h2: 'Is the Craigieburn clinic the right one for you?',
			intro: "Finding a podiatrist can come down to cost and transport, so the lists below say where the Craigieburn clinic helps and where a service closer to Broadmeadows is the better call.",
			yes: {"title": "The clinic is a good fit for", "items": ["Hard skin or a corn that hurts when you walk", "A diabetic foot check that has come due", "A fee, rebate or NDIS question to answer first", "A time you can reach by car or lift"]},
			no: {"title": "Another service is better for", "items": ["Fever with spreading redness or swelling, which needs a GP or emergency care", "A foot sore that is not healing, which needs your GP promptly", "A simple nail trim, where a closer clinic saves the trip", "A joint problem that needs surgery, which is referred on"]},
			strip: [{"value": "13.0 km", "label": "by road from the middle of Broadmeadows"}, {"value": "Fee confirmed", "label": "when you book"}, {"value": "No referral", "label": "to book online"}],
			link: { label: 'Contact and directions', href: '/contact' },
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: "Broadmeadows patients see Husein Al Zurifi, a podiatrist with a Bachelor of Podiatry from the University of South Australia. Cost and transport are discussed openly at booking, and the treatment plan is kept to what you can follow in daily life.",
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
			photo: { src: '/images/husein-al-zurifi.jpeg', alt: 'Husein Al Zurifi, podiatrist at Healing Motion Podiatry in Craigieburn' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: "Quick answers for Broadmeadows patients, before you book." },
		{
			type: 'related',
			eyebrow: 'Related pages',
			h2: 'Related pages',
			cards: [{"icon": "pin", "title": "Podiatrist Craigieburn", "text": "Home page: the Craigieburn clinic, hours and services.", "href": "/"}, {"icon": "people", "title": "Podiatrist Meadow Heights", "text": "A neighbouring suburb, with funding explained.", "href": "/podiatrist-meadow-heights"}, {"icon": "pin", "title": "Podiatrist Gladstone Park", "text": "A neighbouring suburb with diabetic foot checks in focus.", "href": "/podiatrist-gladstone-park"}],
		},
	],
};

export default page;
