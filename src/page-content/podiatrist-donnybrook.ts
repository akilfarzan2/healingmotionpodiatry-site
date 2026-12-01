/**
 * /podiatrist-donnybrook: suburb page, cluster G pilot batch. Front matter in src/content/page/podiatrist-donnybrook.mdx. Generated from
 * research/suburbs (ABS 2021 Census QuickStats, OSRM road distance from the clinic to the suburb centre, live SERP check).
 * Every number is a Census or routing figure; no landmark, club, school or competitor is named. Phase 0 and Phase 1 notes:
 * research/suburbs/. PRACTITIONER TO CONFIRM: kids age range, Saturday availability for every week, public holiday hours.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry for Donnybrook',
			art: 'generic',
			artSrc: '/images/hero/podiatrist-donnybrook.webp',
			artAlt: "Podiatrist Donnybrook: podiatrist examining a patient's foot at the Craigieburn clinic",
			chips: [{"icon": "child", "text": "Children's sport and growth"}, {"icon": "clock", "text": "Open Monday to Saturday, 9 to 5"}, {"icon": "check", "text": "No referral needed to book"}],
			
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'prose',
			id: 'why-donnybrook-is-different',
			eyebrow: 'The suburb',
			h2: "Why is foot care in Donnybrook different?",
			paragraphs: ["Donnybrook is the smallest suburb in this group, with 2,100 residents in the 2021 Census, and one of the youngest. The median age is 30, 25.2 percent of residents are under 15 and only 2.9 percent are 65 or older. Household income is among the highest nearby, and 72.6 percent of homes are being paid off. A small number of busy families fill the suburb.", "For those families the likely visit is a child with a sore heel after weekend sport, a teenager with aching shins or a parent who has put off a nail problem. Anyone coming from Donnybrook will find the clinic about 11.7 km away by road, with Saturday times that work around a sport roster."],
			aside: {"title": "Donnybrook at a glance, 2021 Census", "items": ["2,100 residents, median age 30", "25.2 percent aged under 15", "Median household income $2,207 a week", "72.6 percent of homes have a mortgage"]},
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'census-facts',
			eyebrow: 'The numbers',
			h2: "What does the Census say about Donnybrook?",
			intro: "These are the 2021 Census results for the suburb of Donnybrook, and each one points to the kind of visit that is most likely.",
			tiles: [{"icon": "child", "visual": "check", "value": "25.2%", "label": "Under 15", "text": "One resident in four is a child, so heel pain linked to growth and weekend sport is the question parents ask first."}, {"icon": "people", "visual": "check", "value": "2.9%", "label": "Aged 65 or older", "text": "Hardly any older residents, so age related visits are rare and children's feet, sport and work strains come first."}, {"icon": "people", "visual": "check", "value": "21.4%", "label": "Speak Punjabi at home", "text": "Over one in five residents speak Punjabi, so a grandparent or relative is welcome at the visit to help explain."}],
		},
		{
			type: 'cards',
			id: 'what-we-treat',
			eyebrow: 'What we see',
			h2: "Which foot problems do Donnybrook patients book for?",
			intro: "With a child'S growth and sport in mind, these six pages cover what Donnybrook parents ask about most, and each one explains the visit.",
			cards: [{"icon": "child", "title": "Kids podiatrist", "text": "Feet, legs and walking checked in a calm visit, with the findings explained to the parent.", "href": "/kids-podiatrist"}, {"icon": "growth", "title": "Sever's disease", "text": "Heel pain in an active child, linked to growth spurts and sport, with advice to ease it.", "href": "/severs-disease-treatment"}, {"icon": "prints", "title": "Toe walking in children", "text": "Walking on the toes past the early years is assessed for tight calves and other causes.", "href": "/toe-walking-children"}, {"icon": "sport", "title": "Shin splints", "text": "A dull ache along the shin during running or sport, and the load behind it.", "href": "/shin-splints-treatment"}, {"icon": "heel", "title": "Heel pain", "text": "Pain under or behind the heel in a teenager or adult, assessed for its cause.", "href": "/heel-pain-treatment"}, {"icon": "toenail", "title": "Ingrown toenails", "text": "A red, tender nail edge is treated early, whether in a teenager or an adult.", "href": "/ingrown-toenail-treatment"}],
		},
		{
			type: 'band',
			id: 'getting-here',
			eyebrow: 'Getting here',
			h2: "Getting from Donnybrook to the clinic",
			text: "The clinic is about 11.7 km by road from the middle of Donnybrook, at 70 Central Park Avenue, Craigieburn, and it is open Monday to Saturday, 9am to 5pm. Book online, choose a Saturday if sport fills the week, and say whether the visit is for a child.",
			items: ["A child's sport boots and school shoes", "Any orthotics already in use", "Medicare cards and health fund details", "A GP plan if one has been prepared"],
			cta: { label: 'Book online', kind: 'book' },
		},
		{
			type: 'panels',
			id: 'right-clinic',
			eyebrow: 'Honest advice',
			h2: 'Is the Craigieburn clinic the right one for you?',
			intro: "Choosing a podiatrist for a child means weighing the trip, so the lists below say where the Craigieburn clinic helps and where another service is the better call.",
			yes: {"title": "The clinic is a good fit for", "items": ["A child with heel pain after sport or growth spurts", "A teenager with shin or ankle aches", "A child who walks on the toes", "A fee you want to hear before treatment"]},
			no: {"title": "Another service is better for", "items": ["Fever with spreading redness or swelling, which needs a GP or emergency care", "A fall after which a child will not put weight on the foot", "A bone or joint problem that needs surgery, which is referred on", "A simple nail trim, where a closer clinic saves the trip"]},
			strip: [{"value": "11.7 km", "label": "by road from the middle of Donnybrook"}, {"value": "Saturdays", "label": "around the sport roster"}, {"value": "No referral", "label": "to book online"}],
			link: { label: 'Contact and directions', href: '/contact' },
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: "Donnybrook families see Husein Al Zurifi, a podiatrist with a Bachelor of Podiatry from the University of South Australia. Active children get an assessment that looks at how they move and train, with advice that fits the sport they play.",
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
			photo: { src: '/images/husein-al-zurifi.jpeg', alt: 'Husein Al Zurifi, podiatrist at Healing Motion Podiatry in Craigieburn' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: "Quick answers for Donnybrook patients, before you book." },
		{
			type: 'related',
			eyebrow: 'Related pages',
			h2: 'Related pages',
			cards: [{"icon": "pin", "title": "Podiatrist Craigieburn", "text": "Home page: all services at the Craigieburn clinic.", "href": "/"}, {"icon": "people", "title": "Podiatrist Kalkallo", "text": "The nearest young suburb, about 10.8 km by road.", "href": "/podiatrist-kalkallo"}, {"icon": "pin", "title": "Podiatrist Wollert", "text": "A large young suburb about 15 km from the clinic.", "href": "/podiatrist-wollert"}],
		},
	],
};

export default page;
