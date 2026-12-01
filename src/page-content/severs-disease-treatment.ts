/**
 * /severs-disease-treatment: section copy and layout order (condition page, cluster F). Front matter lives in
 * src/content/page/severs-disease-treatment.mdx. {{keys}} are filled from facts.json. No price figures on this page.
 * Angle: the SERP is a mix of hospital and clinic pages. This page is calm and practical: what it is, how long it lasts, what the child can do, and when to see a doctor first. No claim to cure; heel inserts only where sourced.
 * PRACTITIONER TO CONFIRM before launch: heel inserts or orthotics for children; taping offered; age range.
 * Evidence, read November 2026: healthdirect Sever's disease page, KidsHealth Sever disease page, Cleveland Clinic Sever's disease page, MBS item 10962.
 * Sources are named in plain text, never linked.
 */
import type { DesignedPage } from '../lib/sections';

const page: DesignedPage = {
	sections: [
		{
			type: 'hero',
			eyebrow: 'Craigieburn podiatry',
			art: 'generic',
			artSrc: '/images/hero/severs-disease-treatment-craigieburn.webp',
			artAlt: "Sever's disease treatment in Craigieburn: child footballer sitting on the pitch holding a sore heel and ankle",
			chips: [
				{ icon: 'heel', text: 'Children\'s heel pain assessed' },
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
			id: 'what-is-severs-disease',
			eyebrow: 'What it is',
			h2: 'What is Sever\'s disease?',
			paragraphs: [
				'Sever\'s disease is irritation and swelling of the growth plate at the back of the heel bone in growing children. KidsHealth says the growth plate is weaker and more at risk for injury than the rest of the bone, and Cleveland Clinic says an overly tight Achilles tendon often contributes by pulling on the bone.',
				'Healthdirect lists heel pain, tenderness, swelling and limping, especially during or after exercise. It is a common cause of heel pain in children, especially active ones. Most children recover, and the condition does not usually cause long-term problems.',
				'Looking for a podiatrist for Sever\'s disease? A podiatrist examines the heel, calf and walking pattern, reviews your shoes, and refers for imaging or medical care when the problem needs it.',
			],
			aside: {
				title: 'Signs of Sever\'s disease',
				items: [
					'Heel pain at the back of the heel',
					'Pain during or after sport',
					'Tenderness squeezing the heel',
					'Limping or walking on tiptoes',
					'Swelling or redness at the heel',
				],
			},
		},
		{
			type: 'cards',
			id: 'severs-disease-treatment-options',
			tone: 'soft',
			eyebrow: 'What can help',
			h2: 'How is Sever\'s disease treated?',
			intro: 'Sever\'s disease treatment eases load on the heel growth plate through activity changes, stretches, shoes and heel support, and your podiatrist tailors it to your child\'s age and sport.',
			cards: [
				{ icon: 'clock', title: 'Activity changes', text: 'Healthdirect says treatment includes temporarily stopping the activities that cause the heel pain.' },
				{ icon: 'prints', title: 'Calf stretches', text: 'Daily calf stretches reduce the pull of the Achilles tendon on the heel.' },
				{ icon: 'shoe', title: 'Supportive shoes', text: 'Comfortable, supportive shoes with a cushioned heel reduce load.' },
				{ icon: 'insole', title: 'Heel inserts', text: 'KidsHealth says shoe inserts may help children feel better.', href: '/custom-orthotics' },
				{ icon: 'drop', title: 'Ice after activity', text: 'Ice packs after activity ease soreness, as healthdirect and KidsHealth advise.' },
				{ icon: 'check', title: 'Review plan', text: 'The heel is rechecked, and sport is built back up gradually.' },
			],
		},
		{
			type: 'compare',
			id: 'severs-disease-or-other-heel-pain',
			eyebrow: 'What is it?',
			h2: 'Sever\'s disease or another cause of children\'s heel pain?',
			intro: 'Several problems cause heel pain in children, and this table shows how Sever\'s disease usually differs from the ones that need a doctor, though an examination decides.',
			left: { title: 'Sever\'s disease', tag: 'Growth plate irritation' },
			right: { title: 'Needs a doctor first', tag: 'Injury or other problem' },
			rows: [
				{ label: 'Onset', left: 'Gradual, with activity', right: 'Sudden, after a fall or injury' },
				{ label: 'Pain', left: 'Back of the heel, worse after sport', right: 'Severe, at rest or at night' },
				{ label: 'Walking', left: 'Limp that eases with rest', right: 'Cannot put weight on the foot' },
				{ label: 'Appearance', left: 'Mild swelling or redness', right: 'Marked swelling or bruising' },
				{ label: 'Age', left: 'Growing, active children', right: 'Any age' },
				{ label: 'Care', left: 'Podiatry assessment', right: 'GP, urgent care or imaging first' },
			],
			note: 'General information only. KidsHealth lists heel pain, swelling, redness, stiffness and limping as symptoms. Persistent, severe or night pain, or pain after an injury, should be examined by a doctor.',
		},
		{
			type: 'band',
			id: 'when-to-see-a-podiatrist',
			eyebrow: 'When to book',
			h2: 'When should you see a podiatrist about children\'s heel pain?',
			text: 'Book an assessment if any of these sound familiar.',
			items: [
				'Heel pain lasts more than a couple of weeks',
				'Your child limps or walks on tiptoes',
				'Pain stops sport or play',
				'The heel is tender to squeeze',
				'Pain follows a growth spurt',
			],
			cta: { label: 'Book an assessment', kind: 'book' },
		},
		{
			type: 'steps',
			id: 'severs-disease-treatment-step-by-step',
			eyebrow: 'The process',
			h2: 'Sever\'s disease treatment, step by step',
			intro: 'Sever\'s disease treatment follows four steps: assessment, diagnosis, treatment plan and review, and each one is explained as it happens. Looking for a podiatrist for Sever\'s disease?',
			steps: [
				{ icon: 'clipboard', title: 'Assessment', text: 'Your child\'s history, sport, growth and shoes are recorded, then the heel, calf flexibility and walking pattern are examined.' },
				{ icon: 'search', title: 'Diagnosis', text: 'The heel is assessed to confirm irritation of the growth plate and rule out other causes, with referral for imaging when needed.' },
				{ icon: 'prints', title: 'Treatment plan', text: 'Care may include activity changes, calf stretches, footwear advice and heel inserts, matched to your child.' },
				{ icon: 'check', title: 'Review', text: 'Pain and activity are rechecked, and sport is built back up gradually. If sever\'s disease treatment is not working, the plan changes or you are referred on.' },
			],
		},
		{
			type: 'panels',
			id: 'when-severs-disease-treatment-is-not-next',
			eyebrow: 'Honest advice',
			h2: 'When Sever\'s disease treatment is not the next step',
			intro: 'It is not the next step when pain follows a fall, your child cannot put weight on the foot, or there is night pain, fever or marked swelling. Those signs need a doctor first.',
			yes: {
				title: 'Book a podiatry assessment when',
				items: [
					'Heel pain is worse after sport',
					'Your child limps after activity',
					'Pain has lasted a couple of weeks',
					'You want a stretching and shoe plan',
				],
			},
			no: {
				title: 'See a GP or urgent care first when',
				items: [
					'Pain began after a fall or injury',
					'Your child cannot put weight on the foot',
					'There is severe pain at night',
					'The heel is hot, red and very swollen',
				],
			},
			strip: [
				{ value: 'No referral needed', label: 'to book a podiatrist' },
				{ value: 'Heel checked first', label: 'before activity advice' },
				{ value: 'Plan and review', label: 'so progress is checked' },
			],
			link: { label: 'Read about kids podiatry', href: '/kids-podiatrist' },
		},
		{
			type: 'facts',
			tone: 'soft',
			id: 'severs-disease-facts',
			eyebrow: 'Good to know',
			h2: 'Sever\'s disease facts worth knowing before you book',
			intro: 'Sever\'s disease facts worth knowing before you book show how it behaves and how long it lasts, and your own plan depends on your assessment.',
			tiles: [
				{ icon: 'clock', visual: 'steps', value: '2 to 3 years', label: 'Usual recovery', text: 'Healthdirect says most children recover after 2 to 3 years, and it does not usually cause long-term problems.' },
				{ icon: 'heel', visual: 'check', value: 'Growth plate', label: 'Where it hurts', text: 'KidsHealth says the heel growth plate becomes swollen and sore.' },
				{ icon: 'prints', visual: 'check', value: 'Daily', label: 'Calf stretches', text: 'Healthdirect lists daily calf stretches as part of treatment.' },
			],
		},
		{
			type: 'funding',
			id: 'severs-disease-treatment-cost',
			eyebrow: 'Cost and rebates',
			h2: 'Sever\'s disease treatment cost and rebates',
			intro: 'The cost of heel care for children depends on the visits and any heel inserts your plan includes. Your fee is confirmed when you book, before treatment starts, and rebates may reduce it.',
			cols: [
				{ icon: 'card', title: 'Medicare', text: 'A GP chronic condition management plan is needed for a rebate, and it covers up to 5 allied health visits a year. The rebate is for the consultation, not for heel inserts.' },
				{ icon: 'shield', title: 'Private health', text: 'Check whether your extras policy covers podiatry and heel inserts, and how much of the annual limit remains. Cover and caps differ between funds.' },
				{ icon: 'people', title: 'NDIS and DVA', text: 'NDIS-friendly service: ask whether heel care for children fits within your plan. DVA and compensable patients should ask about referral rules first.' },
			],
			note: 'General information only, not a quote. Fees are confirmed when you book. Source, read November 2026: the Medicare Benefits Schedule, item 10962.',
		},
		{
			type: 'profile',
			id: 'your-podiatrist',
			eyebrow: 'Your podiatrist',
			h2: 'Seen by Husein Al Zurifi',
			text: 'Husein Al Zurifi is the podiatrist for children\'s heel pain at Healing Motion Podiatry in Craigieburn, in Melbourne’s north. Each assessment looks at the heel and calf, the whole foot and how you move, so care is recommended only when it fits the cause.',
			bullets: ['Bachelor of Podiatry, University of South Australia', 'Musculoskeletal foot and lower limb conditions', 'Sports injuries, injury management and rehabilitation'],
			cta: { label: 'Book with Husein', kind: 'book' },
		},
		{ type: 'faq', eyebrow: 'FAQs', h2: 'Common questions', intro: 'Quick answers about Sever\'s disease and its treatment, before you book.' },
		{
			type: 'related',
			eyebrow: 'Related care',
			h2: 'Related treatments and conditions',
			cards: [
				{ icon: 'people', title: 'Kids podiatrist', text: 'Assessment of children\'s feet, legs and walking.', href: '/kids-podiatrist' },
				{ icon: 'heel', title: 'Heel pain treatment', text: 'Where your heel hurts and which cause it points to.', href: '/heel-pain-treatment' },
				{ icon: 'insole', title: 'Custom orthotics', text: 'Devices made to change how load passes through the foot.', href: '/custom-orthotics' },
			],
		},
	],
};

export default page;
