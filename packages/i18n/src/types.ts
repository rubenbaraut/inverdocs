// Forma única que deben cumplir los 7 diccionarios de idioma. Al tipar cada
// uno con `satisfies Dictionary`, TypeScript falla en build si a algún idioma
// le falta o le sobra una clave — esa es la "paridad de claves" que pide
// PRODUCT_SPEC.md, aplicada en tiempo de compilación en vez de a mano.

export type SectorId = 'realEstate' | 'mortgage' | 'property' | 'accounting' | 'landlord';
export type PlanId = 'starter' | 'professional' | 'business';

export interface SectorContent {
  name: string;
  /** Lema ya fijado en PRODUCT_SPEC.md (texto dado literalmente en catalán,
   * traducido/adaptado aquí por idioma). */
  tagline: string;
  intro: string;
  painPoints: string[];
  cta: string;
  /** Campos extendidos (landing comercial completa) — opcionales: solo se
   * rellenan para los sectores prioritarios (inmobiliarias, hipotecario);
   * el resto sigue mostrando la versión mínima (hero + pain points). */
  valueProp?: string;
  useCases?: string[];
  docExamples?: string[];
  howItWorks?: { title: string; body: string }[];
  comparisonTraditional?: string[];
  comparisonInverdocs?: string[];
  benefits?: string[];
  pricingNote?: string;
  faqs?: { q: string; a: string }[];
  finalCta?: string;
}

export interface PricingPlan {
  id: PlanId;
  name: string;
  price: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

export interface LegalSection {
  heading: string;
  body: string;
}

export interface Dictionary {
  languageSwitchLabel: string;
  suggestionTemplate: string;
  suggestionAccept: string;
  suggestionDismiss: string;

  nav: {
    solutions: string;
    features: string;
    pricing: string;
    demo: string;
    earlyAccess: string;
    menuLabel: string;
  };

  footerNav: {
    howItWorks: string;
    integrations: string;
    security: string;
    about: string;
    contact: string;
  };

  footer: {
    identity: string;
    prelaunchNotice: string;
  };

  home: {
    heroEyebrow: string;
    tagline: string;
    heroSubtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    problemTitle: string;
    problemBody: string;
    stepsTitle: string;
    steps: { title: string; body: string }[];
    demoTitle: string;
    demoBody: string;
    demoCta: string;
    sectorsTitle: string;
    sectorsBody: string;
    sectorsCta: string;
    sectorsOtherTitle: string;
    sectorsOtherBody: string;
    benefitsTitle: string;
    benefits: { title: string; body: string }[];
    integrationsTitle: string;
    integrationsBody: string;
    integrationsNote: string;
    languagesTitle: string;
    languagesBody: string;
    pricingTeaserTitle: string;
    pricingTeaserBody: string;
    pricingTeaserCta: string;
    faqTitle: string;
    faq: { q: string; a: string }[];
    finalCtaTitle: string;
    finalCtaBody: string;
    finalCtaButton: string;
  };

  solutions: {
    title: string;
    intro: string;
  };

  sectors: Record<SectorId, SectorContent>;

  pricing: {
    title: string;
    intro: string;
    prelaunchNote: string;
    plans: PricingPlan[];
  };

  earlyAccess: {
    title: string;
    intro: string;
    emailLabel: string;
    sectorLabel: string;
    sectorOptions: Record<SectorId | 'other', string>;
    planLabel: string;
    planOptions: Record<'unknown' | PlanId, string>;
    consentText: string;
    submitLabel: string;
    successTitle: string;
    successBody: string;
    verificationNote: string;
    errorGeneric: string;
  };

  features: {
    title: string;
    intro: string;
    items: { title: string; body: string }[];
  };

  security: {
    title: string;
    intro: string;
    currentTitle: string;
    currentItems: string[];
    plannedTitle: string;
    plannedItems: string[];
    disclaimer: string;
  };

  about: {
    title: string;
    body: string;
  };

  howItWorks: {
    title: string;
    intro: string;
  };

  integrationsPage: {
    title: string;
    intro: string;
  };

  contact: {
    title: string;
    intro: string;
    emailLabel: string;
    note: string;
  };

  demo: {
    title: string;
    intro: string;
    caseLabel: string;
    caseName: string;
    createLinkButton: string;
    linkLabel: string;
    linkValue: string;
    docsTitle: string;
    docs: { id: string; label: string }[];
    statusPending: string;
    statusReceived: string;
    sendButton: string;
    progressTitle: string;
    markReceivedHint: string;
    reminderButton: string;
    reminderSent: string;
    reviewTitle: string;
    reviewComplete: string;
    reviewPending: string;
    resetButton: string;
    disclaimer: string;
  };

  /** Playground funcional: expediente real (D1) de demostración, no el SaaS definitivo. */
  playground: {
    fictitiousBadge: string;
    create: {
      title: string;
      intro: string;
      templateLabel: string;
      titleLabel: string;
      titlePlaceholder: string;
      submitButton: string;
      submitting: string;
      disclaimer: string;
      errorGeneric: string;
      previewLabel: string;
      customizeButton: string;
      useTemplateButton: string;
      customDocLabelPlaceholder: string;
      customQuantityLabel: string;
      addDocumentButton: string;
      removeDocumentLabel: string;
      customEmptyError: string;
    };
    templates: {
      rental: { label: string; defaultTitle: string; documents: string[] };
      sale: { label: string; defaultTitle: string; documents: string[] };
      mortgage: { label: string; defaultTitle: string; documents: string[] };
      management: { label: string; defaultTitle: string; documents: string[] };
    };
    created: {
      title: string;
      intro: string;
      ownerLinkLabel: string;
      clientLinkLabel: string;
      copyButton: string;
      copiedLabel: string;
      openOwnerButton: string;
    };
    manage: {
      title: string;
      clientLinkLabel: string;
      refreshButton: string;
      deleteButton: string;
      deleteConfirm: string;
      statusPending: string;
      statusReceived: string;
      statusApproved: string;
      statusRejected: string;
      approveButton: string;
      rejectButton: string;
      rejectionReasonLabel: string;
      rejectionReasonPlaceholder: string;
      noDocumentsYet: string;
      errorNotFound: string;
      errorExpired: string;
    };
    client: {
      title: string;
      intro: string;
      attachButton: string;
      attaching: string;
      statusPending: string;
      statusReceived: string;
      statusApproved: string;
      statusRejected: string;
      rejectionReasonPrefix: string;
      errorNotFound: string;
      errorExpired: string;
    };
  };

  /** Visible en las páginas legales mientras LEGAL_IDENTITY_COMPLETE sea false (packages/i18n/src/legal.ts). */
  legalDraftNotice: string;

  legalNotice: {
    title: string;
    updated: string;
    sections: LegalSection[];
  };

  privacyPolicy: {
    title: string;
    updated: string;
    sections: LegalSection[];
  };

  notFound: {
    title: string;
    body: string;
    cta: string;
  };

  verify: {
    title: string;
    intro: string;
    confirmButton: string;
    successTitle: string;
    successBody: string;
    errorTitle: string;
    errorBody: string;
    resendLabel: string;
    resendButton: string;
    resendSent: string;
  };
}
