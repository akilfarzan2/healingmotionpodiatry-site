/**
 * /plantar-fasciitis-treatment: section copy and layout order (condition page, second designed page). Front matter
 * (title, description, H1, capsule, FAQ, quick facts) lives in src/content/page/plantar-fasciitis-treatment.mdx.
 * {{keys}} are filled from facts.json. No price figures on this page (price rule); funding wording only.
 * Evidence, read November 2026: Sports Medicine Australia fact sheet (recovery within a year), Healthdirect (see a doctor
 * after 8 weeks; causes), a US orthopaedic hospital patient guide (about 95% avoid surgery), a 2014 systematic review of
 * shockwave therapies (23 studies), the 2018 BJSM orthoses review, MBS item 10962. Sources are named in plain text, never linked.
 * Layout: hero, prose, cards (bento), band, steps, compare, panels, facts (soft), funding, profile, faq, related. No two neighbours alike.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/plantar-fasciitis-treatment-craigieburn.webp',
			artAlt: "Plantar fasciitis treatment in Craigieburn: person holding the sole and heel of a bare foot with heel pain",
			chips: [
				{ icon: 'heel', text: 'Heel pain assessed first' },
				{ icon: 'clock', text: 'Open Monday to Saturday, 9 to 5' },
				{ icon: 'pin', text: '70 Central Park Avenue, Craigieburn' },
			],
			ctas: [
				{ label: 'Book online', kind: 'book' },
				{ label: '', kind: 'call' },
			],
		},
		{
			type: 'prose',
			id: 'what-is-plantar-fasciitis',
			eyebrow: 'What it is',
			h2: 'What is plantar fasciitis?',
			paragraphs: [
				'Plantar fasciitis is pain under the heel caused by overload of the plantar fascia, the thick band of tissue that runs from the heel bone along the sole to the toes. Plantar fasciitis treatment starts by confirming that band is the source, because other problems can cause heel pain too.',
				'The usual pattern is sharp plantar fascia pain with your first steps after waking or after sitting. It eases as you move and can return after long periods on your feet. It is more common in runners and in people who spend long hours on hard surfaces.',
				'A podiatrist can tell plantar fasciitis from a heel spur, bursitis, a fat pad problem or a stress fracture, and each is treated differently. A podiatrist for plantar fasciitis starts with that assessment, then reviews your shoes, work and training.',
			],
			aside: {
				title: 'Signs of plantar fasciitis',
				items: [
					'Sharp pain under the heel',
					'Worst with the first steps in the morning',
					'Eases as you warm up, then returns',
					'Aching along the arch',
					'Flares after long days on your feet',
				],
			},
		},
		{
			type: 'cards',
			id: 'what-causes-plantar-fasciitis',
			tone: 'soft',
			layout: 'bento',
			eyebrow: 'Causes',
			h2: 'What causes plantar fasciitis?',
			intro: 'Plantar fasciitis comes from repeated load on the fascia, and most people have more than one contributing factor. Your assessment finds yours.',
			cards: [
				{ icon: 'pain', art: 'heel-pain', title: 'An overloaded plantar fascia', text: 'Repeated strain on the band under your foot is the usual cause, often after more walking, running or standing than your heel is used to.', href: '/heel-pain-treatment' },
				{ icon: 'leg', title: 'Tight or weak calves', text: 'Tight or weak calf muscles raise the pull on the heel and the fascia.', href: '/achilles-tendon-pain-treatment' },
				{ icon: 'flat', title: 'Flat feet or high arches', text: 'Foot shape changes how weight spreads across the sole, and so how hard the fascia works.', href: '/flat-feet-treatment' },
				{ icon: 'shoe', title: 'Shoes with little support', text: 'Worn shoes, flat soles and sudden footwear changes can set heel pain off. Arch support can offload it.', href: '/custom-orthotics' },
				{ icon: 'sport', title: 'Running and sport', text: 'Added distance or speed loads the heel faster than it adapts.', href: '/running-gait-analysis' },
				{ icon: 'bone', title: 'A heel spur alongside', text: 'A heel spur is a bony growth that often causes no pain. It can show up on a scan next to plantar fasciitis.', href: '/heel-spur-treatment' },
			],
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to see a podiatrist',
			h2: 'When should you see a podiatrist about heel pain?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Sharp heel pain on your first steps each morning',
				'Heel pain lasting longer than a couple of weeks',
				'Pain that returns whenever you walk or stand longer',
				'Heel or arch pain that is changing how you walk',
				'Pain that rest and shoe changes have not settled',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'how-plantar-fasciitis-treatment-works',
			eyebrow: 'The process',
			h2: 'How plantar fasciitis treatment works, step by step',
			intro: 'Plantar fasciitis podiatry care happens in four steps: assessment, diagnosis, treatment plan and review. Your plantar fasciitis podiatrist explains each one, so you know what is being done and why.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, shoes, activity and the exact spot of pain are recorded, and the heel, arch and calf are examined.' },
				{ icon: 'search', title: 'Diagnosis', text: 'Plantar fasciitis is separated from other heel problems, with referral for ultrasound, X-ray or a GP review when needed.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Plantar fasciitis taping, stretching and strengthening, footwear advice or orthotics are chosen to suit your heel, work and shoes.' },
				{ icon: 'check', title: 'Review', text: 'Pain, walking and load are rechecked. If plantar fasciitis treatment is not working, the plan changes.' },
			],
		},
		{
			type: 'compare',
			id: 'plantar-fasciitis-treatment-options',
			eyebrow: 'Treatment options',
			h2: 'Plantar fasciitis treatment options: first-line care and what comes next',
			intro: 'Therapy for plantar fasciitis usually starts with simple measures and adds more only if the heel is slow to settle. This table shows what each stage can include and why it is chosen.',
			left: { title: 'First-line care', tag: 'Start here' },
			right: { title: 'If pain persists', tag: 'Add or change' },
			rows: [
				{ label: 'Pain relief', left: 'Taping, activity changes, calf and foot stretching', right: 'Orthotics, where they suit you' },
				{ label: 'Load on the heel', left: 'Supportive footwear and heel cushioning', right: 'Custom orthotics, if assessment finds a foot-shape cause' },
				{ label: 'Strength', left: 'Calf and foot strengthening you do at home', right: 'A progressed program, reviewed at each visit' },
				{ label: 'Short-term offloading', left: 'Rest from the activity that sets it off', right: 'A night splint or walking boot, if advised' },
				{ label: 'Timing', left: 'Weeks, with changes you can start now', right: 'Considered when pain lasts beyond a few weeks' },
				{ label: 'Review', left: 'Pain and walking checked at follow-up', right: 'Plan reassessed, with referral on if it is not settling' },
			],
			note: 'Research is mixed. A 2018 review of 19 trials found custom and ready-made orthoses performed similarly for plantar heel pain. Your plan follows your assessment.',
		},
		{
			type: 'panels',
			id: 'when-to-see-a-gp-first',
			eyebrow: 'Honest advice',
			h2: 'When plantar fasciitis treatment is not the next step',
			intro: 'Plantar fasciitis treatment suits typical heel pain, but some symptoms need a GP or urgent care first. Your podiatrist tells you when that applies.',
			yes: {
				title: 'Start with a podiatrist when',
				items: [
					'Sharp pain under the heel with your first steps after rest',
					'Heel pain that has lasted more than a couple of weeks',
					'Pain that returns each time you build up walking or standing',
					'Heel pain linked to shoes, flat feet or high arches',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'The pain began after a fall or sudden injury',
					'You cannot put weight on the foot',
					'The foot is red, hot or swollen, or you have a fever',
					'You have numbness, tingling or burning in the foot',
				],
			},
			strip: [
				{ value: 'Assessment first', label: 'before any treatment plan' },
				{ value: 'Other causes checked', label: 'so the right problem is treated' },
				{ value: 'Referral on', label: 'when you need a GP or imaging' },
			],
			link: { label: 'Compare other causes of heel pain', href: '/heel-pain-treatment' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'recovery-timing',
			eyebrow: 'Good to know',
			h2: 'How long does plantar fasciitis take to settle?',
			intro: 'Most cases improve, but plantar fasciitis treatment time varies from person to person, and a year is a long time to walk in pain. These are the published figures, and your own timeline depends on your load, footwear and how long the heel has been sore.',
			tiles: [
				{ icon: 'clock', visual: 'steps', value: 'Within a year', label: 'Most cases improve', text: 'Sports Medicine Australia reports most people improve within a year. Treatment aims to ease the pain meanwhile.' },
				{ icon: 'calendar', visual: 'check', value: '8 weeks', label: 'When to get it checked', text: 'Healthdirect advises seeing your doctor if plantar fasciitis symptoms last longer than 8 weeks.' },
				{ icon: 'shield', visual: 'range', range: { from: 0, to: 95, max: 100, unit: '%' }, value: 'About 95%', label: 'Avoid surgery', text: 'A US orthopaedic hospital guide says about 95% of people with plantar fasciitis do not need surgery.' },
			],
		},
		{
			type: 'funding',
			id: 'plantar-fasciitis-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Plantar fasciitis treatment cost and rebates',
			intro: 'What does plantar fasciitis treatment cost at a podiatrist? Your fee is confirmed when you book, before treatment starts, and rebates may reduce what you pay.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan can rebate podiatry visits, up to 5 allied health visits a year. It rebates the consultation, not devices such as orthotics.' },
				{ icon: 'shield', title: 'Private health', text: 'Extras cover may rebate consultations and orthotics, depending on your fund and level of cover. Check your annual limit before you book.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'We are an NDIS-friendly clinic, so ask whether treatment sits within your plan. DVA and compensable patients should ask us about referral requirements first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist at Healing Motion Podiatry in Craigieburn. Every plantar fasciitis plan starts with an assessment of the heel, the foot and how you load it, and treatment is recommended only when it fits the problem.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'insole', title: 'Custom orthotics', text: 'Prescribed after an assessment, when your foot shape or movement links to the heel pain.', href: '/custom-orthotics' },
				{ icon: 'leg', title: 'Achilles tendon pain', text: 'Pain along the tendon above the heel can feel similar. See how it differs and how it is treated.', href: '/achilles-tendon-pain-treatment' },
				{ icon: 'heel', title: 'Heel pain treatment', text: 'Other causes of heel pain, how they differ from plantar fasciitis and how each is treated.', href: '/heel-pain-treatment' },
			],
		},
	],
};

export default page;
