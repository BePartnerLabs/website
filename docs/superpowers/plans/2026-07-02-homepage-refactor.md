# Homepage Refactor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrate the BePartner Labs homepage from local `.bpl-*` CSS to the `@be-partner-labs/ds` v1.7.2 component library, and rewrite homepage copy/structure to be calmer, buyer-centered, and premium per `docs/superpowers/specs/2026-07-02-homepage-refactor-design.md`.

**Architecture:** Astro 6 static site. Content lives in `src/content/sections/{en,es}/home.json` (Astro content collections), typed via `src/i18n/{es,en}.ts` (`Translations` type), rendered by `src/components/sections/*.astro` and included from `src/pages/{index,en/index}.astro`. This plan replaces the local design-token stylesheet with the DS package, restructures the JSON content and its type, and rewrites/renames the section components to match the new narrative order.

**Tech Stack:** Astro 6, TypeScript, Vitest, `@be-partner-labs/ds` v1.7.2 (pure CSS, `bp-*` BEM classes, `--bp-*` custom properties).

## Global Constraints

- Node ≥ 22.12.0 (from project `CLAUDE.md`).
- No fabricated Amerikiosks metrics — reference it qualitatively as an in-progress engagement (from spec §2 "Who this is for").
- Founders stay anonymous: no personal names, only role initials (already true; do not regress).
- All copy changes apply to both `en` and `es`; ES is a fresh equivalent rewrite, not a literal translation (approved in brainstorming).
- Every `.bpl-*` class/token reference in touched files must be replaced with the DS `.bp-*` / `--bp-*` equivalent (token mapping table in Task 1).
- `npm run build` must pass after every task that touches Astro/TS files.

---

## Token & Class Mapping Reference (used by all later tasks)

| Old (`--bpl-*` / `.bpl-*`) | New (`--bp-*` / `.bp-*`) | Notes |
|---|---|---|
| `--bpl-bg` | `--bp-color-bg` | |
| `--bpl-ink` | `--bp-color-text` | |
| `--bpl-ink-2`, `--bpl-ink-3`, `--bpl-ink-4` | `--bp-color-text-muted` | DS has one muted tier; collapse all three |
| `--bpl-surface` | `--bp-color-bg-elevated` | |
| `--bpl-surface-2` | `--bp-color-bg-subtle` | |
| `--bpl-line`, `--bpl-line-soft` | `--bp-color-border` | |
| `--bpl-mint` | `--bp-primary` | |
| `--bpl-mint-deep` | `--bp-primary-hover` | used for accent text/headings |
| `--bpl-mint-wash` | `--bp-primary-subtle` | |
| `--bpl-mint-ink` | `--bp-primary-fg` | |
| `--bpl-amber` | `--bp-color-warning` | |
| `--bpl-font-sans` | `--bp-font-sans` | |
| `--bpl-font-mono` | `--bp-font-mono` | |
| `--bpl-radius-sm/md/lg/xl/pill` | `--bp-radius-sm/md/lg/xl/full` | |
| `--bpl-shadow-sm/md/lg` | `--bp-shadow-sm/md/lg` | |
| `--bpl-ease-out`, `--bpl-ease-std` | `--bp-ease-spring`, `--bp-ease` | |
| `--bpl-dur-fast/med/slow` | `--bp-duration-fast/normal/slow` | |
| `--bpl-text-hero` | `--bp-text-5xl` | |
| `--bpl-text-display`, `--bpl-text-section-title` | `--bp-text-4xl` | |
| `--bpl-text-h1` | `--bp-text-3xl` | |
| `--bpl-text-h2` | `--bp-text-2xl` | |
| `--bpl-text-h3` | `--bp-text-xl` | |
| `--bpl-text-h4` | `--bp-text-lg` | |
| `--bpl-text-body-lg` | `--bp-text-lg` | |
| `--bpl-text-body` | `--bp-text-base` | |
| `--bpl-text-body-sm` | `--bp-text-sm` | |
| `--bpl-text-eyebrow`, `--bpl-text-mono-sm` | `--bp-text-xs` | |
| `--bpl-space-1..6` | `--bp-space-1..6` | 1:1, both are px/rem 4pt-based |
| `--bpl-space-8` | `--bp-space-8` | 1:1 |
| `--bpl-space-7`, `--bpl-space-9` | `--bp-space-8` | DS has no 7/9 step; round to nearest |
| `--bpl-space-10` | `--bp-space-10` | 1:1 |
| `--bpl-space-12` | `--bp-space-12` | 1:1 |
| `--bpl-space-14` | `--bp-space-16` | round up (DS has no 14 step) |
| `--bpl-space-16`, `--bpl-space-18` | `--bp-space-16` | |
| `--bpl-space-20` | `--bp-space-20` | 1:1 |
| `--bpl-space-24` | `--bp-space-24` | 1:1 |
| `--bpl-space-30`, `--bpl-space-35` | `--bp-space-24` | DS caps at 24 (6rem); largest section padding |
| `.bpl-btn`, `.bpl-btn--primary` | `.bp-btn` | primary is the bare `.bp-btn` in DS |
| `.bpl-btn--secondary` | `.bp-btn--secondary` | |
| `.bpl-btn--ghost` | `.bp-btn--ghost` | |
| `.bpl-btn--mint` | `.bp-btn` (default) | DS has no separate mint variant; default IS mint-primary |
| `.bpl-btn--sm` / `--lg` | `.bp-btn--sm` / `--lg` | |
| `.bpl-card`, `--elevated`, `--flush` | `.bp-card` (no flush modifier; omit padding via `--card-*` tokens if needed) | |
| `.bpl-badge`, `--mint`, `--amber`, `--outline` | `.bp-badge`, `--primary`, `--warning`, `--outline` | |

---

## Task 1: Wire in the DS package and remove local tokens

**Files:**
- Modify: `package.json`
- Modify: `src/layouts/Layout.astro`
- Delete: `src/styles/tokens.css`

**Interfaces:**
- Produces: global `--bp-*` custom properties and `bp-*` component base styles available to every page (via `dist/bpl-ds.css` import in `Layout.astro`).

- [ ] **Step 1: Add the DS as a file dependency**

In `package.json`, inside `"dependencies"`, add:

```json
"@be-partner-labs/ds": "file:../bpl-ds",
```

- [ ] **Step 2: Install**

Run: `npm install`
Expected: `node_modules/@be-partner-labs/ds` exists, no errors.

- [ ] **Step 3: Swap the CSS import in Layout.astro**

In `src/layouts/Layout.astro`, replace:

```astro
<style is:global>
  @import '../styles/tokens.css';
  @import '../styles/animations.css';
```

with:

```astro
<style is:global>
  @import '@be-partner-labs/ds/full';
  @import '../styles/animations.css';
```

Also replace the skip-link class (still defined locally in `tokens.css`, which is being deleted) — add this rule directly below the `@import` lines in the same `<style is:global>` block:

```css
  .bpl-skip-link {
    position: absolute; top: -100px; left: 16px; z-index: 9999;
    padding: 8px 16px; background: var(--bp-color-text); color: var(--bp-color-bg);
    font-weight: 500; border-radius: var(--bp-radius-md);
    text-decoration: none;
    transition: top var(--bp-duration-fast) var(--bp-ease);
  }
  .bpl-skip-link:focus { top: 16px; }

  html, body { margin: 0; padding: 0; background: var(--bp-color-bg); color: var(--bp-color-text); font-family: var(--bp-font-sans); -webkit-font-smoothing: antialiased; }
  html { scroll-behavior: smooth; }
  @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
  ::selection { background: var(--bp-primary); color: var(--bp-primary-fg); }
```

- [ ] **Step 4: Delete the old tokens file**

Run: `rm src/styles/tokens.css`

- [ ] **Step 5: Verify build**

