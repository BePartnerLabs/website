# Design system compliance audit

Audit of `src/components/sections/*.astro` against the BePartnerLabs design
system, scoped to token usage (`--bpl-*`) and reuse of the primitives in
`src/components/ds/*.astro`.

**Source used:** `ds.bepartnerlabs.com` is not reachable from this
environment's sandbox (outbound network policy blocks the host — confirmed
via a direct `CONNECT` attempt, HTTP 403 at the proxy level, not from the
site itself). This audit instead uses the canonical local source of the same
system: `src/styles/tokens.css` (token definitions, `@property` registrations,
`.bpl-*` component classes) and `src/components/ds/*.astro` (the Astro
wrappers around those classes). These are the same tokens and class names
CLAUDE.md attributes to the hosted DS, so findings should hold, but anything
documented *only* on the hosted site (usage guidance, unreleased variants)
could not be cross-checked.

## Summary

Colors are fully compliant — no hardcoded hex/rgb values found in any
section component, every color reference goes through a `--bpl-*` var. The
deviations are all in three categories: hardcoded typography/radius values
that bypass the token scale, and section-level reimplementation of patterns
the DS already ships as components (`Card`, `Button`, `Stat`, `SectionHead`).

## 1. Hardcoded font-size / border-radius instead of tokens

The type scale (`--bpl-text-*`) and radius scale (`--bpl-radius-*`) are
applied inconsistently — most sections use the tokens for body copy but drop
to raw px for eyebrows, stat numbers, and card radii, even though a matching
token exists in every case below.

| File | Hardcoded value | Matching token |
|---|---|---|
| `SectionHero.astro` | `.hero__eyebrow` `11px`, `.hero__stat-l` `11px` | `--bpl-text-eyebrow` (0.75rem) — note: existing eyebrow instances elsewhere in the codebase are also 11px hardcoded, not 12px, so this is a repo-wide drift, not just this file |
| `SectionHero.astro` | `.hero__card-eyebrow` `11px`, `.hero__card` `border-radius: 16px` | `--bpl-text-eyebrow`, `--bpl-radius-xl` (1.25rem = 20px) or `--bpl-radius-lg` (0.875rem = 14px) |
| `SectionFounders.astro` | `.founder-card` `border-radius: 14px` | `--bpl-radius-lg` (0.875rem = 14px, exact match) |
| `SectionFounders.astro` | `.founder-card__avatar` `border-radius: 999px` | `--bpl-radius-pill` |
| `SectionPartner.astro` | `.partner__eyebrow` `11px`, `.partner__box-label` `10px`, `.partner__box li` `14px`, `.partner__box` `border-radius: 12px` | `--bpl-text-eyebrow`, `--bpl-radius-md` (0.625rem = 10px) |
| `SectionProcess.astro` | `.process__step-node` `border-radius: 999px`, `11px`/`18px`/`14px` font sizes | `--bpl-radius-pill`, `--bpl-text-eyebrow`/`h4`/`body` |
| `SectionFAQ.astro` | `.faq__eyebrow` `11px`, `.faq__q` `18px`, `.faq__icon` `20px` | `--bpl-text-eyebrow`, `--bpl-text-h4` |
| `SectionFinalCTA.astro` | `.final-cta__eyebrow` `11px`, `border-radius: 20px / 10px / 14px` | `--bpl-text-eyebrow`, `--bpl-radius-xl` / `--bpl-radius-md` / `--bpl-radius-lg` (all exact matches) |
| `SectionTestimonial.astro` | `border-radius: 14px`, `.testimonial__avatar` `999px`, font sizes `28px`/`11px`/`12px`/`13px`/`44px` | `--bpl-radius-lg`, `--bpl-radius-pill`, `--bpl-text-*` |
| `SectionLogos.astro`, `SectionIntegrations.astro` | `11px`/`16px` label and item font sizes | `--bpl-text-eyebrow`, `--bpl-text-body` |
| `SiteHeader.astro` | `border-radius: 6px/8px/20px 0 0 20px`, font sizes `16px/14px/11px/10px/15px/9px/18px/20px` | `--bpl-radius-sm`/`--bpl-radius-md`, `--bpl-text-*` |
| `SiteFooter.astro` | `border-radius: 3px`, font sizes `14px/11px/9px` | `--bpl-text-*` |

