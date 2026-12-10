import type { Dictionary } from '../types';

export default {
  languageSwitchLabel: 'Language',
  suggestionTemplate: 'Looks like you prefer {lang}. Want to view this page in {lang}?',
  suggestionAccept: 'Switch',
  suggestionDismiss: 'No thanks',

  nav: {
    solutions: 'Solutions',
    features: 'Features',
    pricing: 'Pricing',
    demo: 'Demo',
    earlyAccess: 'Early access',
    menuLabel: 'Open menu',
  },

  footerNav: {
    howItWorks: 'How it works',
    integrations: 'Integrations',
    security: 'Security',
    about: 'About',
    contact: 'Contact',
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
    demoTitle: 'Interactive demo',
    demoBody: 'Try the full flow with a fictitious case, without uploading any real file.',
    demoCta: 'Try the demo',
    sectorsTitle: 'Built for your sector',
    sectorsBody:
      'Every sector has its own documents, deadlines and headaches. InverDocs adapts to yours — not the other way around.',
    sectorsCta: 'See all sectors',
    sectorsOtherTitle: 'A different case?',
    sectorsOtherBody: "Write to us directly — we'll tell you if it fits.",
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
      valueProp: "InverDocs isn't a place to store documents: it's what saves you from chasing them over email and WhatsApp.",
      useCases: [
        'Renting: ask the applicant for ID, payslips and employment contract with a single link.',
        'Selling: request the deed, habitability certificate and energy certificate without chasing the owner by email.',
        "Lease renewal: ask again only for the documents that expired, without rebuilding the whole case.",
      ],
      docExamples: ["Applicant's ID or passport", 'Last 3 payslips', 'Current employment contract', 'Proof of bank direct debit'],
      howItWorks: [
        { title: 'Pick a template', body: 'Select renting or selling and the document list is generated for you.' },
        { title: 'Send the link', body: 'The client uploads the documents through a single link, no account or password needed.' },
        { title: 'Track the case', body: "See instantly what has arrived and what's still missing." },
      ],
      comparisonTraditional: [
        'Asking for documents one by one over email or WhatsApp',
        'Losing track of who sent what',
        'Calling to remind people about pending documents',
        'Rebuilding the whole case if a file goes missing',
      ],
      comparisonInverdocs: [
        'One link with the whole document list',
        'Status of each document, visible in real time',
        'Reminders without having to call',
        'Case always accessible, never rebuilt from scratch',
      ],
      benefits: [
        'Less admin time per deal',
        "Applicants and owners who know exactly what's missing",
        'Case history always at hand',
        'Fewer documents lost between conversations',
      ],
      pricingNote: "We're still in early access: final pricing will be confirmed before launch. Sign up to lock in the early terms.",
      faqs: [
        { q: 'Do my clients need to create an account?', a: 'No. They receive a link and upload documents directly, with no sign-up.' },
        {
          q: 'Can I use my own document list?',
          a: 'Yes, you can customize the list for each case, with the quantity you need of each document.',
        },
        {
          q: 'What happens to the documents once received?',
          a: "They can be viewed from the case; this demo doesn't yet include long-term storage or CRM integrations.",
        },
        {
          q: 'When will it be available for everyone?',
          a: 'Right now you can try it with fictitious data from this page; early access gives you priority when we open the full product.',
        },
      ],
      finalCta: 'Try it now with a fictitious rental case',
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
      valueProp:
        "InverDocs isn't document management: it's what saves you from chasing payslips, statements and tax returns to close the case.",
      useCases: [
        'Mortgage for employees: request payslips, contract and employment history in a single send.',
        'Mortgage for self-employed: request quarterly and annual tax returns without going client by client.',
        'Joint applicants: each applicant gets their own link and uploads only their own documents.',
      ],
      docExamples: ['Last 3 payslips', 'Income tax return', 'Employment history', 'Bank statements from the last 3 months'],
      howItWorks: [
        { title: 'Pick the mortgage template', body: 'The list of required documents is generated automatically.' },
        { title: 'Send the link to the client', body: 'Each applicant uploads their documents, no account or password needed.' },
        { title: 'Track the case', body: 'See instantly which documents are still missing to close the file.' },
      ],
      comparisonTraditional: [
        'Chasing payslips and statements by email or phone',
        'Repeating the request when a document expires',
        "Not knowing whether the client has sent everything",
        'Incomplete files that delay the bank',
      ],
      comparisonInverdocs: [
        'A clear document list from day one',
        'Status of each document, applicant by applicant',
        'Automatic reminders without calling',
        'Complete file before sending it to the bank',
      ],
      benefits: [
        'Less time hunting for documents before sending the file',
        "Clients who know exactly what's missing",
        'Fewer back-and-forth emails',
        'Faster cases to close',
      ],
      pricingNote: 'Pricing is still pending confirmation during early access. Sign up to lock in the early terms.',
      faqs: [
        {
          q: 'Can I manage several applicants on the same case?',
          a: 'Yes, each applicant can receive their own link to upload only the documents that are theirs.',
        },
        {
          q: 'Are documents validated automatically?',
          a: "This demo shows each document's status as received or pending; content validation isn't part of the current demo.",
        },
        {
          q: 'Does it connect to the bank or lender?',
          a: "No, there's no active banking integration right now; it's a demonstration of the document-collection flow.",
        },
        {
          q: 'When can I use it with real clients?',
          a: "We're still validating the product. Try it with fictitious data and sign up for early access to be among the first.",
        },
      ],
      finalCta: 'Try it now with a fictitious mortgage case',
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
      valueProp:
        "InverDocs isn't an archive for communities: it's what saves you from chasing every owner by email for what's missing.",
      useCases: [
        'New community: ask each owner for the deed, property tax receipt and contact details with a single link.',
        'Insurance renewal: request updated policies and receipts without calling community by community.',
        'Supplier change: collect quotes and documentation from the new supplier in a single case.',
      ],
      docExamples: ['Property deed', 'Latest property tax receipt', 'Proof of residence', 'Community insurance policy'],
      howItWorks: [
        { title: 'Pick the accounting template', body: 'The list of required documents is generated automatically.' },
        { title: 'Send the link to each owner', body: 'Each owner uploads their documents, no account or password needed.' },
        { title: 'Track every community', body: "See at a glance which owners haven't sent anything yet." },
      ],
      comparisonTraditional: [
        'Calling or writing community by community to request documents',
        'Papers and e-mails split across several people',
        'Not knowing who has sent the renewed insurance',
        'Repeating the same request every year',
      ],
      comparisonInverdocs: [
        'One link per owner, no phone calls',
        "Each community's documentation centralized",
        'Status of each owner visible at a glance',
        'Same template reusable year after year',
      ],
      benefits: [
        'Fewer calls to request paperwork',
        'Owners who know exactly what to send',
        "Each community's documentation always locatable",
        'Less time lost between different communities',
      ],
      pricingNote: "We're still in early access: final pricing will be confirmed before launch. Sign up to lock in the early terms.",
      faqs: [
        { q: 'Can I manage several communities at once?', a: 'Yes, each community is an independent case with its own link per owner.' },
        { q: 'Do owners need to create an account?', a: 'No. They receive a link and upload documents directly, with no sign-up.' },
        {
          q: 'Can I reuse the same document list?',
          a: 'Yes, you can customize it once and use it as a template for future communities.',
        },
        {
          q: 'When will it be available for everyone?',
          a: 'Right now you can try it with fictitious data from this page; early access gives you priority when we open the full product.',
        },
      ],
      finalCta: 'Try it now with a fictitious community case',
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
      valueProp: "InverDocs isn't document management: it's what saves you from chasing invoices and employment paperwork client by client.",
      useCases: [
        'Quarterly closing: request invoices and tax documentation from each client with a single link.',
        'Monthly payroll: request missing payslips without calling one by one.',
        'Onboarding a new client: collect all the initial documentation in a single case.',
      ],
      docExamples: ['ID or passport', 'Latest invoices issued and received', 'Latest property tax receipt', 'Proof of residence'],
      howItWorks: [
        { title: 'Pick the accounting template', body: 'The list of required documents is generated automatically.' },
        { title: 'Send the link to the client', body: 'Each client uploads their documents, no account or password needed.' },
        { title: 'Track every client', body: "See at a glance who hasn't sent anything yet before closing." },
      ],
      comparisonTraditional: [
        'Chasing invoices by email client by client',
        'Closings delayed by pending documents',
        "Not knowing who has sent this month's documentation",
        'Repeating the same request every closing',
      ],
      comparisonInverdocs: [
        'One link per client, no chasing',
        "Each client's documentation centralized",
        'Status of each client visible before closing',
        'Same template reusable every month',
      ],
      benefits: [
        'Less time chasing documents every closing',
        'Clients who know exactly what to send',
        "Each client's documentation always locatable",
        'More punctual closings',
      ],
      pricingNote: "We're still in early access: final pricing will be confirmed before launch. Sign up to lock in the early terms.",
      faqs: [
        { q: 'Can I manage many clients at once?', a: 'Yes, each client has their own independent case and link.' },
        { q: 'Do my clients need to create an account?', a: 'No. They receive a link and upload documents directly, with no sign-up.' },
        { q: 'Can I use the same list every closing?', a: 'Yes, you can customize it once and reuse it as a template.' },
        {
          q: 'When will it be available for everyone?',
          a: 'Right now you can try it with fictitious data from this page; early access gives you priority when we open the full product.',
        },
      ],
      finalCta: 'Try it now with a fictitious accounting case',
    },
    landlord: {
      name: 'Private landlords',
      tagline: 'One message for everyone. One link for each.',
      intro:
        'When you list a flat for rent, dozens of people apply the same day. Create one case and share an individual link with each applicant, instead of repeating the same conversation over and over.',
      painPoints: [
        'Dozens of repeated messages every time you post a listing',
        "Each applicant's documents scattered across email and WhatsApp",
        'Hard to compare who has complete documentation before deciding',
      ],
      cta: 'See how it works for private landlords',
      valueProp: "InverDocs isn't a place to store documents: it's what saves you from repeating the same conversation with every applicant.",
      useCases: [
        'You post a listing: send the same link to everyone who applies on the first day.',
        "You compare applicants: see at a glance who has already sent all their documents and who hasn't.",
        'You choose the tenant: share the case with just the person you picked.',
      ],
      docExamples: ["Applicant's ID or passport", 'Proof of income', 'Employment history', 'Bank guarantee or guarantor'],
      howItWorks: [
        { title: 'Pick the rental template', body: 'The list of required documents is generated automatically.' },
        { title: 'Share the same link', body: 'Each applicant opens it and uploads their own documents separately.' },
        { title: 'Compare who has a complete case', body: "See instantly who has sent everything and who hasn't." },
      ],
      comparisonTraditional: [
        'Repeating the same explanation to everyone who writes',
        "Different applicants' documents mixed in the same chat",
        "Not knowing who has sent everything and who hasn't",
        'Deciding without having all the information at hand',
      ],
      comparisonInverdocs: [
        'One link for every applicant',
        "Each applicant's documents separated automatically",
        'Status of each applicant visible at a glance',
        'Easier decisions with all the information together',
      ],
      benefits: [
        'Fewer repeated messages per listing',
        'Applicants who know exactly what to send',
        'Easier comparison between applicants',
        'Less time to close the rental',
      ],
      pricingNote: "We're still in early access: final pricing will be confirmed before launch. Sign up to lock in the early terms.",
      faqs: [
        { q: 'Can I share the same link with several applicants?', a: 'Yes, each person who opens it uploads their own documents separately.' },
        { q: 'Do applicants need to create an account?', a: 'No. They open the link and upload documents directly, with no sign-up.' },
        {
          q: 'What happens if I get a lot of applicants?',
          a: 'You can see each one\'s status from the same case, with no separate conversations to open.',
        },
        {
          q: 'When will it be available for everyone?',
          a: 'Right now you can try it with fictitious data from this page; early access gives you priority when we open the full product.',
        },
      ],
      finalCta: 'Try it now with a fictitious rental case',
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
      landlord: 'Private landlord',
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
    verificationNote: "We'll send you an email to confirm your address. We won't share your email with third parties.",
    errorGeneric: "We couldn't submit the form. Please try again in a few minutes.",
  },

  features: {
    title: 'Features',
    intro: 'What makes InverDocs useful from the very first case.',
    items: [
      {
        title: 'Sector templates',
        body: "Pick your sector's template and start with the documents you already know you'll need.",
      },
      {
        title: 'One revocable link',
        body: 'One link per case, no account for the client, which you can revoke whenever needed.',
      },
      {
        title: 'Real-time tracking',
        body: "See the status of every case and what's missing, without having to ask.",
      },
      {
        title: 'Automatic reminders',
        body: "Available on the Professional and Business plans: reminders so the client doesn't forget.",
      },
      {
        title: 'Teams and permissions',
        body: 'Available on the Business plan: multiple users with differentiated permissions.',
      },
    ],
  },

  security: {
    title: 'Security',
    intro: "We clearly separate what's already real today (this website) from what's planned for the future product.",
    currentTitle: 'On this website, today',
    currentItems: [
      'Encrypted connection (HTTPS) served by Cloudflare.',
      'The early-access form already saves your data and sends a real verification email, with single-use links that expire after 24 hours.',
      'Basic security headers (content policy, HSTS) across the whole site.',
      'Our internal admin panel is already protected with strong authentication (Cloudflare Access) and tokens verified on every request.',
      'No public user accounts or passwords at this stage.',
    ],
    plannedTitle: 'Planned for the future product (not implemented)',
    plannedItems: [
      'Your documents would be saved to your own Drive, OneDrive or Dropbox — not on our servers.',
      'Anti-bot protection (Turnstile) in production mode — today only configured in test mode.',
      'Data minimization, logs without sensitive information, and a configurable retention and deletion policy.',
    ],
    disclaimer: "We don't claim any certification or external audit — none has been carried out yet.",
  },

  about: {
    title: 'About InverDocs',
    body: "InverDocs was born in Catalonia to solve a very specific problem: collecting documents from clients takes up too much time for professionals in sectors like real estate, mortgages, property management and accounting. We're in a validation phase: before building the full product, we want to confirm with you that it's worth building. We're not yet a large team, nor do we have a track record — that is, deliberately, the starting point.",
  },

  howItWorks: {
    title: 'How it works',
    intro: 'Three steps, with no account required from your client.',
  },

  integrationsPage: {
    title: 'Storage and integrations',
    intro: 'Documents are saved to your own space, not ours.',
  },

  contact: {
    title: 'Contact',
    intro: "Write to us directly; we're a small company in a validation phase, so we answer ourselves.",
    emailLabel: 'Email',
    note: "We don't yet have a large support team or a guaranteed response time — we'll write back as soon as we can.",
  },

  demo: {
    title: 'Interactive demo',
    intro: 'Try the full flow with a fictitious case. No real file is uploaded and no real data is requested.',
    caseLabel: 'Fictitious case',
    caseName: 'Rental — Flat in the Eixample, 3rd floor',
    createLinkButton: 'Create the fictitious link',
    linkLabel: 'Fictitious link for the tenant',
    linkValue: 'inverdocs.com/d/demo-7f3a2b',
    docsTitle: 'Requested documents (fictitious)',
    docs: [
      { id: 'id', label: 'ID card or passport' },
      { id: 'payslips', label: 'Last 3 payslips' },
      { id: 'contract', label: 'Employment contract' },
      { id: 'guarantee', label: 'Bank guarantee or guarantor' },
    ],
    statusPending: 'Pending',
    statusReceived: 'Received',
    sendButton: 'Send the link (simulated)',
    progressTitle: 'Case progress',
    markReceivedHint: 'Click a document to simulate it being received.',
    reminderButton: 'Send a reminder (simulated)',
    reminderSent: 'Simulated reminder sent — no real email was sent.',
    reviewTitle: 'Review',
    reviewComplete: 'All fictitious documents are marked as received. You can mark the case as reviewed.',
    reviewPending: 'Some documents are still missing.',
    resetButton: 'Reset the demo',
    disclaimer:
      'This demo is entirely local: no file is uploaded, no data is saved or sent, and it does not represent any real client or case.',
  },

  playground: {
    fictitiousBadge: 'Fictitious document — not valid',
    create: {
      title: 'Create a test case',
      intro:
        'This case is real in our test database, but no document is: everything is fictitious. You will get two links: one for you and one for the client.',
      templateLabel: 'Case type',
      titleLabel: 'Case name',
      titlePlaceholder: 'E.g. Flat in the Eixample, 3rd floor',
      submitButton: 'Create the case',
      submitting: 'Creating...',
      disclaimer: 'No real data or real document is requested. No sign-up needed.',
      errorGeneric: 'The case could not be created. Please try again.',
      previewLabel: 'Documents that will be requested from the client:',
      customizeButton: 'Customize the documents',
      useTemplateButton: 'Back to the template',
      customDocLabelPlaceholder: 'E.g. Last payslip',
      customQuantityLabel: 'Quantity',
      addDocumentButton: 'Add a document',
      removeDocumentLabel: 'Remove',
      customEmptyError: 'Add at least one document.',
    },
    templates: {
      rental: {
        label: 'Rental',
        defaultTitle: 'Rental — Flat in the Eixample',
        documents: ['Tenant ID or passport', 'Proof of income', 'Employment record', 'Bank guarantee or guarantor'],
      },
      sale: {
        label: 'Sale',
        defaultTitle: 'Sale — Flat in the city centre',
        documents: ['Seller ID or passport', 'Land registry extract', 'Energy performance certificate', 'Latest property tax receipt'],
      },
      mortgage: {
        label: 'Mortgage brokerage',
        defaultTitle: 'Mortgage — New client',
        documents: ['ID or passport', 'Last 3 payslips', 'Employment record', 'Bank statement for the last 3 months'],
      },
      management: {
        label: 'Property management',
        defaultTitle: 'Property management — New case',
        documents: ['ID or passport', 'Property deed', 'Latest property tax receipt', 'Proof of residence'],
      },
    },
    created: {
      title: 'Case created',
      intro: 'Save these two links: they cannot be shown again.',
      ownerLinkLabel: 'Your link (management panel)',
      clientLinkLabel: 'Link for the client',
      copyButton: 'Copy',
      copiedLabel: 'Copied',
      openOwnerButton: 'Open the panel',
    },
    manage: {
      title: 'Management panel',
      clientLinkLabel: 'Link for the client',
      refreshButton: 'Refresh',
      deleteButton: 'Delete the case',
      deleteConfirm: 'Delete this test case? This cannot be undone.',
      statusPending: 'Pending',
      statusReceived: 'Received',
      statusApproved: 'Approved',
      statusRejected: 'Rejected',
      approveButton: 'Approve',
      rejectButton: 'Reject',
      rejectionReasonLabel: 'Rejection reason',
      rejectionReasonPlaceholder: 'E.g. Illegible document',
      noDocumentsYet: 'The client has not attached any document yet.',
      errorNotFound: 'This case does not exist or the link is wrong.',
      errorExpired: 'This test case has expired.',
    },
    client: {
      title: 'Requested documents',
      intro: 'Attach each fictitious document to simulate sending it. No real file is uploaded.',
      attachButton: 'Attach (fictitious)',
      attaching: 'Attaching...',
      statusPending: 'Pending',
      statusReceived: 'Sent',
      statusApproved: 'Approved',
      statusRejected: 'Rejected — send it again',
      rejectionReasonPrefix: 'Reason: ',
      errorNotFound: 'This link does not exist or is wrong.',
      errorExpired: 'This link has expired.',
    },
  },

  legalDraftNotice:
    "This page is a draft: the legal identity of the data controller (name or company name, tax ID and registered address) is still pending confirmation. It will be updated before the real launch.",

  legalNotice: {
    title: 'Legal notice',
    updated: 'Last updated: December 4, 2026',
    sections: [
      {
        heading: 'Identification of the owner',
        body: "Owner identity pending confirmation (name or company name, tax ID and registered address). Until this information is confirmed, this website is in a prelaunch and validation phase, and should not be considered a fully operational commercial service. You can contact us at hola@inverdocs.com.",
      },
      {
        heading: 'Purpose',
        body: "This website (inverdocs.com) presents InverDocs, a project in a commercial validation phase. It does not yet offer the full product described: it is a presentation page and an early-access form to gather genuine interest from professionals in the real estate, mortgage brokerage, property management, accounting firm and private landlord sectors.",
      },
      {
        heading: 'Terms of use',
        body: "Using this website implies acceptance of these terms. You agree to use it lawfully, without harming third-party rights or the site's operation. Entering third-party data without their consent is not allowed, nor is using the early-access form for purposes other than intended.",
      },
      {
        heading: 'Intellectual property',
        body: "The contents of this site (text, design, the InverDocs brand and logo) belong to its creator and may not be reproduced, distributed or modified without authorization, except where the law expressly permits it.",
      },
      {
        heading: 'Liability',
        body: "The interactive demo uses fictitious data and documents: no real file is uploaded, stored or sent. Prices shown are provisional, indicative and not purchasable while the product is in validation phase. Continuous availability of the site and the total absence of errors are not guaranteed.",
      },
      {
        heading: 'Applicable law',
        body: "These terms are governed by Spanish law. For any dispute, the parties submit to the competent courts under applicable regulations.",
      },
    ],
  },

  privacyPolicy: {
    title: 'Privacy policy',
    updated: 'Last updated: December 4, 2026',
    sections: [
      {
        heading: 'Data controller',
        body: "Controller identity pending confirmation (name or company name, tax ID and registered address). Until this information is confirmed, you can direct any privacy question to hola@inverdocs.com.",
      },
      {
        heading: 'What data we process',
        body: "When you sign up for early access, we process: your email address, the professional sector you select, your language, and optionally the plan you're interested in. We also log technical attribution data (source, campaign, landing page) if you arrive via a link with tracking parameters, and your IP address temporarily, to prevent form abuse (rate limiting and anti-bot verification).",
      },
      {
        heading: 'Purpose and legal basis',
        body: "We process this data to manage the early-access list, to contact you about the project and, if you explicitly indicate it, to consider you as a candidate for an interview or pilot. The legal basis is your explicit consent when you check the corresponding box in the form.",
      },
      {
        heading: 'Retention',
        body: "We keep your data for as long as it may be useful to contact you about early access, or until you request its deletion. You can ask us at any time to delete your data by writing to hola@inverdocs.com; the request is handled manually from our internal panel.",
      },
      {
        heading: 'Who we share data with',
        body: "We do not sell or share your data with third parties for commercial purposes. We use technical providers that have access to it as data processors, solely to deliver the service: Cloudflare (hosting, database and the Turnstile anti-bot protection) and Resend (sending verification emails).",
      },
      {
        heading: 'International transfers',
        body: "Some of the providers above may process data on servers outside the European Economic Area, under the international transfer safeguards currently in force (such as the European Commission's standard contractual clauses).",
      },
      {
        heading: 'Your rights',
        body: "You can exercise your rights of access, rectification, erasure, objection, restriction and portability at any time by writing to hola@inverdocs.com. You also have the right to lodge a complaint with the Spanish Data Protection Agency (aepd.es) if you believe we have not handled your data correctly.",
      },
      {
        heading: 'Security',
        body: "Email verification links are single-use, expire after 24 hours and are generated with a cryptographically secure algorithm. Access to our internal panel is protected with two-step authentication (Cloudflare Access) and is used only by the project team.",
      },
      {
        heading: 'Minors',
        body: "This website is not directed at minors under 16. If you are under this age, please do not send us your data.",
      },
      {
        heading: 'Changes to this policy',
        body: "We may update this policy as the project progresses; the last-updated date appears at the top of this page.",
      },
    ],
  },

  notFound: {
    title: 'Page not found',
    body: "This page doesn't exist or has moved.",
    cta: 'Back to home',
  },

  verify: {
    title: 'Confirm your email',
    intro: 'To finish signing up for early access, confirm that this email is yours.',
    confirmButton: 'Confirm email',
    successTitle: 'Email confirmed',
    successBody: 'Thanks, your email is now verified.',
    errorTitle: 'Invalid or expired link',
    errorBody: 'This link is no longer valid. You can request a new one with your email.',
    resendLabel: 'Your email',
    resendButton: 'Resend confirmation link',
    resendSent: "If the email exists in our system, we've sent you a new link.",
  },
} satisfies Dictionary;