Run: `npm run build`
Expected: build succeeds (other components still reference `--bpl-*`/`.bpl-*` until later tasks migrate them — if the build fails only on missing CSS custom property *values*, that's expected since `@property` fallback `initial-value`s won't exist; if the build fails on TypeScript/Astro compile errors, stop and fix before proceeding).

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json src/layouts/Layout.astro
git rm src/styles/tokens.css
git commit -m "build: wire in @be-partner-labs/ds, drop local tokens.css"
```

---

## Task 2: Migrate the ds/ wrapper components (Button, Card, Badge)

**Files:**
- Modify: `src/components/ds/Button.astro`
- Modify: `src/components/ds/Card.astro`
- Modify: `src/components/ds/Badge.astro`
- Test: `src/components/ds/BPLMark.test.ts` (existing, run to confirm no regression — no changes needed to this file)

**Interfaces:**
- Consumes: nothing new.
- Produces: `<Button variant="primary|secondary|ghost|danger" size="sm|md|lg" href? type?>`, `<Card>`, `<Badge tone="neutral|primary|success|warning|error|info|outline">` — same prop shape as before except `Button`'s `mint` variant is removed (primary already is the mint-filled button) and `Card`'s `elevated`/`flush` props are removed (not in DS card API).

- [ ] **Step 1: Rewrite Button.astro**

```astro
---
interface Props {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  type?: 'button' | 'submit' | 'reset'
  class?: string
}
const { variant = 'primary', size = 'md', href, type = 'button', class: className = '' } = Astro.props
const classes = ['bp-btn', variant !== 'primary' ? `bp-btn--${variant}` : '', size !== 'md' ? `bp-btn--${size}` : '', className]
  .filter(Boolean).join(' ')
---
{href
  ? <a href={href} class={classes}><slot /></a>
  : <button type={type} class={classes}><slot /></button>
}
```

- [ ] **Step 2: Rewrite Card.astro**

```astro
---
interface Props {
  interactive?: boolean
  class?: string
}
const { interactive = false, class: className = '' } = Astro.props
const classes = ['bp-card', interactive ? 'bp-card--interactive' : '', className]
  .filter(Boolean).join(' ')
---
<div class={classes}><slot /></div>
```

- [ ] **Step 3: Rewrite Badge.astro**

```astro
---
interface Props {
  tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'error' | 'info' | 'outline'
  class?: string
}
const { tone = 'neutral', class: className = '' } = Astro.props
const classes = ['bp-badge', tone !== 'neutral' ? `bp-badge--${tone}` : '', className]
  .filter(Boolean).join(' ')
