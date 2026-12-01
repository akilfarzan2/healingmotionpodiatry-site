/**
 * /podiatrist-meadow-heights: suburb page, cluster G pilot batch. Front matter in src/content/page/podiatrist-meadow-heights.mdx. Generated from
 * research/suburbs (ABS 2021 Census QuickStats, OSRM road distance from the clinic to the suburb centre, live SERP check).
 * Every number is a Census or routing figure; no landmark, club, school or competitor is named. Phase 0 and Phase 1 notes:
 * research/suburbs/. PRACTITIONER TO CONFIRM: kids age range, Saturday availability for every week, public holiday hours.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry for Meadow Heights',
			art: 'generic',
			artSrc: '/images/hero/podiatrist-meadow-heights.webp',
			artAlt: "Podiatrist Meadow Heights: podiatrist examining a patient's foot at the Craigieburn clinic",
			chips: [{"icon": "card", "text": "Fees explained before you book"}, {"icon": "clock", "text": "Open Monday to Saturday, 9 to 5"}, {"icon": "check", "text": "No referral needed to book"}],
			note: "Income figures on this page are Census data, and any fee is confirmed when you book. Price figures here are general guides only.",
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'prose',
			id: 'why-meadow-heights-is-different',
			eyebrow: 'The suburb',
			h2: "Why is foot care in Meadow Heights different?",
			paragraphs: ["Meadow Heights has 14,890 residents, and the 2021 Census puts median household income at $1,274 a week, against $1,798 in Craigieburn. Cost is therefore a real part of the decision for many households, and 30.5 percent rent their home. A visit from Meadow Heights is planned around the funding, so the fee, any Medicare rebate and any NDIS funding are worked through before treatment starts.", "Meadow Heights is about 9.8 km by road from the clinic. If you are coming from Meadow Heights, ask about the Medicare chronic condition plan first, since one plan can cover up to five allied health visits a year, as the bulk billing page explains."],
			aside: {"title": "Meadow Heights at a glance, 2021 Census", "items": ["14,890 residents, median age 34", "Median household income $1,274 a week", "30.5 percent of homes are rented", "Turkish and Arabic are the main languages at home"]},
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'census-facts',
			eyebrow: 'The numbers',
			h2: "What does the Census say about Meadow Heights?",
			intro: "These figures are the 2021 Census results for the suburb of Meadow Heights, and each one affects how a podiatry visit is planned.",
			tiles: [{"icon": "card", "visual": "check", "value": "$1,274", "label": "Weekly household income", "text": "Income is lower than in Craigieburn, so the Medicare plan, private health rebates and NDIS options are covered first."}, {"icon": "people", "visual": "check", "value": "30.5%", "label": "Homes rented", "text": "Nearly a third of homes are rented, so a fee confirmed at booking and no surprises on the day matter more."}, {"icon": "people", "visual": "check", "value": "76.5%", "label": "Speak another language at home", "text": "Three in four residents speak a language other than English, mainly Turkish and Arabic, so bring a family member if it helps."}],
		},
		{
			type: 'cards',
			id: 'what-we-treat',
			eyebrow: 'What we see',
			h2: "Which foot problems do Meadow Heights patients book for?",
			intro: "When looking for a podiatrist, funding pages come first for Meadow Heights, followed by the foot problems that most often need regular care.",
			cards: [{"icon": "card", "title": "Bulk billing and Medicare", "text": "How the Medicare rebate works for podiatry, and what to ask before you book.", "href": "/bulk-billing-podiatrist"}, {"icon": "people", "title": "NDIS podiatrist", "text": "How NDIS plan funding can be used for foot care, and what to ask first.", "href": "/ndis-podiatrist"}, {"icon": "shield", "title": "Diabetic foot check", "text": "Skin, feeling and circulation checked, to catch problems early and protect the feet.", "href": "/diabetic-foot-check"}, {"icon": "scissors", "title": "Toenail cutting", "text": "Safe, routine care for thick, hard or hard to reach nails.", "href": "/toenail-cutting"}, {"icon": "pain", "title": "Foot pain", "text": "Pain in more than one spot, or with no clear cause, is the place to start.", "href": "/foot-pain-treatment"}, {"icon": "child", "title": "Kids podiatrist", "text": "A check of children's feet and walking, with advice for parents.", "href": "/kids-podiatrist"}],
		},
		{
			type: 'funding',
			id: 'funding',
			eyebrow: 'Fees and funding',
			h2: "How do Medicare, bulk billing and NDIS work for a Meadow Heights visit?",
			intro: "Funding is worked out before the visit, and the three routes below cover most Meadow Heights patients.",
			cols: [{"icon": "doctor", "title": "A GP care plan", "text": "Your GP prepares a chronic condition management plan, and Medicare rebates up to 5 allied health visits a year."}, {"icon": "card", "title": "Private health", "text": "Many extras covers rebate podiatry, so check your limit before you book."}, {"icon": "people", "title": "NDIS funding", "text": "Foot care can sit within some NDIS plans, so ask your plan manager or support coordinator."}],
			note: "General information only, and the fee for your own visit is confirmed when you book. Read the bulk billing and NDIS pages for the detail.",
			links: [{"label": "Bulk billing podiatrist", "href": "/bulk-billing-podiatrist"}, {"label": "NDIS podiatrist", "href": "/ndis-podiatrist"}],
		},
		{
			type: 'band',
			id: 'getting-here',
			eyebrow: 'Getting here',
			h2: "Getting from Meadow Heights to the clinic",
			text: "The clinic is about 9.8 km by road from the middle of Meadow Heights, at 70 Central Park Avenue, Craigieburn, and it is open Monday to Saturday, 9am to 5pm. Book online or call, and ask about the fee when you book.",
			items: ["Your Medicare card and private health details", "Your GP plan, if one has been prepared", "NDIS plan details, if they apply", "The shoes you wear most, and any orthotics"],
			cta: { label: 'Book online', kind: 'book' },
		},
		{
			type: 'panels',
			id: 'right-clinic',
			eyebrow: 'Honest advice',
			h2: 'Is the Craigieburn clinic the right one for you?',
			intro: "Choosing a podiatrist often comes down to cost, so a good fit is a foot or lower leg problem where the cost is clear before you start, and the lists below say where the clinic helps and where another service is better.",
			yes: {"title": "The clinic is a good fit for", "items": ["Aching feet or heels that have lasted a few days", "Nails that are thick, sore or hard to cut", "A diabetic foot check that has fallen due", "A fee, rebate or NDIS question you want answered first"]},
			no: {"title": "Another service is better for", "items": ["Fever with spreading redness or swelling, which needs a GP or emergency care", "A foot sore that is not healing, which needs your GP promptly", "A joint problem that needs surgery, which is referred on", "A clinic closer to Meadow Heights, if distance is the main issue"]},
			strip: [{"value": "9.8 km", "label": "by road from the middle of Meadow Heights"}, {"value": "Fee confirmed", "label": "when you book"}, {"value": "No referral", "label": "to book online"}],
			link: { label: 'Contact and directions', href: '/contact' },
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: "Meadow Heights patients see Husein Al Zurifi, a podiatrist with a Bachelor of Podiatry from the University of South Australia. The fee, any Medicare rebate and any NDIS funding are talked through before treatment is agreed.",
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
			photo: { src: '/images/husein-al-zurifi.jpeg', alt: 'Husein Al Zurifi, podiatrist at Healing Motion Podiatry in Craigieburn' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: "Quick answers for Meadow Heights patients, before you book." },
		{
			type: 'related',
			eyebrow: 'Related pages',
			h2: 'Related pages',
			cards: [{"icon": "pin", "title": "Podiatrist Craigieburn", "text": "Home page: services, hours and the Craigieburn clinic.", "href": "/"}, {"icon": "pin", "title": "Podiatrist Roxburgh Park", "text": "The neighbouring suburb, about 8.3 km by road from the clinic.", "href": "/podiatrist-roxburgh-park"}, {"icon": "people", "title": "Podiatrist Broadmeadows", "text": "The next suburb south, about 13 km by road.", "href": "/podiatrist-broadmeadows"}],
		},
	],
};

export default page;
