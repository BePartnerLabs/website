# Homepage Component Guide

Non-code reference for the section components built during the homepage refactor (2026-07). Use this when building new pages so layout, spacing, and alignment stay consistent across the site — reuse these patterns instead of inventing new ones.

## The layout rule: always wrap in `.bp-content-grid`

Every section's content sits inside a `<div class="bp-content-grid">` (from `@be-partner-labs/ds`). This one wrapper handles horizontal centering and responsive gutter padding for the whole site — never hand-roll `max-width` + `margin: 0 auto` + `padding: 0 32px` again.

- Direct children of `.bp-content-grid` land in the **content zone** (~1152px max, centered, fluid padding).
- **Never mix `.bp-content-grid` onto a section's own semantic class** (e.g. `class="bp-content-grid how-we-work__inner"`) — always use a bare `<div class="bp-content-grid">` wrapper with the section's content/animation/alignment classes on a nested child inside it. This isn't optional style preference: `.bp-content-grid` must stay `display: grid` to work, and mixing it with a class that later needs its own `display` (flex, etc.) or other layout property will silently break the grid with no warning. This already happened once (`SectionStack.astro` needed `display: flex` for its row). Every section in this codebase follows the wrap pattern now — match it.
- For alignment (see below), put `justify-items` on the outer `.bp-content-grid` wrapper (it's a grid-affecting property, safe to combine there), but keep the section's actual content classes on the inner wrapper.
- Avoid `margin: 0 0 Npx` shorthand if you ever rely on `margin-inline-start: auto` for alignment — the shorthand resets `margin-left`/`margin-right` to 0. Prefer `justify-items` on the grid parent instead of margin tricks entirely.

## Alignment pattern: left / right / center rhythm

Long blocks of text with a lot of empty space next to them (a narrow paragraph in a 1150px-wide row) read as unbalanced. The fix used across the homepage: alternate where each text block sits within its full-width row.

- Set `justify-items: end` (or `start`/`center`) on the `.bp-content-grid` element itself.
- Give the max-width constraint to the *children* (`> *`), not the grid wrapper.
- On mobile (`@container page (max-width: 680px)`), reset to `justify-items: start` and `text-align: left` — right/center-aligned paragraphs are hard to read on narrow screens.

See `SectionNarrative.astro` (`.narrative__block--right`, `.narrative__block--reframe`) and `SectionProof.astro` (`.proof__inner--right`) for the reference implementation.

## Section inventory

| Component | Purpose | Key props | Notes |
|---|---|---|---|
| `SectionHero.astro` | Page-opening headline + 2 CTAs | `t: Translations`, `lang: string` | Two-column: text left, stacked buttons right (collapses to 1 column under 900px). `lang` is required — it builds the contact-page href. |
| `SectionNarrative.astro` | 2–3 short "problem" text blocks | `t: Translations` | Reads `t.narrative.{problem,hiddenCost,reframe}`. Add a 4th block by extending the JSON and copying the block markup — pick a new alignment (left/right/center) for rhythm. |
| `SectionHowWeWork.astro` | Card grid of offerings | `t: Translations` | Cards use `<Card>` (ds/Card.astro) + a **subgrid row-alignment pattern** (progressively enhanced, see below). Anchor id: `#how-we-work`. |
| `SectionProof.astro` | Single case-reference block | `t: Translations` | Right-aligned by default. Keep qualitative — no fabricated metrics for in-progress engagements. Anchor id: `#proof`. |
| `SectionOperatingModel.astro` | Single anonymous-team card | `t: Translations` | Wraps `<Card>` — **always give the card `width: 100%` in addition to `max-width`**, or it can collapse to near-zero width (see pitfall below). Anchor id: `#operating-model`. |
| `SectionTransparency.astro` | Single short principle statement | `t: Translations` | Subtle-background band, no card. Anchor id: `#transparency`. |
| `SectionFAQ.astro` | Accordion | `t: Translations` | Uses `.bp-accordion` (native `<details>`) — no custom JS. |
| `SectionStack.astro` | Quiet tech/integration logo row | `t: Translations` | Nested grid pattern (outer `.bp-content-grid`, inner flex row) since the row itself needs `display: flex`. |
| `SectionFinalCTA.astro` | Closing dark CTA band | `t: Translations`, `lang: string` | Dark box on light OR dark theme. **Highlighted `<strong>` text must use `--bp-primary`, not `--bp-primary-fg`** (the latter is a dark on-primary text color, invisible on this box — see pitfall below). |
| `SiteHeader.astro` / `SiteFooter.astro` | Nav + footer | `t`, `lang`, `altHref` | Nav items come from `src/content/navigation/{en,es}/main.json`, **not** hardcoded — keep `href` values in sync with actual section `id`s, and keep item order matching the page's visual scroll order. |

## Subgrid card-row alignment (How We Work pattern)

When a card grid needs its internal rows (title / meta / body) to line up across cards regardless of individual content length, use CSS subgrid with a fallback:

```css
.card-grid { grid-template-columns: repeat(3, 1fr); }

@supports (grid-template-rows: subgrid) {
  .card-grid { grid-template-rows: auto auto 1fr; }
  .card-grid > li {
    display: grid; grid-row: span 3; grid-template-rows: subgrid;
  }
  .card-grid > li > .bp-card {
    display: grid; grid-row: span 3; grid-template-rows: subgrid;
  }
  .card__title { grid-row: 1; }
  .card__meta  { grid-row: 2; }
  .card__body  { grid-row: 3; }
}
```

Browsers without subgrid support simply skip the `@supports` block and fall back to each card's natural (independent) height — no broken layout, just less row alignment. Never ship subgrid without this fallback wrapper.

## Known pitfalls to avoid repeating

1. **`container-type: inline-size` + grid item = can collapse to near-zero width.** Any DS component (like `.bp-card`) that declares `container-type: inline-size` needs an explicit `width` (not just `max-width`) when it's a bare grid item inside `.bp-content-grid` — otherwise it can shrink to a vertical sliver instead of filling its column. Give it `width: 100%; max-width: Npx; margin: 0 auto;`.
2. **`--bp-primary-fg` is for text *on top of* the primary color**, not a general "accent text on dark background" token. On a custom dark card/band (like the final CTA), use `--bp-primary` (the mint itself) or `--bp-color-text-inverse`, not `-fg`.
3. **`overflow-x: hidden` on `html`/`body` breaks `animation-timeline: view()` for the whole page.** If you use CSS scroll-driven animations (see `src/styles/animations.css` — `.bpl-animate`, `.bpl-animate--from-left/right`, `.bpl-scale-reveal`), don't reach for `overflow-x: hidden` on an ancestor to fix a transient horizontal-scroll bug caused by a `translate`/`scale` keyframe — it turns that ancestor into a new scroll container, which hijacks which element the `view()` timeline resolves against and can silently disable reveal animations across the *entire* page, not just the offending element. Instead, keep the `from` keyframe's transform small enough that it never visually exceeds the viewport — remember `animation-fill-mode: both` holds that transform *persistently* for any element not yet scrolled into view, not just momentarily during the transition, so the safe margin is tighter than it looks (we settled on 6px for translate, 1.06 for scale, after 32px/1.3 caused a real page-wide horizontal scrollbar).

## Component tokens, not new CSS

Before writing new component CSS for a new page, check `internal-projects/bpl-ds/src/styles/components/` for an existing DS component (`hero.css`, `card.css`, `accordion.css`, `nav.css`, `footer.css`, etc.) — customize via its documented `--<component>-*` public tokens rather than writing bespoke classes. Only fall back to page-local CSS (like the section files above do) for layout/spacing that's specific to this page's composition, not for restyling a DS component's own look.