---
<span class={classes}><slot /></span>
```

- [ ] **Step 4: Run existing test suite to confirm nothing else broke**

Run: `npm run test:coverage -- --run src/components/ds`
Expected: `BPLMark.test.ts` and `ThemeToggle.test.ts` PASS (they don't touch Button/Card/Badge, this just confirms the ds/ directory still compiles).

- [ ] **Step 5: Commit**

```bash
git add src/components/ds/Button.astro src/components/ds/Card.astro src/components/ds/Badge.astro
git commit -m "refactor: migrate Button/Card/Badge wrappers to bp-* DS classes"
```

---

## Task 3: Rewrite home content JSON (en + es) to the new structure

**Files:**
- Modify: `src/content/sections/en/home.json`
- Modify: `src/content/sections/es/home.json`

**Interfaces:**
- Produces: the `home` content-collection entry keys consumed by Tasks 5–12: `hero`, `narrative.problem`, `narrative.hiddenCost`, `narrative.reframe`, `howWeWork`, `proof`, `operatingModel`, `transparency`, `faq`, `finalCta`, `stack`, `footer`, `theme`.

- [ ] **Step 1: Replace `src/content/sections/en/home.json`**

```json
{
  "hero": {
    "eyebrow": "Web partnership · Senior-led",
    "headingHtml": "We turn your website into <strong>commercial infrastructure.</strong>",
    "body": "Most B2B sites look fine and still fail to generate pipeline. We fix that with focused sprints, direct senior involvement, and full visibility into the work — no account managers, no unnecessary retainers.",
    "ctaPrimary": "Book a website growth review",
    "ctaSecondary": "How we work"
  },
  "narrative": {
    "problem": {
      "eyebrow": "The problem",
      "title": "A website that looks fine can still be losing you business.",
      "body": "Traffic arrives, forms get filled, and still the pipeline stays thin. The site isn't broken — it's just not built to qualify, convert, or support a sales process. That gap is invisible until someone tries to grow through it."
    },
    "hiddenCost": {
      "eyebrow": "The hidden cost",
      "title": "Weak positioning becomes everyone's problem.",
      "body": "Unclear messaging pushes qualification work onto your sales team. Fragmented systems mean manual follow-up. A generic site means every lead has to be sold from scratch, in a call, by a person — instead of by the site itself."
    },
    "reframe": {
      "title": "A website isn't a brochure. It's commercial infrastructure.",
      "body": "Treated as infrastructure, a website does real work: it qualifies leads before they reach sales, clarifies positioning before someone asks, and adapts as the business does. That's a different project than a redesign."
    }
  },
  "howWeWork": {
    "eyebrow": "How we work",
    "title": "A senior team, embedded in focused sprints.",
    "intro": "We don't sell hours or bundle retainers. Each sprint has a defined scope and a result you can evaluate on its own.",
    "items": [
      { "name": "Discovery Sprint", "dur": "2 weeks · fixed scope", "desc": "Segmentation, journeys, KPI baseline, prioritized backlog. Enough to know exactly what's needed next." },
      { "name": "Web Performance Partnership", "dur": "6–12 week sprints", "desc": "Embedded work on conversion, lead generation, and organic growth, with shared ownership of the result." },
      { "name": "Growth Partnership", "dur": "Ongoing · shared upside", "desc": "We keep going only as long as the work keeps paying off — for you first." }
    ],
    "subline": "Stack audits, segment SEO, and KPI dashboards are available as focused add-ons inside any sprint, not separate sales pitches."
  },
  "proof": {
    "eyebrow": "Who we work with",
    "title": "Companies that have outgrown a brochure website.",
    "body": "We're currently in an embedded partnership with Amerikiosks, a retail kiosk business, rebuilding their web presence to support a more complex sales and positioning need than their previous site could carry. That's the kind of company this model is built for: real operational complexity, a sales team that needs the site to do more of the qualifying work, and no patience for agency theater."
  },
  "operatingModel": {
    "eyebrow": "Operating model",
    "title": "Senior by design. Embedded by default.",
    "body": "Every engagement is led directly by the people shaping the work. No account-manager layers, no unnecessary handoffs, and no separation between strategic decisions and execution.",
    "supportLine": "A senior team across strategy, design, and technical delivery — working closely with you each sprint, with clear ownership, visible progress, and shared accountability for the result."
  },
  "transparency": {
    "title": "No black boxes.",
    "body": "You see the backlog, the milestones, and the dashboard from day one. If a sprint isn't working, we say so before you have to ask — even when continuing would pay us more."
  },
  "faq": {
    "eyebrow": "Frequently asked questions",
    "items": [
      { "q": "Do I need an agency or a partner like you?", "a": "It depends on how well-defined the problem is. If you already know exactly what to build, an agency with more hands might be faster. If you're not sure where the leak is — conversion, traffic, retention — a 2-week Discovery Sprint shows you, with no further commitment." },
      { "q": "How is this different from an agency retainer?", "a": "We charge for results, not hours. Each engagement has a defined scope, a measurable success metric, and artifacts with independent value. You can stop after any sprint with everything documented and approved." },
      { "q": "What does 'shared upside' mean in practice?", "a": "In Growth Partnerships, part of our compensation is tied to the committed metric. We grow when you grow. We have the same skin in the game as your internal team." },
      { "q": "Do we need to use specific tools?", "a": "No. We map your current stack and improve it. If migration is needed we build a roadmap, but introducing new complexity is the last resort, not the first." },
      { "q": "How quickly can we start?", "a": "A Discovery Sprint starts within 2 weeks of signing. A Web Performance sprint in 1 week, depending on scope." },
      { "q": "What if we don't need a sprint?", "a": "We'll tell you. Honesty is an operating principle, not a value on a slide. A 30-minute call is enough to know if we're a fit." }
    ]
  },
  "finalCta": {
    "eyebrow": "Honesty as an operating principle",
    "title": "If <strong>you don't need us</strong>, we'll tell you.",
    "sub": "A 30-minute website growth review — what's working, what's costing you leads, and whether a sprint is worth it. No pitch deck.",
    "button": "Book the call →"
  },
  "stack": {
    "label": "Stack & integrations",
    "items": ["Astro", "Next.js", "Payload CMS", "GSAP", "Google Analytics", "Looker Studio", "Resend", "Salesforce", "Odoo", "HubSpot", "Make", "Zapier"]
  },
  "footer": {
    "note": "Be Partner Labs · Based in Santiago, Chile · Global reach",
    "rights": "© 2026 Be Partner Labs. Honesty is not a value on a slide."
  },
  "theme": {
    "toggleLight": "Switch to light mode",
    "toggleDark": "Switch to dark mode",
    "label": "Theme"
  }
}
```

- [ ] **Step 2: Replace `src/content/sections/es/home.json`**

```json
{
  "hero": {
    "eyebrow": "Partnership web · Liderado por seniors",
    "headingHtml": "Convertimos tu sitio en <strong>infraestructura comercial.</strong>",
    "body": "La mayoría de los sitios B2B se ven bien y aun así no generan pipeline. Lo resolvemos con sprints enfocados, involucramiento directo de seniors y visibilidad total del trabajo — sin account managers, sin retainers innecesarios.",
    "ctaPrimary": "Reservar una revisión de crecimiento",
    "ctaSecondary": "Cómo trabajamos"
  },
  "narrative": {
    "problem": {
      "eyebrow": "El problema",
      "title": "Un sitio que se ve bien puede seguir haciéndote perder negocio.",
      "body": "Llega tráfico, se llenan formularios, y el pipeline sigue delgado. El sitio no está roto — simplemente no está construido para calificar, convertir o apoyar un proceso de ventas. Esa brecha es invisible hasta que alguien intenta crecer a través de ella."
    },
    "hiddenCost": {
      "eyebrow": "El costo oculto",
      "title": "Un posicionamiento débil se vuelve problema de todos.",
      "body": "Un mensaje poco claro traslada el trabajo de calificación a tu equipo de ventas. Sistemas fragmentados significan seguimiento manual. Un sitio genérico obliga a vender cada lead desde cero, en una llamada, por una persona — en lugar de que lo haga el sitio."
    },
    "reframe": {
      "title": "Un sitio web no es un folleto. Es infraestructura comercial.",
      "body": "Tratado como infraestructura, un sitio hace trabajo real: califica leads antes de que lleguen a ventas, aclara el posicionamiento antes de que alguien pregunte, y se adapta a medida que el negocio lo hace. Es un proyecto distinto a un rediseño."
    }
  },
  "howWeWork": {
    "eyebrow": "Cómo trabajamos",
    "title": "Un equipo senior, embebido en sprints enfocados.",
    "intro": "No vendemos horas ni empaquetamos retainers. Cada sprint tiene un alcance definido y un resultado que puedes evaluar por sí solo.",
    "items": [
      { "name": "Discovery Sprint", "dur": "2 semanas · alcance fijo", "desc": "Segmentación, journeys, baseline de KPIs, backlog priorizado. Suficiente para saber exactamente qué sigue." },
      { "name": "Web Performance Partnership", "dur": "Sprints de 6–12 semanas", "desc": "Trabajo embebido en conversión, generación de leads y crecimiento orgánico, con co-propiedad del resultado." },
      { "name": "Growth Partnership", "dur": "Continuo · upside compartido", "desc": "Seguimos solo mientras el trabajo siga dando resultado — primero para ti." }
    ],
    "subline": "Auditorías de stack, SEO por segmento y dashboards de KPIs están disponibles como add-ons enfocados dentro de cualquier sprint, no como pitches separados."
  },
  "proof": {
    "eyebrow": "Con quién trabajamos",
    "title": "Empresas que ya superaron el sitio tipo folleto.",
    "body": "Actualmente tenemos un partnership embebido con Amerikiosks, un negocio de kioscos retail, reconstruyendo su presencia web para soportar una necesidad de ventas y posicionamiento más compleja de la que su sitio anterior podía sostener. Ese es el tipo de empresa para el que está pensado este modelo: complejidad operativa real, un equipo de ventas que necesita que el sitio haga más trabajo de calificación, y cero paciencia para el teatro de agencia."
  },
  "operatingModel": {
    "eyebrow": "Modelo operativo",
    "title": "Senior por diseño. Embebido por defecto.",
    "body": "Cada engagement es liderado directamente por las personas que hacen el trabajo. Sin capas de account managers, sin handoffs innecesarios, y sin separación entre las decisiones estratégicas y la ejecución.",
    "supportLine": "Un equipo senior en estrategia, diseño y entrega técnica — trabajando de cerca contigo en cada sprint, con propiedad clara, progreso visible y responsabilidad compartida por el resultado."
  },
  "transparency": {
    "title": "Cero cajas negras.",
    "body": "Ves el backlog, los hitos y el dashboard desde el día uno. Si un sprint no está funcionando, te lo decimos antes de que tengas que preguntar — incluso cuando seguir nos convendría más a nosotros."
  },
  "faq": {
    "eyebrow": "Preguntas frecuentes",
    "items": [
      { "q": "¿Necesito una agencia o un partner como ustedes?", "a": "Depende de qué tan bien definido esté el problema. Si ya sabes exactamente qué construir, una agencia con más manos puede ser más rápida. Si no estás seguro de dónde está la fuga — conversión, tráfico, retención — un Discovery Sprint de 2 semanas te lo muestra, sin compromiso posterior." },
      { "q": "¿En qué se diferencia esto de un retainer de agencia?", "a": "Cobramos por resultado, no por horas. Cada engagement tiene alcance definido, métrica de éxito medible y artefactos con valor independiente. Puedes detener después de cualquier sprint con todo documentado y aprobado." },
      { "q": "¿Qué significa 'upside compartido' en la práctica?", "a": "En Growth Partnerships, parte de nuestra compensación está atada a la métrica comprometida. Crecemos cuando creces. Tenemos la misma piel en el juego que tu equipo interno." },
      { "q": "¿Necesitamos usar herramientas específicas?", "a": "No. Mapeamos tu stack actual y lo mejoramos. Si hay que migrar construimos un roadmap, pero introducir complejidad nueva es el último recurso, no el primero." },
      { "q": "¿Qué tan rápido podemos empezar?", "a": "Un Discovery Sprint arranca dentro de 2 semanas desde la firma. Un sprint de Web Performance en 1 semana, según alcance." },
      { "q": "¿Y si no necesitamos un sprint?", "a": "Te lo decimos. La honestidad es un principio operativo, no un valor en un slide. Una llamada de 30 minutos basta para saber si encajamos." }
    ]
  },
  "finalCta": {
    "eyebrow": "Honestidad como principio operativo",
    "title": "Si <strong>no nos necesitas</strong>, te lo decimos.",
    "sub": "Una revisión de crecimiento web de 30 minutos — qué está funcionando, qué te está costando leads, y si un sprint vale la pena. Sin pitch deck.",
    "button": "Reservar la llamada →"
  },
  "stack": {
    "label": "Stack e integraciones",
    "items": ["Astro", "Next.js", "Payload CMS", "GSAP", "Google Analytics", "Looker Studio", "Resend", "Salesforce", "Odoo", "HubSpot", "Make", "Zapier"]
  },
  "footer": {
    "note": "Be Partner Labs · Con base en Santiago, Chile · Alcance global",
    "rights": "© 2026 Be Partner Labs. La honestidad no es un valor en un slide."
  },
  "theme": {
    "toggleLight": "Cambiar a modo claro",
    "toggleDark": "Cambiar a modo oscuro",
    "label": "Tema"
  }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/content/sections/en/home.json src/content/sections/es/home.json
git commit -m "content: rewrite homepage copy to buyer-centered narrative structure"
```

---

## Task 4: Update the `Translations` type and `es.ts`/`en.ts` to match

**Files:**
- Modify: `src/i18n/es.ts`
- Modify: `src/i18n/en.ts`

**Interfaces:**
- Consumes: the JSON shape from Task 3.
- Produces: `Translations` type with home-related keys: `hero`, `narrative`, `howWeWork`, `proof`, `operatingModel`, `transparency`, `faq`, `finalCta`, `stack`, `footer`, `theme` (plus unchanged `nav` and `contact` keys). Removed keys: `stats`, `logos`, `integrations`, `ai`, `services`, `testimonial`, `partner`, `process`, `founders`.

- [ ] **Step 1: Edit `src/i18n/es.ts`** — replace everything from the `hero:` key through the `theme:` key (lines 9–123 in the current file) with:

```ts
  hero: {
    eyebrow: 'Partnership web · Liderado por seniors',
    headingHtml: 'Convertimos tu sitio en <strong>infraestructura comercial.</strong>',
    body: 'La mayoría de los sitios B2B se ven bien y aun así no generan pipeline. Lo resolvemos con sprints enfocados, involucramiento directo de seniors y visibilidad total del trabajo — sin account managers, sin retainers innecesarios.',
    ctaPrimary: 'Reservar una revisión de crecimiento',
    ctaSecondary: 'Cómo trabajamos',
  },
  narrative: {
    problem: {
      eyebrow: 'El problema',
      title: 'Un sitio que se ve bien puede seguir haciéndote perder negocio.',
      body: "Llega tráfico, se llenan formularios, y el pipeline sigue delgado. El sitio no está roto — simplemente no está construido para calificar, convertir o apoyar un proceso de ventas. Esa brecha es invisible hasta que alguien intenta crecer a través de ella.",
    },
    hiddenCost: {
      eyebrow: 'El costo oculto',
      title: 'Un posicionamiento débil se vuelve problema de todos.',
      body: 'Un mensaje poco claro traslada el trabajo de calificación a tu equipo de ventas. Sistemas fragmentados significan seguimiento manual. Un sitio genérico obliga a vender cada lead desde cero, en una llamada, por una persona — en lugar de que lo haga el sitio.',
    },
    reframe: {
      title: 'Un sitio web no es un folleto. Es infraestructura comercial.',
      body: 'Tratado como infraestructura, un sitio hace trabajo real: califica leads antes de que lleguen a ventas, aclara el posicionamiento antes de que alguien pregunte, y se adapta a medida que el negocio lo hace. Es un proyecto distinto a un rediseño.',
    },
  },
  howWeWork: {
    eyebrow: 'Cómo trabajamos',
    title: 'Un equipo senior, embebido en sprints enfocados.',
    intro: 'No vendemos horas ni empaquetamos retainers. Cada sprint tiene un alcance definido y un resultado que puedes evaluar por sí solo.',
    items: [
      { name: 'Discovery Sprint', dur: '2 semanas · alcance fijo', desc: 'Segmentación, journeys, baseline de KPIs, backlog priorizado. Suficiente para saber exactamente qué sigue.' },
      { name: 'Web Performance Partnership', dur: 'Sprints de 6–12 semanas', desc: 'Trabajo embebido en conversión, generación de leads y crecimiento orgánico, con co-propiedad del resultado.' },
      { name: 'Growth Partnership', dur: 'Continuo · upside compartido', desc: 'Seguimos solo mientras el trabajo siga dando resultado — primero para ti.' },
    ],
    subline: 'Auditorías de stack, SEO por segmento y dashboards de KPIs están disponibles como add-ons enfocados dentro de cualquier sprint, no como pitches separados.',
  },
  proof: {
    eyebrow: 'Con quién trabajamos',
    title: 'Empresas que ya superaron el sitio tipo folleto.',
    body: 'Actualmente tenemos un partnership embebido con Amerikiosks, un negocio de kioscos retail, reconstruyendo su presencia web para soportar una necesidad de ventas y posicionamiento más compleja de la que su sitio anterior podía sostener. Ese es el tipo de empresa para el que está pensado este modelo: complejidad operativa real, un equipo de ventas que necesita que el sitio haga más trabajo de calificación, y cero paciencia para el teatro de agencia.',
  },
  operatingModel: {
    eyebrow: 'Modelo operativo',
    title: 'Senior por diseño. Embebido por defecto.',
    body: 'Cada engagement es liderado directamente por las personas que hacen el trabajo. Sin capas de account managers, sin handoffs innecesarios, y sin separación entre las decisiones estratégicas y la ejecución.',
    supportLine: 'Un equipo senior en estrategia, diseño y entrega técnica — trabajando de cerca contigo en cada sprint, con propiedad clara, progreso visible y responsabilidad compartida por el resultado.',
  },
  transparency: {
    title: 'Cero cajas negras.',
    body: 'Ves el backlog, los hitos y el dashboard desde el día uno. Si un sprint no está funcionando, te lo decimos antes de que tengas que preguntar — incluso cuando seguir nos convendría más a nosotros.',
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    items: [
      { q: '¿Necesito una agencia o un partner como ustedes?', a: 'Depende de qué tan bien definido esté el problema. Si ya sabes exactamente qué construir, una agencia con más manos puede ser más rápida. Si no estás seguro de dónde está la fuga — conversión, tráfico, retención — un Discovery Sprint de 2 semanas te lo muestra, sin compromiso posterior.' },
      { q: '¿En qué se diferencia esto de un retainer de agencia?', a: 'Cobramos por resultado, no por horas. Cada engagement tiene alcance definido, métrica de éxito medible y artefactos con valor independiente. Puedes detener después de cualquier sprint con todo documentado y aprobado.' },
      { q: "¿Qué significa 'upside compartido' en la práctica?", a: 'En Growth Partnerships, parte de nuestra compensación está atada a la métrica comprometida. Crecemos cuando creces. Tenemos la misma piel en el juego que tu equipo interno.' },
      { q: '¿Necesitamos usar herramientas específicas?', a: 'No. Mapeamos tu stack actual y lo mejoramos. Si hay que migrar construimos un roadmap, pero introducir complejidad nueva es el último recurso, no el primero.' },
      { q: '¿Qué tan rápido podemos empezar?', a: 'Un Discovery Sprint arranca dentro de 2 semanas desde la firma. Un sprint de Web Performance en 1 semana, según alcance.' },
      { q: '¿Y si no necesitamos un sprint?', a: 'Te lo decimos. La honestidad es un principio operativo, no un valor en un slide. Una llamada de 30 minutos basta para saber si encajamos.' },
    ],
  },
  finalCta: {
    eyebrow: 'Honestidad como principio operativo',
    title: 'Si <strong>no nos necesitas</strong>, te lo decimos.',
    sub: 'Una revisión de crecimiento web de 30 minutos — qué está funcionando, qué te está costando leads, y si un sprint vale la pena. Sin pitch deck.',
    button: 'Reservar la llamada →',
  },
  stack: {
    label: 'Stack e integraciones',
    items: ['Astro', 'Next.js', 'Payload CMS', 'GSAP', 'Google Analytics', 'Looker Studio', 'Resend', 'Salesforce', 'Odoo', 'HubSpot', 'Make', 'Zapier'],
  },
  footer: {
    note: 'Be Partner Labs · Con base en Santiago, Chile · Alcance global',
    rights: '© 2026 Be Partner Labs. La honestidad no es un valor en un slide.',
  },
  theme: {
    toggleLight: 'Cambiar a modo claro',
    toggleDark: 'Cambiar a modo oscuro',
    label: 'Tema',
  },
```

Keep the `nav:` block (lines 2–8) and `contact:` block (unchanged, near the end) exactly as they are — only the block above is replaced. `export type Translations = typeof es;` at the bottom stays as-is.

- [ ] **Step 2: Edit `src/i18n/en.ts`** — replace the equivalent block (from `hero:` through `theme:`) with the English content from Task 3's `en/home.json` (same key structure, English strings — copy directly from the JSON in Task 3 Step 1, converting JSON syntax to TS object syntax with single quotes). Keep `nav:` and `contact:` blocks unchanged.

- [ ] **Step 3: Type-check**

Run: `npx astro check`
Expected: no type errors related to `Translations`.

- [ ] **Step 4: Run i18n test**

Run: `npm run test:coverage -- --run src/i18n`
Expected: `i18n.test.ts` PASSes (it only checks `theme.*` keys, which are unchanged).

- [ ] **Step 5: Commit**

```bash
git add src/i18n/es.ts src/i18n/en.ts
git commit -m "types: update Translations shape for new homepage sections"
```

---

## Task 5: Rewrite SectionHero

**Files:**
- Modify: `src/components/sections/SectionHero.astro`

**Interfaces:**
- Consumes: `t.hero` (`eyebrow`, `headingHtml`, `body`, `ctaPrimary`, `ctaSecondary`) from Task 3/4. No longer consumes `t.stats` or `t.hero.sprint*`.
- Produces: renders `<section class="hero" data-section="hero">` for engagement-tracking script in `Layout.astro` (unchanged data attribute).

- [ ] **Step 1: Replace the component**

```astro
---
import type { Translations } from '../../i18n/es'
import Button from '../ds/Button.astro'
interface Props { t: Translations }
const { t } = Astro.props
const s = t.hero
---
<section class="hero" data-section="hero">
  <div class="hero__watermark" aria-hidden="true">
    <svg viewBox="0 0 40 40" fill="none"><path d="M20 4C11.163 4 4 11.163 4 20s7.163 16 16 16 16-7.163 16-16S28.837 4 20 4zm0 6a10 10 0 1 1 0 20 10 10 0 0 1 0-20z" fill="currentColor" opacity=".25"/><circle cx="20" cy="20" r="6" fill="currentColor"/></svg>
  </div>
  <div class="hero__inner">
    <div class="hero__eyebrow">
      <span class="hero__dot" aria-hidden="true"></span>
      {s.eyebrow}
    </div>
    <h1 class="hero__heading" set:html={s.headingHtml} />
    <p class="hero__body">{s.body}</p>
    <div class="hero__ctas">
      <Button variant="primary" size="lg" href="#contact">{s.ctaPrimary}</Button>
      <Button variant="secondary" size="lg" href="#how-we-work">{s.ctaSecondary}</Button>
    </div>
  </div>
</section>

<style>
.hero {
  background: var(--bp-color-bg);
  padding: var(--bp-space-16) var(--bp-space-8) var(--bp-space-24);
  position: relative;
  overflow: hidden;
}
.hero__watermark {
  position: absolute; right: -160px; top: -80px; width: 680px; height: 680px;
  opacity: 0.04; pointer-events: none; color: var(--bp-primary);
}
.hero__watermark svg { width: 100%; height: 100%; }
.hero__inner {
  max-width: 860px; margin: 0 auto; position: relative;
}
.hero__eyebrow {
  display: flex; align-items: center; gap: var(--bp-space-2);
  font: 600 var(--bp-text-xs)/1 var(--bp-font-mono);
  letter-spacing: 0.16em; text-transform: uppercase; color: var(--bp-color-text-muted);
  margin-bottom: var(--bp-space-8);
}
.hero__dot { width: 6px; height: 6px; border-radius: 999px; background: var(--bp-primary); flex-shrink: 0; }
.hero__heading {
  font: 600 var(--bp-text-5xl)/1 var(--bp-font-sans);
  letter-spacing: -0.04em; color: var(--bp-color-text); margin: 0;
}
:global(.hero__heading strong) { color: var(--bp-primary-hover); font-weight: 600; }
.hero__body {
  margin: var(--bp-space-8) 0 0;
  font: 400 var(--bp-text-lg)/1.55 var(--bp-font-sans);
  color: var(--bp-color-text-muted); max-width: 560px;
}
.hero__ctas { display: flex; gap: var(--bp-space-3); margin-top: var(--bp-space-10); }

@container page (max-width: 680px) {
  .hero { padding: var(--bp-space-12) var(--bp-space-5) var(--bp-space-16); }
  .hero__ctas { flex-direction: column; }
}
</style>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/sections/SectionHero.astro
git commit -m "refactor: simplify SectionHero, drop sprint widget, use bp-btn"
```

---

## Task 6: New SectionNarrative (problem, hidden cost, reframe)

**Files:**
- Create: `src/components/sections/SectionNarrative.astro`
- Delete: none yet (old sections deleted in Task 12)

**Interfaces:**
- Consumes: `t.narrative.problem`, `t.narrative.hiddenCost`, `t.narrative.reframe` from Task 3/4.
- Produces: three stacked plain-text blocks, no cards — matches spec §2 "The problem" / "The hidden cost" / "Reframe".

- [ ] **Step 1: Create the component**

```astro
---
import type { Translations } from '../../i18n/es'
interface Props { t: Translations }
const { t } = Astro.props
const { problem, hiddenCost, reframe } = t.narrative
---
<section class="narrative" data-section="narrative">
  <div class="narrative__block">
    <div class="narrative__eyebrow">{problem.eyebrow}</div>
    <h2 class="narrative__title">{problem.title}</h2>
    <p class="narrative__body">{problem.body}</p>
  </div>
  <div class="narrative__block">
    <div class="narrative__eyebrow">{hiddenCost.eyebrow}</div>
    <h2 class="narrative__title">{hiddenCost.title}</h2>
    <p class="narrative__body">{hiddenCost.body}</p>
  </div>
  <div class="narrative__block narrative__block--reframe">
    <h2 class="narrative__title">{reframe.title}</h2>
    <p class="narrative__body">{reframe.body}</p>
  </div>
</section>

<style>
.narrative {
  background: var(--bp-color-bg);
  padding: var(--bp-space-24) var(--bp-space-8);
  display: flex;
  flex-direction: column;
  gap: var(--bp-space-24);
}
.narrative__block {
  max-width: 680px;
  margin: 0 auto;
  text-align: center;
}
.narrative__block--reframe {
  padding-top: var(--bp-space-16);
  border-top: 1px solid var(--bp-color-border);
}
.narrative__eyebrow {
  font: 600 var(--bp-text-xs)/1 var(--bp-font-mono);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--bp-primary-hover);
  margin-bottom: var(--bp-space-4);
}
.narrative__title {
  font: 600 var(--bp-text-2xl)/1.2 var(--bp-font-sans);
  letter-spacing: -0.02em;
  color: var(--bp-color-text);
  margin: 0 0 var(--bp-space-4);
}
.narrative__body {
  font: 400 var(--bp-text-lg)/1.6 var(--bp-font-sans);
  color: var(--bp-color-text-muted);
  margin: 0;
}

