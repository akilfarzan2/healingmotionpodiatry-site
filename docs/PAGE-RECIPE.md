# HMP page recipe (frozen from the /custom-orthotics pilot, 2026-11-22)

One page at a time: research, copy written to the layout, one build, independent verification. SEO and design are one job: every
section has a different layout, every section keeps real text in real headings, and no block is a wall of text.

Proven on: `/custom-orthotics` (service page). Condition, funding and suburb recipes below are proposals until each has a first page.

## 1. The section library (src/components/ds, types in src/lib/sections.ts)

| Type | Layout | Use for | Copy caps |
|---|---|---|---|
| `hero` | Copy, 3 chips, buttons, drawn art in the arch frame | Always first | chip 6 words; capsule 40 to 60 words |
| `split` | Text left, labelled SVG diagram right, parts repeated as text rows | "What is it" | 2 paragraphs max 60 words; 3 points |
| `cards` | Icon cards, 3 or 6, each links to its page; tone light, soft or dark | "Who it helps", related pages | title 5 words, text 20 |
| `band` | Navy band: heading and button left, checklist cards right | "When to see a podiatrist" | 4 to 6 items, 9 words each |
| `steps` | Numbered timeline, 3 to 5 steps | Process | title 3 words, text 22 |
| `compare` | Real table, restyled as a card, stacks on phones | A vs B | cell 12 words |
| `facts` | Three big-number tiles | Lifespan, timing, follow-up | value 3 words, text 22 |
| `panels` | Two bordered panels (ticked and quiet) plus facts strip | "When it is not the answer" | 4 items a side, 16 words |
| `funding` | Pale panel: 3 funding columns, price-guide strip, guide-only note | The cost H2 | column text 30 words |
| `profile` | Monogram card, bullets from config, book button | Practitioner | text 45 words |
| `faq` | Always-open Q and A beside the heading | Every page | 6 to 10, answers 40 to 80 words |
| `related` | 3 link cards | Last | text 20 words |
| `prose` | Heading, short paragraphs, optional symptom aside | Condition pages (not yet used) | 2 to 3 paragraphs |

Starter file: `src/page-content/_template.ts`. Live preview of every type: `/design-sections` (noindex).
Add a new section only when the library cannot do the job. Build it from `--ds-*` tokens and the existing components first.
Only if that fails, look at 21st.dev (search is free, code is 2 free pulls a day) or shadcn, and take the structure, not the styling.

### Icons, motion and depth (added 2026-11-22, after the pilot review)

- **Icons (decided by the owner, 2026-11-22):** two open families, both MIT. General icons (phone, calendar, card, clock, arrows, people) are **Phosphor regular**. Podiatry and health icons (foot, leg, orthotics, nail, joints, pain, walking, diagnostics, exercise) are **Health Icons outline**. Everything goes through `src/lib/icons.ts` and `DsIcon.astro`, including header, footer and button icons (the old Doctr sprite icons are no longer used). Add or remap icons in `scripts/gen-icons.mjs` (the header explains how to fetch the source JSON), run it, and render a sheet to check the new icon beside the others. Never hand-draw an icon and never add a third family. Tried and dropped: Lucide (no foot icons), UIX (foot icons looked wrong). Gaps no family fills: heel, arch, flat feet, bunion, shoe; the map uses the nearest honest icon (see the MAP comments).
- **Motion** (`src/scripts/motion.ts`, about 1.4 KB gzipped, no libraries): scroll reveal (blur-fade, stagger with `style="--i:n"`), number ticker on `[data-count]`, pointer spotlight on `.hmp-spot`. Child animations (meter bars, drawn lines, tick pops) only start hidden once `html.hmp-motion` is set, so a failed script leaves everything visible. All of it is off under `prefers-reduced-motion`. Animate transform and opacity only.
- **Drawn art:** SVGs in `public/images/art` carry their own CSS animation (hero layers assemble and float, diagram zones light in turn). Inline SVG (`CardArt.astro`) when it needs page CSS.
- **Bento:** a `cards` section with `layout: 'bento'` and exactly 6 cards renders one large lead card (give it `art`), two wide cards and three small ones. Put the highest-demand topic first.
- **Tile and price visuals:** `facts` tiles take `visual: 'range' | 'steps' | 'check'` (range needs `range: { from, to, max, unit }`); `funding.guides.items` take `range: { from, to, max }` for a bar under the figure.
- **Sourcing the patterns:** Magic UI's open registry (`https://magicui.design/r/<name>.json`) is free to read; 21st.dev search is free but code pulls are 2 a day. Take structure and behaviour, rebuild with our tokens, never paste React into the Astro site.

## 2. Rhythm rules

- Never put two sections of the same type back to back. Alternate backgrounds: white, soft, dark, white.
- One dark band per page. A page is about 10 to 12 sections.
- Anything a reader scans (steps, signs, facts, compare) is a component, not a paragraph. Paragraphs only in `split`, `prose`, FAQ.
- Every section has an eyebrow, an H2, and (where the type allows) a one or two sentence intro that answers the H2.

