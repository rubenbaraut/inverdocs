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
    menuLabel: 'Ouvrir le menu',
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
    sectorsOtherTitle: 'Un cas différent ?',
    sectorsOtherBody: 'Écrivez-nous directement — on vous dira si ça correspond.',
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
      valueProp:
        "InverDocs n'est pas un endroit où stocker des documents : c'est ce qui vous évite de les réclamer par e-mail et WhatsApp.",
      useCases: [
        "Location : demandez pièce d'identité, bulletins de salaire et contrat de travail au candidat avec un seul lien.",
        "Vente : réclamez l'acte, le certificat d'habitabilité et le diagnostic énergétique sans relancer le propriétaire par e-mail.",
        'Renouvellement de bail : redemandez uniquement les documents expirés, sans refaire tout le dossier.',
      ],
      docExamples: [
        "Pièce d'identité du candidat",
        '3 derniers bulletins de salaire',
        'Contrat de travail en cours',
        'Justificatif de domiciliation bancaire',
      ],
      howItWorks: [
        { title: 'Choisissez le modèle', body: 'Sélectionnez location ou vente et la liste de documents se génère toute seule.' },
        { title: 'Envoyez le lien', body: 'Le client dépose les documents via un lien unique, sans compte ni mot de passe.' },
        { title: 'Suivez le dossier', body: 'Vous voyez instantanément ce qui est arrivé et ce qui manque encore.' },
      ],
      comparisonTraditional: [
        'Demander les documents un par un par e-mail ou WhatsApp',
        'Perdre le fil de qui a envoyé quoi',
        'Appeler pour rappeler les documents en attente',
        'Refaire tout le dossier si un fichier se perd',
      ],
      comparisonInverdocs: [
        'Un seul lien avec toute la liste de documents',
        'Statut de chaque document visible en temps réel',
        'Rappels sans avoir à téléphoner',
        'Dossier toujours accessible, jamais à refaire',
      ],
      benefits: [
        'Moins de temps administratif par opération',
        'Candidats et propriétaires qui savent exactement ce qui manque',
        'Historique du dossier toujours à portée de main',
        'Moins de documents perdus entre les échanges',
      ],
      pricingNote:
        "Nous sommes encore en accès anticipé : les tarifs définitifs seront confirmés avant le lancement. Inscrivez-vous pour garantir les conditions initiales.",
      faqs: [
        {
          q: 'Mes clients doivent-ils créer un compte ?',
          a: 'Non. Ils reçoivent un lien et déposent les documents directement, sans inscription.',
        },
        {
          q: 'Puis-je utiliser ma propre liste de documents ?',
          a: 'Oui, vous pouvez personnaliser la liste pour chaque dossier, avec la quantité nécessaire pour chaque document.',
        },
        {
          q: 'Que deviennent les documents une fois reçus ?',
          a: "Ils sont consultables depuis le dossier ; cette démo n'inclut pas encore de stockage à long terme ni d'intégrations avec votre CRM.",
        },
        {
          q: 'Quand sera-ce disponible pour tout le monde ?',
          a: "Vous pouvez déjà l'essayer avec des données fictives depuis cette page ; l'accès anticipé vous donne la priorité à l'ouverture du produit complet.",
        },
      ],
      finalCta: 'Essayez-le maintenant avec un dossier de location fictif',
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
      valueProp:
        "InverDocs n'est pas un gestionnaire de documents : c'est ce qui vous évite de courir après bulletins de salaire, relevés et impôts pour boucler le dossier.",
      useCases: [
        'Prêt pour salarié : demandez bulletins de salaire, contrat et attestation d\'emploi en un seul envoi.',
        'Prêt pour indépendant : réclamez les déclarations fiscales trimestrielles et annuelles sans passer client par client.',
        'Co-emprunteurs : chaque emprunteur reçoit son propre lien et dépose uniquement ses documents.',
      ],
      docExamples: [
        '3 derniers bulletins de salaire',
        'Déclaration de revenus',
        "Attestation d'emploi",
        'Relevés bancaires des 3 derniers mois',
      ],
      howItWorks: [
        { title: 'Choisissez le modèle de prêt', body: 'La liste des documents nécessaires se génère automatiquement.' },
        { title: 'Envoyez le lien au client', body: 'Chaque emprunteur dépose ses documents sans compte ni mot de passe.' },
        { title: 'Suivez le dossier', body: 'Vous savez instantanément quels documents manquent pour boucler le dossier.' },
      ],
      comparisonTraditional: [
        'Courir après bulletins de salaire et relevés par e-mail ou téléphone',
        'Répéter la demande quand un document expire',
        "Ne pas savoir si le client a tout envoyé",
        'Dossiers incomplets qui retardent la banque',
      ],
      comparisonInverdocs: [
        'Liste de documents claire dès le premier jour',
        'Statut de chaque document, emprunteur par emprunteur',
        'Rappels automatiques sans téléphoner',
        "Dossier complet avant de l'envoyer à la banque",
      ],
      benefits: [
        "Moins de temps à chercher des documents avant d'envoyer le dossier",
        'Clients qui savent exactement ce qui manque',
        "Moins d'allers-retours par e-mail",
        'Dossiers bouclés plus vite',
      ],
      pricingNote: "Les tarifs restent à confirmer pendant l'accès anticipé. Inscrivez-vous pour garantir les conditions initiales.",
      faqs: [
        {
          q: 'Puis-je gérer plusieurs emprunteurs sur le même dossier ?',
          a: 'Oui, chaque emprunteur peut recevoir son propre lien pour déposer uniquement les documents qui le concernent.',
        },
        {
          q: 'Les documents sont-ils validés automatiquement ?',
          a: "Cette démo affiche le statut reçu ou en attente de chaque document ; la validation du contenu ne fait pas partie de la démo actuelle.",
        },
        {
          q: "Est-ce connecté à la banque ou à l'organisme ?",
          a: "Non, il n'y a actuellement aucune intégration bancaire active ; c'est une démonstration du flux de collecte de documents.",
        },
        {
          q: 'Quand pourrai-je l\'utiliser avec de vrais clients ?',
          a: "Nous sommes encore en phase de validation du produit. Essayez-le avec des données fictives et inscrivez-vous à l'accès anticipé pour être parmi les premiers.",
        },
      ],
      finalCta: 'Essayez-le maintenant avec un dossier de prêt fictif',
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
      valueProp:
        "InverDocs n'est pas une archive de copropriétés : c'est ce qui vous évite de relancer chaque propriétaire par e-mail pour obtenir ce qui manque.",
      useCases: [
        "Nouvelle copropriété : demandez l'acte, la taxe foncière et les coordonnées de chaque propriétaire avec un seul lien.",
        "Renouvellement d'assurance : réclamez polices et attestations à jour sans appeler copropriété par copropriété.",
        'Changement de fournisseur : recueillez devis et documents du nouveau fournisseur dans un seul dossier.',
      ],
      docExamples: [
        'Acte de propriété',
        'Dernière taxe foncière',
        'Attestation de domicile',
        "Police d'assurance de la copropriété",
      ],
      howItWorks: [
        { title: 'Choisissez le modèle comptable', body: 'La liste des documents nécessaires se génère automatiquement.' },
        { title: 'Envoyez le lien à chaque propriétaire', body: 'Chaque propriétaire dépose ses documents sans compte ni mot de passe.' },
        { title: 'Suivez toutes les copropriétés', body: "Vous voyez d'un coup d'œil quels propriétaires n'ont encore rien envoyé." },
      ],
      comparisonTraditional: [
        'Appeler ou écrire copropriété par copropriété pour demander des documents',
        'Papiers et e-mails répartis entre plusieurs personnes',
        "Ne pas savoir qui a envoyé l'assurance renouvelée",
        'Répéter la même demande chaque année',
      ],
      comparisonInverdocs: [
        'Un lien par propriétaire, sans appels',
        'Documents de chaque copropriété centralisés',
        "Statut de chaque propriétaire visible d'un coup d'œil",
        'Même modèle réutilisable année après année',
      ],
      benefits: [
        'Moins d\'appels pour demander des papiers',
        'Propriétaires qui savent exactement quoi envoyer',
        'Documents de chaque copropriété toujours localisables',
        'Moins de temps perdu entre les différentes copropriétés',
      ],
      pricingNote:
        "Nous sommes encore en accès anticipé : les tarifs définitifs seront confirmés avant le lancement. Inscrivez-vous pour garantir les conditions initiales.",
      faqs: [
        {
          q: 'Puis-je gérer plusieurs copropriétés à la fois ?',
          a: 'Oui, chaque copropriété est un dossier indépendant avec son propre lien par propriétaire.',
        },
        {
          q: 'Les propriétaires doivent-ils créer un compte ?',
          a: 'Non. Ils reçoivent un lien et déposent les documents directement, sans inscription.',
        },
        {
          q: 'Puis-je réutiliser la même liste de documents ?',
          a: "Oui, vous pouvez la personnaliser une fois et l'utiliser comme modèle pour les prochaines copropriétés.",
        },
        {
          q: 'Quand sera-ce disponible pour tout le monde ?',
          a: "Vous pouvez déjà l'essayer avec des données fictives depuis cette page ; l'accès anticipé vous donne la priorité à l'ouverture du produit complet.",
        },
      ],
      finalCta: 'Essayez-le maintenant avec un dossier de copropriété fictif',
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
      valueProp:
        "InverDocs n'est pas un gestionnaire de documents : c'est ce qui vous évite de courir après factures et documents professionnels client par client.",
      useCases: [
        'Clôture trimestrielle : demandez factures et documents fiscaux à chaque client avec un seul lien.',
        'Paie du mois : réclamez les justificatifs manquants sans appeler un par un.',
        'Nouveau client : rassemblez tous les documents initiaux dans un seul dossier.',
      ],
      docExamples: [
        "Pièce d'identité",
        'Dernières factures émises et reçues',
        'Dernière taxe foncière',
        'Attestation de domicile',
      ],
      howItWorks: [
        { title: 'Choisissez le modèle comptable', body: 'La liste des documents nécessaires se génère automatiquement.' },
        { title: 'Envoyez le lien au client', body: 'Chaque client dépose ses documents sans compte ni mot de passe.' },
        { title: 'Suivez tous les clients', body: "Vous voyez d'un coup d'œil qui n'a encore rien envoyé avant la clôture." },
      ],
      comparisonTraditional: [
        'Courir après les factures par e-mail client par client',
        'Clôtures retardées par des documents en attente',
        'Ne pas savoir qui a envoyé les documents du mois',
        'Répéter la même demande à chaque clôture',
      ],
      comparisonInverdocs: [
        'Un lien par client, sans relance',
        'Documents de chaque client centralisés',
        'Statut de chaque client visible avant la clôture',
        'Même modèle réutilisable chaque mois',
      ],
      benefits: [
        'Moins de temps à courir après les documents à chaque clôture',
        'Clients qui savent exactement quoi envoyer',
        'Documents de chaque client toujours localisables',
        'Clôtures plus ponctuelles',
      ],
      pricingNote:
        "Nous sommes encore en accès anticipé : les tarifs définitifs seront confirmés avant le lancement. Inscrivez-vous pour garantir les conditions initiales.",
      faqs: [
        { q: 'Puis-je gérer beaucoup de clients à la fois ?', a: 'Oui, chaque client a son propre dossier et son propre lien.' },
        {
          q: 'Mes clients doivent-ils créer un compte ?',
          a: 'Non. Ils reçoivent un lien et déposent les documents directement, sans inscription.',
        },
        { q: 'Puis-je utiliser la même liste à chaque clôture ?', a: 'Oui, vous pouvez la personnaliser une fois et la réutiliser comme modèle.' },
        {
          q: 'Quand sera-ce disponible pour tout le monde ?',
          a: "Vous pouvez déjà l'essayer avec des données fictives depuis cette page ; l'accès anticipé vous donne la priorité à l'ouverture du produit complet.",
        },
      ],
      finalCta: 'Essayez-le maintenant avec un dossier comptable fictif',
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
      valueProp:
        "InverDocs n'est pas un endroit où stocker des documents : c'est ce qui vous évite de répéter la même conversation avec chaque candidat.",
      useCases: [
        'Vous publiez une annonce : envoyez le même lien à tous ceux qui postulent le premier jour.',
        "Vous comparez les candidats : voyez d'un coup d'œil qui a déjà envoyé tous ses documents.",
        'Vous choisissez le locataire : partagez le dossier uniquement avec la personne retenue.',
      ],
      docExamples: ['Pièce d\'identité du candidat', 'Justificatif de revenus', "Attestation d'emploi", 'Caution bancaire ou garant'],
      howItWorks: [
        { title: 'Choisissez le modèle de location', body: 'La liste des documents nécessaires se génère automatiquement.' },
        { title: 'Partagez le même lien', body: 'Chaque candidat l\'ouvre et dépose ses propres documents séparément.' },
        { title: 'Comparez qui a un dossier complet', body: 'Vous voyez instantanément qui a tout envoyé et qui non.' },
      ],
      comparisonTraditional: [
        'Répéter la même explication à chaque personne qui écrit',
        'Documents de différents candidats mélangés dans la même conversation',
        'Ne pas savoir qui a tout envoyé et qui non',
        'Décider sans avoir toutes les informations sous la main',
      ],
      comparisonInverdocs: [
        'Un seul lien pour tous les candidats',
        'Documents de chaque candidat séparés automatiquement',
        "Statut de chaque candidat visible d'un coup d'œil",
        'Décision plus facile avec toutes les informations réunies',
      ],
      benefits: [
        'Moins de messages répétés à chaque annonce',
        'Candidats qui savent exactement quoi envoyer',
        'Comparaison plus simple entre candidats',
        'Moins de temps pour conclure la location',
      ],
      pricingNote:
        "Nous sommes encore en accès anticipé : les tarifs définitifs seront confirmés avant le lancement. Inscrivez-vous pour garantir les conditions initiales.",
      faqs: [
        {
          q: 'Puis-je partager le même lien avec plusieurs candidats ?',
          a: "Oui, chaque personne qui l'ouvre dépose ses propres documents séparément.",
        },
        {
          q: 'Les candidats doivent-ils créer un compte ?',
          a: 'Non. Ils ouvrent le lien et déposent les documents directement, sans inscription.',
        },
        {
          q: 'Que se passe-t-il si je reçois beaucoup de candidats ?',
          a: 'Vous pouvez voir le statut de chacun depuis le même dossier, sans ouvrir de conversations séparées.',
        },
        {
          q: 'Quand sera-ce disponible pour tout le monde ?',
          a: "Vous pouvez déjà l'essayer avec des données fictives depuis cette page ; l'accès anticipé vous donne la priorité à l'ouverture du produit complet.",
        },
      ],
      finalCta: 'Essayez-le maintenant avec un dossier de location fictif',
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
      "Le formulaire d'accès anticipé enregistre déjà vos données et vous envoie un e-mail de vérification réel, avec des liens à usage unique qui expirent au bout de 24 heures.",
      'En-têtes de sécurité de base (politique de contenu, HSTS) sur tout le site.',
      "Notre panneau d'administration interne est déjà protégé par une authentification forte (Cloudflare Access) et des jetons vérifiés à chaque requête.",
      "Pas de comptes utilisateurs publics ni de mots de passe à ce stade.",
    ],
    plannedTitle: 'Prévu pour le futur produit (pas encore implémenté)',
    plannedItems: [
      'Vos documents seraient enregistrés sur votre propre Drive, OneDrive ou Dropbox — pas sur nos serveurs.',
      "Protection anti-robots (Turnstile) en mode production — aujourd'hui configurée uniquement en mode test.",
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

  playground: {
    fictitiousBadge: 'Document fictif — sans valeur',
    create: {
      title: 'Créer un dossier de test',
      intro:
        "Ce dossier est réel dans notre base de test, mais aucun document ne l'est : tout est fictif. Vous obtiendrez deux liens : un pour vous et un pour le client.",
      templateLabel: 'Type de dossier',
      titleLabel: 'Nom du dossier',
      titlePlaceholder: "Ex. Appartement à l'Eixample, 3e étage",
      submitButton: 'Créer le dossier',
      submitting: 'Création...',
      disclaimer: "Aucune donnée réelle ni document réel n'est demandé. Aucune inscription n'est nécessaire.",
      errorGeneric: "Le dossier n'a pas pu être créé. Réessayez.",
      previewLabel: 'Documents qui seront demandés au client :',
      customizeButton: 'Personnaliser les documents',
      useTemplateButton: 'Revenir au modèle',
      customDocLabelPlaceholder: 'Ex. Dernier bulletin de salaire',
      customQuantityLabel: 'Quantité',
      addDocumentButton: 'Ajouter un document',
      removeDocumentLabel: 'Supprimer',
      customEmptyError: 'Ajoutez au moins un document.',
    },
    templates: {
      rental: {
        label: 'Location',
        defaultTitle: "Location — Appartement à l'Eixample",
        documents: ["Carte d'identité ou passeport du locataire", 'Justificatif de revenus', "Attestation d'emploi", 'Garantie bancaire ou garant'],
      },
      sale: {
        label: 'Vente',
        defaultTitle: 'Vente — Appartement au centre-ville',
        documents: ["Carte d'identité ou passeport du vendeur", 'Extrait du registre foncier', 'Diagnostic de performance énergétique', 'Dernière taxe foncière'],
      },
      mortgage: {
        label: 'Courtage hypothécaire',
        defaultTitle: 'Prêt hypothécaire — Nouveau client',
        documents: ["Carte d'identité ou passeport", '3 derniers bulletins de salaire', "Attestation d'emploi", 'Relevé bancaire des 3 derniers mois'],
      },
      management: {
        label: 'Gestion immobilière',
        defaultTitle: 'Gestion — Nouveau dossier',
        documents: ["Carte d'identité ou passeport", 'Titre de propriété', 'Dernière taxe foncière', 'Justificatif de domicile'],
      },
    },
    created: {
      title: 'Dossier créé',
      intro: 'Enregistrez ces deux liens : ils ne pourront plus être affichés.',
      ownerLinkLabel: 'Votre lien (panneau de gestion)',
      clientLinkLabel: 'Lien pour le client',
      copyButton: 'Copier',
      copiedLabel: 'Copié',
      openOwnerButton: 'Ouvrir le panneau',
    },
    manage: {
      title: 'Panneau de gestion',
      clientLinkLabel: 'Lien pour le client',
      refreshButton: 'Actualiser',
      deleteButton: 'Supprimer le dossier',
      deleteConfirm: 'Supprimer ce dossier de test ? Action irréversible.',
      statusPending: 'En attente',
      statusReceived: 'Reçu',
      statusApproved: 'Approuvé',
      statusRejected: 'Refusé',
      approveButton: 'Approuver',
      rejectButton: 'Refuser',
      rejectionReasonLabel: 'Motif du refus',
      rejectionReasonPlaceholder: 'Ex. Document illisible',
      noDocumentsYet: "Le client n'a encore joint aucun document.",
      errorNotFound: "Ce dossier n'existe pas ou le lien est incorrect.",
      errorExpired: 'Ce dossier de test a expiré.',
    },
    client: {
      title: 'Documents demandés',
      intro: 'Joignez chaque document fictif pour simuler son envoi. Aucun fichier réel n\'est téléversé.',
      attachButton: 'Joindre (fictif)',
      attaching: 'Envoi...',
      statusPending: 'En attente',
      statusReceived: 'Envoyé',
      statusApproved: 'Approuvé',
      statusRejected: 'Refusé — renvoyez-le',
      rejectionReasonPrefix: 'Motif : ',
      errorNotFound: "Ce lien n'existe pas ou est incorrect.",
      errorExpired: 'Ce lien a expiré.',
    },
  },

  legalDraftNotice:
    "Cette page est un brouillon : l'identité légale du responsable du traitement (nom ou raison sociale, numéro fiscal et adresse) reste à confirmer. Elle sera mise à jour avant le lancement réel.",

  legalNotice: {
    title: 'Mentions légales',
    updated: 'Dernière mise à jour : 4 décembre 2026',
    sections: [
      {
        heading: 'Identification du titulaire',
        body: "Titulaire en attente de confirmation (nom ou raison sociale, numéro fiscal et adresse). Tant que ces informations ne sont pas confirmées, ce site est en phase de prélancement et de validation, et ne doit pas être considéré comme un service commercial pleinement opérationnel. Vous pouvez nous contacter à hola@inverdocs.com.",
      },
      {
        heading: 'Objet',
        body: "Ce site (inverdocs.com) présente InverDocs, un projet en phase de validation commerciale. Il n'offre pas encore le produit complet décrit : il s'agit d'une page de présentation et d'un formulaire d'accès anticipé pour recueillir l'intérêt réel de professionnels des secteurs immobilier, du courtage hypothécaire, de la gestion de copropriétés, de la comptabilité et de la location privée.",
      },
      {
        heading: "Conditions d'utilisation",
        body: "L'utilisation de ce site implique l'acceptation de ces conditions. Vous vous engagez à en faire un usage licite, sans porter atteinte aux droits de tiers ni au fonctionnement du site. Il est interdit de saisir des données de tiers sans leur consentement, ou d'utiliser le formulaire d'accès anticipé à des fins autres que prévues.",
      },
      {
        heading: 'Propriété intellectuelle',
        body: "Les contenus de ce site (textes, design, marque et logo InverDocs) appartiennent à son créateur et ne peuvent être reproduits, distribués ni modifiés sans autorisation, sauf lorsque la loi le permet expressément.",
      },
      {
        heading: 'Responsabilité',
        body: "La démo interactive utilise des données et documents fictifs : aucun fichier réel n'est téléversé, enregistré ni envoyé. Les prix affichés sont provisoires, indicatifs et non contractuels tant que le produit est en phase de validation. La disponibilité continue du site et l'absence totale d'erreurs ne sont pas garanties.",
      },
      {
        heading: 'Droit applicable',
        body: "Ces conditions sont régies par le droit espagnol. Pour tout litige, les parties se soumettent aux tribunaux compétents selon la réglementation applicable.",
      },
    ],
  },

  privacyPolicy: {
    title: 'Politique de confidentialité',
    updated: 'Dernière mise à jour : 4 décembre 2026',
    sections: [
      {
        heading: 'Responsable du traitement',
        body: "Responsable en attente de confirmation (nom ou raison sociale, numéro fiscal et adresse). Tant que ces informations ne sont pas confirmées, vous pouvez adresser toute question relative à la confidentialité à hola@inverdocs.com.",
      },
      {
        heading: 'Quelles données nous traitons',
        body: "Lorsque vous vous inscrivez à l'accès anticipé, nous traitons : votre adresse e-mail, le secteur professionnel indiqué, votre langue, et éventuellement le forfait qui vous intéresse. Nous enregistrons aussi des données techniques d'attribution (source, campagne, page d'entrée) si vous arrivez via un lien avec des paramètres de suivi, ainsi que votre adresse IP de façon temporaire pour prévenir les abus du formulaire (limitation du nombre de requêtes et vérification anti-robots).",
      },
      {
        heading: 'Finalité et base juridique',
        body: "Nous traitons ces données pour gérer la liste d'accès anticipé, vous contacter au sujet du projet et, si vous l'indiquez expressément, vous considérer comme candidat à un entretien ou à un pilote. La base juridique est votre consentement explicite en cochant la case correspondante du formulaire.",
      },
      {
        heading: 'Conservation',
        body: "Nous conservons vos données tant qu'elles peuvent être utiles pour vous contacter au sujet de l'accès anticipé, ou jusqu'à ce que vous en demandiez la suppression. Vous pouvez à tout moment demander la suppression de vos données en écrivant à hola@inverdocs.com ; la demande est traitée manuellement depuis notre panneau interne.",
      },
      {
        heading: 'À qui nous partageons les données',
        body: "Nous ne vendons ni ne partageons vos données avec des tiers à des fins commerciales. Nous utilisons des prestataires techniques qui y ont accès en tant que sous-traitants, uniquement pour fournir le service : Cloudflare (hébergement, base de données et protection anti-robots Turnstile) et Resend (envoi des e-mails de vérification).",
      },
      {
        heading: 'Transferts internationaux',
        body: "Certains des prestataires ci-dessus peuvent traiter des données sur des serveurs situés hors de l'Espace économique européen, encadrés par les mécanismes de transfert international en vigueur (comme les clauses contractuelles types de la Commission européenne).",
      },
      {
        heading: 'Vos droits',
        body: "Vous pouvez exercer à tout moment vos droits d'accès, de rectification, d'effacement, d'opposition, de limitation et de portabilité en écrivant à hola@inverdocs.com. Vous avez également le droit d'introduire une réclamation auprès de l'Agence espagnole de protection des données (aepd.es) si vous estimez que vos données n'ont pas été traitées correctement.",
      },
      {
        heading: 'Sécurité',
        body: "Les liens de vérification d'e-mail sont à usage unique, expirent au bout de 24 heures et sont générés avec un algorithme cryptographiquement sûr. L'accès à notre panneau interne est protégé par une authentification à deux facteurs (Cloudflare Access) et n'est utilisé que par l'équipe du projet.",
      },
      {
        heading: 'Mineurs',
        body: "Ce site n'est pas destiné aux personnes de moins de 16 ans. Si vous avez moins de cet âge, merci de ne pas nous transmettre vos données.",
      },
      {
        heading: 'Modifications de cette politique',
        body: "Nous pouvons mettre à jour cette politique au fur et à mesure de l'avancement du projet ; la date de dernière mise à jour figure en haut de cette page.",
      },
    ],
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
