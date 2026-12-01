/**
 * Page motion for designed pages. Vanilla, about 1.5 KB gzipped, no libraries. The patterns are rebuilt from Magic UI
 * (blur-fade, number ticker, magic card spotlight) so they match the design system instead of shipping React.
 *
 *  - [data-reveal]  fades, rises and de-blurs when scrolled into view (stagger with style="--i:n")
 *  - [data-count]   counts the numbers in its text up from zero when scrolled into view
 *  - .hmp-spot      cards get a pointer-following spotlight (fine pointers only)
 *
 * Content is always in the HTML. CSS hides [data-reveal] only when the page script has flagged html.js, and a CSS
 * fallback reveals everything after 3 s, so a failed script never leaves content invisible. All motion is switched off
 * for prefers-reduced-motion.
 */
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// Child animations (meter bars, ticks, line draws) start hidden only once this class is set, so a failed script shows everything.
if (!reduced) document.documentElement.classList.add('hmp-motion');

const NUMBER = /\d[\d,]*(?:\.\d+)?/g;

function countUp(el: HTMLElement): void {
	const original = el.textContent ?? '';
	const matches = original.match(NUMBER);
	if (!matches) return;
	const targets = matches.map((m) => Number(m.replace(/,/g, '')));
	const start = performance.now();
	const duration = 1300;
	const ease = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
	const frame = (now: number) => {
		const t = Math.min(1, (now - start) / duration);
		let i = 0;
		el.textContent = original.replace(NUMBER, (m) => {
			const value = Math.round(targets[i] * ease(t));
			i += 1;
			return m.includes(',') ? value.toLocaleString('en-US') : String(value);
		});
		if (t < 1) requestAnimationFrame(frame);
		else el.textContent = original;
	};
	requestAnimationFrame(frame);
}

const targets = document.querySelectorAll<HTMLElement>('[data-reveal], [data-count]');
if (reduced || !('IntersectionObserver' in window)) {
	targets.forEach((el) => el.classList.add('is-in'));
} else {
	const io = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				const el = entry.target as HTMLElement;
				el.classList.add('is-in');
				if (el.hasAttribute('data-count')) countUp(el);
				io.unobserve(el);
			}
		},
		{ threshold: 0.18, rootMargin: '0px 0px -6% 0px' },
	);
	targets.forEach((el) => io.observe(el));
}

if (!reduced && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
	document.addEventListener(
		'pointermove',
		(event) => {
			const card = (event.target as HTMLElement | null)?.closest<HTMLElement>('.hmp-spot');
			if (!card) return;
			const box = card.getBoundingClientRect();
			card.style.setProperty('--mx', `${event.clientX - box.left}px`);
			card.style.setProperty('--my', `${event.clientY - box.top}px`);
		},
		{ passive: true },
	);
}