@container page (max-width: 680px) {
  .narrative { padding: var(--bp-space-16) var(--bp-space-5); gap: var(--bp-space-16); }
}
</style>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/sections/SectionNarrative.astro
git commit -m "feat: add SectionNarrative (problem, hidden cost, reframe)"
```

---

## Task 7: Rewrite SectionServices → SectionHowWeWork

**Files:**
- Create: `src/components/sections/SectionHowWeWork.astro` (replaces `SectionServices.astro`, deleted in Task 12)
- Modify: `src/utils/schema.ts` — check `buildServiceSchema` signature still matches the new 3-item shape (no `n` or `tags` fields anymore)

**Interfaces:**
- Consumes: `t.howWeWork` (`eyebrow`, `title`, `intro`, `items[{name,dur,desc}]`, `subline`).
- Produces: `<section id="how-we-work">` (anchor target used by the hero's secondary CTA in Task 5).

- [ ] **Step 1: Check `buildServiceSchema`**

Run: `grep -n "buildServiceSchema" -A 15 src/utils/schema.ts`

If it references `item.tags` or `item.n`, update it to only use `item.name` and `item.desc` (drop references to removed fields). Keep the function name and export signature the same (`buildServiceSchema(items)`).

- [ ] **Step 2: Create SectionHowWeWork.astro**

```astro
---
import type { Translations } from '../../i18n/es'
import Card from '../ds/Card.astro'
import { buildServiceSchema } from '../../utils/schema'
interface Props { t: Translations }
const { t } = Astro.props
const s = t.howWeWork
const schema = buildServiceSchema(s.items)
---
<section class="how-we-work" id="how-we-work" data-section="how-we-work">
  <script type="application/ld+json" set:html={JSON.stringify(schema)} />
  <div class="how-we-work__inner">
    <div class="how-we-work__head">
      <div class="how-we-work__eyebrow">{s.eyebrow}</div>
      <h2 class="how-we-work__title">{s.title}</h2>
      <p class="how-we-work__intro">{s.intro}</p>
    </div>
    <ul class="how-we-work__grid" role="list">
      {s.items.map(item => (
        <li>
          <Card>
            <div class="hw-card__name">{item.name}</div>
            <div class="hw-card__dur">{item.dur}</div>
            <p class="hw-card__desc">{item.desc}</p>
          </Card>
        </li>
      ))}
    </ul>
    <p class="how-we-work__subline">{s.subline}</p>
  </div>
