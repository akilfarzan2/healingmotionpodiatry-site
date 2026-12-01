/**
 * /podiatrist-attwood: suburb page, cluster G pilot batch. Front matter in src/content/page/podiatrist-attwood.mdx. Generated from
 * research/suburbs (ABS 2021 Census QuickStats, OSRM road distance from the clinic to the suburb centre, live SERP check).
 * Every number is a Census or routing figure; no landmark, club, school or competitor is named. Phase 0 and Phase 1 notes:
 * research/suburbs/. PRACTITIONER TO CONFIRM: kids age range, Saturday availability for every week, public holiday hours.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry for Attwood',
			art: 'generic',
			artSrc: '/images/hero/podiatrist-attwood.webp',
			artAlt: "Podiatrist Attwood: podiatrist examining a patient's foot at the Craigieburn clinic",
			chips: [{"icon": "insole", "text": "Custom orthotics made to fit"}, {"icon": "clock", "text": "Open Monday to Saturday, 9 to 5"}, {"icon": "check", "text": "No referral needed to book"}],
			
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'prose',
			id: 'why-attwood-is-different',
			eyebrow: 'The suburb',
			h2: "Why is foot care in Attwood different?",
			paragraphs: ["Attwood is a small, settled suburb of 3,309 people, and the 2021 Census describes a stable one. Just 7.9 percent of homes are rented, 40.8 percent are owned outright and 97.5 percent are separate houses with room for 2.4 vehicles each. A visit from Attwood is rarely urgent. It is usually a planned one, to deal with a problem that has been coming on over months or years.", "Attwood also has more teenagers and young adults than Victoria as a whole, with 15.5 percent aged 15 to 24, so sport and running injuries sit alongside a parent's bunion or a grandparent's arch pain. Anyone coming from Attwood will find the clinic about 13.5 km away by road."],
			aside: {"title": "Attwood at a glance, 2021 Census", "items": ["3,309 residents, median age 42", "40.8 percent of homes owned outright", "15.5 percent aged 15 to 24", "Median household income $2,209 a week"]},
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'census-facts',
			eyebrow: 'The numbers',
			h2: "What does the Census say about Attwood?",
			intro: "These are the 2021 Census results for the suburb of Attwood, and each one points to the kind of visit that is most likely.",
			tiles: [{"icon": "shield", "visual": "check", "value": "40.8%", "label": "Homes owned outright", "text": "Four in ten homes have no mortgage, which points to long settled residents with problems that built up slowly."}, {"icon": "sport", "visual": "check", "value": "15.5%", "label": "Aged 15 to 24", "text": "A larger share of teenagers and young adults than average, so running and ball sport injuries come up often."}, {"icon": "people", "visual": "check", "value": "2.4", "label": "Vehicles per dwelling", "text": "Most households have more than one car, so booking a time that suits two diaries is easy to arrange."}],
		},
		{
			type: 'cards',
			id: 'what-we-treat',
			eyebrow: 'What we see',
			h2: "Which foot problems do Attwood patients book for?",
			intro: "With a planned, longer term problem in mind, these six pages cover what Attwood patients ask about most, and each one explains the visit.",
			cards: [{"icon": "insole", "title": "Custom orthotics", "text": "Inserts made from your own assessment, to change where load lands as you stand and walk.", "href": "/custom-orthotics"}, {"icon": "growth", "title": "Achilles tendon pain", "text": "Stiffness and pain above the heel, often after a jump in running or sport.", "href": "/achilles-tendon-pain-treatment"}, {"icon": "flat", "title": "Foot arch pain", "text": "An aching arch after standing or walking, and what is behind it.", "href": "/foot-arch-pain"}, {"icon": "sport", "title": "Running gait analysis", "text": "How you run is watched and measured to see where the load builds.", "href": "/running-gait-analysis"}, {"icon": "heel", "title": "Bunion treatment", "text": "A bump at the base of the big toe, with ways to take the pressure off.", "href": "/bunion-treatment"}, {"icon": "pain", "title": "Ball of foot pain", "text": "A burning or bruised feeling under the toes, linked to footwear and load.", "href": "/ball-of-foot-pain-treatment"}],
		},
		{
			type: 'band',
			id: 'getting-here',
			eyebrow: 'Getting here',
			h2: "Getting from Attwood to the clinic",
			text: "The clinic is about 13.5 km by road from the middle of Attwood, at 70 Central Park Avenue, Craigieburn, and it is open Monday to Saturday, 9am to 5pm. Book online, choose a time and say what the visit is for.",
			items: ["Your running shoes or work boots", "Any orthotics already in use", "Medicare card and health fund details", "Notes on when the pain began"],
			cta: { label: 'Book online', kind: 'book' },
		},
		{
			type: 'panels',
			id: 'right-clinic',
			eyebrow: 'Honest advice',
			h2: 'Is the Craigieburn clinic the right one for you?',
			intro: "A good fit is a problem that suits a booked time, and the lists below say where the Craigieburn clinic helps and where another service is the better call.",
			yes: {"title": "The clinic is a good fit for", "items": ["An aching arch or heel that keeps returning", "A running habit that is causing pain", "A bunion or ball of foot pain in daily shoes", "A fee you want to know before treatment"]},
			no: {"title": "Another service is better for", "items": ["Fever with spreading redness or swelling, which needs a GP or emergency care", "A sudden injury where weight cannot go through the foot", "A joint problem that needs surgery, which is referred on", "A simple nail trim, where a clinic closer to home saves the trip"]},
			strip: [{"value": "13.5 km", "label": "by road from the middle of Attwood"}, {"value": "Planned visits", "label": "built around your routine"}, {"value": "No referral", "label": "to book online"}],
			link: { label: 'Contact and directions', href: '/contact' },
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: "Attwood patients see Husein Al Zurifi, a podiatrist with a Bachelor of Podiatry from the University of South Australia. Longer running problems get the time they need, with the plan matched to your work, footwear and training.",
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
			photo: { src: '/images/husein-al-zurifi.jpeg', alt: 'Husein Al Zurifi, podiatrist at Healing Motion Podiatry in Craigieburn' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: "Quick answers for Attwood patients, before you book." },
		{
			type: 'related',
			eyebrow: 'Related pages',
			h2: 'Related pages',
			cards: [{"icon": "pin", "title": "Podiatrist Craigieburn", "text": "Home page: services at the Craigieburn clinic.", "href": "/"}, {"icon": "people", "title": "Podiatrist Westmeadows", "text": "An older, settled suburb about 14.6 km by road.", "href": "/podiatrist-westmeadows"}, {"icon": "pin", "title": "Podiatrist Mickleham", "text": "A growing suburb about 7.5 km by road.", "href": "/podiatrist-mickleham"}],
		},
	],
};

export default page;
