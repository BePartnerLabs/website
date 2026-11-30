import type { Translations } from './es'

export const en: Translations = {
  nav: {
    services: 'Services',
    partnership: 'Partnership',
    cases: 'Cases',
    about: 'About',
    cta: 'Book a discovery →',
  },
  hero: {
    eyebrow: 'Web partnership · Senior-led',
    headingHtml: 'We turn your website into <strong>commercial infrastructure.</strong>',
    body: 'Most B2B sites look fine and still fail to generate pipeline. We fix that with focused sprints, direct senior involvement, and full visibility into the work — no account managers, no unnecessary retainers.',
    ctaPrimary: 'Book a website growth review',
    ctaSecondary: 'How we work',
  },
  narrative: {
    problem: {
      eyebrow: 'The problem',
      title: 'A website that looks fine can still be losing you business.',
      body: "Traffic arrives, forms get filled, and still the pipeline stays thin. The site isn't broken — it's just not built to qualify, convert, or support a sales process. That gap is invisible until someone tries to grow through it.",
    },
    hiddenCost: {
      eyebrow: 'The hidden cost',
      title: "Weak positioning becomes everyone's problem.",
      body: 'Unclear messaging pushes qualification work onto your sales team. Fragmented systems mean manual follow-up. A generic site means every lead has to be sold from scratch, in a call, by a person — instead of by the site itself.',
    },
    reframe: {
      title: "A website isn't a brochure. It's commercial infrastructure.",
      body: "Treated as infrastructure, a website does real work: it qualifies leads before they reach sales, clarifies positioning before someone asks, and adapts as the business does. That's a different project than a redesign.",
    },
  },
  howWeWork: {
    eyebrow: 'How we work',
    title: 'A senior team, embedded in focused sprints.',
    intro:
      "We don't sell hours or bundle retainers. Each sprint has a defined scope and a result you can evaluate on its own.",
    items: [
      {
        name: 'Discovery Sprint',
        dur: '2 weeks · fixed scope',
        desc: "Segmentation, journeys, KPI baseline, prioritized backlog. Enough to know exactly what's needed next.",
      },
      {
        name: 'Web Performance Partnership',
        dur: '6–12 week sprints',
        desc: 'Embedded work on conversion, lead generation, and organic growth, with shared ownership of the result.',
      },
      {
        name: 'Growth Partnership',
        dur: 'Ongoing · shared upside',
        desc: 'We keep going only as long as the work keeps paying off — for you first.',
      },
    ],
    subline:
      'Stack audits, segment SEO, and KPI dashboards are available as focused add-ons inside any sprint, not separate sales pitches.',
  },
  proof: {
    eyebrow: 'Who we work with',
    title: 'Companies that have outgrown a brochure website.',
    body: "We're currently in an embedded partnership with Amerikiosks, a retail kiosk business, rebuilding their web presence to support a more complex sales and positioning need than their previous site could carry. That's the kind of company this model is built for: real operational complexity, a sales team that needs the site to do more of the qualifying work, and no patience for agency theater.",
  },
  operatingModel: {
    eyebrow: 'Operating model',
    title: 'Senior by design. Embedded by default.',
    body: 'Every engagement is led directly by the people shaping the work. No account-manager layers, no unnecessary handoffs, and no separation between strategic decisions and execution.',
    supportLine:
      'A senior team across strategy, design, and technical delivery — working closely with you each sprint, with clear ownership, visible progress, and shared accountability for the result.',
  },
  transparency: {
    title: 'No black boxes.',
    body: "You see the backlog, the milestones, and the dashboard from day one. If a sprint isn't working, we say so before you have to ask — even when continuing would pay us more.",
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    items: [
      {
        q: 'Do I need an agency or a partner like you?',
        a: "It depends on how well-defined the problem is. If you already know exactly what to build, an agency with more hands might be faster. If you're not sure where the leak is — conversion, traffic, retention — a 2-week Discovery Sprint shows you, with no further commitment.",
      },
      {
        q: 'How is this different from an agency retainer?',
        a: 'We charge for results, not hours. Each engagement has a defined scope, a measurable success metric, and artifacts with independent value. You can stop after any sprint with everything documented and approved.',
      },
      {
        q: "What does 'shared upside' mean in practice?",
        a: 'In Growth Partnerships, part of our compensation is tied to the committed metric. We grow when you grow. We have the same skin in the game as your internal team.',
      },
      {
        q: 'Do we need to use specific tools?',
        a: 'No. We map your current stack and improve it. If migration is needed we build a roadmap, but introducing new complexity is the last resort, not the first.',
      },
      {
        q: 'How quickly can we start?',
        a: 'A Discovery Sprint starts within 2 weeks of signing. A Web Performance sprint in 1 week, depending on scope.',
      },
      {
        q: "What if we don't need a sprint?",
        a: "We'll tell you. Honesty is an operating principle, not a value on a slide. A 30-minute call is enough to know if we're a fit.",
      },
    ],
  },
  finalCta: {
    eyebrow: 'Honesty as an operating principle',
    title: "If <strong>you don't need us</strong>, we'll tell you.",
    sub: "A 30-minute website growth review — what's working, what's costing you leads, and whether a sprint is worth it. No pitch deck.",
    button: 'Book the call →',
  },
  footer: {
    note: 'Be Partner Labs · Based in Santiago, Chile · Global reach',
    rights: '© 2026 Be Partner Labs. Honesty is not a value on a slide.',
  },
  theme: {
    toggleLight: 'Switch to light mode',
    toggleDark: 'Switch to dark mode',
    label: 'Theme',
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's talk.",
    sub: "Tell us what you need and we'll get back to you within 24 hours. No pitch deck, no commitment.",
    fields: {
      name: 'Full name',
      email: 'Email address',
      company: 'Company / Startup',
      message: 'How can we help?',
      intent: 'Intent',
    },
    placeholders: {
      name: 'Your name',
      email: 'you@email.com',
      company: 'Optional',
      message: 'Tell us what you need: project type, goals, timeline...',
    },
    button: 'Send',
    sending: 'Sending...',
    success: {
      title: 'Message sent!',
      sub: "We'll get back to you within 24 hours.",
    },
    errors: {
      required: 'This field is required.',
      emailInvalid: 'Please enter a valid email.',
      server: 'Something went wrong. Please try again later.',
      turnstile: 'Security check failed. Please reload the page and try again.',
    },
  },
}