</section>

<style>
.how-we-work { background: var(--bp-color-bg); padding: var(--bp-space-24) var(--bp-space-8); }
.how-we-work__inner { max-width: 1080px; margin: 0 auto; }
.how-we-work__head { max-width: 640px; margin: 0 auto var(--bp-space-16); text-align: center; }
.how-we-work__eyebrow {
  font: 600 var(--bp-text-xs)/1 var(--bp-font-mono);
  letter-spacing: 0.16em; text-transform: uppercase; color: var(--bp-primary-hover);
  margin-bottom: var(--bp-space-4);
}
.how-we-work__title {
  font: 600 var(--bp-text-3xl)/1.15 var(--bp-font-sans);
  letter-spacing: -0.02em; color: var(--bp-color-text); margin: 0;
}
.how-we-work__intro {
  font: 400 var(--bp-text-lg)/1.55 var(--bp-font-sans);
  color: var(--bp-color-text-muted); margin: var(--bp-space-4) 0 0;
}
.how-we-work__grid {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--bp-space-4);
  list-style: none; margin: 0 0 var(--bp-space-10); padding: 0;
}
.hw-card__name { font: 600 var(--bp-text-lg)/1.2 var(--bp-font-sans); color: var(--bp-color-text); }
.hw-card__dur {
  font: 500 var(--bp-text-xs)/1 var(--bp-font-mono); letter-spacing: 0.06em;
  color: var(--bp-color-text-muted); margin-top: var(--bp-space-2);
}
.hw-card__desc {
  font: 400 var(--bp-text-base)/1.55 var(--bp-font-sans); color: var(--bp-color-text-muted);
  margin: var(--bp-space-4) 0 0;
}
.how-we-work__subline {
  font: 400 var(--bp-text-sm)/1.5 var(--bp-font-sans); color: var(--bp-color-text-muted);
  text-align: center; max-width: 560px; margin: 0 auto;
}

