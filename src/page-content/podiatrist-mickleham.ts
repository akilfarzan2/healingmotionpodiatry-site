/**
 * /podiatrist-mickleham: suburb page, cluster G pilot batch. Front matter in src/content/page/podiatrist-mickleham.mdx. Generated from
 * research/suburbs (ABS 2021 Census QuickStats, OSRM road distance from the clinic to the suburb centre, live SERP check).
 * Every number is a Census or routing figure; no landmark, club, school or competitor is named. Phase 0 and Phase 1 notes:
 * research/suburbs/. PRACTITIONER TO CONFIRM: kids age range, Saturday availability for every week, public holiday hours.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry for Mickleham',
			art: 'generic',
			artSrc: '/images/hero/podiatrist-mickleham.webp',
			artAlt: "Podiatrist Mickleham: podiatrist examining a patient's foot at the Craigieburn clinic",
			chips: [{"icon": "child", "text": "Children's feet and sport"}, {"icon": "clock", "text": "Open Monday to Saturday, 9 to 5"}, {"icon": "check", "text": "No referral needed to book"}],
			
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'prose',
			id: 'why-mickleham-is-different',
			eyebrow: 'The suburb',
			h2: "Why is foot care in Mickleham different?",
			paragraphs: ["Mickleham is a young, fast-growing suburb. The 2021 Census counts 17,452 residents with a median age of 29, 29.3 percent of them under 15 and only 3.6 percent aged 65 or older, against 16.8 percent across Victoria. Nearly every home, 98.3 percent, is a separate house, and 66.7 percent of homes carry a mortgage, the highest share of the suburbs we serve. A visit from Mickleham is usually about children's feet, sport or the first aches of working life.", "Mickleham is also the closest of our nearby suburbs, about 7.5 km by road from the clinic. If you are coming from Mickleham, that makes a booked time before school or after work realistic, and a Saturday time is available too."],
			aside: {"title": "Mickleham at a glance, 2021 Census", "items": ["17,452 residents, median age 29", "29.3 percent aged under 15", "Median household income $1,968 a week", "66.7 percent of homes have a mortgage"]},
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'census-facts',
			eyebrow: 'The numbers',
			h2: "What does the Census say about Mickleham?",
			intro: "These figures are the 2021 Census results for the suburb of Mickleham, and each one points to the kind of visit that is most likely.",
			tiles: [{"icon": "child", "visual": "check", "value": "29.3%", "label": "Under 15", "text": "Nearly a third of residents are children, so growing-foot problems and school sport injuries are the common reasons to book."}, {"icon": "people", "visual": "check", "value": "3.6%", "label": "Aged 65 or older", "text": "Very few older residents, so age-related visits are rare, and sport, running and heel pain come first."}, {"icon": "card", "visual": "check", "value": "66.7%", "label": "Homes with a mortgage", "text": "Two in three homes carry a mortgage, so the fee is confirmed when you book, before treatment begins."}],
		},
		{
			type: 'cards',
			id: 'what-we-treat',
			eyebrow: 'What we see',
			h2: "Which foot problems do Mickleham patients book for?",
			intro: "Mickleham families and young adults most often need the six pages below, and each one explains the problem and the visit.",
			cards: [{"icon": "child", "title": "Kids podiatrist", "text": "Growing feet are checked and explained to parents, often after a school or sport concern.", "href": "/kids-podiatrist"}, {"icon": "sport", "title": "Sports podiatrist", "text": "Football, netball and running injuries, with the training load behind them.", "href": "/sports-podiatrist"}, {"icon": "growth", "title": "Sever's disease", "text": "Heel pain in active children, common during growth spurts.", "href": "/severs-disease-treatment"}, {"icon": "heel", "title": "Heel pain", "text": "Working parents on their feet often get heel pain that builds over weeks.", "href": "/heel-pain-treatment"}, {"icon": "sport", "title": "Running gait analysis", "text": "Your running pattern assessed to see where load builds.", "href": "/running-gait-analysis"}, {"icon": "firstaid", "title": "Ankle sprains", "text": "A rolled ankle is treated early, with advice to lower the chance of another.", "href": "/ankle-sprain-treatment"}],
		},
		{
			type: 'band',
			id: 'getting-here',
			eyebrow: 'Getting here',
			h2: "Getting from Mickleham to the clinic",
			text: "The clinic is about 7.5 km by road from the middle of Mickleham, at 70 Central Park Avenue, Craigieburn, and it is open Monday to Saturday, 9am to 5pm. Book online, pick a time and say whether the visit is for you or a child.",
			items: ["School shoes and sport shoes for a child", "Running shoes, if the visit is about running", "Your Medicare card and health fund details", "A GP plan, if you have one"],
			cta: { label: 'Book online', kind: 'book' },
		},
		{
			type: 'panels',
			id: 'right-clinic',
			eyebrow: 'Honest advice',
			h2: 'Is the Craigieburn clinic the right one for you?',
			intro: "A good fit is a problem with feet, ankles or lower legs that can wait for a booked time, and the lists below say where the clinic helps and where another service is the right call.",
			yes: {"title": "The clinic is a good fit for", "items": ["A child with heel pain or tired feet", "A running or ball sport injury that keeps returning", "Pain in the foot or ankle for more than a few days", "A fee you want explained before treatment"]},
			no: {"title": "Another service is better for", "items": ["Fever with spreading redness or swelling, which needs a GP or emergency care", "A sudden injury where weight cannot go through the foot", "A bone or joint problem that needs surgery, which is referred on", "A simple nail trim, where a clinic closer to Mickleham saves the trip"]},
			strip: [{"value": "7.5 km", "label": "by road from the middle of Mickleham"}, {"value": "Saturdays", "label": "for working families"}, {"value": "No referral", "label": "to book online"}],
			link: { label: 'Contact and directions', href: '/contact' },
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: "Mickleham patients see Husein Al Zurifi, a podiatrist with a Bachelor of Podiatry from the University of South Australia. Sports injuries and children's feet are a regular part of the week, and the plan is built from an assessment of how you stand and move.",
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
			photo: { src: '/images/husein-al-zurifi.jpeg', alt: 'Husein Al Zurifi, podiatrist at Healing Motion Podiatry in Craigieburn' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: "Quick answers for Mickleham patients, before you book." },
		{
			type: 'related',
			eyebrow: 'Related pages',
			h2: 'Related pages',
			cards: [{"icon": "pin", "title": "Podiatrist Craigieburn", "text": "Home page: all services at the Craigieburn clinic.", "href": "/"}, {"icon": "people", "title": "Podiatrist Wollert", "text": "A large young suburb, about 15 km from the clinic.", "href": "/podiatrist-wollert"}, {"icon": "pin", "title": "Podiatrist Greenvale", "text": "A family suburb about 10 km from the clinic.", "href": "/podiatrist-greenvale"}],
		},
	],
};

export default page;
