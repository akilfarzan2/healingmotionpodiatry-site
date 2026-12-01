/**
 * /podiatrist-coolaroo: suburb page, cluster G pilot batch. Front matter in src/content/page/podiatrist-coolaroo.mdx. Generated from
 * research/suburbs (ABS 2021 Census QuickStats, OSRM road distance from the clinic to the suburb centre, live SERP check).
 * Every number is a Census or routing figure; no landmark, club, school or competitor is named. Phase 0 and Phase 1 notes:
 * research/suburbs/. PRACTITIONER TO CONFIRM: kids age range, Saturday availability for every week, public holiday hours.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry for Coolaroo',
			art: 'generic',
			artSrc: '/images/hero/podiatrist-coolaroo.webp',
			artAlt: "Podiatrist Coolaroo: podiatrist examining a patient's foot at the Craigieburn clinic",
			chips: [{"icon": "card", "text": "Fees explained before you book"}, {"icon": "clock", "text": "Open Monday to Saturday, 9 to 5"}, {"icon": "check", "text": "No referral needed to book"}],
			note: "Income figures on this page are Census data, and any fee is confirmed when you book. Price figures here are general guides only.",
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'prose',
			id: 'why-coolaroo-is-different',
			eyebrow: 'The suburb',
			h2: "Why is foot care in Coolaroo different?",
			paragraphs: ["Coolaroo is a small suburb of 3,193 people with the lowest household income of any suburb we serve. The 2021 Census puts it well below Craigieburn's. Age is spread evenly, with 19.4 percent of residents under 15 and 19.4 percent aged 65 or older, so one suburb brings both school children and retirees. A visit from Coolaroo starts with the cost, and the fee and any rebate are explained before treatment.", "The clinic is about 12.0 km by road from the middle of Coolaroo. From Coolaroo you can ask about the Medicare chronic condition plan and NDIS funding when you call, before a time is chosen."],
			aside: {"title": "Coolaroo at a glance, 2021 Census", "items": ["3,193 residents, median age 37", "Median household income $1,025 a week", "19.4 percent aged 65 or older", "Arabic and Turkish are the main languages at home"]},
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'census-facts',
			eyebrow: 'The numbers',
			h2: "What does the Census say about Coolaroo?",
			intro: "These are the 2021 Census results for the suburb of Coolaroo, and each one affects how a podiatry visit is planned.",
			tiles: [{"icon": "card", "visual": "check", "value": "$1,025", "label": "Weekly household income", "text": "The lowest of the suburbs we serve, so the Medicare plan, private health rebates and NDIS options come first."}, {"icon": "people", "visual": "check", "value": "19.4%", "label": "Aged 65 or older", "text": "Nearly one in five residents is a senior, so nail care, joint pain and circulation checks are regular reasons to book."}, {"icon": "people", "visual": "check", "value": "66.6%", "label": "Speak another language at home", "text": "Arabic, Turkish and Assyrian are the main home languages, so a relative is welcome to help explain the problem."}],
		},
		{
			type: 'cards',
			id: 'what-we-treat',
			eyebrow: 'What we see',
			h2: "Which foot problems do Coolaroo patients book for?",
			intro: "When choosing a podiatrist, funding comes first for many Coolaroo households, followed by the nail, joint and skin problems that return without regular care.",
			cards: [{"icon": "card", "title": "Bulk billing and Medicare", "text": "How the Medicare rebate works for podiatry, and what to ask before you book.", "href": "/bulk-billing-podiatrist"}, {"icon": "people", "title": "NDIS podiatrist", "text": "How NDIS plan funding can be used for foot care, and who to ask first.", "href": "/ndis-podiatrist"}, {"icon": "scissors", "title": "Toenail cutting", "text": "Thick, curved or hard to reach nails are trimmed and shaped safely.", "href": "/toenail-cutting"}, {"icon": "shield", "title": "Diabetic foot check", "text": "Feeling, skin and blood flow are tested to catch changes early.", "href": "/diabetic-foot-check"}, {"icon": "joint", "title": "Foot arthritis", "text": "Aching, stiff joints in the foot and ankle, with ways to keep walking comfortably.", "href": "/arthritis-in-foot-treatment"}, {"icon": "child", "title": "Kids podiatrist", "text": "A children's check of feet and walking, with plain advice for parents.", "href": "/kids-podiatrist"}],
		},
		{
			type: 'funding',
			id: 'funding',
			eyebrow: 'Fees and funding',
			h2: "How do Medicare, bulk billing and NDIS work for a Coolaroo visit?",
			intro: "The cost is worked out before the visit, and the three routes below cover most Coolaroo patients.",
			cols: [{"icon": "doctor", "title": "A GP care plan", "text": "Your GP prepares a chronic condition management plan, and Medicare then rebates up to 5 allied health visits a year."}, {"icon": "card", "title": "Private health", "text": "Many extras covers rebate podiatry, so check your annual limit before you book."}, {"icon": "people", "title": "NDIS funding", "text": "Foot care can sit within some NDIS plans, so ask your plan manager or support coordinator first."}],
			note: "General information only, and the fee for your own visit is confirmed when you book. Read the bulk billing and NDIS pages for the detail.",
			links: [{"label": "Bulk billing podiatrist", "href": "/bulk-billing-podiatrist"}, {"label": "NDIS podiatrist", "href": "/ndis-podiatrist"}],
		},
		{
			type: 'band',
			id: 'getting-here',
			eyebrow: 'Getting here',
			h2: "Getting from Coolaroo to the clinic",
			text: "The clinic is about 12.0 km by road from the middle of Coolaroo, at 70 Central Park Avenue, Craigieburn, and it is open Monday to Saturday, 9am to 5pm. Call or book online, ask about the fee and plan your transport before the day.",
			items: ["Medicare card and private health details", "A GP plan, if one has been prepared", "NDIS plan details, if they apply", "The shoes you wear most"],
			cta: { label: 'Book online', kind: 'book' },
		},
		{
			type: 'panels',
			id: 'right-clinic',
			eyebrow: 'Honest advice',
			h2: 'Is the Craigieburn clinic the right one for you?',
			intro: "Finding a podiatrist can come down to cost and travel, so the lists below say where the Craigieburn clinic helps and where a service closer to Coolaroo is the better call.",
			yes: {"title": "The clinic is a good fit for", "items": ["Thick or hard to cut nails that need regular care", "A diabetic foot check that has come due", "Aching foot joints that slow your walking", "A fee, rebate or NDIS question to answer first"]},
			no: {"title": "Another service is better for", "items": ["Fever with spreading redness or swelling, which needs a GP or emergency care", "A foot sore that is not healing, which needs your GP promptly", "A simple nail trim, where a clinic nearer to Coolaroo saves the trip", "A joint problem that needs surgery, which is referred on"]},
			strip: [{"value": "12.0 km", "label": "by road from the middle of Coolaroo"}, {"value": "Fee confirmed", "label": "when you book"}, {"value": "No referral", "label": "to book online"}],
			link: { label: 'Contact and directions', href: '/contact' },
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: "Coolaroo patients see Husein Al Zurifi, a podiatrist with a Bachelor of Podiatry from the University of South Australia. Cost is discussed openly at booking, and the treatment plan is kept to what you can follow in daily life.",
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
			photo: { src: '/images/husein-al-zurifi.jpeg', alt: 'Husein Al Zurifi, podiatrist at Healing Motion Podiatry in Craigieburn' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: "Quick answers for Coolaroo patients, before you book." },
		{
			type: 'related',
			eyebrow: 'Related pages',
			h2: 'Related pages',
			cards: [{"icon": "pin", "title": "Podiatrist Craigieburn", "text": "Home page: services, hours and how to book.", "href": "/"}, {"icon": "people", "title": "Podiatrist Broadmeadows", "text": "A neighbouring suburb, with funding explained.", "href": "/podiatrist-broadmeadows"}, {"icon": "pin", "title": "Podiatrist Roxburgh Park", "text": "A large family suburb about 8.3 km by road.", "href": "/podiatrist-roxburgh-park"}],
		},
	],
};

export default page;