@container page (max-width: 900px) {
  .how-we-work__grid { grid-template-columns: 1fr; }
}
@container page (max-width: 680px) {
  .how-we-work { padding: var(--bp-space-16) var(--bp-space-5); }
}
</style>
```

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/SectionHowWeWork.astro src/utils/schema.ts
git commit -m "feat: add SectionHowWeWork replacing 6-item services grid"
```

---

## Task 8: New SectionProof (Amerikiosks, qualitative)

**Files:**
- Create: `src/components/sections/SectionProof.astro`

**Interfaces:**
- Consumes: `t.proof` (`eyebrow`, `title`, `body`).
- Produces: plain text section, no metrics, no card grid (per Global Constraints — no fabricated numbers).

- [ ] **Step 1: Create the component**

```astro
---
import type { Translations } from '../../i18n/es'
interface Props { t: Translations }
const { t } = Astro.props
const s = t.proof
---
<section class="proof" data-section="proof">
  <div class="proof__inner">
    <div class="proof__eyebrow">{s.eyebrow}</div>
    <h2 class="proof__title">{s.title}</h2>
    <p class="proof__body">{s.body}</p>
  </div>
</section>

<style>
.proof {
  background: var(--bp-color-bg-subtle);
  padding: var(--bp-space-24) var(--bp-space-8);
  border-top: 1px solid var(--bp-color-border);
  border-bottom: 1px solid var(--bp-color-border);
}
.proof__inner { max-width: 720px; margin: 0 auto; text-align: center; }
.proof__eyebrow {
  font: 600 var(--bp-text-xs)/1 var(--bp-font-mono);
  letter-spacing: 0.16em; text-transform: uppercase; color: var(--bp-primary-hover);
  margin-bottom: var(--bp-space-4);
}
.proof__title {
  font: 600 var(--bp-text-2xl)/1.2 var(--bp-font-sans);
  letter-spacing: -0.02em; color: var(--bp-color-text); margin: 0 0 var(--bp-space-4);
}
.proof__body {
  font: 400 var(--bp-text-lg)/1.6 var(--bp-font-sans);
  color: var(--bp-color-text-muted); margin: 0;
}

@container page (max-width: 680px) {
  .proof { padding: var(--bp-space-16) var(--bp-space-5); }
}
</style>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/sections/SectionProof.astro
git commit -m "feat: add SectionProof (Amerikiosks, qualitative reference)"
```

---

## Task 9: Rewrite SectionFounders → SectionOperatingModel

**Files:**
- Create: `src/components/sections/SectionOperatingModel.astro` (replaces `SectionFounders.astro`, deleted in Task 12)

**Interfaces:**
- Consumes: `t.operatingModel` (`eyebrow`, `title`, `body`, `supportLine`).
- Produces: single anonymous-team card (no per-person grid, no initials/avatars — structurally removes the last individual-attribution UI).

- [ ] **Step 1: Create the component**

```astro
---
import type { Translations } from '../../i18n/es'
import Card from '../ds/Card.astro'
interface Props { t: Translations }
const { t } = Astro.props
const s = t.operatingModel
---
<section class="operating-model" id="operating-model" data-section="operating-model">
  <div class="operating-model__inner">
    <Card>
      <div class="om-card__eyebrow">{s.eyebrow}</div>
      <h2 class="om-card__title">{s.title}</h2>
      <p class="om-card__body">{s.body}</p>
      <p class="om-card__support">{s.supportLine}</p>
    </Card>
  </div>
</section>

<style>
.operating-model { background: var(--bp-color-bg); padding: var(--bp-space-24) var(--bp-space-8); }
.operating-model__inner { max-width: 760px; margin: 0 auto; }
.om-card__eyebrow {
  font: 600 var(--bp-text-xs)/1 var(--bp-font-mono);
  letter-spacing: 0.16em; text-transform: uppercase; color: var(--bp-primary-hover);
  margin-bottom: var(--bp-space-4);
}
.om-card__title {
  font: 600 var(--bp-text-2xl)/1.2 var(--bp-font-sans);
  letter-spacing: -0.02em; color: var(--bp-color-text); margin: 0 0 var(--bp-space-4);
}
.om-card__body {
  font: 400 var(--bp-text-lg)/1.55 var(--bp-font-sans); color: var(--bp-color-text);
  margin: 0 0 var(--bp-space-4);
}
.om-card__support {
  font: 400 var(--bp-text-base)/1.55 var(--bp-font-sans); color: var(--bp-color-text-muted);
  margin: 0;
}

@container page (max-width: 680px) {
  .operating-model { padding: var(--bp-space-16) var(--bp-space-5); }
}
</style>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/sections/SectionOperatingModel.astro
git commit -m "feat: add SectionOperatingModel, anonymous-team replacement for founders grid"
```

