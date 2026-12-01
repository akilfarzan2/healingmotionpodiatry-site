/**
 * /podiatrist-tullamarine: suburb page, cluster G pilot batch. Front matter in src/content/page/podiatrist-tullamarine.mdx. Generated from
 * research/suburbs (ABS 2021 Census QuickStats, OSRM road distance from the clinic to the suburb centre, live SERP check).
 * Every number is a Census or routing figure; no landmark, club, school or competitor is named. Phase 0 and Phase 1 notes:
 * research/suburbs/. PRACTITIONER TO CONFIRM: kids age range, Saturday availability for every week, public holiday hours.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry for Tullamarine',
			art: 'generic',
			artSrc: '/images/hero/podiatrist-tullamarine.webp',
			artAlt: "Podiatrist Tullamarine: podiatrist examining a patient's foot at the Craigieburn clinic",
			chips: [{"icon": "shield", "text": "Diabetic foot checks"}, {"icon": "clock", "text": "Saturday times available"}, {"icon": "check", "text": "No referral needed to book"}],
			
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'prose',
			id: 'why-tullamarine-is-different',
			eyebrow: 'The suburb',
			h2: "Why is foot care in Tullamarine different?",
			paragraphs: ["Tullamarine is an older, smaller household suburb. The 2021 Census counts 6,733 residents with a median age of 39, and 20.1 percent are 65 or older, against 16.8 percent across Victoria. Households average only 2.3 people, the smallest in our group, and 39.6 percent of homes are semi-detached, nearly three times the Victorian share of 13.9 percent. Only 15.1 percent of residents are under 15, so adult and senior foot care leads the visits.", "Tullamarine is also the farthest suburb on our list, about 19.0 km by road, and a podiatry clinic operates within the suburb itself. A person coming from Tullamarine should compare distance first, and the Craigieburn clinic suits those who want a Saturday time or a problem the clinic focuses on."],
			aside: {"title": "Tullamarine at a glance, 2021 Census", "items": ["6,733 residents, median age 39", "20.1 percent aged 65 or older", "2.3 people in the average household", "Median household income $1,404 a week"]},
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'census-facts',
			eyebrow: 'The numbers',
			h2: "What does the Census say about Tullamarine?",
			intro: "These are the 2021 Census results for the suburb of Tullamarine, and each one points to the kind of visit that is most likely.",
			tiles: [{"icon": "people", "visual": "check", "value": "20.1%", "label": "Aged 65 or older", "text": "One resident in five is a senior, so circulation checks, joint pain and tendon problems are regular reasons to book."}, {"icon": "people", "visual": "check", "value": "2.3", "label": "People per household", "text": "The smallest households of our suburbs, so many patients come alone and a lift from a relative or friend may help."}, {"icon": "people", "visual": "check", "value": "39.6%", "label": "Semi-detached homes", "text": "Far more townhouses and units than the state average, which fits smaller, older households."}],
		},
		{
			type: 'cards',
			id: 'what-we-treat',
			eyebrow: 'What we see',
			h2: "Which foot problems do Tullamarine patients book for?",
			intro: "With older adults in mind, these six pages cover what Tullamarine patients ask about most, and each one explains the visit.",
			cards: [{"icon": "shield", "title": "Diabetic foot check", "text": "Feeling, skin and blood flow are tested to catch changes early, and the page says how often.", "href": "/diabetic-foot-check"}, {"icon": "joint", "title": "Foot arthritis", "text": "Aching, stiff joints in the foot and ankle, with ways to keep walking comfortably.", "href": "/arthritis-in-foot-treatment"}, {"icon": "growth", "title": "Achilles tendon pain", "text": "Stiffness and pain above the heel, often after a jump in walking or sport.", "href": "/achilles-tendon-pain-treatment"}, {"icon": "firstaid", "title": "Ankle sprains", "text": "A rolled ankle is treated early, with advice to lower the chance of another.", "href": "/ankle-sprain-treatment"}, {"icon": "insole", "title": "Custom orthotics", "text": "Inserts made from your own assessment, to change where load lands as you stand and walk.", "href": "/custom-orthotics"}, {"icon": "heel", "title": "Bunion treatment", "text": "A bump at the base of the big toe that rubs in shoes, with ways to ease the pressure.", "href": "/bunion-treatment"}],
		},
		{
			type: 'band',
			id: 'getting-here',
			eyebrow: 'Getting here',
			h2: "Getting from Tullamarine to the clinic",
			text: "The clinic is about 19.0 km by road from the middle of Tullamarine, at 70 Central Park Avenue, Craigieburn, and it is open Monday to Saturday, 9am to 5pm. Book online or call, and ask for a time that suits your transport.",
			items: ["The shoes you wear most", "A list of your medicines", "Medicare card and health fund details", "A GP plan or recent diabetes results"],
			cta: { label: 'Book online', kind: 'book' },
		},
		{
			type: 'panels',
			id: 'right-clinic',
			eyebrow: 'Honest advice',
			h2: 'Is the Craigieburn clinic the right one for you?',
			intro: "With a clinic inside Tullamarine itself, the lists below say honestly where the Craigieburn clinic is worth the longer trip and where a closer service is the better call.",
			yes: {"title": "The clinic is a good fit for", "items": ["A diabetic foot check that has come due", "Heel or Achilles pain that needs a plan", "A Saturday time that suits your week", "A fee you want to hear before treatment"]},
			no: {"title": "Another service is better for", "items": ["Fever with spreading redness or swelling, which needs a GP or emergency care", "A foot sore that is not healing, which needs your GP promptly", "A simple nail trim, where the clinic in Tullamarine is far nearer", "A joint problem that needs surgery, which is referred on"]},
			strip: [{"value": "19.0 km", "label": "by road from the middle of Tullamarine"}, {"value": "Saturdays", "label": "when weekday clinics are shut"}, {"value": "No referral", "label": "to book online"}],
			link: { label: 'Contact and directions', href: '/contact' },
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: "Tullamarine patients see Husein Al Zurifi, a podiatrist with a Bachelor of Podiatry from the University of South Australia. Chronic conditions and general foot care are a regular part of the week, and each visit begins with a talk about what has changed.",
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
			photo: { src: '/images/husein-al-zurifi.jpeg', alt: 'Husein Al Zurifi, podiatrist at Healing Motion Podiatry in Craigieburn' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: "Quick answers for Tullamarine patients, before you book." },
		{
			type: 'related',
			eyebrow: 'Related pages',
			h2: 'Related pages',
			cards: [{"icon": "pin", "title": "Podiatrist Craigieburn", "text": "Home page: services, hours and how to book.", "href": "/"}, {"icon": "people", "title": "Podiatrist Westmeadows", "text": "An older, settled suburb about 14.6 km by road.", "href": "/podiatrist-westmeadows"}, {"icon": "pin", "title": "Podiatrist Gladstone Park", "text": "A neighbouring suburb with diabetic foot checks in focus.", "href": "/podiatrist-gladstone-park"}],
		},
	],
};

export default page;
