# Homepage Refactor: Premium, Buyer-Centered, DS-Migrated

## Goal

Refine (not reinvent) the BePartner Labs homepage: calmer, more premium, buyer-centered storytelling; anonymize founders while preserving the "senior, embedded" trust signal (structurally already done — initials only, no names); migrate the homepage's local `.bpl-*` component CSS to the `@be-partner-labs/ds` (bpl-ds) v1.7.2 component library.

## Non-goals

- No new brand identity, no new color palette (DS tokens already match current brand colors/fonts).
- No changes to non-homepage pages in this pass.
- No fabricated Amerikiosks metrics — that engagement is still in progress, so it's referenced qualitatively (type of company/problem), not as a completed case study.

## 1. Design system migration

- Add dependency in `package.json`: `"@be-partner-labs/ds": "file:../bpl-ds"` (consumes the local built `dist/`).
- Import `@be-partner-labs/ds/full` (or `dist/bpl-ds.css`) once in `src/layouts/Layout.astro`.
- Remove `src/styles/tokens.css` import and its `@layer tokens/base/components` rules once all consumers are migrated. Keep only truly homepage-specific layout CSS (e.g. hero background treatment) scoped locally, layered after `bp-components`.
- Class migration map (old → new):
  - `.bpl-btn(--primary|--secondary|--mint|--ghost)` → `.bp-btn(--secondary|--ghost|--danger)` (primary = default `.bp-btn`)
  - `.bpl-card` → `.bp-card` (`__header`, `__title`, `__body`, `__footer`, `--interactive`)
  - `.bpl-badge` → `.bp-badge` (`--primary|--neutral|--outline|--subtle`)
  - `.bpl-nav` → `.bp-nav`
  - `.bpl-tabs` → `.bp-tabs`
  - `.bpl-section-header` → keep as a thin local wrapper (DS has no direct section-header component); rebuild using `bp-badge` for eyebrow + DS type tokens (`--bp-text-3xl` etc.) for title/sub.
  - FAQ custom markup → `.bp-accordion` (`__item`, `__summary`, `__body`, native `<details>`).
  - Footer → `.bp-footer`.
  - Hero → `.bp-hero` (`--left` variant, `__eyebrow`, `__headline`, `__subheading`, `__actions`).
