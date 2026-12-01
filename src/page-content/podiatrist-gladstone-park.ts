/**
 * /podiatrist-gladstone-park: suburb page, cluster G pilot batch. Front matter in src/content/page/podiatrist-gladstone-park.mdx. Generated from
 * research/suburbs (ABS 2021 Census QuickStats, OSRM road distance from the clinic to the suburb centre, live SERP check).
 * Every number is a Census or routing figure; no landmark, club, school or competitor is named. Phase 0 and Phase 1 notes:
 * research/suburbs/. PRACTITIONER TO CONFIRM: kids age range, Saturday availability for every week, public holiday hours.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry for Gladstone Park',
			art: 'generic',
			artSrc: '/images/hero/podiatrist-gladstone-park.webp',
			artAlt: "Podiatrist Gladstone Park: podiatrist examining a patient's foot at the Craigieburn clinic",
			chips: [{"icon": "shield", "text": "Diabetic foot checks"}, {"icon": "clock", "text": "Open Monday to Saturday, 9 to 5"}, {"icon": "check", "text": "No referral needed to book"}],
			
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'prose',
			id: 'why-gladstone-park-is-different',
			eyebrow: 'The suburb',
			h2: "Why is foot care in Gladstone Park different?",
			paragraphs: ["Gladstone Park is the oldest of the suburbs around Craigieburn. The 2021 Census gives it 8,213 residents with a median age of 42, and 23.8 percent are aged 65 or older, against 16.8 percent across Victoria. Only 17.1 percent are under 15. A visit from Gladstone Park is therefore more likely to be about nails, diabetic foot checks, arthritis, gout or a heel that has hurt for months.", "The Craigieburn clinic is about 16.9 km by road from the middle of Gladstone Park, and Gladstone Park has podiatry clinics of its own. If you are coming from Gladstone Park, the local options are closer, so the Craigieburn clinic suits those who want Saturday times, the diabetic foot check or a particular problem looked at."],
			aside: {"title": "Gladstone Park at a glance, 2021 Census", "items": ["8,213 residents, median age 42", "23.8 percent aged 65 or older", "42.9 percent of homes owned outright", "Median household income $1,452 a week"]},
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'census-facts',
			eyebrow: 'The numbers',
			h2: "What does the Census say about Gladstone Park?",
			intro: "These figures are the 2021 Census results for the suburb of Gladstone Park, and each one points to the kind of visit that is most likely.",
			tiles: [{"icon": "people", "visual": "check", "value": "23.8%", "label": "Aged 65 or older", "text": "Nearly a quarter of residents are 65 or older, against 16.8 percent in Victoria, so nail care, joints and circulation checks come first."}, {"icon": "shield", "visual": "check", "value": "42.9%", "label": "Homes owned outright", "text": "Homes owned outright point to long-settled residents, so regular foot care and review visits suit the suburb."}, {"icon": "people", "visual": "check", "value": "2.6", "label": "People per household", "text": "Households are smaller than in the new estates nearby, so a family member who can drive may help with the trip."}],
		},
		{
			type: 'cards',
			id: 'what-we-treat',
			eyebrow: 'What we see',
			h2: "Which foot problems do Gladstone Park patients book for?",
			intro: "Older residents of Gladstone Park most often need the six pages below, and each one explains the problem and what a visit includes.",
			cards: [{"icon": "shield", "title": "Diabetic foot check", "text": "Skin, nerve feeling and blood flow in the feet are checked, which matters where 23.8 percent of residents are 65 or older.", "href": "/diabetic-foot-check"}, {"icon": "scissors", "title": "Toenail cutting", "text": "Thick, hard or hard to reach nails are cut and shaped safely, and the cause is looked at.", "href": "/toenail-cutting"}, {"icon": "joint", "title": "Foot arthritis", "text": "Stiff, aching foot and ankle joints are assessed, with ways to share the load and keep walking.", "href": "/arthritis-in-foot-treatment"}, {"icon": "gout", "title": "Gout in the foot", "text": "A hot, swollen big toe joint that came on overnight needs a GP quickly, and the page covers follow-up care.", "href": "/gout-in-foot-treatment"}, {"icon": "neuro", "title": "Foot neuropathy", "text": "Numb, tingling or burning feet, and how nerve changes are assessed.", "href": "/foot-neuropathy-treatment"}, {"icon": "heel", "title": "Heel pain", "text": "A heel that has hurt for months, assessed for the cause and the load.", "href": "/heel-pain-treatment"}],
		},
		{
			type: 'band',
			id: 'getting-here',
			eyebrow: 'Getting here',
			h2: "Getting from Gladstone Park to the clinic",
			text: "The clinic is about 16.9 km by road from the middle of Gladstone Park, at 70 Central Park Avenue, Craigieburn, and it is open Monday to Saturday, 9am to 5pm. Book online or call, and ask for a time that suits your transport.",
			items: ["Your Medicare card and private health details", "A list of your medicines", "Your GP plan, if one has been prepared", "The shoes you wear most, and any orthotics"],
			cta: { label: 'Book online', kind: 'book' },
		},
		{
			type: 'panels',
			id: 'right-clinic',
			eyebrow: 'Honest advice',
			h2: 'Is the Craigieburn clinic the right one for you?',
			intro: "Searching for a podiatrist can mean a closer clinic is better, so a good fit is a foot problem that suits a booked visit, and the lists below say where the Craigieburn clinic helps and where a closer service is the better call.",
			yes: {"title": "The clinic is a good fit for", "items": ["A diabetic foot check that has fallen due", "Nails that are thick, sore or hard to cut", "Foot pain or stiffness that has lasted for weeks", "A Saturday time when other clinics may be shut"]},
			no: {"title": "Another service is better for", "items": ["Fever with spreading redness or swelling, which needs a GP or emergency care", "A foot sore that is not healing, which needs your GP promptly", "A simple nail trim, where a Gladstone Park clinic may be closer", "A joint problem that needs surgery, which is referred on"]},
			strip: [{"value": "16.9 km", "label": "by road from the middle of Gladstone Park"}, {"value": "Saturdays", "label": "when other clinics may be closed"}, {"value": "No referral", "label": "to book online"}],
			link: { label: 'Contact and directions', href: '/contact' },
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: "Gladstone Park patients see Husein Al Zurifi, a podiatrist with a Bachelor of Podiatry from the University of South Australia. Chronic conditions and general foot care are a regular part of the week, and each visit begins with a talk about what has changed.",
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
			photo: { src: '/images/husein-al-zurifi.jpeg', alt: 'Husein Al Zurifi, podiatrist at Healing Motion Podiatry in Craigieburn' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: "Quick answers for Gladstone Park patients, before you book." },
		{
			type: 'related',
			eyebrow: 'Related pages',
			h2: 'Related pages',
			cards: [{"icon": "pin", "title": "Podiatrist Craigieburn", "text": "Home page: services, hours and how to book.", "href": "/"}, {"icon": "people", "title": "Podiatrist Broadmeadows", "text": "The neighbouring suburb to the east, about 13 km by road from the clinic.", "href": "/podiatrist-broadmeadows"}, {"icon": "pin", "title": "Podiatrist Meadow Heights", "text": "A suburb about 9.8 km from the clinic, with funding explained.", "href": "/podiatrist-meadow-heights"}],
		},
	],
};

export default page;