---

## Task 10: Rewrite SectionPartner → SectionTransparency

**Files:**
- Create: `src/components/sections/SectionTransparency.astro` (replaces `SectionPartner.astro`, deleted in Task 12)

**Interfaces:**
- Consumes: `t.transparency` (`title`, `body`).
- Produces: single short paragraph, no agency-vs-partner comparison list.

- [ ] **Step 1: Create the component**

```astro
---
import type { Translations } from '../../i18n/es'
interface Props { t: Translations }
const { t } = Astro.props
const s = t.transparency
---
<section class="transparency" data-section="transparency">
  <div class="transparency__inner">
    <h2 class="transparency__title">{s.title}</h2>
    <p class="transparency__body">{s.body}</p>
  </div>
</section>

<style>
.transparency {
  background: var(--bp-color-bg-subtle);
  padding: var(--bp-space-20) var(--bp-space-8);
}
.transparency__inner { max-width: 620px; margin: 0 auto; text-align: center; }
.transparency__title {
  font: 600 var(--bp-text-2xl)/1.2 var(--bp-font-sans);
  letter-spacing: -0.02em; color: var(--bp-color-text); margin: 0 0 var(--bp-space-4);
}
.transparency__body {
  font: 400 var(--bp-text-lg)/1.6 var(--bp-font-sans); color: var(--bp-color-text-muted); margin: 0;
}

@container page (max-width: 680px) {
  .transparency { padding: var(--bp-space-16) var(--bp-space-5); }
}
</style>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/sections/SectionTransparency.astro
git commit -m "feat: add SectionTransparency, replaces agency-vs-partner comparison list"
```

---

## Task 11: Rewrite SectionFAQ to use bp-accordion; merge logos+integrations into SectionStack; rewrite SectionFinalCTA and SiteFooter/SiteHeader nav classes

**Files:**
- Modify: `src/components/sections/SectionFAQ.astro`
- Create: `src/components/sections/SectionStack.astro` (replaces `SectionLogos.astro` + `SectionIntegrations.astro`, deleted in Task 12)
- Modify: `src/components/sections/SectionFinalCTA.astro`
- Modify: `src/components/sections/SiteFooter.astro`
- Modify: `src/components/sections/SiteHeader.astro`

**Interfaces:**
- Consumes: `t.faq`, `t.stack` (new merged key), `t.finalCta`, `t.footer`.
- Produces: same section contracts (`id="faq"`, footer rendering), now DS-classed.

- [ ] **Step 1: Rewrite SectionFAQ.astro** — replace the `<ul class="faq__list">` block to use `bp-accordion`:

```astro
---
import type { Translations } from '../../i18n/es'
import { buildFAQPageSchema } from '../../utils/schema'
interface Props { t: Translations }
const { t } = Astro.props
const s = t.faq
const schema = buildFAQPageSchema(s.items)
---
<section class="faq" id="faq" data-section="faq">
  <script type="application/ld+json" set:html={JSON.stringify(schema)} />
  <div class="faq__inner">
    <div class="faq__eyebrow">{s.eyebrow}</div>
    <div class="bp-accordion">
      {s.items.map(item => (
        <details class="bp-accordion__item">
          <summary class="bp-accordion__summary">{item.q}</summary>
          <div class="bp-accordion__body">{item.a}</div>
        </details>
      ))}
    </div>
  </div>
</section>

<style>
.faq { background: var(--bp-color-bg); padding: var(--bp-space-24) var(--bp-space-8); }
.faq__inner { max-width: 780px; margin: 0 auto; }
.faq__eyebrow {
  font: 600 var(--bp-text-xs)/1 var(--bp-font-mono);
  letter-spacing: 0.16em; text-transform: uppercase; color: var(--bp-primary-hover);
  margin-bottom: var(--bp-space-8);
}

@container page (max-width: 680px) {
  .faq { padding: var(--bp-space-16) var(--bp-space-5); }
}
</style>
```

(The DS `bp-accordion` component CSS provides the open/close animation, marker rotation, and border styling — no local re-implementation needed.)

- [ ] **Step 2: Create SectionStack.astro** (merges old logos + integrations into a single quiet row):

```astro
---
import type { Translations } from '../../i18n/es'
interface Props { t: Translations }
const { t } = Astro.props
const s = t.stack
---
<section class="stack" data-section="stack">
  <div class="stack__inner">
    <span class="stack__label">{s.label}</span>
    <ul class="stack__list" role="list">
      {s.items.map(item => <li>{item}</li>)}
    </ul>
  </div>
</section>

<style>
.stack { background: var(--bp-color-bg); padding: var(--bp-space-10) var(--bp-space-8); border-top: 1px solid var(--bp-color-border); }
.stack__inner {
  max-width: 1080px; margin: 0 auto;
  display: flex; align-items: center; gap: var(--bp-space-6); flex-wrap: wrap;
}
.stack__label {
  font: 600 var(--bp-text-xs)/1 var(--bp-font-mono);
  letter-spacing: 0.1em; text-transform: uppercase; color: var(--bp-color-text-muted);
  flex-shrink: 0;
}
.stack__list {
  display: flex; gap: var(--bp-space-6); flex-wrap: wrap;
  list-style: none; margin: 0; padding: 0;
  font: 500 var(--bp-text-sm)/1 var(--bp-font-sans); color: var(--bp-color-text-muted);
}

@container page (max-width: 680px) {
  .stack { padding: var(--bp-space-8) var(--bp-space-5); }
  .stack__inner { flex-direction: column; align-items: flex-start; gap: var(--bp-space-3); }
}
</style>
```

- [ ] **Step 3: Update SectionFinalCTA.astro** — only the button markup changes (from a bespoke `.final-cta__btn` anchor to `bp-btn`); keep the rest of the file (watermark, layout) as-is but rename `--bpl-*` vars per the mapping table. Replace:

```astro
      <a href={contactHref} class="final-cta__btn">{s.button}</a>
```

with:

```astro
      <a href={contactHref} class="bp-btn final-cta__btn">{s.button}</a>
```

And in the `<style>` block, remove the now-redundant `.final-cta__btn` background/color/radius/padding rules (the `bp-btn` base class supplies those) but keep:

```css
.final-cta__btn { margin-top: 0; }
```

Replace every other `var(--bpl-*)` in this file's `<style>` block with its Task-1-table equivalent (`--bpl-bg`→`--bp-color-bg`, `--bpl-ink`→`--bp-color-text`, `--bpl-mint`→`--bp-primary`, `--bpl-mint-ink`→`--bp-primary-fg`, `--bpl-space-*`→mapped `--bp-space-*`, `--bpl-text-section-title`→`--bp-text-4xl`, `--bpl-font-sans`→`--bp-font-sans`).

- [ ] **Step 4: Update SiteFooter.astro** — wrap the existing markup in `bp-footer` classes:

```astro
---
import type { Translations } from '../../i18n/es'
import BPLMark from '../ds/BPLMark.astro'
interface Props { t: Translations; lang: string }
const { t, lang } = Astro.props
---
<footer class="bp-footer">
  <div class="bp-footer__inner">
    <div class="bp-footer__brand">
      <BPLMark size={20} />
      <span class="bp-footer__logo">BePartner LABS</span>
      <p class="bp-footer__tagline">{t.footer.note}</p>
    </div>
    <div class="bp-footer__bottom">{t.footer.rights}</div>
  </div>
</footer>
```

