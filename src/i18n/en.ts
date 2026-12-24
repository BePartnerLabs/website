import type { Translations } from './es'

export const en: Translations = {
  nav: {
    services: 'Services',
    partnership: 'Transparency',
    cases: 'Cases',
    about: 'About',
    cta: 'Book a call →',
  },
  hero: {
    eyebrow: 'Website, sales and operations · Senior team',
    headingHtml: 'We connect your website, your sales and <strong>your operations.</strong>',
    body: 'We build systems that carry every lead from your website to your sales team, with no spreadsheets or manual steps in between. Fixed price per deliverable, direct access to the people doing the work, and everything in your own accounts.',
    ctaPrimary: 'Book a call',
    ctaSecondary: 'How we work',
  },
  narrative: {
    problem: {
      eyebrow: 'The problem',
      title: "Your website, sales and operations don't talk to each other.",
      body: 'A lead comes in, someone copies it into a spreadsheet, someone else assigns it by email, and nobody knows which campaign it came from. Each tool works on its own; what gets lost is lost between them.',
    },
    hiddenCost: {
      eyebrow: 'The hidden cost',
      title: "Your team pays for what isn't connected.",
      body: "Manual follow-up, duplicate data and slow replies. And when you want to know which spend brought in sales, there's no way to answer.",
    },
    reframe: {
      title: 'One path, from first click to sale.',
      body: "The website captures and qualifies, the CRM assigns and records, and operations gets what it needs. We start with the stretch that's costing you most and connect the rest when it makes sense.",
    },
  },
  howWeWork: {
    eyebrow: 'How we work',
    title: 'Three ways to work together, with clear pricing in each.',
    intro:
      'Every deliverable has its scope, price and timeline agreed before we start. You approve each one separately and decide whether we continue.',
    items: [
      {
        name: 'Diagnostic',
        dur: '2 weeks · fixed price',
        desc: 'We look at how a lead arrives, gets handled and closes today. You leave with a process map, a KPI baseline and a prioritized plan, whether or not we keep working together.',
      },
      {
        name: 'Implementation',
        dur: 'Fixed price per deliverable',
        desc: 'A website that generates and qualifies leads, a CRM and operations on Odoo, or both connected. Live, documented and with your team trained.',
      },
      {
        name: 'Evolution',
        dur: 'Monthly plan · agreed scope',
        desc: "Support, improvements and measurement after launch, with a clear monthly cap. We review with you what's worth continuing.",
      },
    ],
    subline:
      'SEO, analytics, automation and integrations with your current tools are added as deliverables when you need them.',
  },
  proof: {
    eyebrow: 'Who we work with',
    title: 'Companies with a physical product and a real operation behind it.',
    body: "We work with Amerikiosks, a retail kiosk business, on a website that has to speak to brands and venue operators at the same time. That's where this model works best: consultative sales, distinct audiences and a team that can't spend its day qualifying leads by hand.",
  },
  operatingModel: {
    eyebrow: 'Operating model',
    title: 'You talk to the people doing the work.',
    body: "We're a senior team across technology, design and operations. The people who shape the plan with you also lead the build, with no layers of account managers in between.",
    supportLine:
      'We work in short stages, with clear owners and progress you can check at any time.',
  },
  transparency: {
    title: 'No black boxes.',
    body: "You see the plan, the progress and what's pending from day one. The system runs in your accounts and is documented, so you can carry on without us. And if something isn't working, we tell you before you have to ask.",
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    items: [
      {
        q: 'Do I need an agency or a partner like you?',
        a: "It depends on how well defined the problem is. If you already know exactly what to build, an agency with more hands may be faster. If you're not sure where leads are getting lost, a 2-week Diagnostic shows you, with no commitment to continue.",
      },
      {
        q: 'How do you charge?',
        a: "A fixed price per deliverable, agreed before we start. We don't bill by the hour. Ongoing support is a monthly plan with a defined scope, and if something changes along the way we quote the change before doing it.",
      },
      {
        q: 'Can part of the fee be tied to results?',
        a: "In some cases, yes. It works on top of a base price, when there's a reliable baseline and a metric we can measure together. It doesn't replace the price of the work.",
      },
      {
        q: 'Do we have to change our tools?',
        a: 'Not necessarily. We start with what you already use and connect it. If migrating makes sense, we show you the plan and the cost first. For CRM and operations we usually work with Odoo Community, which has no per-user license fee.',
      },
      {
        q: 'How quickly can we start?',
        a: 'A Diagnostic starts within 2 weeks of signing. We set the date for an implementation once the plan is ready, so we commit to timelines we can keep.',
      },
      {
        q: "What if we don't need you?",
        a: "We'll tell you. A 30-minute call is enough to know whether we can help or another route suits you better.",
      },
    ],
  },
  finalCta: {
    eyebrow: 'Honesty as an operating principle',
    title: "If <strong>you don't need us</strong>, we'll tell you.",
    sub: "A 30-minute call to see where you're losing sales and whether we can help. No pitch deck.",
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
