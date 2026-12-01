/**
 * /heel-pain-treatment: section copy and layout order (condition hub page, third designed page). Front matter
 * (title, description, H1, capsule, FAQ, quick facts) lives in src/content/page/heel-pain-treatment.mdx.
 * {{keys}} are filled from facts.json. No price figures on this page (price rule); funding wording only.
 * Role: sorts heel pain by where it hurts and hands off to the page that owns each cause (plantar fasciitis, Achilles,
 * bursitis, Sever's, heel spur). Deliberate gaps: bare "plantar fasciitis" and "heel spur" phrases (owned elsewhere).
 * Evidence, read November 2026: Healthdirect heel pain page (causes, red flags, imaging), NHS heel pain page (2 weeks of
 * home care, tingling, diabetes), Better Health Channel (heel spurs without symptoms, Sever's ages 8 to 16),
 * Australian Family Physician heel pain review, March 2015 (examination, limited evidence), MBS item 10962.
 * Sources are named in plain text, never linked.
 * Layout: hero, prose, cards (bento), band, steps, cards (grid), compare, panels, facts (soft), funding, profile, faq, related.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/heel-pain-treatment-craigieburn.webp',
			artAlt: "Heel pain treatment in Craigieburn: practitioner assessing a patient's heel and foot",
			chips: [
				{ icon: 'heel', text: 'Cause found before treatment' },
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
			id: 'what-is-heel-pain',
			eyebrow: 'What it is',
			h2: 'What is heel pain?',
			paragraphs: [
				'Heel pain is pain under or around the heel bone, and it has many possible causes. Healthdirect lists plantar fasciitis, Achilles tendinopathy and Sever’s disease as the most common. Heel pain treatment starts by finding which one you have, because each needs a different plan.',
				'Where it hurts, and when, points to the cause. Under the heel on your first steps suggests the plantar fascia. The back of the heel suggests the Achilles tendon. A deep bruised ache suggests the fat pad. An Australian Family Physician review notes that tender spots and scans alone do not identify the painful structure.',
				'A podiatrist for heel pain examines your heel and foot, checks your shoes, work and training, and explains the cause before planning treatment.',
			],
			aside: {
				title: 'Signs your heel needs a closer look',
				items: [
					'Pain under the heel on first steps each morning',
					'Aching at the back of the heel',
					'A bruised feeling in the middle',
					'Heel pain that lingers past two weeks',
					'Pain that changes how you walk',
				],
			},
		},
		{
			type: 'cards',
			id: 'where-does-your-heel-hurt',
			tone: 'soft',
			layout: 'bento',
			eyebrow: 'Find your spot',
			h2: 'Where does your heel hurt, and what is causing it?',
			intro: 'Heel pain causes and treatment depend on the structure involved, and the location is the first clue. Find your spot, then read the page for that cause. Only an assessment confirms it.',
			cards: [
				{ icon: 'pain', art: 'heel-pain', title: 'Under the heel', text: 'Sharp pain under the heel on your first steps after rest is the classic sign of plantar fasciitis.', href: '/plantar-fasciitis-treatment' },
				{ icon: 'leg', title: 'Back of the heel', text: 'Aching or stiffness at the back of the heel or up the tendon can be the Achilles tendon, often after more walking or running.', href: '/achilles-tendon-pain-treatment' },
				{ icon: 'drop', title: 'Swelling at the back', text: 'A swollen, tender spot where the tendon meets the heel can be heel bursitis, from shoe friction or a tight tendon.', href: '/heel-bursitis-treatment' },
				{ icon: 'heel', title: 'Middle of the heel', text: 'The heel is cushioned by a pad of fat. A deep, bruised ache on hard floors can mean that pad is sore.' },
				{ icon: 'pulse', title: 'Tingling or burning', text: 'Burning, pins and needles or numbness can mean a nerve is involved, such as tarsal tunnel syndrome on the inside of the ankle.' },
				{ icon: 'child', title: 'Growing children', text: 'In children aged 8 to 16, heel pain is often Sever’s disease, from stress on the heel bone growth plate.', href: '/severs-disease-treatment' },
			],
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist about heel pain?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Heel pain still there after about two weeks',
				'The first steps after rest hurt most',
				'The pain returns when you stand or walk longer',
				'Your walking has changed to avoid the pain',
				'Shoe changes and rest have not settled it',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'heel-pain-diagnosis-and-treatment',
			eyebrow: 'The process',
			h2: 'Heel pain diagnosis and treatment, step by step',
			intro: 'Heel pain treatment at a podiatry clinic follows four steps: assessment, diagnosis, treatment plan and review. Your heel pain podiatrist explains each one as it happens.',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your history, shoes, work and activity are recorded, and the heel, arch, ankle and calf are examined for the exact spot of pain.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The cause is separated from look-alikes such as the Achilles tendon, fat pad, nerve or bone, with referral for X-ray, ultrasound or a GP review when needed.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include taping, stretching and strengthening, footwear advice, heel cushioning or orthotics, matched to the cause.' },
				{ icon: 'check', title: 'Review', text: 'Pain, walking and load are rechecked. If heel pain treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'cards',
			id: 'heel-pain-when-walking',
			eyebrow: 'Timing clues',
			h2: 'Why does your heel hurt when you walk?',
			intro: 'Heel pain while walking usually comes from the plantar fascia, the Achilles tendon or the fat pad, and when it hurts shows which. A sore heel when walking is common, and the timing is a useful clue.',
			cards: [
				{ icon: 'steps', title: 'First steps after rest', text: 'Pain when you get up in the morning or stand after sitting, then easing as you move, points to plantar fasciitis.', href: '/plantar-fasciitis-treatment' },
				{ icon: 'sport', title: 'During and after activity', text: 'Pain at the back of the heel that builds with walking, running or hills can come from the Achilles tendon.', href: '/achilles-tendon-pain-treatment' },
				{ icon: 'shoe', title: 'Hard floors and long days', text: 'A bruised ache in the middle of the heel can be fat pad pain, and standing all day in worn or flat shoes loads the heel. Footwear advice and cushioning can offload it.', href: '/custom-orthotics' },
			],
		},
		{
			type: 'compare',
			id: 'heel-pain-treatment-options',
			eyebrow: 'Treatment options',
			h2: 'Heel pain treatment options: first-line care and what comes next',
			intro: 'Treatment for heel pain usually starts with simple measures and adds more only if the heel is slow to settle. This table shows what each stage can include.',
			left: { title: 'First-line care', tag: 'Start here' },
			right: { title: 'If pain persists', tag: 'Add or change' },
			rows: [
				{ label: 'Easing the pain', left: 'Taping and a short break from what sets it off', right: 'Orthotics for persistent pain, where they suit you' },
				{ label: 'Load on the heel', left: 'Supportive shoes and heel cushioning', right: 'Orthotics, if assessment finds a foot-shape link' },
				{ label: 'Tight tissue', left: 'Calf and foot stretching, guided by your cause', right: 'A progressed strengthening plan, reviewed at each visit' },
				{ label: 'Imaging', left: 'Decided after the examination, not before', right: 'X-ray or ultrasound referral, if the cause is unclear' },
				{ label: 'Medicines and injections', left: 'Pain relief medicines, checked with your pharmacist or GP', right: 'Injections are a GP or specialist decision, so we refer on' },
				{ label: 'Review', left: 'Pain and walking checked at follow-up', right: 'Plan changed, or referral on, if it is not settling' },
			],
			note: 'General information only. An Australian Family Physician review of heel pain notes that evidence for the usual ways of treating heel pain is limited, so your plan follows your assessment and is reviewed as you progress.',
		},
		{
			type: 'panels',
			id: 'when-to-see-a-gp-first',
			eyebrow: 'Honest advice',
			h2: 'When heel pain is not a podiatry problem first',
			intro: 'Heel pain needs a GP or urgent care first when it follows a sudden injury, comes with a fever or redness, or leaves you unable to walk on the foot. Most other heel pain suits a podiatry assessment.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'Heel pain has lasted about two weeks or more',
					'It returns each time you walk or stand longer',
					'It links to shoes, flat feet or high arches',
					'A growing child has heel pain after sport',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'You felt a sudden pop or sharp pain in the heel or calf during exercise',
					'You cannot walk on the foot after an injury',
					'The heel is red and swollen, or you have a fever of 38 degrees or higher',
					'You have numbness or tingling, or diabetes with new heel pain',
				],
			},
			strip: [
				{ value: 'Cause confirmed', label: 'before treatment starts' },
				{ value: 'Look-alikes ruled out', label: 'tendon, fat pad, nerve, bone' },
				{ value: 'Sent on promptly', label: 'to your GP when it is not a foot problem' },
			],
			link: { label: 'Read about plantar fasciitis treatment', href: '/plantar-fasciitis-treatment' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'heel-pain-facts',
			eyebrow: 'Good to know',
			h2: 'Heel pain facts worth knowing before you book',
			intro: 'Three published figures help you decide when to get heel pain checked: 2 weeks, 1 in 10 and ages 8 to 16. Your own situation depends on the cause, your load and your footwear.',
			tiles: [
				{ icon: 'calendar', visual: 'check', value: '2 weeks', label: 'When to get it checked', text: 'The UK National Health Service advises seeing a GP if heel pain has not improved after treating it at home for 2 weeks.' },
				{ icon: 'bone', visual: 'range', range: { from: 0, to: 10, max: 100, unit: '%' }, value: 'About 1 in 10', label: 'Spurs without pain', text: 'Better Health Channel estimates about 1 in 10 Australians have heel spurs without symptoms, so a spur on a scan may not be your cause.' },
				{ icon: 'child', visual: 'steps', value: 'Ages 8 to 16', label: 'Sever’s disease', text: 'Better Health Channel names Sever’s disease as the most common cause of heel pain in children aged 8 to 16.' },
			],
		},
		{
			type: 'funding',
			id: 'heel-pain-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Heel pain treatment cost and rebates',
			intro: 'Heel pain treatment cost depends on the cause and the care you need, so your fee is confirmed when you book. Rebates may reduce what you pay.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan can rebate podiatry visits, up to 5 allied health visits a year. The rebate applies to the consultation, not to devices.' },
				{ icon: 'shield', title: 'Private health', text: 'Many extras policies rebate podiatry consultations. Orthotics, if prescribed, depend on your fund and cover, so check your limit first.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether care sits within your plan. DVA and compensable patients should ask us about referral requirements first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist at Healing Motion Podiatry, a heel pain clinic in Craigieburn, in Melbourne’s north. Every heel pain assessment looks at the heel, the foot and the way you load it, so treatment is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'heel', title: 'Plantar fasciitis treatment', text: 'The most common cause of pain under the heel, and how it is assessed and treated.', href: '/plantar-fasciitis-treatment' },
				{ icon: 'bone', title: 'Heel spur treatment', text: 'When a heel spur shows on a scan, and when it is actually behind your pain.', href: '/heel-spur-treatment' },
				{ icon: 'leg', title: 'Achilles tendon pain', text: 'Pain at the back of the heel or up the tendon, and how it differs from pain under the heel.', href: '/achilles-tendon-pain-treatment' },
			],
		},
	],
};

export default page;
