// Forma única que deben cumplir los 7 diccionarios de idioma. Al tipar cada
// uno con `satisfies Dictionary`, TypeScript falla en build si a algún idioma
// le falta o le sobra una clave — esa es la "paridad de claves" que pide
// PRODUCT_SPEC.md, aplicada en tiempo de compilación en vez de a mano.

export type TopicId = 'patrimonio' | 'calendario' | 'inmobiliario' | 'libertadFinanciera' | 'documentos' | 'automatizacion';

export interface TopicContent {
  name: string;
  tagline: string;
  intro: string;
  painPoints: string[];
  useCases: string[];
  howItWorks: { title: string; body: string }[];
  benefits: string[];
  faqs: { q: string; a: string }[];
  cta: string;
  finalCta: string;
  /** Solo relevante para el tema "documentos": ejemplos de documentos previstos. */
  docExamples?: string[];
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
    patrimonio: string;
    calendario: string;
    inmobiliario: string;
    demo: string;
    earlyAccess: string;
    menuLabel: string;
    userMenuLabel: string;
  };

  footerNav: {
    libertadFinanciera: string;
    documentos: string;
    automatizacion: string;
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
    topicsTitle: string;
    topicsBody: string;
    topicsOtherTitle: string;
    topicsOtherBody: string;
    benefitsTitle: string;
    benefits: { title: string; body: string }[];
    automationTitle: string;
    automationBody: string;
    automationCta: string;
    languagesTitle: string;
    languagesBody: string;
    faqTitle: string;
    faq: { q: string; a: string }[];
    finalCtaTitle: string;
    finalCtaBody: string;
    finalCtaButton: string;
  };

  topics: Record<TopicId, TopicContent>;

  /** Encabezados genéricos reutilizados por todas las páginas de tema (ver TopicSection.astro). */
  topicLabels: {
    useCases: string;
    howItWorks: string;
    benefits: string;
    faq: string;
    documentsPreview: string;
  };

  earlyAccess: {
    title: string;
    intro: string;
    emailLabel: string;
    consentText: string;
    submitLabel: string;
    successTitle: string;
    successBody: string;
    verificationNote: string;
    errorGeneric: string;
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

  contact: {
    title: string;
    intro: string;
    emailLabel: string;
    note: string;
  };

  /** Página /demo: mockup estático con datos ficticios (patrimonio + calendario), sin backend. */
  demo: {
    title: string;
    intro: string;
    fictitiousBadge: string;
    netWorthLabel: string;
    netWorthValue: string;
    netWorthCaption: string;
    calendarTitle: string;
    events: { label: string; when: string }[];
    disclaimer: string;
  };

  /** Playground funcional heredado (expediente real en D1) — ya no enlazado desde la navegación
   * nueva (pivote a patrimonio/calendario), se conserva el código sin borrar hasta decidir su
   * futuro en una fase posterior (ver docs/plan-inverdocs/PROGRESO.md). */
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

  /** Fase 2 (autenticación): páginas de acceso, área privada mínima y gestión de MFA. */
  auth: {
    fields: { email: string; password: string; newPassword: string; mfaCode: string };
    login: {
      title: string;
      intro: string;
      submit: string;
      googleButton: string;
      forgotLink: string;
      registerPrompt: string;
      registerLink: string;
      errorInvalidCredentials: string;
      errorMfaRequired: string;
      errorMfaInvalid: string;
      errorEmailNotVerified: string;
      errorRateLimited: string;
      errorGeneric: string;
    };
    register: {
      title: string;
      intro: string;
      submit: string;
      googleButton: string;
      loginPrompt: string;
      loginLink: string;
      privacyNote: string;
      success: string;
      errorNotAllowlisted: string;
      errorRateLimited: string;
      errorGeneric: string;
    };
    forgotPassword: {
      title: string;
      intro: string;
      submit: string;
      sent: string;
      backToLogin: string;
    };
    resetPassword: {
      title: string;
      intro: string;
      submit: string;
      success: string;
      invalid: string;
      backToLogin: string;
    };
    verifyAccount: {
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
    app: {
      welcomeTitle: string;
      placeholderBody: string;
      logout: string;
      securityLink: string;
      mfaRequiredBanner: string;
    };
    mfa: {
      setupTitle: string;
      setupIntro: string;
      secretLabel: string;
      scanHint: string;
      codeLabel: string;
      enableButton: string;
      enabledNotice: string;
      requiredForOwner: string;
      disableTitle: string;
      disableIntro: string;
      disablePasswordLabel: string;
      disableButton: string;
      errorInvalidCode: string;
      errorInvalidPassword: string;
    };
    account: {
      title: string;
      deactivateTitle: string;
      deactivateIntro: string;
      deactivatePasswordLabel: string;
      deactivateButton: string;
      deactivatedNotice: string;
      deleteTitle: string;
      deleteIntro: string;
      deletePasswordLabel: string;
      deleteButton: string;
      deleteConfirm: string;
      errorInvalidPassword: string;
    };
  };

  wealth: {
    nav: { dashboard: string; assets: string; liabilities: string; movements: string };
    common: {
      privacyShow: string;
      privacyHide: string;
      hiddenValue: string;
      save: string;
      cancel: string;
      add: string;
      archive: string;
      edit: string;
      errorGeneric: string;
      errorInvalidAmount: string;
      savedConfirmation: string;
      today: string;
      totalLabel: string; // centro del donut de activos/pasivos
      archiveConfirm: string; // antes de archivar un activo/pasivo desde el dashboard
      deletePermanently: string; // botón/enlace de borrado definitivo, junto al de archivar
      deletePermanentlyConfirm: string; // usa '{details}' para la lista de lo que se perderá
    };
    dashboard: {
      title: string;
      netWorthLabel: string;
      estimatedNetWorthLabel: string;
      estimatedTotalAssetsLabel: string;
      totalAssetsLabel: string;
      totalLiabilitiesLabel: string;
      debtRatioLabel: string;
      emptyState: string;
      assetsBreakdownTitle: string;
      liabilitiesBreakdownTitle: string;
      manageAssetsLink: string;
      manageLiabilitiesLink: string;
      manageMovementsLink: string;
      assetsDetailTitle: string;
      liabilitiesDetailTitle: string;
      categoryColumnLabel: string; // capçalera de columna: nom/categoria de cada actiu o pasiu agrupat
      currentValueColumnLabel: string; // capçalera de columna: el valor que compta pel patrimoni net
      currentValueColumnHint: string; // tooltip que explica currentValueColumnLabel
      estimatedValueColumnLabel: string; // capçalera de columna: valor orientatiu (només immobles), no compta pel patrimoni net oficial
      estimatedValueColumnHint: string; // tooltip que explica estimatedValueColumnLabel
      recentMovementsTitle: string;
      viewAllMovementsLink: string;
      upcomingEventsTitle: string;
      viewCalendarLink: string;
      noUpcomingEvents: string;
      editAssetTitle: string;
      editLiabilityTitle: string;
      evolutionTitle: string;
      viewEvolutionLink: string;
      noEvolutionData: string;
    };
    history: {
      title: string;
      intro: string;
      netWorthChartTitle: string;
      totalAssetsChartTitle: string;
      totalLiabilitiesChartTitle: string;
      emptyState: string;
      backToDashboardLink: string;
      sinceLabel: string;
      estimatedLegend: string;
    };
    assetTypes: Record<
      'inmueble' | 'cuenta' | 'efectivo' | 'fondo' | 'etf' | 'acciones' | 'cripto' | 'deposito' | 'pension' | 'participacion_empresarial' | 'otro',
      string
    >;
    liabilityTypes: Record<'hipoteca' | 'prestamo' | 'otro', string>;
    interestRateTypes: Record<'fixed' | 'variable' | 'mixed', string>;
    assets: {
      title: string;
      intro: string;
      addButton: string;
      nameLabel: string;
      typeLabel: string;
      ownershipLabel: string;
      valueLabel: string;
      currentValueLabel: string;
      emptyState: string;
      archiveConfirm: string;
      deletePermanentlyDetails: string; // usado en el confirm() del borrado definitivo del dashboard
      updateValueButton: string;
      valueDateLabel: string;
      iconLabel: string; // modal de editar, compartido con pasivos
      iconDefaultOption: string; // opción "usar el icono del tipo" en el selector
      purchasePriceLabel: string;
      purchaseDateLabel: string;
      gainLabel: string;
      linkedLiabilityLabel: string;
      linkedLiabilitySummaryTitle: string;
      viewLiabilityLink: string;
      linkedLiabilitySelectLabel: string; // selector para vincular/desvincular un pasivo, en el formulario de editar un activo
      property: {
        sectionTitle: string;
        financialSectionTitle: string; // agrupa todos los importes (IBI, compra, gastos...) aparte de las características físicas
        addressLabel: string;
        municipalityLabel: string;
        provinceLabel: string;
        provinceNone: string;
        appraisalCostLabel: string;
        itpEstimateNote: string;
        sizeM2Label: string;
        roomsLabel: string;
        elevatorLabel: string;
        elevatorYes: string;
        elevatorNo: string;
        yearBuiltLabel: string;
        renovationCostLabel: string;
        ibiLabel: string;
        wasteTaxLabel: string;
        ibiPaymentDateLabel: string;
        ibiPaymentDate2Label: string;
        ibiPaymentDate2Note: string;
        ibiDayMonthNote: string;
        dayPlaceholder: string;
        monthPlaceholder: string;
        notaryCostLabel: string;
        registryCostLabel: string;
        communityFeeLabel: string;
        mapLinkLabel: string;
        purchaseTaxLabel: string;
        agencyFeeLabel: string;
        mortgageFeesLabel: string;
        furnitureLabel: string;
        estimatedValueLabel: string;
        estimatedValueDateLabel: string;
        estimatedValueNote: string;
        galleryTitle: string;
        galleryEmptyState: string;
        galleryUploadButton: string;
        galleryDeleteButton: string;
      };
      profitability: {
        sectionTitle: string;
        totalInvestmentLabel: string;
        financedCapitalLabel: string;
        equityLabel: string;
        annualIncomeLabel: string;
        annualExpensesLabel: string;
        annualInterestLabel: string;
        annualCashflowLabel: string;
        grossYieldLabel: string;
        netYieldBeforeFinancingLabel: string;
        netYieldAfterFinancingLabel: string;
        roceLabel: string;
        grossYieldCurrentValueLabel: string;
        netYieldCurrentValueLabel: string;
        currentValueNote: string;
        noDataNote: string;
      };
      rental: {
        isRentedLabel: string;
        typeLabel: string;
        typeHabitaciones: string;
        typeLargaEstancia: string;
        amountLabel: string;
        collectionDayLabel: string;
        contractDateLabel: string;
        renewalLabel: string;
        renewalUnit: Record<'days' | 'weeks' | 'months' | 'years', string>;
        calendarNote: string;
      };
      insurance: {
        title: string;
        addButton: string;
        emptyState: string;
        nameLabel: string;
        categoryLabel: string;
        categoryNone: string;
        categories: Record<'hogar' | 'vida' | 'coche' | 'salud' | 'decesos' | 'otro', string>;
        insurerLabel: string;
        policyNumberLabel: string;
        premiumLabel: string;
        renewalDateLabel: string;
        autoRenewsLabel: string;
        noAutoRenewLabel: string;
        frequency: {
          monthly: string;
          yearly: string;
        };
        deletePermanentlyDetails: string; // usado en el confirm() del borrado definitivo de una póliza
      };
    };
    liabilities: {
      title: string;
      intro: string;
      addButton: string;
      nameLabel: string;
      typeLabel: string;
      ownershipLabel: string;
      valueLabel: string;
      currentValueLabel: string;
      emptyState: string;
      archiveConfirm: string;
      deletePermanentlyDetails: string; // usado en el confirm() del borrado definitivo del dashboard
      updateValueButton: string;
      valueDateLabel: string;
      trackingModeLabel: string;
      trackingModeAutoLabel: string;
      trackingModeManualLabel: string;
      trackingModeNotice: string;
      autoCalculatedNote: string;
      linkedAssetLabel: string;
      linkedAssetSelectLabel: string; // selector para vincular/desvincular un activo, en el formulario de crear/editar
      linkedAssetNone: string; // opción "ninguno" del selector
      bankLabel: string;
      interestRateTypeLabel: string;
      interestRateLabel: string;
      spreadLabel: string;
      originalAmountLabel: string;
      monthlyPaymentLabel: string;
      linkedAssetSummaryTitle: string;
      viewAssetLink: string;
      termYearsLabel: string;
      fixedPeriodYearsLabel: string; // solo interestRateType='mixed': años iniciales a tipo fijo
      variablePeriodYearsNote: string; // usa '{years}' con el resto del plazo, a tipo variable, calculado a partir de termYears - fixedPeriodYears
      startDateLabel: string;
      reviewDateLabel: string; // próxima revisión del pasivo (p.ej. revisión del tipo de interés)
      reviewDateNote: string; // explica que se crea un evento de calendario + aviso 45 días antes
      conditionsTitle: string;
      detailsLabel: string;
      bonificationsTitle: string;
      bonificationsIntro: string;
      addBonificationButton: string;
      bonificationLabelLabel: string;
      bonificationLabelPlaceholder: string;
      bonificationDiscountLabel: string;
      bonificationActiveLabel: string;
      bonificationAnnualSavingsLabel: string; // estalvi anual en euros si es compleix la bonificació, per decidir si val la pena mantenir-la
      bonificationTotalSavingsLabel: string; // suma de l'estalvi anual de totes les bonificacions actives d'un mateix pasiu
      perYearSuffix: string; // sufix '/any' (o equivalent) darrere d'un import per indicar que és una xifra anual
      bonificationsEmptyState: string;
      removeBonificationButton: string;
    };
    movements: {
      title: string;
      intro: string;
      addButton: string;
      typeLabel: string;
      amountLabel: string;
      dateLabel: string;
      assetLabel: string;
      assetNone: string;
      categoryLabel: string;
      noteLabel: string;
      principalLabel: string;
      interestLabel: string;
      emptyState: string;
      errorMortgageSplit: string;
    };
    movementTypes: Record<'income' | 'expense' | 'transfer' | 'contribution' | 'withdrawal' | 'mortgage_payment', string>;
  };

  calendar: {
    nav: string; // enlace en la navegación privada
    title: string;
    intro: string;
    deletePermanentlyDetails: string; // usado en el confirm() del borrado definitivo de una serie de calendario
    views: { day: string; month: string; week: string; agenda: string; year: string; timeline: string };
    filters: { all: string; asset: string; category: string; status: string };
    addButton: string;
    emptyState: string;
    todayButton: string;
    prevButton: string;
    nextButton: string;
    jumpToDayLabel: string;
    jumpToMonthLabel: string;
    jumpToYearLabel: string;
    moreLabel: string; // '{n}' se sustituye por el número de eventos ocultos en una celda del mes/año
    form: {
      titleLabel: string;
      categoryLabel: string;
      cashflowKindLabel: string;
      assetLabel: string;
      assetNone: string;
      liabilityLabel: string;
      liabilityNone: string;
      amountLabel: string;
      amountUncertain: string;
      startDateLabel: string;
      dateUncertain: string;
      freqLabel: string;
      intervalLabel: string;
      endModeLabel: string;
      endCountLabel: string;
      endUntilLabel: string;
      notesLabel: string;
      save: string;
      cancel: string;
    };
    freq: Record<'none' | 'daily' | 'weekly' | 'monthly' | 'yearly', string>;
    endMode: Record<'never' | 'count' | 'until', string>;
    status: Record<'previsto' | 'confirmado' | 'pendiente' | 'en_curso' | 'completado' | 'vencido' | 'pospuesto' | 'cancelado', string>;
    category: Record<
      | 'alquiler'
      | 'ibi'
      | 'comunidad'
      | 'hipoteca'
      | 'revision_tipo'
      | 'vencimiento'
      | 'seguro'
      | 'preaviso'
      | 'mantenimiento'
      | 'contrato'
      | 'aportacion'
      | 'deposito'
      | 'dividendo'
      | 'impuesto'
      | 'objetivo'
      | 'libre',
      string
    >;
    occurrence: {
      confirmButton: string;
      editButton: string;
      cancelButton: string;
      confirmModalTitle: string;
      confirmModalBody: string;
      confirmModalConfirm: string;
      archiveSeriesButton: string;
      archiveSeriesConfirm: string;
    };
    forecast: {
      title: string;
      months1: string;
      months3: string;
      months6: string;
      months12: string;
      expected: string;
      actual: string;
      income: string;
      expense: string;
      contribution: string;
    };
    suggestions: {
      title: string;
      intro: string;
      acceptButton: string;
      emptyState: string;
    };
    preferences: {
      title: string;
      timezoneLabel: string;
      reminderDaysLabel: string;
      emailRemindersLabel: string;
      weeklySummaryLabel: string;
      monthlySummaryLabel: string;
      save: string;
    };
    reminderTemplates: {
      title: string;
      intro: string;
      leadDaysLabel: string;
      activeLabel: string;
      save: string;
      saved: string;
      eventType: Record<'rental_contract_end' | 'rental_price_review' | 'ibi_payment' | 'insurance_renewal', string>;
      scopeValue: Record<'inmueble' | 'hogar' | 'vida' | 'coche' | 'salud' | 'decesos' | 'otro', string>;
    };
    // Títulos de las entradas que crea el sistema solo (alquiler, IBI,
    // seguros, cuota de préstamo...), en el idioma del usuario — '{name}' se
    // sustituye por el nombre del activo/pasivo/póliza.
    autoTitles: {
      rentCollection: string;
      contractRenewal: string;
      priceReview: string;
      ibiPayment: string;
      insurancePremium: string;
      insuranceRenewal: string;
      loanInstallment: string;
      liabilityReview: string; // revisión periódica de un pasivo (p.ej. tipo de interés)
      reminderPrefix: string; // usa '{name}' como el resto de autoTitles
    };
  };

  preferences: {
    nav: string; // enlace "Preferencias" en el desplegable de usuario
    title: string;
    intro: string;
    tabs: { reminders: string; security: string };
  };

  goals: {
    nav: string;
    title: string;
    intro: string;
    addButton: string;
    emptyState: string;
    type: Record<'financial_freedom' | 'passive_income' | 'net_worth' | 'savings' | 'debt_reduction' | 'custom', string>;
    metric: Record<'net_worth' | 'total_debt' | 'manual', string>;
    direction: Record<'increase' | 'decrease', string>;
    form: {
      titleLabel: string;
      typeLabel: string;
      metricLabel: string;
      directionLabel: string;
      targetLabel: string;
      targetDateLabel: string;
      manualCurrentLabel: string;
      monthlyContributionLabel: string;
      monthlyGrowthLabel: string;
      notesLabel: string;
      save: string;
    };
    progressLabel: string;
    projectionLabel: string;
    projectionUnknown: string;
    archiveButton: string;
    archiveConfirm: string;
    deletePermanentlyButton: string;
    deletePermanentlyDetails: string;
  };

  documents: {
    nav: string;
    title: string;
    intro: string;
    uploadButton: string;
    emptyState: string;
    category: Record<'poliza' | 'contrato' | 'hipoteca' | 'factura' | 'recibo' | 'escritura' | 'foto' | 'video' | 'otro', string>;
    form: {
      fileLabel: string;
      filenameLabel: string;
      categoryLabel: string;
      folderLabel: string;
      assetLabel: string;
      assetNone: string;
      save: string;
    };
    downloadButton: string;
    deleteButton: string;
    deleteConfirm: string;
    errorUnsupportedType: string;
    errorTooLarge: string;
  };

  onboarding: {
    title: string;
    intro: string;
    stepAsset: string;
    stepLiability: string;
    stepGoal: string;
    stepCalendar: string;
    skipButton: string;
    finishButton: string;
  };

  importExport: {
    title: string;
    intro: string;
    exportJsonButton: string;
    exportCsvButton: string;
    importLabel: string;
    importButton: string;
    importResult: string;
    importErrorsLabel: string;
  };

  ai: {
    nav: string;
    title: string;
    intro: string;
    disabledNotice: string;
    inputPlaceholder: string;
    sendButton: string;
    thinking: string;
    confirmButton: string;
    rejectButton: string;
    confirmedNotice: string;
    rejectedNotice: string;
    errorProviderFailure: string;
    extraction: {
      extractButton: string;
      extractingLabel: string;
      lowConfidenceNotice: string;
      fieldsTitle: string;
      evidenceTitle: string;
      confirmButton: string;
      rejectButton: string;
      confirmedNotice: string;
      rejectedNotice: string;
      alreadyReviewed: string;
      errorProviderFailure: string;
    };
  };

  collaborators: {
    nav: string;
    title: string;
    intro: string;
    noneAvailable: string;
    requestButton: string;
    categoryLabels: {
      seguros: string;
      financiacion: string;
      inversion: string;
      juridico: string;
      fiscal: string;
      mantenimiento: string;
      inmobiliario: string;
      alquiler: string;
    };
    form: {
      title: string;
      purposeLabel: string;
      purposePlaceholder: string;
      shareFieldsLabel: string;
      shareFieldName: string;
      shareFieldType: string;
      shareFieldValueCents: string;
      shareFieldOwnershipPermille: string;
      shareFieldNotes: string;
      shareFieldCategory: string;
      submitButton: string;
      cancelButton: string;
    };
    requestSentNotice: string;
    myRequestsTitle: string;
    noRequestsYet: string;
    statusLabels: {
      solicitado: string;
      contactado: string;
      oferta: string;
      contratado: string;
      rechazado: string;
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
