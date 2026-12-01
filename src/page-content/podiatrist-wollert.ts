/**
 * /podiatrist-wollert: suburb page, cluster G pilot batch. Front matter in src/content/page/podiatrist-wollert.mdx. Generated from
 * research/suburbs (ABS 2021 Census QuickStats, OSRM road distance from the clinic to the suburb centre, live SERP check).
 * Every number is a Census or routing figure; no landmark, club, school or competitor is named. Phase 0 and Phase 1 notes:
 * research/suburbs/. PRACTITIONER TO CONFIRM: kids age range, Saturday availability for every week, public holiday hours.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry for Wollert',
			art: 'generic',
			artSrc: '/images/hero/podiatrist-wollert.webp',
			artAlt: "Podiatrist Wollert: podiatrist examining a patient's foot at the Craigieburn clinic",
			chips: [{"icon": "child", "text": "Children's feet a focus"}, {"icon": "clock", "text": "Open Monday to Saturday, 9 to 5"}, {"icon": "check", "text": "No referral needed to book"}],
			
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'prose',
			id: 'why-wollert-is-different',
			eyebrow: 'The suburb',
			h2: "Why is foot care in Wollert different?",
			paragraphs: ["Wollert is the youngest of the suburbs around Craigieburn. The 2021 Census gives it 24,407 residents with a median age of 30, 29.0 percent of them under 15 against 18.0 percent across Victoria, and just 4.6 percent aged 65 or older against 16.8 percent. A visit from Wollert is far more likely to be about a child's heel, a teenager's sport injury or a parent's foot pain than about age-related problems.", "Wollert is also the farthest of our nearby suburbs, about 15 km by road from the clinic. If you are coming from Wollert, Saturday times are worth asking for, since a family trip that size fits a weekend better than the school run."],
			aside: {"title": "Wollert at a glance, 2021 Census", "items": ["24,407 residents, median age 30", "29.0 percent aged under 15", "Median household income $1,979 a week", "Only 11.2 percent of homes are owned outright"]},
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'census-facts',
			eyebrow: 'The numbers',
			h2: "What does the Census say about Wollert?",
			intro: "These figures are the 2021 Census results for the suburb of Wollert, and each one points to the kind of foot problem a Wollert visit is likely to be about.",
			tiles: [{"icon": "child", "visual": "check", "value": "29.0%", "label": "Under 15", "text": "Almost three in ten residents are children, so Sever's disease, flat feet and toe walking are the questions parents ask first."}, {"icon": "people", "visual": "check", "value": "4.6%", "label": "Aged 65 or older", "text": "Very few older residents means diabetic foot and age-related joint visits are rarer here than in other suburbs we serve."}, {"icon": "card", "visual": "check", "value": "62.6%", "label": "Homes with a mortgage", "text": "Most Wollert homes are mortgaged, so the fee and any rebate are explained when you book, before treatment begins."}],
		},
		{
			type: 'cards',
			id: 'what-we-treat',
			eyebrow: 'What we see',
			h2: "Which foot problems do Wollert patients book for?",
			intro: "With a children's focus, Wollert's young population shapes which pages matter most, and the six below are where most families start.",
			cards: [{"icon": "child", "title": "Kids podiatrist", "text": "A check of growing feet and walking, often booked after a school or sport report.", "href": "/kids-podiatrist"}, {"icon": "prints", "title": "Toe walking in children", "text": "Walking on the toes is common early on, and an assessment shows when it needs a closer look.", "href": "/toe-walking-children"}, {"icon": "growth", "title": "Sever's disease", "text": "Heel pain in active children, linked to growth spurts and sport, with advice for parents.", "href": "/severs-disease-treatment"}, {"icon": "flat", "title": "Children's flat feet", "text": "Low arches are normal in young children, so the question is pain, tiring or tripping.", "href": "/childrens-flat-feet-treatment"}, {"icon": "sport", "title": "Sports podiatrist", "text": "Teenagers' running and ball sport injuries, and the load behind them.", "href": "/sports-podiatrist"}, {"icon": "toenail", "title": "Ingrown toenails", "text": "Sore nail edges in teenagers and adults are treated early, before they get worse.", "href": "/ingrown-toenail-treatment"}],
		},
		{
			type: 'band',
			id: 'getting-here',
			eyebrow: 'Getting here',
			h2: "Getting from Wollert to the clinic",
			text: "The clinic is about 15 km by road from the middle of Wollert, at 70 Central Park Avenue, Craigieburn, and it is open Monday to Saturday, 9am to 5pm. Choose a Saturday or a time away from peak traffic, and say whether the visit is for you or a child.",
			items: ["School shoes and sport shoes for a child", "Any orthotics already worn", "Your Medicare card and health fund details", "A GP plan, if one has been prepared"],
			cta: { label: 'Book online', kind: 'book' },
		},
		{
			type: 'panels',
			id: 'right-clinic',
			eyebrow: 'Honest advice',
			h2: 'Is the Craigieburn clinic the right one for you?',
			intro: "Choosing a podiatrist can mean a longer trip, so a trip of 15 km is worth making for the right problem, and the lists below say where the Craigieburn clinic helps and where a closer or different service is the better call.",
			yes: {"title": "The clinic is a good fit for", "items": ["A child with heel pain after sport", "A teenager whose ankle or shin keeps flaring up", "Foot pain that has lasted more than a few days", "Wanting the fee explained before treatment"]},
			no: {"title": "Another service is better for", "items": ["Fever with spreading redness or swelling, which needs a GP or emergency care", "A fall or knock after which a child cannot stand on the foot", "A bone or joint problem that needs surgery, which is referred on", "A simple nail trim, where a clinic closer to Wollert saves the trip"]},
			strip: [{"value": "15 km", "label": "by road from the middle of Wollert"}, {"value": "Saturdays", "label": "for working parents"}, {"value": "No referral", "label": "to book online"}],
			link: { label: 'Contact and directions', href: '/contact' },
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: "Wollert families see Husein Al Zurifi, a podiatrist with a Bachelor of Podiatry from the University of South Australia. Children's feet are assessed with a plain explanation for parents, and teenagers' sport injuries are looked at for the load behind them.",
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
			photo: { src: '/images/husein-al-zurifi.jpeg', alt: 'Husein Al Zurifi, podiatrist at Healing Motion Podiatry in Craigieburn' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: "Quick answers for Wollert patients, before you book." },
		{
			type: 'related',
			eyebrow: 'Related pages',
			h2: 'Related pages',
			cards: [{"icon": "pin", "title": "Podiatrist Craigieburn", "text": "Home page: the Craigieburn clinic, its services and hours.", "href": "/"}, {"icon": "people", "title": "Podiatrist Mickleham", "text": "Another northern suburb, about 7.5 km from the clinic.", "href": "/podiatrist-mickleham"}, {"icon": "pin", "title": "Podiatrist Greenvale", "text": "A family suburb about 10 km from the clinic.", "href": "/podiatrist-greenvale"}],
		},
	],
};

export default page;
