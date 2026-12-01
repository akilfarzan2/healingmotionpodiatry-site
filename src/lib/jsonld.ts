// Schema.org builders (playbook section 9). Pure functions so they can be unit tested.
// One @graph per page. NO AggregateRating, Review or Rating anywhere (AHPRA s133 and Google's self-serving-review policy).

export interface SiteInfo {
	url: string;
	name: string;
	description: string;
	logoUrl?: string;
	phone?: string;
	email?: string;
	street?: string;
	locality?: string;
	region?: string;
	postcode?: string;
	lat?: number;
	lng?: number;
	sameAs?: string[];
	areaServed?: string[];
	practitioner?: PractitionerInfo;
}

export interface PractitionerInfo {
	name: string;
	jobTitle?: string;
	qualification?: string;
	university?: string;
	/** Only set once verified on the public AHPRA register. */
	ahpraNumber?: string;
}

export interface Crumb {
	name: string;
	path: string;
}

export interface FaqItem {
	question: string;
	answer: string;
}

export type JsonLd = Record<string, unknown>;

const abs = (site: SiteInfo, path: string): string => new URL(path, site.url).toString();
const clinicId = (site: SiteInfo): string => `${site.url}/#clinic`;
const personId = (site: SiteInfo): string => `${site.url}/#practitioner`;

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function medicalClinic(site: SiteInfo): JsonLd {
	const hasAddress = Boolean(site.street && site.locality);
	return {
		'@type': 'MedicalClinic',
		'@id': clinicId(site),
		name: site.name,
		url: site.url,
		description: site.description,
		medicalSpecialty: 'https://schema.org/Podiatric',
		...(site.logoUrl ? { logo: site.logoUrl, image: site.logoUrl } : {}),
		...(site.phone ? { telephone: site.phone } : {}),
		...(site.email ? { email: site.email } : {}),
		...(hasAddress
			? {
					address: {
						'@type': 'PostalAddress',
						streetAddress: site.street,
						addressLocality: site.locality,
						addressRegion: site.region,
						postalCode: site.postcode,
						addressCountry: 'AU',
					},
				}
			: {}),
		...(site.lat !== undefined && site.lng !== undefined ? { geo: { '@type': 'GeoCoordinates', latitude: site.lat, longitude: site.lng } } : {}),
		openingHoursSpecification: [
			{ '@type': 'OpeningHoursSpecification', dayOfWeek: WEEKDAYS, opens: '09:00', closes: '17:00' },
		],
		...(site.areaServed?.length ? { areaServed: site.areaServed.map((name) => ({ '@type': 'City', name })) } : {}),
		...(site.sameAs?.length ? { sameAs: site.sameAs } : {}),
		...(site.practitioner ? { employee: { '@id': personId(site) } } : {}),
	};
}

export function website(site: SiteInfo): JsonLd {
	return {
		'@type': 'WebSite',
		'@id': `${site.url}/#website`,
		url: site.url,
		name: site.name,
		inLanguage: 'en-AU',
		publisher: { '@id': clinicId(site) },
	};
}

export function practitioner(site: SiteInfo): JsonLd | null {
	const p = site.practitioner;
	if (!p?.name) return null;
	return {
		'@type': 'Person',
		'@id': personId(site),
		name: p.name,
		jobTitle: p.jobTitle ?? 'Podiatrist',
		worksFor: { '@id': clinicId(site) },
		...(p.qualification
			? {
					hasCredential: {
						'@type': 'EducationalOccupationalCredential',
						credentialCategory: 'degree',
						name: p.qualification,
						...(p.university ? { recognizedBy: { '@type': 'CollegeOrUniversity', name: p.university } } : {}),
					},
				}
			: {}),
		...(p.ahpraNumber ? { identifier: { '@type': 'PropertyValue', name: 'AHPRA registration number', value: p.ahpraNumber } } : {}),
	};
}

export interface WebPageInput {
	path: string;
	name: string;
	description: string;
	/** Condition or treatment the page is about (service and condition pages). */
	about?: string;
	/** ISO date of the last clinical review. */
	lastReviewed?: string;
	home?: boolean;
}

export function webPage(site: SiteInfo, input: WebPageInput): JsonLd {
	const medical = Boolean(input.about);
	const url = abs(site, input.path);
	return {
		'@type': medical ? 'MedicalWebPage' : 'WebPage',
		'@id': `${url}#webpage`,
		url,
		name: input.name,
		description: input.description,
		inLanguage: 'en-AU',
		isPartOf: { '@id': `${site.url}/#website` },
		...(input.home ? { about: { '@id': clinicId(site) } } : {}),
		...(medical ? { about: { '@type': 'Thing', name: input.about } } : {}),
		...(input.lastReviewed ? { lastReviewed: input.lastReviewed, dateModified: input.lastReviewed } : {}),
		...(input.lastReviewed && site.practitioner ? { reviewedBy: { '@id': personId(site) } } : {}),
	};
}

export function breadcrumbList(site: SiteInfo, crumbs: Crumb[]): JsonLd {
	return {
		'@type': 'BreadcrumbList',
		itemListElement: crumbs.map((crumb, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: crumb.name,
			item: abs(site, crumb.path),
		})),
	};
}

export function faqPage(items: FaqItem[]): JsonLd {
	return {
		'@type': 'FAQPage',
		mainEntity: items.map((item) => ({
			'@type': 'Question',
			name: item.question,
			acceptedAnswer: { '@type': 'Answer', text: item.answer },
		})),
	};
}

/** Wrap nodes in one @graph, dropping nulls. */
export function graph(nodes: Array<JsonLd | null | undefined>): JsonLd {
	return { '@context': 'https://schema.org', '@graph': nodes.filter((n): n is JsonLd => Boolean(n)) };
}

/** JSON for a <script type="application/ld+json"> tag. Escapes "<" so content cannot close the tag. */
export function serializeJsonLd(value: JsonLd): string {
	return JSON.stringify(value).replace(/</g, '\\u003c');
}
