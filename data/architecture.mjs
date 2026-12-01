// Page ledger. ONE source of truth for the site map: slug, kind, nav group, build wave, primary term.
// gen-stubs.mjs turns it into content files; check-links.mjs and the tests read it.
// Master list with volumes and supporting keywords: HMP-PAGE-LIST.md (project root). This file wins on slugs.
// All URLs are flat: one segment off the root, every page reachable from the home page in one click.
// Slugs hold the keyword only, never the clinic location (the practitioner may move). Suburb pages are the exception.
//
// kind:  home | service (a treatment) | condition | funding | suburb | trust | category | hub
//        (category and hub pages are deferred: no hub pages until the operator asks, 2026-11-21)
// wave:  A = treatments and funding (built first), B = conditions, C = suburbs, D = home and trust, L = later

export const NAV_GROUPS = [
	'Heel & Foot Pain',
	'Toes & Joints',
	'Nails & Skin',
	'Orthotics & Gait',
	'Sports',
	'Kids',
	'Diabetic Care',
	'Funding & Fees',
	'Areas We Serve',
	'The Clinic',
];

/** [slug, kind, name, primaryTerm, category, navGroup, wave] */
const ROWS = [
	['home', 'home', 'Podiatrist Craigieburn', 'podiatrist near me', '', 'The Clinic', 'D'],

	// Treatment pages (wave A)
	['custom-orthotics', 'service', 'Custom Orthotics', 'custom orthotics', '', 'Orthotics & Gait', 'A'],
	['gait-analysis', 'service', 'Gait Analysis', 'gait analysis podiatrist', '', 'Orthotics & Gait', 'A'],
	['running-gait-analysis', 'service', 'Running Gait Analysis', 'running gait analysis', '', 'Sports', 'A'],
	['toenail-cutting', 'service', 'Toenail Cutting', 'toenail cutting near me', '', 'Nails & Skin', 'A'],
	['diabetic-foot-check', 'service', 'Diabetic Foot Check', 'diabetic foot check', '', 'Diabetic Care', 'A'],
	['foot-neuropathy-treatment', 'service', 'Foot Neuropathy Treatment', 'foot neuropathy treatment', '', 'Diabetic Care', 'A'],
	['sports-podiatrist', 'service', 'Sports Podiatrist', 'sports podiatrist', '', 'Sports', 'A'],
	['kids-podiatrist', 'service', 'Kids Podiatrist', 'kids podiatrist', '', 'Kids', 'A'],

	// Funding (wave A)
	['bulk-billing-podiatrist', 'funding', 'Bulk Billing Podiatrist', 'bulk billing podiatrist', '', 'Funding & Fees', 'A'],
	['ndis-podiatrist', 'funding', 'NDIS Podiatrist', 'ndis podiatrist', '', 'Funding & Fees', 'A'],

	// Condition pages (wave B): one page per condition
	['plantar-fasciitis-treatment', 'condition', 'Plantar Fasciitis Treatment', 'plantar fasciitis treatment', '', 'Heel & Foot Pain', 'B'],
	['heel-pain-treatment', 'condition', 'Heel Pain Treatment', 'heel pain treatment', '', 'Heel & Foot Pain', 'B'],
	['heel-spur-treatment', 'condition', 'Heel Spur Treatment', 'treatment for heel spurs', '', 'Heel & Foot Pain', 'B'],
	['heel-bursitis-treatment', 'condition', 'Heel Bursitis Treatment', 'heel bursitis treatment', '', 'Heel & Foot Pain', 'B'],
	['achilles-tendon-pain-treatment', 'condition', 'Achilles Tendon Pain', 'achilles tendon pain treatment', '', 'Heel & Foot Pain', 'B'],
	['ball-of-foot-pain-treatment', 'condition', 'Ball of Foot Pain', 'ball of foot pain', '', 'Heel & Foot Pain', 'B'],
	['sesamoiditis-treatment', 'condition', 'Sesamoiditis Treatment', 'sesamoiditis treatment', '', 'Heel & Foot Pain', 'B'],
	['mortons-neuroma-treatment', 'condition', "Morton's Neuroma", "morton's neuroma treatment", '', 'Heel & Foot Pain', 'B'],
	['top-of-foot-pain', 'condition', 'Top of Foot Pain', 'foot pain on top of foot', '', 'Heel & Foot Pain', 'B'],
	['foot-arch-pain', 'condition', 'Foot Arch Pain', 'foot arch pain', '', 'Heel & Foot Pain', 'B'],
	['foot-pain-treatment', 'condition', 'Foot Pain Treatment', 'podiatrist for foot pain', '', 'Heel & Foot Pain', 'B'],

	['ankle-sprain-treatment', 'condition', 'Ankle Sprain Treatment', 'ankle sprain treatment', '', 'Toes & Joints', 'B'],
	['bunion-treatment', 'condition', 'Bunion Treatment', 'bunion treatment', '', 'Toes & Joints', 'B'],
	['hammer-toes-treatment', 'condition', 'Hammer Toes', 'hammer toes treatment', '', 'Toes & Joints', 'B'],
	['claw-toes-treatment', 'condition', 'Claw Toes', 'claw toes treatment', '', 'Toes & Joints', 'B'],
	['arthritis-in-foot-treatment', 'condition', 'Arthritis in the Foot', 'arthritis in foot treatment', '', 'Toes & Joints', 'B'],
	['gout-in-foot-treatment', 'condition', 'Gout in the Foot', 'gout in foot treatment', '', 'Toes & Joints', 'B'],

	['ingrown-toenail-treatment', 'condition', 'Ingrown Toenail Treatment', 'ingrown toenail treatment', '', 'Nails & Skin', 'B'],
	['fungal-nail-treatment', 'condition', 'Fungal Nail Treatment', 'nail fungal treatment', '', 'Nails & Skin', 'B'],
	['toenail-injury', 'condition', 'Toenail Injury', 'toenail injury care', '', 'Nails & Skin', 'B'],
	['dark-line-on-toenail', 'condition', 'Dark Line on Toenail', 'dark line on toenail', '', 'Nails & Skin', 'B'],
	['corn-removal', 'condition', 'Corn Removal', 'corn removal podiatrist', '', 'Nails & Skin', 'B'],
	['callus-treatment', 'condition', 'Callus Treatment', 'treatment for callus on foot', '', 'Nails & Skin', 'B'],
	['plantar-warts-treatment', 'condition', 'Plantar Warts', 'plantar warts treatment', '', 'Nails & Skin', 'B'],
	['cracked-heels-treatment', 'condition', 'Cracked Heels', 'cracked heels treatment', '', 'Nails & Skin', 'B'],
	['athletes-foot-treatment', 'condition', "Athlete's Foot", "athlete's foot treatment", '', 'Nails & Skin', 'B'],
	['smelly-feet-treatment', 'condition', 'Smelly Feet Treatment', 'smelly feet treatment', '', 'Nails & Skin', 'B'],

	['flat-feet-treatment', 'condition', 'Flat Feet Treatment', 'flat feet treatment', '', 'Orthotics & Gait', 'B'],

	['shin-splints-treatment', 'condition', 'Shin Splints Treatment', 'shin splints treatment', '', 'Sports', 'B'],
	['stress-fracture-foot', 'condition', 'Foot Stress Fractures', 'stress fracture foot treatment', '', 'Sports', 'B'],

	['severs-disease-treatment', 'condition', "Sever's Disease", "sever's disease treatment", '', 'Kids', 'B'],
	['childrens-flat-feet-treatment', 'condition', "Children's Flat Feet", "children's flat feet treatment", '', 'Kids', 'B'],
	['toe-walking-children', 'condition', 'Toe Walking in Children', 'toe walking children treatment', '', 'Kids', 'B'],

	// Suburb pages (wave C, built after treatments and conditions; about 20 growing to 50)
	['podiatrist-roxburgh-park', 'suburb', 'Podiatrist Roxburgh Park', 'podiatrist roxburgh park', '', 'Areas We Serve', 'C'],
	['podiatrist-mickleham', 'suburb', 'Podiatrist Mickleham', 'podiatrist mickleham', '', 'Areas We Serve', 'C'],
	['podiatrist-wollert', 'suburb', 'Podiatrist Wollert', 'podiatrist wollert', '', 'Areas We Serve', 'C'],
	['podiatrist-broadmeadows', 'suburb', 'Podiatrist Broadmeadows', 'podiatrist broadmeadows', '', 'Areas We Serve', 'C'],
	['podiatrist-meadow-heights', 'suburb', 'Podiatrist Meadow Heights', 'podiatrist meadow heights', '', 'Areas We Serve', 'C'],
	['podiatrist-gladstone-park', 'suburb', 'Podiatrist Gladstone Park', 'podiatrist gladstone park', '', 'Areas We Serve', 'C'],
	['podiatrist-greenvale', 'suburb', 'Podiatrist Greenvale', 'podiatrist greenvale', '', 'Areas We Serve', 'C'],
	['podiatrist-kalkallo', 'suburb', 'Podiatrist Kalkallo', 'podiatrist kalkallo', '', 'Areas We Serve', 'C'],
	['podiatrist-westmeadows', 'suburb', 'Podiatrist Westmeadows', 'podiatrist westmeadows', '', 'Areas We Serve', 'C'],
	['podiatrist-attwood', 'suburb', 'Podiatrist Attwood', 'podiatrist attwood', '', 'Areas We Serve', 'C'],
	['podiatrist-donnybrook', 'suburb', 'Podiatrist Donnybrook', 'podiatrist donnybrook', '', 'Areas We Serve', 'C'],
	['podiatrist-lalor', 'suburb', 'Podiatrist Lalor', 'podiatrist lalor', '', 'Areas We Serve', 'C'],
	['podiatrist-epping', 'suburb', 'Podiatrist Epping', 'podiatrist epping', '', 'Areas We Serve', 'C'],
	['podiatrist-coolaroo', 'suburb', 'Podiatrist Coolaroo', 'podiatrist coolaroo', '', 'Areas We Serve', 'C'],
	['podiatrist-dallas', 'suburb', 'Podiatrist Dallas', 'podiatrist dallas', '', 'Areas We Serve', 'C'],
	['podiatrist-jacana', 'suburb', 'Podiatrist Jacana', 'podiatrist jacana', '', 'Areas We Serve', 'C'],
	['podiatrist-campbellfield', 'suburb', 'Podiatrist Campbellfield', 'podiatrist campbellfield', '', 'Areas We Serve', 'C'],
	['podiatrist-tullamarine', 'suburb', 'Podiatrist Tullamarine', 'podiatrist tullamarine', '', 'Areas We Serve', 'C'],

	// Trust and utility (wave D)
	['about', 'trust', 'About Husein Al Zurifi', 'podiatrist craigieburn husein al zurifi', '', 'The Clinic', 'D'],
	['contact', 'trust', 'Contact & Directions', 'podiatrist craigieburn contact', '', 'The Clinic', 'D'],
	['privacy-policy', 'trust', 'Privacy Policy', '', '', 'The Clinic', 'D'],
	['how-we-review-content', 'trust', 'How We Review Our Content', '', '', 'The Clinic', 'D'],
	['accessibility', 'trust', 'Accessibility', '', '', 'The Clinic', 'D'],
	['site-map', 'trust', 'Site Map', '', '', 'The Clinic', 'D'],
];

/** @typedef {{ slug: string, kind: string, name: string, primaryTerm: string, category: string, navGroup: string, wave: string }} PageSpec */

/** @type {PageSpec[]} */
export const PAGES = ROWS.map(([slug, kind, name, primaryTerm, category, navGroup, wave]) => ({
	slug,
	kind,
	name,
	primaryTerm,
	category,
	navGroup,
	wave,
}));

export const KINDS = ['home', 'category', 'service', 'condition', 'funding', 'suburb', 'hub', 'trust'];
export const WAVES = ['A', 'B', 'C', 'D', 'L'];

/** Kinds that are money pages: they need an answer capsule, FAQ, review date and a primary term. */
export const MONEY_KINDS = ['service', 'condition', 'funding'];