This is the largest and most consistent deviation — it spans nearly every
section file, so it reads as a gap in the pattern (typography/radius tokens
exist but aren't the default reach for new markup) rather than a one-off
mistake in a single component.

## 2. Cards reimplemented instead of extending `.bpl-card` / `<Card>`

`src/components/ds/Card.astro` exposes `.bpl-card` with public custom
properties (`--bpl-card-bg`, `--bpl-card-border`, `--bpl-card-radius`,
`--bpl-card-padding`, `--bpl-card-shadow`) specifically so call sites can
restyle without duplicating the base rule. None of the section "card" grids
use it — each redeclares `background: var(--bpl-surface); border: 1px solid
var(--bpl-line); border-radius: …; padding: …;` from scratch:

- `SectionFounders.astro` → `.founder-card`
- `SectionServices.astro` → `.svc-card`
- `SectionAI.astro` → `.ai-card`
- `SectionPartner.astro` → `.partner__box`
- `SectionTestimonial.astro` → `.testimonial__metric`

Tokens used are correct in all five, so this isn't a visual bug — it's
duplicated CSS (~5-8 lines each) that the `Card` component was built to
absorb, and a future DS radius/shadow change won't propagate to any of them.

## 3. Buttons not routed through `<Button>`

- `SectionFinalCTA.astro` — `.final-cta__btn` is a hand-styled `<a>`
  (custom height `56px`, custom radius `10px`, `background: var(--bpl-mint)`)
  that duplicates `bpl-btn--mint bpl-btn--lg` instead of using
  `<Button variant="mint" size="lg" href={contactHref}>`.
- `SiteHeader.astro` / `SiteFooter.astro`-adjacent nav — the header CTA and
  mobile drawer CTA apply `class="bpl-btn bpl-btn--primary bpl-btn--sm"` (and
  `bpl-btn--primary` with no size) directly to raw `<a>` tags instead of
  `<Button>`. Token/class usage is correct, so no visual drift, but it
  bypasses the component's prop API (variant/size validation) for no reason.
- `SectionContact.astro` submit button also applies `bpl-btn` classes
  directly rather than through `<Button>` — likely intentional here since it
  needs a native `<button type="submit">` with `id`/`data-*` attributes the
  component doesn't expose, so this one is a reasonable exception rather
  than a violation.

## 4. Section headers hand-rolled instead of `<SectionHead>` / `.bpl-section-header`

`SectionServices`, `SectionAI`, `SectionProcess`, and `SectionFounders`
correctly use `<SectionHead eyebrow title intro>`. `SectionHero`,
`SectionPartner`, `SectionFinalCTA`, `SectionContact`, and `SectionFAQ` each
reimplement the same eyebrow/title/sub markup with section-scoped classes
(`.partner__eyebrow`, `.final-cta__eyebrow`, `.faq__eyebrow`, …) instead of
reusing it. This is also where the hardcoded `11px` eyebrow size (vs.
`--bpl-text-eyebrow`) keeps recurring — the copies have drifted slightly from
the source they were copied from.

## 5. `Stat` pattern duplicated

`src/components/ds/Stat.astro` (`.bpl-stat`) exists but `SectionHero`
(`.hero__stat`), `SectionFounders` (`.founder-card__stat`), and
`SectionTestimonial` (`.testimonial__metric`) each hand-build a
value/label/delta block instead of using it.

## Not flagged

- Badges: `SectionServices` and `SectionContact` correctly use
  `bpl-badge`/`bpl-badge--outline` classes.
- Spacing: all sections consistently use `--bpl-space-*`; no raw px gaps or
  margins found outside the font-size/radius cases above.
- Colors: fully compliant, no hardcoded hex/rgb in any section file.

## Suggested next step

Given how repetitive items 1–4 are, the highest-leverage fix isn't
per-section patching — it's extending `Card` and `SectionHead` to cover the
handful of layout variants sections actually need (e.g. a "compare box" mode
for `SectionPartner`, a "metric" mode for `SectionTestimonial`), then
migrating call sites. That's a separate follow-up piece of work, not
included in this audit.
