import type { Collection } from 'tinacms';

// The "facts" file: everything the practitioner may want to change later (fees, devices, funding wording).
// Pages write {{key}} where a fact belongs and the site fills it in, so ONE edit here updates every page.
// File: src/content/facts/facts.json
export const FactsCollection: Collection = {
	name: 'facts',
	label: 'Fees, devices and wording',
	path: 'src/content/facts',
	format: 'json',
	ui: { global: true },
	fields: [
		{
			type: 'object',
			name: 'items',
			label: 'Facts',
			list: true,
			ui: { itemProps: (item: Record<string, string>) => ({ label: `${item?.label ?? item?.key}: ${item?.value ?? ''}` }) },
			fields: [
				{ type: 'string', name: 'key', label: 'Key (used as {{key}} in pages)', required: true },
				{ type: 'string', name: 'label', label: 'What this is', required: true },
				{ type: 'string', name: 'value', label: 'Value shown on the site', required: true, ui: { component: 'textarea' } },
				{ type: 'boolean', name: 'confirm', label: 'Still to confirm with the practitioner' },
			],
		},
	],
};
