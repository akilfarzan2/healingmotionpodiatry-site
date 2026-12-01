/**
 * Facts: the one editable file (src/content/facts/facts.json) that holds everything the practitioner may
 * change later. Pages write {{key}} and these helpers fill it in, so one edit updates the whole site.
 */

export interface FactItem {
	key: string;
	label?: string | null;
	value: string;
	confirm?: boolean | null;
}

export type FactMap = Readonly<Record<string, string>>;

const TOKEN = /\{\{\s*([a-z0-9_]+)\s*\}\}/gi;

export function factMap(items: ReadonlyArray<FactItem | null | undefined>): FactMap {
	const map: Record<string, string> = {};
	for (const item of items) {
		if (item?.key) map[item.key] = item.value;
	}
	return map;
}

/** Replace every known {{key}} in a string. Unknown keys are left visible so the build check can catch them. */
export function fillFacts(text: string, facts: FactMap): string {
	return text.replace(TOKEN, (whole, key: string) => (key in facts ? facts[key] : whole));
}

/** Every {{key}} used in a string. */
export function findTokens(text: string): string[] {
	return [...text.matchAll(TOKEN)].map((m) => m[1]);
}

/** Keys that are used but not defined. */
export function unknownTokens(text: string, facts: FactMap): string[] {
	return findTokens(text).filter((key) => !(key in facts));
}

/**
 * Fill facts through a TinaCMS rich-text tree without changing the original. Text nodes carry a `text`
 * string; everything else is walked recursively.
 */
export function fillNode<T>(node: T, facts: FactMap): T {
	if (typeof node === 'string') return fillFacts(node, facts) as unknown as T;
	if (Array.isArray(node)) return node.map((child) => fillNode(child, facts)) as unknown as T;
	if (node && typeof node === 'object') {
		const out: Record<string, unknown> = {};
		for (const [key, value] of Object.entries(node as Record<string, unknown>)) {
			out[key] = key === 'type' || key === 'name' ? value : fillNode(value, facts);
		}
		return out as T;
	}
	return node;
}

/** Facts still flagged for confirmation, or still showing the TBC marker. */
export function pendingFacts(items: ReadonlyArray<FactItem | null | undefined>): FactItem[] {
	return items.filter((item): item is FactItem => Boolean(item && (item.confirm || /\bTBC\b/.test(item.value))));
}
