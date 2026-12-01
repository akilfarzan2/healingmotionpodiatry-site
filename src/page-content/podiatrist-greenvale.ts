/**
 * /podiatrist-greenvale: suburb page, cluster G pilot batch. Front matter in src/content/page/podiatrist-greenvale.mdx. Generated from
 * research/suburbs (ABS 2021 Census QuickStats, OSRM road distance from the clinic to the suburb centre, live SERP check).
 * Every number is a Census or routing figure; no landmark, club, school or competitor is named. Phase 0 and Phase 1 notes:
 * research/suburbs/. PRACTITIONER TO CONFIRM: kids age range, Saturday availability for every week, public holiday hours.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry for Greenvale',
			art: 'generic',
			artSrc: '/images/hero/podiatrist-greenvale.webp',
			artAlt: "Podiatrist Greenvale: podiatrist examining a patient's foot at the Craigieburn clinic",
			chips: [{"icon": "child", "text": "Families and children welcome"}, {"icon": "clock", "text": "Open Monday to Saturday, 9 to 5"}, {"icon": "check", "text": "No referral needed to book"}],
			
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'prose',
			id: 'why-greenvale-is-different',
			eyebrow: 'The suburb',
			h2: "Why is foot care in Greenvale different?",
			paragraphs: ["Greenvale is a young suburb of 21,274 people. The 2021 Census puts 21.3 percent of residents under 15, against 18.0 percent across Victoria, and only 10.6 percent aged 65 or older, against 16.8 percent. Most visits from Greenvale are therefore about growing feet, school sport and working-age heel pain, more than age-related problems.", "Nearly every Greenvale home, 96.8 percent, is a separate house, and the typical household has 3.2 people and 2.4 vehicles, so a family visit is simple to organise by car. If you are coming from Greenvale, the Craigieburn clinic is about 10 km away by road, and the Saturday session suits families who cannot get time off on a weekday."],
			aside: {"title": "Greenvale at a glance, 2021 Census", "items": ["21,274 residents, median age 35", "Median household income $2,262 a week", "53.8 percent of homes have a mortgage", "50.4 percent speak only English at home"]},
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'census-facts',
			eyebrow: 'The numbers',
			h2: "What does the Census say about Greenvale?",
			intro: "These figures are the 2021 Census results for the suburb of Greenvale, and each one changes what a visit is likely to be about.",
			tiles: [{"icon": "child", "visual": "check", "value": "21.3%", "label": "Under 15", "text": "Children are a bigger share of Greenvale than of Victoria, so heel pain and flat feet in active kids come up often."}, {"icon": "card", "visual": "check", "value": "53.8%", "label": "Homes with a mortgage", "text": "More than half of Greenvale homes carry a mortgage, so the fee is confirmed when you book, before treatment begins."}, {"icon": "people", "visual": "check", "value": "50.4%", "label": "English only at home", "text": "Half of residents use another language at home, mainly Turkish, Arabic and Italian, so bring a family member if it helps to explain the problem."}],
		},
		{
			type: 'cards',
			id: 'what-we-treat',
			eyebrow: 'What we see',
			h2: "Which foot problems do Greenvale patients book for?",
			intro: "The mix of Greenvale patients leans towards families, so the pages below are the ones most often needed from the suburb.",
			cards: [{"icon": "child", "title": "Kids podiatrist", "text": "A check of a child's feet, legs and walking, with plain advice for parents.", "href": "/kids-podiatrist"}, {"icon": "growth", "title": "Sever's disease", "text": "Heel pain in a growing, sporty child is common at Greenvale school ages.", "href": "/severs-disease-treatment"}, {"icon": "flat", "title": "Children's flat feet", "text": "Most flat feet settle with time, and an assessment shows which ones need a closer look.", "href": "/childrens-flat-feet-treatment"}, {"icon": "sport", "title": "Sports podiatrist", "text": "Running, football and netball injuries, and the load that keeps bringing them back.", "href": "/sports-podiatrist"}, {"icon": "heel", "title": "Heel pain", "text": "Parents on their feet all day often put their own heel pain last.", "href": "/heel-pain-treatment"}, {"icon": "insole", "title": "Custom orthotics", "text": "Devices made from your own assessment, for adults and older children.", "href": "/custom-orthotics"}],
		},
		{
			type: 'band',
			id: 'getting-here',
			eyebrow: 'Getting here',
			h2: "Getting from Greenvale to the clinic",
			text: "The clinic is about 10 km by road from the middle of Greenvale, at 70 Central Park Avenue, Craigieburn, and it is open Monday to Saturday, 9am to 5pm. Book online, pick a time and say whether the visit is for you or for a child.",
			items: ["School shoes and sport shoes for a child", "Any orthotics you wear now", "Your Medicare card and private health details", "Your GP plan, if you have one"],
			cta: { label: 'Book online', kind: 'book' },
		},
		{
			type: 'panels',
			id: 'right-clinic',
			eyebrow: 'Honest advice',
			h2: 'Is the Craigieburn clinic the right one for you?',
			intro: "A good fit is a visit about feet and lower legs that can wait, and the lists below say where the clinic helps and where another service is the right call.",
			yes: {"title": "The clinic is a good fit for", "items": ["A child with sore heels or tired feet", "A footy or netball injury that keeps coming back", "Pain in the foot that has lasted more than a few days", "A fee you want to hear before any treatment"]},
			no: {"title": "Another service is better for", "items": ["Fever with spreading redness or swelling, which needs a GP or emergency care", "A sudden injury where you cannot put weight on the foot", "A joint problem that needs surgery, which is referred on", "A clinic closer to home, if distance is your main concern"]},
			strip: [{"value": "10 km", "label": "by road from the middle of Greenvale"}, {"value": "Saturdays", "label": "for working families"}, {"value": "No referral", "label": "to book online"}],
			link: { label: 'Contact and directions', href: '/contact' },
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: "Greenvale patients see Husein Al Zurifi, a podiatrist with a Bachelor of Podiatry from the University of South Australia. Each visit starts with a conversation about the problem, then an assessment of the feet, legs and walking, before any treatment.",
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
			photo: { src: '/images/husein-al-zurifi.jpeg', alt: 'Husein Al Zurifi, podiatrist at Healing Motion Podiatry in Craigieburn' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: "Quick answers for Greenvale patients, before you book." },
		{
			type: 'related',
			eyebrow: 'Related pages',
			h2: 'Related pages',
			cards: [{"icon": "pin", "title": "Podiatrist Craigieburn", "text": "Home page: every service the Craigieburn clinic offers.", "href": "/"}, {"icon": "pin", "title": "Podiatrist Roxburgh Park", "text": "The neighbouring suburb and how it differs.", "href": "/podiatrist-roxburgh-park"}, {"icon": "people", "title": "Podiatrist Mickleham", "text": "Another northern suburb, about 7.5 km from the clinic.", "href": "/podiatrist-mickleham"}],
		},
	],
};

export default page;