- Components touched: `SiteHeader`, `SiteFooter`, `SectionHero`, `SectionServices`, `SectionPartner`, `SectionFAQ`, `SectionFounders`, `SectionFinalCTA`, `Button.astro`, `Card.astro`, `Badge.astro`, `Nav.astro`, `Tabs.astro` (these local `src/components/ds/*` wrappers get rewritten to emit `bp-*` classes instead of `bpl-*`, keeping the same Astro component API where possible so call sites don't need heavy edits).

## 2. Section-by-section content (English; Spanish gets an equivalent rewrite, not a literal translation, matching `home.json` structure in both `en` and `es`)

### Hero
- Eyebrow: `Web partnership · Senior-led`
- Headline: **We turn your website into commercial infrastructure.**
- Body: Most B2B sites look fine and still fail to generate pipeline. We fix that with focused sprints, direct senior involvement, and full visibility into the work — no account managers, no unnecessary retainers.
- CTA primary: "Book a website growth review"
- CTA secondary: "How we work"
- *(Drop the sprint-metric widget — too dashboard-like for the calmer tone.)*

### The problem
- Eyebrow: `The problem`
- Title: A website that looks fine can still be losing you business.
- Body: Traffic arrives, forms get filled, and still the pipeline stays thin. The site isn't broken — it's just not built to qualify, convert, or support a sales process. That gap is invisible until someone tries to grow through it.

### The hidden cost
- Eyebrow: `The hidden cost`
- Title: Weak positioning becomes everyone's problem.
- Body: Unclear messaging pushes qualification work onto your sales team. Fragmented systems mean manual follow-up. A generic site means every lead has to be sold from scratch, in a call, by a person — instead of by the site itself.

### Reframe
- Title: A website isn't a brochure. It's commercial infrastructure.
- Body: Treated as infrastructure, a website does real work: it qualifies leads before they reach sales, clarifies positioning before someone asks, and adapts as the business does. That's a different project than a redesign.

### How we work
- Eyebrow: `How we work`
- Title: A senior team, embedded in focused sprints.
- Intro: We don't sell hours or bundle retainers. Each sprint has a defined scope and a result you can evaluate on its own.
- Cards (3, using `bp-card`):
  1. **Discovery Sprint** — 2 weeks, fixed scope. Segmentation, journeys, KPI baseline, prioritized backlog. Enough to know exactly what's needed next.
  2. **Web Performance Partnership** — 6–12 week sprints. Embedded work on conversion, lead generation, and organic growth, with shared ownership of the result.
  3. **Growth Partnership** — Ongoing, shared upside. We keep going only as long as the work keeps paying off — for you first.
- Sub-line: Stack audits, segment SEO, and KPI dashboards are available as focused add-ons inside any sprint, not separate sales pitches.

### Who this is for
- Eyebrow: `Who we work with`
- Title: Companies that have outgrown a brochure website.
- Body: We're currently in an embedded partnership with Amerikiosks, a retail kiosk business, rebuilding their web presence to support a more complex sales and positioning need than their previous site could carry. That's the kind of company this model is built for: real operational complexity, a sales team that needs the site to do more of the qualifying work, and no patience for agency theater.

### Operating model (anonymous team)
- Eyebrow: `Operating model`
- Title: Senior by design. Embedded by default.
- Body: Every engagement is led directly by the people shaping the work. No account-manager layers, no unnecessary handoffs, and no separation between strategic decisions and execution.
- Support line: A senior team across strategy, design, and technical delivery — working closely with you each sprint, with clear ownership, visible progress, and shared accountability for the result.

### Transparency principle
- Title: No black boxes.
- Body: You see the backlog, the milestones, and the dashboard from day one. If a sprint isn't working, we say so before you have to ask — even when continuing would pay us more.

### FAQ (`bp-accordion`)
Keep existing six questions, tightened for tone (reuse current content from `home.json`, minor edits for calmer phrasing — not a structural change).

### Final CTA
- Eyebrow: `Honesty as an operating principle`
- Title: If you don't need us, we'll tell you.
- Body: A 30-minute website growth review — what's working, what's costing you leads, and whether a sprint is worth it. No pitch deck.
- Button: "Book the call →"

## 3. Sections removed from current homepage
- Stats bar (combined years / projects delivered / mandatory retainers) — replaced by the qualitative Amerikiosks + operating-model sections.
- Separate `SectionLogos` (tech stack) and `SectionIntegrations` — merged into one quiet single-row strip placed near the footer, not mid-page.
- `SectionProcess` numbered S1–S6 steps — folded into "How we work" prose.
- `§ 0N` section numbering and heavy mono-eyebrow labeling — removed sitewide.
- Agency-vs-partner two-column comparison list — replaced by the single "Transparency principle" paragraph.

## 4. Data model changes

- `src/content/sections/en/home.json` and `.../es/home.json`: restructure keys to match new section list (`hero`, `problem`, `hiddenCost`, `reframe`, `howWeWork`, `whoWeWorkWith`, `operatingModel`, `transparency`, `faq`, `finalCta`, `footer`, `theme`). Drop `stats`, `logos`+`integrations` (merge into one `stack` key), `services` (6 items) → `howWeWork` (3 cards + subline), `partner` → `transparency`, `process` → removed, `founders` → `operatingModel`.
- `src/i18n/*.ts` `Translations` type updated to match.

## 5. Testing / verification
- `npm run build` must pass with no missing DS class/type errors.
- Manual browser check (`npm run dev`) of homepage in both light/dark theme and en/es locales — confirm DS components render correctly, no leftover `.bpl-*` references, accordion/nav interactive states work.
