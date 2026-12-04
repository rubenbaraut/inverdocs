import type { Dictionary } from '../types';

export default {
  languageSwitchLabel: 'Langue',
  suggestionTemplate: 'Il semble que vous préfériez {lang}. Voir cette page en {lang} ?',
  suggestionAccept: 'Changer',
  suggestionDismiss: 'Non merci',

  nav: {
    solutions: 'Solutions',
    features: 'Fonctionnalités',
    pricing: 'Tarifs',
    demo: 'Démo',
    earlyAccess: 'Accès anticipé',
  },

  footerNav: {
    howItWorks: 'Comment ça marche',
    integrations: 'Intégrations',
    security: 'Sécurité',
    about: 'À propos',
    contact: 'Contact',
  },

  footer: {
    identity: "Conçu en Catalogne. Pensé pour les professionnels, où qu'ils soient.",
    prelaunchNotice: "InverDocs est en phase de pré-lancement — ce n'est pas encore un produit disponible.",
  },

  home: {
    heroEyebrow: 'Avant le lancement',
    tagline: 'Moins de paperasse. Plus de business.',
    heroSubtitle:
      "Un lien révocable pour que vos clients déposent leurs documents — vous arrêtez de les relancer par e-mail et WhatsApp.",
    ctaPrimary: 'Accès anticipé',
    ctaSecondary: 'Comment ça marche',
    problemTitle: "Le problème, ce n'est pas le client. C'est la façon de lui demander les documents.",
    problemBody:
      "E-mails éparpillés, messages WhatsApp perdus, dossiers qui ne correspondent jamais. Chaque dossier devient une chasse aux documents qui ne devrait pas être nécessaire.",
    stepsTitle: 'Comment ça marche',
    steps: [
      { title: 'Créez le dossier', body: 'Choisissez le modèle de votre secteur et les documents nécessaires.' },
      {
        title: 'Envoyez le lien',
        body: "Votre client reçoit un lien unique, sans avoir besoin de créer de compte.",
      },
      {
        title: "Suivez l'avancement",
        body: "Voyez ce qu'il manque, envoyez des rappels et soyez averti dès que le dossier est complet.",
      },
    ],
    demoTitle: 'Démo interactive',
    demoBody: 'Essayez le flux complet avec un dossier fictif, sans téléverser aucun fichier réel.',
    demoCta: 'Essayer la démo',
    sectorsTitle: 'Pensé pour votre secteur',
    sectorsBody:
      "Chaque secteur a ses propres documents, délais et casse-têtes. InverDocs s'adapte au vôtre, pas l'inverse.",
    sectorsCta: 'Voir tous les secteurs',
    benefitsTitle: 'Pourquoi InverDocs',
    benefits: [
      {
        title: "Un lien, pas dix e-mails",
        body: "Un seul lien révocable remplace la chaîne interminable d'e-mails et de messages.",
      },
      {
        title: 'Suivi automatique',
        body: "Voyez à tout moment ce qui manque et qui doit le compléter, sans avoir à le demander vous-même.",
      },
      {
        title: 'Votre propre stockage',
        body: 'Les documents sont enregistrés sur votre propre Drive, OneDrive ou Dropbox — pas sur nos serveurs.',
      },
      {
        title: 'Complète ce que vous utilisez déjà',
        body: "Ce n'est ni un nouveau CRM ni un nouvel ERP : ça fonctionne à côté de ce que vous avez déjà.",
      },
    ],
    integrationsTitle: 'Stockage et intégrations prévus',
    integrationsBody: 'Une connexion avec Google Drive, OneDrive et Dropbox est prévue.',
    integrationsNote: 'Avant le lancement — pas encore implémenté.',
    languagesTitle: 'Dans votre langue',
    languagesBody: 'Disponible en catalan, espagnol, anglais, français, allemand, italien et portugais.',
    pricingTeaserTitle: 'Tarifs indicatifs',
    pricingTeaserBody: 'Tarifs provisoires en EUR par mois + TVA, pendant que nous validons le produit avec vous.',
    pricingTeaserCta: 'Voir les tarifs',
    faqTitle: 'Questions fréquentes',
    faq: [
      {
        q: 'Est-ce déjà un produit disponible ?',
        a: "Non. Nous sommes en phase de validation avant le lancement ; l'accès anticipé vous permet d'être parmi les premiers à l'ouverture.",
      },
      {
        q: 'Où sont stockés mes documents ?',
        a: 'Prévu sur votre propre Drive, OneDrive ou Dropbox — pas encore implémenté.',
      },
      { q: "S'inscrire implique-t-il un engagement ?", a: "Non. L'accès anticipé n'a aucun coût ni engagement." },
    ],
    finalCtaTitle: 'Envie d’être parmi les premiers ?',
    finalCtaBody: 'Inscrivez-vous à l’accès anticipé — sans coût ni engagement.',
    finalCtaButton: 'Accès anticipé',
  },

  solutions: {
    title: 'Solutions par secteur',
    intro: 'Chaque métier a ses propres documents et délais. Choisissez votre secteur.',
  },

  sectors: {
    realEstate: {
      name: 'Agences immobilières',
      tagline: "Consacrez plus de temps à conclure des affaires, pas à courir après des documents.",
      intro:
        "La location et la vente impliquent une documentation éparpillée, et des candidats et propriétaires différents à chaque opération.",
      painPoints: [
        "Documentation éparpillée entre e-mail et WhatsApp",
        'Candidats et propriétaires aux exigences différentes',
        'Suivi manuel des dossiers ouverts',
      ],
      cta: 'Voir comment ça marche pour les agences immobilières',
    },
    mortgage: {
      name: 'Courtiers hypothécaires',
      tagline: 'Moins de documents en attente. Plus de prêts traités.',
      intro:
        'Les dossiers de prêt dépendent de documents professionnels, fiscaux et bancaires qui arrivent souvent incomplets.',
      painPoints: [
        'Dossiers incomplets qui bloquent le traitement',
        'Documentation professionnelle, fiscale et bancaire éparpillée',
        'Rappels manuels au client',
      ],
      cta: 'Voir comment ça marche pour les courtiers hypothécaires',
    },
    property: {
      name: 'Syndics de copropriété',
      tagline: "Gérez des copropriétés, pas des e-mails en attente.",
      intro: 'Chaque copropriété implique des titres de propriété, des fournisseurs et des assurances à tenir à jour.',
      painPoints: [
        'Titres de propriété et fournisseurs dispersés',
        'Assurances et documents à vérifier',
        'Communication répétitive avec chaque propriétaire',
      ],
      cta: 'Voir comment ça marche pour les syndics',
    },
    accounting: {
      name: 'Cabinets comptables',
      tagline: 'Vos clients, à jour. Vos documents, aussi.',
      intro:
        'Factures, clôtures et documents professionnels et fiscaux arrivent de chaque client à des moments différents.',
      painPoints: [
        'Factures et documents éparpillés par client',
        'Clôtures qui dépendent de documents en attente',
        'Documentation professionnelle et fiscale récurrente',
      ],
      cta: 'Voir comment ça marche pour les cabinets comptables',
    },
    landlord: {
      name: 'Propriétaires particuliers',
      tagline: 'Un seul message pour tous. Un lien pour chacun.',
      intro:
        'Quand vous publiez une annonce de location, des dizaines de personnes postulent le même jour. Créez un seul dossier et partagez un lien individuel avec chaque candidat, au lieu de répéter la même conversation encore et encore.',
      painPoints: [
        'Des dizaines de messages répétés à chaque annonce publiée',
        'Les documents de chaque candidat éparpillés entre e-mails et WhatsApp',
        'Difficile de comparer qui a un dossier complet avant de décider',
      ],
      cta: 'Voir comment ça marche pour les propriétaires particuliers',
    },
  },

  pricing: {
    title: 'Tarifs indicatifs',
    intro:
      "Tarifs provisoires en EUR par mois + TVA, pendant que nous validons le produit. Aucun paiement ni engagement en vous inscrivant à l'accès anticipé.",
    prelaunchNote: 'Avant le lancement — tarifs susceptibles de changer avant le lancement.',
    plans: [
      {
        id: 'starter',
        name: 'Starter',
        price: '29€/mois',
        features: ['1 utilisateur', '10 dossiers actifs', 'Modèles, liens et suivi'],
        cta: 'Choisir Starter',
      },
      {
        id: 'professional',
        name: 'Professional',
        price: '49€/mois',
        features: ['3 utilisateurs', '50 dossiers actifs', 'Rappels et personnalisation'],
        cta: 'Choisir Professional',
        highlighted: true,
      },
      {
        id: 'business',
        name: 'Business',
        price: '99€/mois',
        features: ['10 utilisateurs', '200 dossiers actifs', 'Équipes et permissions avancées'],
        cta: 'Choisir Business',
      },
    ],
  },

  earlyAccess: {
    title: 'Accès anticipé',
    intro: "Inscrivez-vous pour être parmi les premiers à essayer InverDocs. Sans coût ni engagement.",
    emailLabel: 'E-mail professionnel',
    sectorLabel: 'Secteur',
    sectorOptions: {
      realEstate: 'Agences immobilières',
      mortgage: 'Courtiers hypothécaires',
      property: 'Syndics de copropriété',
      accounting: 'Cabinets comptables',
      landlord: 'Propriétaire particulier',
      other: 'Autre',
    },
    planLabel: "Offre qui vous intéresse (facultatif)",
    planOptions: {
      unknown: 'Je ne sais pas encore',
      starter: 'Starter',
      professional: 'Professional',
      business: 'Business',
    },
    consentText:
      "En envoyant, vous acceptez que nous vous contactions au sujet d'InverDocs. Nous ne partagerons pas votre e-mail avec des tiers.",
    submitLabel: 'Envoyer',
    successTitle: 'Merci !',
    successBody: "Nous avons enregistré votre intérêt. Nous vous contacterons à l'ouverture de l'accès anticipé.",
    verificationNote: "Nous vous enverrons un e-mail pour confirmer votre adresse. Nous ne partagerons pas votre e-mail avec des tiers.",
    errorGeneric: "Nous n'avons pas pu envoyer le formulaire. Réessayez dans quelques minutes.",
  },

  features: {
    title: 'Fonctionnalités',
    intro: 'Ce qui rend InverDocs utile dès le premier dossier.',
    items: [
      {
        title: 'Modèles par secteur',
        body: 'Choisissez le modèle de votre secteur et démarrez avec les documents dont vous savez déjà avoir besoin.',
      },
      {
        title: 'Un lien unique révocable',
        body: 'Un lien par dossier, sans compte pour le client, que vous pouvez révoquer à tout moment.',
      },
      {
        title: 'Suivi en temps réel',
        body: "Voyez l'état de chaque dossier et ce qui manque, sans avoir à le demander.",
      },
      {
        title: 'Rappels automatiques',
        body: "Disponible dans les offres Professional et Business : des rappels pour que le client n'oublie pas.",
      },
      {
        title: 'Équipes et permissions',
        body: 'Disponible dans l’offre Business : plusieurs utilisateurs avec des permissions différenciées.',
      },
    ],
  },

  security: {
    title: 'Sécurité',
    intro: "Nous séparons clairement ce qui est déjà réel aujourd'hui (ce site) de ce qui est prévu pour le futur produit.",
    currentTitle: "Sur ce site, aujourd'hui",
    currentItems: [
      'Connexion chiffrée (HTTPS) fournie par Cloudflare.',
      "Cette page n'a pas de backend : le formulaire d'accès anticipé n'enregistre ni n'envoie encore aucune donnée.",
      "Il n'y a ni comptes utilisateurs, ni mots de passe, ni documents réels à ce stade.",
    ],
    plannedTitle: 'Prévu pour le futur produit (pas encore implémenté)',
    plannedItems: [
      'Vos documents seraient enregistrés sur votre propre Drive, OneDrive ou Dropbox — pas sur nos serveurs.',
      'Accès administrateur protégé par une authentification forte (Cloudflare Access) et des jetons vérifiés à chaque requête.',
      'Protection anti-bot (Turnstile) sur les formulaires publics.',
      'Minimisation des données, journaux sans information sensible, et politique de conservation et de suppression configurable.',
    ],
    disclaimer: "Nous ne revendiquons aucune certification ni audit externe — aucun n'a encore été réalisé.",
  },

  about: {
    title: "À propos d'InverDocs",
    body: "InverDocs est né en Catalogne pour résoudre un problème très concret : la collecte de documents auprès des clients prend trop de temps aux professionnels de secteurs comme l'immobilier, le courtage hypothécaire, la gestion de copropriétés et la comptabilité. Nous sommes en phase de validation : avant de construire le produit complet, nous voulons confirmer avec vous que cela en vaut la peine. Nous ne sommes pas encore une grande équipe, ni n'avons d'historique — c'est, délibérément, le point de départ.",
  },

  howItWorks: {
    title: 'Comment ça marche',
    intro: "Trois étapes, sans que votre client ait besoin d'un compte.",
  },

  integrationsPage: {
    title: 'Stockage et intégrations',
    intro: 'Les documents sont enregistrés dans votre propre espace, pas dans le nôtre.',
  },

  contact: {
    title: 'Contact',
    intro: 'Écrivez-nous directement ; nous sommes une petite entreprise en phase de validation, donc nous répondons nous-mêmes.',
    emailLabel: 'E-mail',
    note: 'Nous n’avons pas encore une grande équipe de support ni un délai de réponse garanti — nous vous répondrons dès que possible.',
  },

  demo: {
    title: 'Démo interactive',
    intro: "Essayez le flux complet avec un dossier fictif. Aucun fichier réel n'est téléversé et aucune donnée réelle n'est demandée.",
    caseLabel: 'Dossier fictif',
    caseName: "Location — Appartement à l'Eixample, 3e étage",
    createLinkButton: 'Créer le lien fictif',
    linkLabel: 'Lien fictif pour le locataire',
    linkValue: 'inverdocs.com/d/demo-7f3a2b',
    docsTitle: 'Documents demandés (fictifs)',
    docs: [
      { id: 'id', label: "Carte d'identité ou passeport" },
      { id: 'payslips', label: '3 derniers bulletins de salaire' },
      { id: 'contract', label: 'Contrat de travail' },
      { id: 'guarantee', label: 'Garantie bancaire ou garant' },
    ],
    statusPending: 'En attente',
    statusReceived: 'Reçu',
    sendButton: 'Envoyer le lien (simulé)',
    progressTitle: 'Progression du dossier',
    markReceivedHint: 'Cliquez sur un document pour simuler sa réception.',
    reminderButton: 'Envoyer un rappel (simulé)',
    reminderSent: "Rappel simulé envoyé — aucun e-mail réel n'a été envoyé.",
    reviewTitle: 'Révision',
    reviewComplete: 'Tous les documents fictifs sont marqués comme reçus. Vous pouvez marquer le dossier comme révisé.',
    reviewPending: 'Il manque encore des documents.',
    resetButton: 'Réinitialiser la démo',
    disclaimer:
      "Cette démo est entièrement locale : aucun fichier n'est téléversé, aucune donnée n'est enregistrée ni envoyée, et elle ne représente aucun client ni dossier réel.",
  },

  notFound: {
    title: 'Page introuvable',
    body: "Cette page n'existe pas ou a été déplacée.",
    cta: "Retour à l'accueil",
  },

  verify: {
    title: 'Confirmez votre e-mail',
    intro: "Pour terminer votre inscription à l'accès anticipé, confirmez que cet e-mail est bien le vôtre.",
    confirmButton: "Confirmer l'e-mail",
    successTitle: 'E-mail confirmé',
    successBody: 'Merci, votre e-mail est maintenant vérifié.',
    errorTitle: 'Lien invalide ou expiré',
    errorBody: "Ce lien n'est plus valide. Vous pouvez en demander un nouveau avec votre e-mail.",
    resendLabel: 'Votre e-mail',
    resendButton: 'Renvoyer le lien de confirmation',
    resendSent: "Si l'e-mail existe dans notre système, nous vous avons envoyé un nouveau lien.",
  },
} satisfies Dictionary;
