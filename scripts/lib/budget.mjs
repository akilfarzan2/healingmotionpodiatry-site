// Performance budget (playbook section 7.1), stricter than the global rules: JS 30 kb and CSS 25 kb per page, gzipped.

export const BUDGET = { jsGzBytes: 30 * 1024, cssGzBytes: 25 * 1024 };

/**
 * @param {{ jsGzBytes: number, cssGzBytes: number }} sizes
 * @param {{ jsGzBytes: number, cssGzBytes: number }} [budget]
 * @returns {string[]} one message per breach
 */
export function evaluateBudget(sizes, budget = BUDGET) {
	const breaches = [];
	if (sizes.jsGzBytes > budget.jsGzBytes) breaches.push(`JS is ${kb(sizes.jsGzBytes)} gzipped (budget ${kb(budget.jsGzBytes)})`);
	if (sizes.cssGzBytes > budget.cssGzBytes) breaches.push(`CSS is ${kb(sizes.cssGzBytes)} gzipped (budget ${kb(budget.cssGzBytes)})`);
	return breaches;
}

/** @param {number} bytes */
export function kb(bytes) {
	return `${(bytes / 1024).toFixed(1)} kb`;
}