Service page order (proven): hero, split, cards (soft), band (dark), steps, compare (soft), facts, panels, funding, profile, faq (soft), related.
Condition page (proposed): hero, prose with symptom aside, cards (causes), band, steps (treatment), panels, funding, profile, faq, related.
Funding page (proposed): hero, funding, steps (how to claim), compare, faq, related. No hub pages yet.
Suburb page (proposed): hero, split (the suburb and the clinic), cards (what we treat), steps, profile, faq, related. Slug may carry the suburb.

## 3. SEO placements and rules (all checked by the scripts)

- Six keyword places: title, H1, first 100 words, meta, slug (keyword only, never the clinic location), hero image alt. Alt carries the keyword and place.
- Title 200 to 230 characters, "best" never (home title only). Meta 150 to 160. "Near me" never in title or meta; near-me family 4 to 9 times in the text.
- Capsule 40 to 60 words: the first sentence defines the term, a later sentence carries the term plus a hard fact (price band, coverage or timeframe).
- Head phrase density: mentions x words in the phrase / all page words, cap 2.75%. A two-word head phrase gets about 1.3 mentions per 100 words. Spread with natural variants (custom made orthotics, orthotics for X, foot orthoses).
- Keyword selection: one test, would someone typing this be hiring in this sub-niche (hire intent). Volume never excludes a term. Every exclusion carries a code: NOT-HIRE, OUT-OF-NICHE, OWNED (name the page), BRAND, FOREIGN, UNNATURAL, BUDGET, HOLD (service unconfirmed), BANNED-WORD.
- Insole and arch-support terms go to one FAQ reworded as "why orthotics, not insoles". Each page's FAQ answers its People Also Ask questions; unanswered ones are named with the owning page.
- FAQ always open (no accordion, no `<details>`), FAQPage schema from the same text. No review, rating or testimonial schema anywhere.
- Prices: only as labelled general guides, generic source wording (no clinic names), never linked. The hero `note` carries the guide-only line (inside the first 100 words), the funding intro and note repeat it.
- Internal links: every card links to a real page; the link check warns on missing targets, so pages that do not exist yet only warn.

## 4. Claims rules

- Banned in all copy: best, cure, guarantee, number one, testimonial wording, dashes (use commas and full stops).
- No pronouns for the practitioner. Credentials only from `config.json`. AHPRA number appears only once verified.
- Never name another clinic or competitor anywhere on a page, including as a price source. Say "published by Australian podiatry clinics"; government sources (Medicare Benefits Schedule item numbers) and journals are fine.
- Anything the practitioner may change goes in `facts.json` as `{{key}}`; unconfirmed values are "TBC" with `confirm: true`. Launch fails on leftover TBC, the build never does.
- Evidence statements quote what the source says (primary source first). Where research is mixed, say so; never imply superiority the evidence does not show.
- `lastReviewed` means clinician reviewed. Do not set it to a real date until the practitioner has read the page.

## 5. Per-page process

1. **Phase 1 research** with `rr-page-research-synthesis-v2`: SERPs and People Also Ask, competitor set and bar table, keyword table with reason codes, fact ledger. Stop for the full-table report and the user's "proceed".
2. **Copy to layout**: write `page-content/<slug>.ts` and the MDX front matter from `_template.ts`, in the section order for the page kind. Run `stop-slop` on the copy.
3. **Pre-flight**: `node --experimental-strip-types scripts/page-preflight.mjs <slug> [keyword-table.csv]`. Fix every FAIL (density, banned words, lengths, FAQ words, first 100 words, same-layout neighbours).
4. **Build once**: `npm run build` (content, link and budget checks run inside it).
5. **Verify built HTML**: `python -X utf8 scripts/verify-built.py <slug> "<head phrase>"`; serve with `node scripts/serve-dist.mjs dist/client 4323` and run `SLUG=<slug> python -X utf8 scripts/page-shots.py 1440 768 390`. Look at every section screenshot at desktop and phone.
6. **Balance check**: run the `mh-seo-design-balance` skill (Part A crawl safety, Part B section variety, with `--shots` and look at every image). 0% hidden text, no wall of text, no two neighbours alike. Fix with its ladder, rebuild, re-run.
7. **Independent audit**: `mh-onpage-intent-review-audit` (read-only, give it an expected-questions file). Dismiss findings only with a stated reason; the draft-noindex FAIL is expected.
8. **Report in full**: tables for every SERP query, PAA question, rival, term, density and fact. List what was not verified and every practitioner placeholder.

## 6. Pilot lessons

- Pre-flight first: the first draft of the pilot used the head phrase 38 times (3.82%), over the cap. Variants fixed it.
- "best" slipped in as "work best" and "are best prescribed"; the content check caught it.
- A button class meant for dark backgrounds was dark on dark: check every new section on its real background.
- The audit script scores a service page on a hard fact near the top; a definition alone was not enough.
- The full header menu adds about 360 words before the H1 on every page (site-wide issue, see open items).

## 7. Open items before launch

- Practitioner facts: fees, turnaround, in-house or lab, scan or cast, warranty, kids, cycling, NDIS and DVA, HICAPS funds, AHPRA number, clinical review date.
- Slim the header: the dropdown markup sits in the HTML before the H1 on every page.
- Hub pages are deferred; redirect map for old live URLs; analytics and HotDoc loader duplicated between `Base.astro` and `DsLayout.astro`.
- Service-area line and trust block (licence, insurance) once the practitioner confirms what can be claimed.