Remove the local `<style>` block entirely — `bp-footer` in the DS supplies layout, spacing, and border-top styling.

- [ ] **Step 5: Update SiteHeader.astro nav classes** — find every `bpl-nav`, `bpl-nav__link`, `bpl-nav__logo` class reference (`grep -n "bpl-nav" src/components/sections/SiteHeader.astro`) and rename to `bp-nav`, `bp-nav__link`, `bp-nav__item` per the DS nav API (dropdown/megamenu structure in `SiteHeader.astro` that doesn't map 1:1 to `bp-nav__dropdown-*` can stay as plain links — this site's header doesn't currently have dropdowns/megamenus, confirm with `grep -n "dropdown\|megamenu" src/components/sections/SiteHeader.astro` before assuming). Replace all other `--bpl-*` var references in this file's `<style>` block using the Task 1 mapping table.

- [ ] **Step 6: Verify build**

Run: `npm run build`
Expected: succeeds, no remaining `.bpl-*` or `var(--bpl-*)` references in the five files touched in this task (confirm with `grep -rn "bpl-" src/components/sections/SectionFAQ.astro src/components/sections/SectionStack.astro src/components/sections/SectionFinalCTA.astro src/components/sections/SiteFooter.astro src/components/sections/SiteHeader.astro` — should return nothing except the `bpl-skip-link` class, which is intentionally kept from Task 1).

- [ ] **Step 7: Commit**

```bash
git add src/components/sections/SectionFAQ.astro src/components/sections/SectionStack.astro src/components/sections/SectionFinalCTA.astro src/components/sections/SiteFooter.astro src/components/sections/SiteHeader.astro
git commit -m "refactor: migrate FAQ/footer/header/final-CTA to bp-* DS classes, merge stack strip"
```

---

## Task 12: Update page assembly and remove obsolete files

**Files:**
- Modify: `src/pages/index.astro`
- Modify: `src/pages/en/index.astro`
- Delete: `src/components/sections/SectionServices.astro`
- Delete: `src/components/sections/SectionFounders.astro`
- Delete: `src/components/sections/SectionPartner.astro`
- Delete: `src/components/sections/SectionProcess.astro`
- Delete: `src/components/sections/SectionLogos.astro`
- Delete: `src/components/sections/SectionIntegrations.astro`
- Delete: `src/components/sections/SectionTestimonial.astro` (already unused/commented out)
- Delete: `src/components/sections/SectionAI.astro` (out of spec scope — the "AI & Automation" section wasn't part of the approved new narrative order; confirm before deleting: if you want to keep it, insert it between `SectionHowWeWork` and `SectionProof` instead of deleting — but the approved spec's 10-section list does not include it, so default is delete)

**Interfaces:**
- Consumes: all section components from Tasks 5–11.
- Produces: final homepage render order matching spec §"Finalized Design" section flow.

- [ ] **Step 1: Rewrite `src/pages/en/index.astro`**

```astro
---
export const prerender = true;
import Layout from '../../layouts/Layout.astro'
import type { Translations } from '../../i18n/es'
import { altHref } from '../../i18n/index'
import SiteHeader from '../../components/sections/SiteHeader.astro'
import SectionHero from '../../components/sections/SectionHero.astro'
import SectionNarrative from '../../components/sections/SectionNarrative.astro'
import SectionHowWeWork from '../../components/sections/SectionHowWeWork.astro'
import SectionProof from '../../components/sections/SectionProof.astro'
import SectionOperatingModel from '../../components/sections/SectionOperatingModel.astro'
import SectionTransparency from '../../components/sections/SectionTransparency.astro'
import SectionFAQ from '../../components/sections/SectionFAQ.astro'
import SectionStack from '../../components/sections/SectionStack.astro'
import SectionFinalCTA from '../../components/sections/SectionFinalCTA.astro'
import SiteFooter from '../../components/sections/SiteFooter.astro'
import { getCollection } from 'astro:content'

const lang = Astro.currentLocale ?? 'en'
const [pages, sections] = await Promise.all([
  getCollection('pagesEn'),
  getCollection('sectionsEn'),
])
const page = pages.find(p => p.id === 'home')
const t = sections.find(s => s.id === 'home')!.data as unknown as Translations
---
<Layout title={page?.data.title ?? 'Be Partner Labs'} description={page?.data.description} lang={lang}>
  <SiteHeader t={t} lang={lang} altHref={altHref(page?.data.pathToTranslate ?? 'home', lang)} />
  <main>
    <SectionHero t={t} lang={lang} />
    <SectionNarrative t={t} />
    <SectionHowWeWork t={t} />
    <SectionProof t={t} />
    <SectionOperatingModel t={t} />
    <SectionTransparency t={t} />
    <SectionFAQ t={t} />
    <SectionStack t={t} />
    <SectionFinalCTA t={t} lang={lang} />
  </main>
  <SiteFooter t={t} lang={lang} />
</Layout>
```

(Check whether `SectionHero` actually accepts a `lang` prop today — `grep -n "interface Props" src/components/sections/SectionHero.astro`. Task 5's rewritten version only declares `{ t: Translations }`; if the old call site passed `lang` unnecessarily, drop it here too — Astro will error on an unknown prop only if `Props` uses `strict` typing, which it doesn't by default, so this is a cleanliness fix, not a build blocker.)

- [ ] **Step 2: Apply the same rewrite to `src/pages/index.astro`** (the `es` / default-locale page) — same section list and order, adjusting relative import paths from `../` (one level, not `../../`) and using `getCollection('pagesEs')` / `getCollection('sectionsEs')` (check the actual collection names first: `grep -n "getCollection" src/pages/index.astro`).

- [ ] **Step 3: Delete obsolete section components**

```bash
git rm src/components/sections/SectionServices.astro \
  src/components/sections/SectionFounders.astro \
  src/components/sections/SectionPartner.astro \
  src/components/sections/SectionProcess.astro \
  src/components/sections/SectionLogos.astro \
  src/components/sections/SectionIntegrations.astro \
  src/components/sections/SectionTestimonial.astro \
  src/components/sections/SectionAI.astro
```

- [ ] **Step 4: Full build verification**

Run: `npm run build`
Expected: succeeds with zero errors, zero warnings about missing content keys.

- [ ] **Step 5: Run full test suite**

Run: `npm run test:coverage`
Expected: all existing tests PASS (BPLMark, ThemeToggle, i18n theme keys — none of these were structurally changed).

- [ ] **Step 6: Commit**

```bash
git add src/pages/index.astro src/pages/en/index.astro
git commit -m "refactor: reassemble homepage with new section order, remove obsolete sections"
```

---

## Task 13: Manual verification pass

**Files:** none (verification only)

- [ ] **Step 1: Start dev server**

Run: `npm run dev`
Expected: server starts at `localhost:4321` with no console errors.

- [ ] **Step 2: Visual check — English homepage**

Open `http://localhost:4321/en` in a browser. Confirm: new section order renders top to bottom (Hero → Narrative → How We Work → Proof → Operating Model → Transparency → FAQ → Stack → Final CTA → Footer), FAQ accordion opens/closes on click, no visually broken/unstyled elements (a sign of a missed `.bpl-*`→`.bp-*` rename), theme toggle still switches light/dark correctly.

- [ ] **Step 3: Visual check — Spanish homepage**

Open `http://localhost:4321/` and repeat the same checks with Spanish copy.

- [ ] **Step 4: Check for residual `.bpl-*` references site-wide**

Run: `grep -rln "bpl-" src/components src/pages src/layouts | grep -v node_modules`
Expected: only intentional survivors (`bpl-skip-link` in `Layout.astro`, and any `BPLMark`/`bpl-progress` id/component names that are proper nouns, not stray unmigrated component classes). Investigate and fix anything else.

- [ ] **Step 5: Report findings to the user**

If any visual or console issue is found, fix it in the relevant task's file before considering the plan complete. Do not mark this task done until both locales render correctly in the browser.
