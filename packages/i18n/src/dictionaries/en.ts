import type { Dictionary } from '../types';

export default {
  languageSwitchLabel: 'Language',
  suggestionTemplate: 'Looks like you prefer {lang}. Want to view this page in {lang}?',
  suggestionAccept: 'Switch',
  suggestionDismiss: 'No thanks',

  nav: {
    patrimonio: 'Net worth',
    calendario: 'Calendar',
    inmobiliario: 'Real estate',
    demo: 'Demo',
    earlyAccess: 'Private access',
    menuLabel: 'Open menu',
  },

  footerNav: {
    libertadFinanciera: 'Financial freedom',
    documentos: 'Documents',
    automatizacion: 'Automation',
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
    tagline: 'Your net worth, not a hundred tabs.',
    heroSubtitle:
      "Properties, accounts, investments and deadlines in one place — with a calendar that warns you before you miss something, not just a number that sits still.",
    ctaPrimary: 'Private access',
    ctaSecondary: 'How it works',
    problemTitle: "Your net worth lives scattered across ten places. And deadlines, in none.",
    problemBody:
      "The flat, the bank account, the investments, the insurance due for renewal: each in its own corner, with no one looking at them together. The result isn't just clutter — it's not knowing, for sure, where you stand or what's coming.",
    stepsTitle: 'How it works',
    steps: [
      { title: 'Add what you have', body: 'Accounts, properties, investments and debts — by hand or imported from where you already track them.' },
      { title: 'See the whole picture', body: 'Your net worth, up to date, with its evolution over time.' },
      {
        title: "Nothing slips through",
        body: 'The calendar warns you about deadlines, renewals and due dates before they arrive.',
      },
    ],
    demoTitle: 'Interactive demo',
    demoBody: 'See what it looks like with fictitious data, without signing up or entering anything real.',
    demoCta: 'Try the demo',
    topicsTitle: "What you'll find",
    topicsBody:
      "Net worth, calendar, real estate and documents: each piece on its own, and all of them together when you need them.",
    topicsOtherTitle: 'A different case?',
    topicsOtherBody: "Write to us directly — we'll tell you if it fits.",
    benefitsTitle: 'Why InverDocs',
    benefits: [
      {
        title: 'One place, not ten',
        body: 'Your whole net worth in one view, instead of jumping from app to app.',
      },
      {
        title: 'A calendar, not just a number',
        body: "What sets it apart from a plain net-worth calculator: deadline alerts, not just a static figure.",
      },
      {
        title: 'Your data, under your control',
        body: "You decide what goes in and who sees it — without sharing it with anyone else.",
      },
      {
        title: 'Free for personal use',
        body: "Built for you, not to sell you a higher-tier plan.",
      },
    ],
    automationTitle: 'Planned automation',
    automationBody: 'Importing from your banks and brokers, and automatic deadline reminders — not implemented yet.',
    automationCta: "See what's planned",
    languagesTitle: 'In your language',
    languagesBody: 'Available in Catalan, Spanish, English, French, German, Italian and Portuguese.',
    faqTitle: 'Frequently asked questions',
    faq: [
      {
        q: 'Is this already available?',
        a: "No. We're in a pre-launch validation phase; private access lets you be among the first when we open up.",
      },
      {
        q: 'Does it cost anything?',
        a: "It's free for personal use. There's no paid plan planned for this product.",
      },
      { q: 'Does signing up commit me to anything?', a: 'No. Private access has no cost and no commitment.' },
    ],
    finalCtaTitle: 'Want to be among the first?',
    finalCtaBody: 'Sign up for private access — no cost, no commitment.',
    finalCtaButton: 'Private access',
  },

  topics: {
    patrimonio: {
      name: 'Net worth',
      tagline: 'Everything you have, as one true number.',
      intro:
        "Net worth is the sum of what you have minus what you owe — accounts, properties, investments and debts together, not each on its own.",
      painPoints: [
        "Your flat is in a notebook, your investments in another app, and your bank balance in your head",
        "You don't know if you're doing better or worse than six months ago — you just sense it",
        "Working it out by hand every time means you never actually do it",
      ],
      useCases: [
        'You add your flat, accounts and investments: you see your net worth instantly.',
        "You come back a month later: you see whether it went up or down, and why.",
        'You compare assets and debts separately to see where things are heading.',
      ],
      howItWorks: [
        { title: 'Add your assets', body: 'Accounts, properties, investments and other holdings, one by one.' },
        { title: 'Add your debts', body: 'Mortgage, loans and other outstanding debts.' },
        { title: 'See the evolution', body: 'Net worth is calculated automatically, with its history saved.' },
      ],
      benefits: [
        'One number that truly sums up where you stand',
        'Evolution over time, not just a single snapshot',
        'Assets and debts shown separately, so you understand where the number comes from',
        "You decide what goes in — no need to connect accounts if you don't want to",
      ],
      faqs: [
        {
          q: 'Do I need to connect my banks to use this?',
          a: "No. You can enter values manually; automatic import is a future plan, not a requirement.",
        },
        {
          q: 'Who can see my net worth?',
          a: "Only you, unless you explicitly invite someone else to see it.",
        },
        {
          q: 'Is this for couples or just one person?',
          a: "Today it's built for one person; sharing it with someone else is a future plan.",
        },
      ],
      cta: 'See how net worth works',
      finalCta: 'Try it now with fictitious data',
    },
    calendario: {
      name: 'Calendar',
      tagline: 'What sets it apart from a plain calculator.',
      intro:
        "Knowing how much you have isn't enough: you need to know what's due and when. The financial calendar warns you about deadlines before they arrive.",
      painPoints: [
        "You find out an insurance policy renewed when you've already been charged",
        "Every financial deadline lives in a different corner — your phone, your inbox, your head",
        "You discover a deadline after it's already passed, not before",
      ],
      useCases: [
        'You note when a fixed-rate mortgage period ends and get a warning with enough lead time.',
        'You add the renewal dates for your home and car insurance.',
        "You see all of next month's financial deadlines at a glance.",
      ],
      howItWorks: [
        { title: 'Add an event', body: 'A deadline, renewal, or any financial date that matters to you.' },
        { title: 'Choose when to be warned', body: 'With enough lead time to decide, not on the day itself.' },
        { title: 'Get the reminder', body: "We notify you before the date arrives." },
      ],
      benefits: [
        'No deadline catches you off guard',
        'Every financial deadline in one calendar',
        'Reminders with whatever lead time you choose',
        'The real difference versus a plain net-worth calculator',
      ],
      faqs: [
        {
          q: 'What kind of reminders can I add?',
          a: "Any financial date: deadlines, renewals, one-off payments or reviews you don't want to forget.",
        },
        {
          q: 'Will I get the alerts by email?',
          a: "Planned, not implemented yet in this validation phase.",
        },
        {
          q: 'Is this what sets InverDocs apart from a net-worth calculator?',
          a: "Yes — bringing net worth and a calendar together in one place is exactly what we want to validate is worth doing.",
        },
      ],
      cta: 'See how the calendar works',
      finalCta: 'Try it now with fictitious data',
    },
    inmobiliario: {
      name: 'Real estate',
      tagline: "Your flat is net worth too, not just a place to live.",
      intro:
        "Whether you own or rent out a flat, it's part of your net worth like any other asset — with its own value and its own dates.",
      painPoints: [
        "You don't know what your flat is actually worth today, only what you paid for it",
        'The mortgage lives separately from the rest of your net worth',
        "If you rent out a flat, you track it in a separate spreadsheet",
      ],
      useCases: [
        'You add your owned flat with its current estimated value.',
        'You link the outstanding mortgage to it as an associated debt.',
        "If you rent it out, you track the income within the same net worth.",
      ],
      howItWorks: [
        { title: 'Add the property', body: 'Estimated value, and whether it is owned or rented out.' },
        { title: 'Link it to the debt', body: "The outstanding mortgage is automatically subtracted from the value." },
        { title: 'Track its evolution', body: "See how its weight within your total net worth changes." },
      ],
      benefits: [
        "Your flat, integrated with the rest of your net worth, not off on its own",
        'Mortgage and property value together, not in two places',
        "One view even if you have more than one property",
        "A basis for deciding whether to sell, rent out, or keep it",
      ],
      faqs: [
        {
          q: "How is the property's value updated?",
          a: "Manually, today. An automatic update based on market data is a future plan, not implemented yet.",
        },
        {
          q: 'Can I add more than one property?',
          a: 'Yes, each property is added separately with its own value and debt.',
        },
        {
          q: "Does this work if I rent, rather than own?",
          a: "Yes, you can track rental income even without owning any property.",
        },
      ],
      cta: 'See how real estate works',
      finalCta: 'Try it now with fictitious data',
    },
    libertadFinanciera: {
      name: 'Financial freedom',
      tagline: 'Knowing where you are heading, not just where you stand now.',
      intro:
        "A financial goal without a concrete date and number stays a good intention. Set one and track real progress toward it.",
      painPoints: [
        "You have a vague idea of saving more, with no actual figure or date",
        "You don't know whether your current pace gets you there or not",
        'Every "goal" ends up as a New Year\'s resolution forgotten by February',
      ],
      useCases: [
        'You set a net-worth goal for a specific date.',
        'You see real progress toward that goal, updated with your net worth.',
        'You adjust the goal if your situation changes.',
      ],
      howItWorks: [
        { title: 'Define the goal', body: 'A net-worth figure and a date to reach it.' },
        { title: 'Track progress', body: "It's automatically compared against your current net worth." },
        { title: 'Adjust course', body: "If you drift off track, you see it in time to correct it." },
      ],
      benefits: [
        'A goal with a figure and a date, not just a good intention',
        'Visible progress, not a vague feeling',
        'Based on your real net worth, not a separate estimate',
        'Lets you see whether your current pace is enough',
      ],
      faqs: [
        {
          q: 'Can I have more than one goal at a time?',
          a: 'Planned, not implemented yet in this validation phase.',
        },
        {
          q: 'Is this an investment calculator?',
          a: "No. We don't make investment projections or recommendations — we only track progress toward the figure you set.",
        },
        {
          q: 'What do I need to get started?',
          a: 'Just your net worth entered; from there, you only need to set the figure and the date.',
        },
      ],
      cta: 'See how financial freedom works',
      finalCta: 'Try it now with fictitious data',
    },
    documentos: {
      name: 'Documents',
      tagline: "The important papers, not lost in your inbox.",
      intro:
        "ID, deeds, insurance policies, payslips: the documents that go alongside your net worth, stored in your own space, not on our server.",
      painPoints: [
        "Your flat's deed is in an email from three years ago, if you can find it",
        'Every important document lives in a different place',
        "You don't know if you have every paper you might be asked for",
      ],
      docExamples: ['ID card or passport', 'Property deed', 'Home insurance policy', 'Payslip or proof of income'],
      useCases: [
        "You link the flat's deed to the property itself in your net worth.",
        'You store the insurance policy with its renewal date on the calendar.',
        "You have your ID and other basic documents on hand when you need them.",
      ],
      howItWorks: [
        { title: 'Upload the document', body: "It's stored in your own storage space, not on our server." },
        { title: 'Link it', body: 'You associate it with the asset or debt it belongs to.' },
        { title: 'Find it when you need it', body: "One place, not ten emails or different folders." },
      ],
      benefits: [
        'Documents stored in your own Drive, OneDrive or Dropbox',
        'Linked to your net worth, not scattered',
        'One place to find them, not a search through your inbox',
        'Never stored on our servers',
      ],
      faqs: [
        {
          q: 'Where are my documents stored?',
          a: "Planned: your own Drive, OneDrive or Dropbox — not implemented yet in this validation phase.",
        },
        {
          q: 'Can anyone else see my documents?',
          a: 'No, unless you explicitly decide to share them.',
        },
        {
          q: 'What kind of documents can I store?',
          a: "Any document related to your net worth: identity, property, insurance or income, among others.",
        },
      ],
      cta: 'See how documents work',
      finalCta: 'Try it now with fictitious data',
    },
    automatizacion: {
      name: 'Automation',
      tagline: "Let the system remember for you, not the other way around.",
      intro:
        "Importing data from your banks and getting automatic deadline reminders — so keeping your net worth up to date isn't yet another chore.",
      painPoints: [
        "Updating your net worth by hand every month is a task that always gets put off",
        "Deadline alerts depend on whether you remember them yourself",
        "Every bank or broker has its own format, hard to combine",
      ],
      useCases: [
        'You import your account balances instead of entering them by hand each time.',
        'You get an automatic reminder before a renewal is due.',
        "Your net worth stays up to date without thinking about it every week.",
      ],
      howItWorks: [
        { title: 'Connect or import', body: 'From your banks and brokers, once available.' },
        { title: 'Set the alerts', body: 'Which deadlines you want reminders for, and how much lead time.' },
        { title: 'Let it run itself', body: "Your net worth and calendar stay up to date for you." },
      ],
      benefits: [
        'Less manual data entry',
        "Reminders that don't depend on your memory",
        'An up-to-date net worth without weekly effort',
        'Built to grow with more banks and brokers',
      ],
      faqs: [
        {
          q: 'Can I already import data automatically?',
          a: "Not yet. It's one of the planned features for the future product, not available in this validation phase.",
        },
        {
          q: 'Which banks will it work with?',
          a: "We haven't decided yet — it depends on the real interest we validate through private access.",
        },
        {
          q: "What if I'd rather enter everything by hand?",
          a: "That's fine — manual entry will always remain an option.",
        },
      ],
      cta: 'See how automation works',
      finalCta: 'Try it now with fictitious data',
    },
  },

  topicLabels: {
    useCases: 'Use cases',
    howItWorks: 'How it works',
    benefits: 'Benefits',
    faq: 'Frequently asked questions',
    documentsPreview: 'Example documents',
  },

  earlyAccess: {
    title: 'Private access',
    intro: "Sign up to be among the first to try InverDocs. No cost, no commitment.",
    emailLabel: 'Email address',
    consentText: "By submitting, you agree to be contacted about InverDocs. We will not share your email with third parties.",
    submitLabel: 'Submit',
    successTitle: 'Thank you!',
    successBody: "We've recorded your interest. We'll contact you when we open private access.",
    verificationNote: "We'll send you an email to confirm your address. We will not share your email with third parties.",
    errorGeneric: 'We could not submit the form. Please try again in a few minutes.',
  },

  security: {
    title: 'Security',
    intro: "We clearly separate what's already real today (this website) from what's planned for the future product.",
    currentTitle: 'On this website, today',
    currentItems: [
      'Encrypted connection (HTTPS) served by Cloudflare.',
      'The private-access form already saves your data and sends a real verification email, with single-use links that expire after 24 hours.',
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
    body: "InverDocs was born in Catalonia to solve a very specific problem: your net worth lives scattered across ten different places, and the deadlines that go with it (renewals, due dates) in none of them. We want to bring it together in one place, free for personal use. We're in a validation phase: before building the full product, we want to confirm with you that it's worth building. We're not yet a large team, nor do we have a track record — that is, deliberately, the starting point.",
  },


  contact: {
    title: 'Contact',
    intro: "Write to us directly; we're a small company in a validation phase, so we answer ourselves.",
    emailLabel: 'Email',
    note: "We don't yet have a large support team or a guaranteed response time — we'll write back as soon as we can.",
  },


  demo: {
    title: 'Interactive demo',
    intro: 'See what your net worth and financial calendar would look like, with fictitious data.',
    fictitiousBadge: 'Fictitious data',
    netWorthLabel: 'Net worth (fictitious)',
    netWorthValue: '€184,300',
    netWorthCaption: 'Assets (flat, accounts, investments) minus debts (outstanding mortgage).',
    calendarTitle: 'Upcoming deadlines (fictitious)',
    events: [
      { label: 'Home insurance renewal', when: 'In 12 days' },
      { label: 'Mortgage interest rate review', when: 'In 1 month' },
      { label: 'Fixed-term deposit maturity', when: 'In 2 months' },
    ],
    disclaimer:
      "This demo is entirely static: no real data is recorded and it does not represent any real person's net worth.",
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

  auth: {
    fields: {
      email: 'Email address',
      password: 'Password',
      newPassword: 'New password',
      mfaCode: 'Verification code (6 digits)',
    },
    login: {
      title: 'Log in',
      intro: 'Access your private InverDocs account.',
      submit: 'Log in',
      googleButton: 'Continue with Google',
      forgotLink: 'Forgot your password?',
      registerPrompt: "Don't have an account yet?",
      registerLink: 'Request access',
      errorInvalidCredentials: 'Incorrect email or password.',
      errorMfaRequired: 'Enter the verification code from your authenticator app.',
      errorMfaInvalid: 'Incorrect verification code.',
      errorEmailNotVerified: "You haven't confirmed your email yet. Check your inbox.",
      errorRateLimited: 'Too many attempts. Try again in a few minutes.',
      errorGeneric: "Couldn't log in. Please try again.",
    },
    register: {
      title: 'Request access',
      intro: "InverDocs is free and private-access while we validate the product. If your email is on the access list, you can create your account here.",
      submit: 'Create account',
      googleButton: 'Continue with Google',
      loginPrompt: 'Already have an account?',
      loginLink: 'Log in',
      privacyNote: 'By creating an account you accept the handling of your data described in the privacy policy.',
      success: 'Account created. Check your email to confirm it before logging in.',
      errorNotAllowlisted: "This email doesn't have private access yet. If you'd like to take part in the validation, write to us from the contact page.",
      errorRateLimited: 'Too many attempts. Try again in a few minutes.',
      errorGeneric: "Couldn't create the account. Please try again.",
    },
    forgotPassword: {
      title: 'Recover your password',
      intro: "Enter your email and we'll send you a link to reset your password.",
      submit: 'Send link',
      sent: "If the email exists, you'll receive a password reset link in a few minutes.",
      backToLogin: 'Back to log in',
    },
    resetPassword: {
      title: 'Reset your password',
      intro: 'Choose a new password for your account.',
      submit: 'Reset password',
      success: 'Password updated. You can now log in with your new password.',
      invalid: "This link is no longer valid or has expired. Request a new one.",
      backToLogin: 'Back to log in',
    },
    verifyAccount: {
      title: 'Confirm your account',
      intro: 'Press the button to confirm your email and activate your account.',
      confirmButton: 'Confirm account',
      successTitle: 'Account confirmed',
      successBody: 'You can now log in with your email and password.',
      errorTitle: 'Invalid link',
      errorBody: 'This link is no longer valid or has expired. You can request a new one below.',
      resendLabel: 'Your email',
      resendButton: 'Resend confirmation',
      resendSent: "If the email exists and isn't confirmed yet, you'll receive a new link in a few minutes.",
    },
    app: {
      welcomeTitle: 'Welcome to InverDocs',
      placeholderBody: "This is the private area. Net worth, calendar and documents are coming in the next phases — for now you can only manage your session and two-step verification.",
      logout: 'Log out',
      securityLink: 'Account security',
      mfaRequiredBanner: 'As the account owner, you must enable two-step verification to continue.',
    },
    mfa: {
      setupTitle: 'Two-step verification',
      setupIntro: 'Scan this code with your authenticator app (Google Authenticator, 1Password, etc.) or enter the secret manually.',
      secretLabel: 'Secret (manual entry)',
      scanHint: 'Once added, enter the 6-digit code shown by the app to enable it.',
      codeLabel: '6-digit code',
      enableButton: 'Enable two-step verification',
      enabledNotice: 'Two-step verification is active on this account.',
      requiredForOwner: 'As the account owner, it cannot be disabled.',
      disableTitle: 'Disable two-step verification',
      disableIntro: 'Confirm your password to disable it.',
      disablePasswordLabel: 'Current password',
      disableButton: 'Disable',
      errorInvalidCode: 'Incorrect code. Please try again.',
      errorInvalidPassword: 'Incorrect password.',
    },
  },

  wealth: {
    nav: { dashboard: 'Overview', assets: 'Assets', liabilities: 'Liabilities', movements: 'Transactions' },
    common: {
      privacyShow: 'Show amounts',
      privacyHide: 'Hide amounts',
      hiddenValue: '••••••',
      save: 'Save',
      cancel: 'Cancel',
      add: 'Add',
      archive: 'Archive',
      errorGeneric: 'Something went wrong. Please try again.',
      errorInvalidAmount: 'Enter a valid amount.',
      today: 'today',
    },
    dashboard: {
      title: 'Your net worth',
      netWorthLabel: 'Net worth',
      totalAssetsLabel: 'Total assets',
      totalLiabilitiesLabel: 'Total liabilities',
      debtRatioLabel: 'Debt ratio',
      emptyState: "You haven't added any assets or liabilities yet.",
      assetsBreakdownTitle: 'Asset breakdown',
      liabilitiesBreakdownTitle: 'Liability breakdown',
      manageAssetsLink: 'Manage assets',
      manageLiabilitiesLink: 'Manage liabilities',
      manageMovementsLink: 'Manage transactions',
    },
    assetTypes: {
      inmueble: 'Property',
      cuenta: 'Bank account',
      efectivo: 'Cash',
      fondo: 'Investment fund',
      etf: 'ETF',
      acciones: 'Stocks',
      cripto: 'Crypto',
      deposito: 'Deposit',
      pension: 'Pension plan',
      participacion_empresarial: 'Business stake',
      otro: 'Other',
    },
    liabilityTypes: { hipoteca: 'Mortgage', prestamo: 'Loan', otro: 'Other' },
    assets: {
      title: 'Assets',
      intro: 'Add each asset you want to track and update its value whenever it changes.',
      addButton: 'Add asset',
      nameLabel: 'Name',
      typeLabel: 'Type',
      ownershipLabel: 'Ownership (%)',
      valueLabel: 'Value (€)',
      currentValueLabel: 'Current value',
      emptyState: "You don't have any assets yet.",
      archiveConfirm: "Archive this asset? It will stop counting toward your net worth, but its history is kept.",
      updateValueButton: 'Update value',
      valueDateLabel: 'Value date',
    },
    liabilities: {
      title: 'Liabilities',
      intro: 'Add each debt you want to track and update its outstanding balance whenever it changes.',
      addButton: 'Add liability',
      nameLabel: 'Name',
      typeLabel: 'Type',
      ownershipLabel: 'Ownership (%)',
      valueLabel: 'Outstanding balance (€)',
      currentValueLabel: 'Current balance',
      emptyState: "You don't have any liabilities yet.",
      archiveConfirm: "Archive this liability? It will stop counting toward your net worth, but its history is kept.",
      updateValueButton: 'Update balance',
      valueDateLabel: 'Balance date',
    },
    movements: {
      title: 'Transactions',
      intro: 'Record income, expenses, transfers and contributions. Transfers and contributions never count as income or expense.',
      addButton: 'Add transaction',
      typeLabel: 'Type',
      amountLabel: 'Amount (€)',
      dateLabel: 'Date',
      assetLabel: 'Related asset',
      assetNone: 'None',
      categoryLabel: 'Category',
      noteLabel: 'Note',
      principalLabel: 'Principal (€)',
      interestLabel: 'Interest (€)',
      emptyState: "You haven't recorded any transactions yet.",
      errorMortgageSplit: 'Principal and interest must add up to the total amount.',
    },
    movementTypes: {
      income: 'Income',
      expense: 'Expense',
      transfer: 'Transfer between your own assets',
      contribution: 'Contribution',
      withdrawal: 'Withdrawal',
      mortgage_payment: 'Mortgage payment',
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
        body: "This website (inverdocs.com) presents InverDocs, a project in a validation phase: a free, personal net-worth and financial calendar platform. It does not yet offer the full product described: it is a presentation page and a private-access form to gather genuine interest from people.",
      },
      {
        heading: 'Terms of use',
        body: "Using this website implies acceptance of these terms. You agree to use it lawfully, without harming third-party rights or the site's operation. Entering third-party data without their consent is not allowed, nor is using the private-access form for purposes other than intended.",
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
        body: "When you sign up for private access, we process: your email address and your language. We also log technical attribution data (source, campaign, landing page) if you arrive via a link with tracking parameters, and your IP address temporarily, to prevent form abuse (rate limiting and anti-bot verification).",
      },
      {
        heading: 'Purpose and legal basis',
        body: "We process this data to manage the private-access list, to contact you about the project and, if you explicitly indicate it, to consider you as a candidate for an interview or pilot. The legal basis is your explicit consent when you check the corresponding box in the form.",
      },
      {
        heading: 'Retention',
        body: "We keep your data for as long as it may be useful to contact you about private access, or until you request its deletion. You can ask us at any time to delete your data by writing to hola@inverdocs.com; the request is handled manually from our internal panel.",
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
    intro: 'To finish signing up for private access, confirm that this email is yours.',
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
