import type { Collection } from 'tinacms';

// Business details used on every page and in schema. One file: src/content/config/config.json
export const SiteSettingsCollection: Collection = {
	name: 'config',
	label: 'Clinic details',
	path: 'src/content/config',
	format: 'json',
	ui: { global: true },
	fields: [
		{
			type: 'object',
			name: 'business',
			label: 'Business',
			fields: [
				{ type: 'string', name: 'name', label: 'Clinic name', required: true },
				{ type: 'string', name: 'description', label: 'Short description (search and AI summaries)', required: true, ui: { component: 'textarea' } },
				{ type: 'string', name: 'phone', label: 'Phone (as shown)' },
				{ type: 'string', name: 'phoneHref', label: 'Phone (international, no spaces)' },
				{ type: 'string', name: 'email', label: 'Email' },
				{ type: 'string', name: 'street', label: 'Street address' },
				{ type: 'string', name: 'locality', label: 'Suburb' },
				{ type: 'string', name: 'region', label: 'State' },
				{ type: 'string', name: 'postcode', label: 'Postcode' },
				{ type: 'number', name: 'lat', label: 'Latitude' },
				{ type: 'number', name: 'lng', label: 'Longitude' },
				{ type: 'string', name: 'hoursText', label: 'Opening hours (as shown)' },
				{ type: 'string', name: 'sameAs', label: 'Official profiles (Google Business, Facebook, LinkedIn)', list: true },
				{ type: 'string', name: 'areaServed', label: 'Suburbs served', list: true },
			],
		},
		{
			type: 'object',
			name: 'practitioner',
			label: 'Practitioner',
			fields: [
				{ type: 'string', name: 'name', label: 'Name' },
				{ type: 'string', name: 'jobTitle', label: 'Title' },
				{ type: 'string', name: 'qualification', label: 'Qualification' },
				{ type: 'string', name: 'university', label: 'University' },
				{ type: 'string', name: 'ahpraNumber', label: 'AHPRA registration number (leave empty until verified)' },
				{ type: 'string', name: 'interests', label: 'Special interests', list: true },
			],
		},
		{
			type: 'object',
			name: 'booking',
			label: 'Online booking (HotDoc)',
			fields: [
				{ type: 'string', name: 'url', label: 'HotDoc booking link', required: true },
				{ type: 'boolean', name: 'popup', label: 'Open as a pop-up on the site (no redirect)' },
			],
		},
	],
};
