import type { Dictionary } from '../types';

export default {
  languageSwitchLabel: 'Language',
  suggestionTemplate: 'Looks like you prefer {lang}. Want to view this page in {lang}?',
  suggestionAccept: 'Switch',
  suggestionDismiss: 'No thanks',

  nav: {
    solutions: 'Solutions',
    pricing: 'Pricing',
    earlyAccess: 'Early access',
  },

  footer: {
    identity: 'Made in Catalonia. Built for professionals everywhere.',
    prelaunchNotice: 'InverDocs is in pre-launch — not yet an available product.',
  },

  home: {
    heroEyebrow: 'Pre-launch',
    tagline: 'Less paperwork. More business.',
    heroSubtitle:
      "A revocable link so your clients can upload documents — you stop chasing them over email and WhatsApp.",
    ctaPrimary: 'Early access',
    ctaSecondary: 'How it works',
    problemTitle: "The problem isn't the client. It's how you ask for the documents.",
    problemBody:
      "Scattered emails, lost WhatsApp messages, folders that never quite match. Every case turns into a document hunt that shouldn't be necessary.",
    stepsTitle: 'How it works',
    steps: [
      { title: 'Create the case', body: "Pick your sector's template and the documents you need." },
      { title: 'Send the link', body: 'Your client gets a single link — no account required.' },
      {
        title: 'Follow up',
        body: "See what's missing, send reminders, and get notified once the case is complete.",
      },
    ],
    sectorsTitle: 'Built for your sector',
    sectorsBody:
      'Every sector has its own documents, deadlines and headaches. InverDocs adapts to yours — not the other way around.',
    sectorsCta: 'See all sectors',
    benefitsTitle: 'Why InverDocs',
    benefits: [
      {
        title: 'One link, not ten emails',
        body: 'A single revocable link replaces the endless chain of emails and messages.',
      },
      {
        title: 'Automatic follow-up',
        body: "See what's missing and who needs to complete it, without having to ask yourself.",
      },
      {
        title: 'Your own storage',
        body: 'Documents are saved to your own Drive, OneDrive or Dropbox — not on our servers.',
      },
      {
        title: 'Complements what you already use',
        body: "It's not a new CRM or ERP: it works alongside what you already have.",
      },
    ],
    integrationsTitle: 'Planned storage and integrations',
    integrationsBody: 'Integration with Google Drive, OneDrive and Dropbox is planned.',
    integrationsNote: 'Pre-launch — not implemented yet.',
    languagesTitle: 'In your language',
    languagesBody: 'Available in Catalan, Spanish, English, French, German, Italian and Portuguese.',
    pricingTeaserTitle: 'Indicative pricing',
    pricingTeaserBody: 'Provisional pricing in EUR per month + VAT, while we validate the product with you.',
    pricingTeaserCta: 'See pricing',
    faqTitle: 'Frequently asked questions',
    faq: [
      {
        q: 'Is this already available?',
        a: "No. We're in a pre-launch validation phase; early access lets you be among the first when we open up.",
      },
      {
        q: 'Where are my documents stored?',
        a: 'Planned: your own Drive, OneDrive or Dropbox. Not implemented yet.',
      },
      { q: 'Does signing up commit me to anything?', a: 'No. Early access has no cost and no commitment.' },
    ],
    finalCtaTitle: 'Want to be among the first?',
    finalCtaBody: 'Sign up for early access — no cost, no commitment.',
    finalCtaButton: 'Early access',
  },

  solutions: {
    title: 'Solutions by sector',
    intro: 'Every profession has its own documents and deadlines. Choose your sector.',
  },

  sectors: {
    realEstate: {
      name: 'Real estate agencies',
      tagline: 'Spend more time closing deals, not chasing documents.',
      intro:
        'Renting and selling involve scattered documentation, and different applicants and owners for every deal.',
      painPoints: [
        'Documentation scattered across email and WhatsApp',
        'Applicants and owners with different requirements',
        'Manually tracking open cases',
      ],
      cta: 'See how it works for real estate agencies',
    },
    mortgage: {
      name: 'Mortgage brokers',
      tagline: 'Fewer pending documents. More mortgages processed.',
      intro:
        'Mortgage cases depend on employment, tax and banking documentation that often arrives incomplete.',
      painPoints: [
        'Incomplete cases blocking processing',
        'Scattered employment, tax and banking documentation',
        'Manual reminders to clients',
      ],
      cta: 'See how it works for mortgage brokers',
    },
    property: {
      name: 'Property managers',
      tagline: 'Manage communities, not pending emails.',
      intro: 'Every community involves ownership records, suppliers and insurance that need to be kept up to date.',
      painPoints: [
        'Scattered ownership records and suppliers',
        'Insurance and documentation that need reviewing',
        'Repetitive communication with each owner',
      ],
      cta: 'See how it works for property managers',
    },
    accounting: {
      name: 'Accounting firms',
      tagline: 'Your clients, up to date. Your documents, too.',
      intro: 'Invoices, closings, and employment and tax documentation arrive from each client at different times.',
      painPoints: [
        'Invoices and documentation scattered per client',
        'Closings that depend on pending documents',
        'Recurring employment and tax documentation',
      ],
      cta: 'See how it works for accounting firms',
    },
  },

  pricing: {
    title: 'Indicative pricing',
    intro:
      'Provisional pricing in EUR per month + VAT, while we validate the product. No charge or commitment for signing up to early access.',
    prelaunchNote: 'Pre-launch — pricing subject to change before launch.',
    plans: [
      {
        id: 'starter',
        name: 'Starter',
        price: '€29/mo',
        features: ['1 user', '10 active cases', 'Templates, links and tracking'],
        cta: 'Choose Starter',
      },
      {
        id: 'professional',
        name: 'Professional',
        price: '€49/mo',
        features: ['3 users', '50 active cases', 'Reminders and customization'],
        cta: 'Choose Professional',
        highlighted: true,
      },
      {
        id: 'business',
        name: 'Business',
        price: '€99/mo',
        features: ['10 users', '200 active cases', 'Teams and advanced permissions'],
        cta: 'Choose Business',
      },
    ],
  },

  earlyAccess: {
    title: 'Early access',
    intro: 'Sign up to be among the first to try InverDocs. No cost, no commitment.',
    emailLabel: 'Work email',
    sectorLabel: 'Sector',
    sectorOptions: {
      realEstate: 'Real estate agencies',
      mortgage: 'Mortgage brokers',
      property: 'Property managers',
      accounting: 'Accounting firms',
      other: 'Other',
    },
    planLabel: 'Plan of interest (optional)',
    planOptions: {
      unknown: 'Not sure yet',
      starter: 'Starter',
      professional: 'Professional',
      business: 'Business',
    },
    consentText: "By submitting, you agree that we may contact you about InverDocs. We won't share your email with third parties.",
    submitLabel: 'Submit',
    successTitle: 'Thank you!',
    successBody: "We've recorded your interest. We'll contact you when early access opens.",
    prototypeNote:
      'Form preview: real submission will be enabled once the backend is connected (Phase 5). Right now no data is saved or sent.',
  },
} satisfies Dictionary;
