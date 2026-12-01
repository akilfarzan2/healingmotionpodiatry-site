/**
 * /podiatrist-kalkallo: suburb page, cluster G pilot batch. Front matter in src/content/page/podiatrist-kalkallo.mdx. Generated from
 * research/suburbs (ABS 2021 Census QuickStats, OSRM road distance from the clinic to the suburb centre, live SERP check).
 * Every number is a Census or routing figure; no landmark, club, school or competitor is named. Phase 0 and Phase 1 notes:
 * research/suburbs/. PRACTITIONER TO CONFIRM: kids age range, Saturday availability for every week, public holiday hours.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry for Kalkallo',
			art: 'generic',
			artSrc: '/images/hero/podiatrist-kalkallo.webp',
			artAlt: "Podiatrist Kalkallo: podiatrist examining a patient's foot at the Craigieburn clinic",
			chips: [{"icon": "child", "text": "Young families welcome"}, {"icon": "clock", "text": "Open Monday to Saturday, 9 to 5"}, {"icon": "check", "text": "No referral needed to book"}],
			
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'prose',
			id: 'why-kalkallo-is-different',
			eyebrow: 'The suburb',
			h2: "Why is foot care in Kalkallo different?",
			paragraphs: ["Kalkallo is one of the newest communities in Melbourne's north, and the 2021 Census shows it. The median age is 30, 28.8 percent of its 5,548 residents are under 15 and only 2.9 percent are 65 or older. Nearly three in four homes, 71.7 percent, carry a mortgage, and just 5.0 percent are owned outright, so most households are young families early in a first loan.", "That mix points to a certain kind of visit: a toddler who walks on tiptoes, a school child with flat feet, a parent whose heel hurts from long commutes. Anyone searching for a podiatrist from Kalkallo will find the clinic about 10.8 km away by road, on the way to the shops many families already use."],
			aside: {"title": "Kalkallo at a glance, 2021 Census", "items": ["5,548 residents, median age 30", "28.8 percent aged under 15", "Median household income $2,047 a week", "71.7 percent of homes have a mortgage"]},
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'census-facts',
			eyebrow: 'The numbers',
			h2: "What does the Census say about Kalkallo?",
			intro: "These are the 2021 Census results for the suburb of Kalkallo, and each one points to the kind of visit that is most likely.",
			tiles: [{"icon": "child", "visual": "check", "value": "28.8%", "label": "Under 15", "text": "Close to three in ten residents are children, so toe walking, flat feet and growing pains are what parents ask about first."}, {"icon": "card", "visual": "check", "value": "71.7%", "label": "Homes with a mortgage", "text": "Nearly three in four households are paying off a home, so the fee is confirmed when you book and no cost comes as a surprise."}, {"icon": "people", "visual": "check", "value": "27.7%", "label": "Speak Punjabi at home", "text": "Over a quarter of residents speak Punjabi, so a relative is welcome to join the visit and help explain the problem."}],
		},
		{
			type: 'cards',
			id: 'what-we-treat',
			eyebrow: 'What we see',
			h2: "Which foot problems do Kalkallo patients book for?",
			intro: "These six pages cover the problems Kalkallo parents most often raise, from toddlers to teenagers.",
			cards: [{"icon": "child", "title": "Kids podiatrist", "text": "A full check of a child's feet, legs and walking, with a clear answer for the parent.", "href": "/kids-podiatrist"}, {"icon": "prints", "title": "Toe walking in children", "text": "Tiptoe walking is common in toddlers, and the page explains when it is worth a closer look.", "href": "/toe-walking-children"}, {"icon": "flat", "title": "Children's flat feet", "text": "Flat feet in a child are usually painless, and the assessment tells you which need follow up.", "href": "/childrens-flat-feet-treatment"}, {"icon": "heel", "title": "Plantar fasciitis", "text": "Stabbing heel pain on the first steps of the morning, often in parents who are on their feet.", "href": "/plantar-fasciitis-treatment"}, {"icon": "toenail", "title": "Ingrown toenails", "text": "A sore, curved nail edge in a teenager or adult is treated early to avoid infection.", "href": "/ingrown-toenail-treatment"}, {"icon": "sport", "title": "Shin splints", "text": "Aching shins from running or school sport, with the training load behind them.", "href": "/shin-splints-treatment"}],
		},
		{
			type: 'band',
			id: 'getting-here',
			eyebrow: 'Getting here',
			h2: "Getting from Kalkallo to the clinic",
			text: "The clinic is about 10.8 km by road from the middle of Kalkallo, at 70 Central Park Avenue, Craigieburn, and it is open Monday to Saturday, 9am to 5pm. Book online and say whether the visit is for a child, an adult or both.",
			items: ["A child's school shoes and runners", "Any orthotics already in use", "Medicare cards and health fund details", "A GP plan if one has been prepared"],
			cta: { label: 'Book online', kind: 'book' },
		},
		{
			type: 'panels',
			id: 'right-clinic',
			eyebrow: 'Honest advice',
			h2: 'Is the Craigieburn clinic the right one for you?',
			intro: "Choosing a podiatrist matters when a clinic already operates in Kalkallo, so the lists below say where the Craigieburn clinic helps and where a closer service is the better call.",
			yes: {"title": "The clinic is a good fit for", "items": ["A toddler or child who walks on tiptoes", "A child with flat feet that tire or hurt", "Heel pain in an adult that has lasted weeks", "A fee you want explained before treatment"]},
			no: {"title": "Another service is better for", "items": ["Fever with spreading redness or swelling, which needs a GP or emergency care", "A sudden knock after which a child will not stand on the foot", "A bone or joint problem that needs surgery, which is referred on", "A simple nail trim, where the clinic in Kalkallo is closer"]},
			strip: [{"value": "10.8 km", "label": "by road from the middle of Kalkallo"}, {"value": "Toddlers to adults", "label": "assessed and explained"}, {"value": "No referral", "label": "to book online"}],
			link: { label: 'Contact and directions', href: '/contact' },
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: "Kalkallo patients see Husein Al Zurifi, a podiatrist with a Bachelor of Podiatry from the University of South Australia. A child's walking is watched as well as measured, and parents leave knowing what the findings mean and what to do next.",
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
			photo: { src: '/images/husein-al-zurifi.jpeg', alt: 'Husein Al Zurifi, podiatrist at Healing Motion Podiatry in Craigieburn' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: "Quick answers for Kalkallo patients, before you book." },
		{
			type: 'related',
			eyebrow: 'Related pages',
			h2: 'Related pages',
			cards: [{"icon": "pin", "title": "Podiatrist Craigieburn", "text": "Home page: the Craigieburn clinic and its services.", "href": "/"}, {"icon": "people", "title": "Podiatrist Donnybrook", "text": "The next young suburb north, about 11.7 km by road.", "href": "/podiatrist-donnybrook"}, {"icon": "pin", "title": "Podiatrist Mickleham", "text": "A growing suburb about 7.5 km by road.", "href": "/podiatrist-mickleham"}],
		},
	],
};

export default page;
