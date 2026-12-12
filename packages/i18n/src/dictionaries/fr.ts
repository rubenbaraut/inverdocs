import type { Dictionary } from '../types';

export default {
  languageSwitchLabel: 'Langue',
  suggestionTemplate: 'Il semble que vous préfériez {lang}. Voir cette page en {lang} ?',
  suggestionAccept: 'Changer',
  suggestionDismiss: 'Non merci',

  nav: {
    patrimonio: 'Patrimoine',
    calendario: 'Calendrier',
    inmobiliario: 'Immobilier',
    demo: 'Démo',
    earlyAccess: 'Accès privé',
    menuLabel: 'Ouvrir le menu',
  },

  footerNav: {
    libertadFinanciera: 'Liberté financière',
    documentos: 'Documents',
    automatizacion: 'Automatisation',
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
    tagline: 'Votre patrimoine, pas cent onglets.',
    heroSubtitle:
      "Biens, comptes, placements et échéances au même endroit — avec un calendrier qui vous alerte avant que vous ne manquiez quelque chose, pas juste un chiffre figé.",
    ctaPrimary: 'Accès privé',
    ctaSecondary: 'Comment ça marche',
    problemTitle: "Votre patrimoine vit éparpillé en dix endroits. Et les échéances, nulle part.",
    problemBody:
      "Le logement, le compte bancaire, les placements, l'assurance à renouveler : chacun dans son coin, sans que personne ne les regarde ensemble. Le résultat n'est pas que du désordre — c'est ne pas savoir, avec certitude, où vous en êtes ni ce qui s'approche.",
    stepsTitle: 'Comment ça marche',
    steps: [
      { title: 'Ajoutez ce que vous avez', body: 'Comptes, biens immobiliers, placements et dettes — à la main ou importés depuis où vous les suivez déjà.' },
      { title: "Voyez l'ensemble", body: 'Votre patrimoine net, à jour, avec son évolution dans le temps.' },
      {
        title: 'Rien ne vous échappe',
        body: "Le calendrier vous alerte des échéances, renouvellements et délais avant qu'ils n'arrivent.",
      },
    ],
    demoTitle: 'Démo interactive',
    demoBody: 'Voyez à quoi ça ressemble avec des données fictives, sans vous inscrire ni rien saisir de réel.',
    demoCta: 'Essayer la démo',
    topicsTitle: 'Ce que vous trouverez',
    topicsBody:
      "Patrimoine, calendrier, immobilier et documents : chaque élément séparément, et tous ensemble quand vous en avez besoin.",
    topicsOtherTitle: 'Un cas différent ?',
    topicsOtherBody: 'Écrivez-nous directement — on vous dira si ça correspond.',
    benefitsTitle: 'Pourquoi InverDocs',
    benefits: [
      {
        title: "Un seul endroit, pas dix",
        body: "Tout votre patrimoine dans une seule vue, au lieu de passer d'une appli à l'autre.",
      },
      {
        title: 'Un calendrier, pas juste un chiffre',
        body: "Ce qui le distingue d'un simple calculateur de patrimoine : des alertes d'échéances, pas juste un chiffre figé.",
      },
      {
        title: 'Vos données, sous votre contrôle',
        body: "Vous décidez de ce qui y entre et de qui le voit — sans le partager avec personne d'autre.",
      },
      {
        title: 'Gratuit pour un usage personnel',
        body: "Conçu pour vous, pas pour vous vendre un abonnement supérieur.",
      },
    ],
    automationTitle: 'Automatisation prévue',
    automationBody: "Importation depuis vos banques et courtiers, et rappels automatiques d'échéances — pas encore implémenté.",
    automationCta: 'Voir ce qui est prévu',
    languagesTitle: 'Dans votre langue',
    languagesBody: 'Disponible en catalan, espagnol, anglais, français, allemand, italien et portugais.',
    faqTitle: 'Questions fréquentes',
    faq: [
      {
        q: 'Est-ce déjà un produit disponible ?',
        a: "Non. Nous sommes en phase de validation avant le lancement ; l'accès privé vous permet d'être parmi les premiers à l'ouverture.",
      },
      {
        q: 'Est-ce que ça coûte quelque chose ?',
        a: "C'est gratuit pour un usage personnel. Aucun abonnement payant n'est prévu pour ce produit.",
      },
      { q: "S'inscrire implique-t-il un engagement ?", a: "Non. L'accès privé n'a aucun coût ni engagement." },
    ],
    finalCtaTitle: 'Envie d’être parmi les premiers ?',
    finalCtaBody: 'Inscrivez-vous à l’accès privé — sans coût ni engagement.',
    finalCtaButton: 'Accès privé',
  },

  topics: {
    patrimonio: {
      name: 'Patrimoine',
      tagline: 'Tout ce que vous avez, en un seul chiffre vrai.',
      intro:
        "Le patrimoine net est la somme de ce que vous avez moins ce que vous devez — comptes, biens immobiliers, placements et dettes ensemble, pas chacun de son côté.",
      painPoints: [
        "Votre logement est dans un carnet, vos placements dans une autre appli, et le solde de votre compte dans votre tête",
        "Vous ne savez pas si vous allez mieux ou moins bien qu'il y a six mois, vous le sentez juste",
        "Le calculer à la main chaque fois fait que vous ne le faites jamais",
      ],
      useCases: [
        'Vous ajoutez votre logement, vos comptes et vos placements : vous voyez votre patrimoine net instantanément.',
        "Vous revenez un mois plus tard : vous voyez s'il a augmenté ou baissé, et pourquoi.",
        'Vous comparez actifs et dettes séparément pour savoir où vous allez.',
      ],
      howItWorks: [
        { title: 'Ajoutez vos actifs', body: 'Comptes, biens immobiliers, placements et autres biens, un par un.' },
        { title: 'Ajoutez vos dettes', body: 'Crédit immobilier, prêts et autres dettes en cours.' },
        { title: "Voyez l'évolution", body: 'Le patrimoine net se calcule seul, avec son historique conservé.' },
      ],
      benefits: [
        'Un seul chiffre qui résume vraiment votre situation',
        "Une évolution dans le temps, pas juste une photo figée",
        "Actifs et dettes séparés, pour comprendre d'où vient le chiffre",
        "Vous décidez ce qui y entre — sans connecter de comptes si vous ne le souhaitez pas",
      ],
      faqs: [
        {
          q: 'Dois-je connecter mes banques pour l\'utiliser ?',
          a: "Non. Vous pouvez saisir les valeurs manuellement ; l'importation automatique est prévue pour plus tard, pas une obligation.",
        },
        {
          q: 'Qui peut voir mon patrimoine ?',
          a: "Vous seul, sauf si vous invitez explicitement quelqu'un d'autre à le voir.",
        },
        {
          q: 'Est-ce fait pour les couples ou seulement une personne ?',
          a: "Aujourd'hui, c'est conçu pour une personne ; le partager avec quelqu'un d'autre est prévu pour plus tard.",
        },
      ],
      cta: 'Voir comment fonctionne le patrimoine',
      finalCta: 'Essayez-le maintenant avec des données fictives',
    },
    calendario: {
      name: 'Calendrier',
      tagline: "Ce qui le distingue d'un simple calculateur.",
      intro:
        "Savoir combien vous avez ne suffit pas : il faut savoir ce qui arrive et quand. Le calendrier financier vous alerte des échéances avant qu'elles n'arrivent.",
      painPoints: [
        "Vous apprenez qu'une assurance s'est renouvelée quand vous avez déjà été débité",
        "Chaque échéance financière vit dans un coin différent — le téléphone, la boîte mail, la tête",
        "Vous découvrez une échéance une fois passée, pas avant",
      ],
      useCases: [
        "Vous notez la fin d'une période de taux fixe et recevez une alerte avec de la marge.",
        "Vous ajoutez le renouvellement des assurances habitation et auto.",
        "Vous voyez d'un coup d'œil toutes les échéances financières du mois à venir.",
      ],
      howItWorks: [
        { title: 'Ajoutez un événement', body: "Échéance, renouvellement ou toute date financière qui compte pour vous." },
        { title: "Choisissez le délai d'alerte", body: "Avec assez de marge pour décider, pas le jour même." },
        { title: 'Recevez le rappel', body: "Nous vous préviendrons avant la date." },
      ],
      benefits: [
        "Aucune échéance ne vous surprend",
        'Toutes les échéances financières dans un seul calendrier',
        "Des alertes avec la marge que vous choisissez",
        "La vraie différence avec un simple calculateur de patrimoine",
      ],
      faqs: [
        {
          q: 'Quel type de rappels puis-je ajouter ?',
          a: "N'importe quelle date financière : échéances, renouvellements, paiements ponctuels ou révisions que vous ne voulez pas oublier.",
        },
        {
          q: 'Recevrai-je les alertes par e-mail ?',
          a: "Prévu, pas encore implémenté à ce stade de validation.",
        },
        {
          q: "Est-ce ce qui distingue InverDocs d'un calculateur de patrimoine ?",
          a: "Oui — réunir patrimoine et calendrier au même endroit, c'est précisément ce que nous voulons valider.",
        },
      ],
      cta: 'Voir comment fonctionne le calendrier',
      finalCta: 'Essayez-le maintenant avec des données fictives',
    },
    inmobiliario: {
      name: 'Immobilier',
      tagline: "Votre logement est aussi du patrimoine, pas juste un endroit où vivre.",
      intro:
        "Que vous soyez propriétaire ou que vous louiez un bien, il fait partie de votre patrimoine comme tout autre actif — avec sa propre valeur et ses propres dates.",
      painPoints: [
        "Vous ne savez pas combien vaut réellement votre logement aujourd'hui, seulement à l'achat",
        'Le crédit immobilier vit séparé du reste de votre patrimoine',
        "Si vous louez un bien, vous en suivez le loyer dans un fichier à part",
      ],
      useCases: [
        'Vous ajoutez votre logement avec sa valeur estimée actuelle.',
        "Vous y associez le crédit restant comme dette liée.",
        "Si vous le louez, vous suivez les revenus locatifs dans le même patrimoine.",
      ],
      howItWorks: [
        { title: 'Ajoutez le bien', body: "Valeur estimée, et s'il est en propriété ou en location." },
        { title: 'Associez-le à la dette', body: "Le crédit restant est automatiquement soustrait de la valeur." },
        { title: 'Suivez son évolution', body: "Vous voyez comment évolue son poids dans votre patrimoine total." },
      ],
      benefits: [
        "Votre logement, intégré au reste du patrimoine, pas à part",
        "Crédit et valeur du bien ensemble, pas en deux endroits",
        "Une seule vue si vous avez plusieurs biens",
        "Une base pour décider de vendre, louer ou garder",
      ],
      faqs: [
        {
          q: 'Comment la valeur du bien est-elle mise à jour ?',
          a: "Manuellement, aujourd'hui. Une mise à jour automatique basée sur les données du marché est prévue pour plus tard, pas encore implémentée.",
        },
        {
          q: "Puis-je ajouter plus d'un bien ?",
          a: "Oui, chaque bien s'ajoute séparément avec sa propre valeur et sa propre dette.",
        },
        {
          q: 'Est-ce utile si je suis locataire, pas propriétaire ?',
          a: "Oui, vous pouvez suivre vos revenus locatifs même sans posséder aucun bien.",
        },
      ],
      cta: "Voir comment fonctionne l'immobilier",
      finalCta: 'Essayez-le maintenant avec des données fictives',
    },
    libertadFinanciera: {
      name: 'Liberté financière',
      tagline: "Savoir où vous allez, pas seulement où vous en êtes.",
      intro:
        "Un objectif financier sans date et sans chiffre concrets reste une bonne intention. Fixez-le et suivez sa progression réelle.",
      painPoints: [
        "Vous avez une vague idée d'épargner plus, sans chiffre ni date précis",
        "Vous ne savez pas si votre rythme actuel vous y mène ou non",
        "Chaque « objectif » finit en résolution du nouvel an oubliée en février",
      ],
      useCases: [
        'Vous fixez un objectif de patrimoine net pour une date précise.',
        "Vous voyez la progression réelle vers cet objectif, mise à jour avec votre patrimoine.",
        "Vous ajustez l'objectif si votre situation change.",
      ],
      howItWorks: [
        { title: "Définissez l'objectif", body: 'Un chiffre de patrimoine net et une date pour l\'atteindre.' },
        { title: 'Suivez la progression', body: "Elle est comparée automatiquement à votre patrimoine actuel." },
        { title: 'Ajustez le cap', body: "Si vous dérivez, vous le voyez à temps pour corriger." },
      ],
      benefits: [
        "Un objectif avec un chiffre et une date, pas juste une bonne intention",
        'Une progression visible, pas une impression floue',
        "Basé sur votre patrimoine réel, pas sur une estimation à part",
        "Vous permet de voir si votre rythme actuel suffit",
      ],
      faqs: [
        {
          q: "Puis-je avoir plusieurs objectifs à la fois ?",
          a: 'Prévu, pas encore implémenté à ce stade de validation.',
        },
        {
          q: "Est-ce un calculateur d'investissement ?",
          a: "Non. Nous ne faisons ni projections ni recommandations d'investissement — nous suivons seulement la progression vers le chiffre que vous fixez.",
        },
        {
          q: 'De quoi ai-je besoin pour commencer ?',
          a: "Avoir votre patrimoine net saisi ; ensuite, il suffit de fixer le chiffre et la date.",
        },
      ],
      cta: 'Voir comment fonctionne la liberté financière',
      finalCta: 'Essayez-le maintenant avec des données fictives',
    },
    documentos: {
      name: 'Documents',
      tagline: "Les papiers importants, pas perdus dans vos e-mails.",
      intro:
        "Carte d'identité, actes notariés, assurances, fiches de paie : les documents qui accompagnent votre patrimoine, stockés dans votre propre espace, pas sur notre serveur.",
      painPoints: [
        "L'acte de votre logement est dans un e-mail d'il y a trois ans, si vous le retrouvez",
        'Chaque document important vit dans un endroit différent',
        "Vous ne savez pas si vous avez tous les papiers qu'on pourrait vous demander",
      ],
      docExamples: ["Carte d'identité ou passeport", 'Acte de propriété', "Police d'assurance habitation", 'Fiche de paie ou justificatif de revenus'],
      useCases: [
        "Vous associez l'acte du logement au bien lui-même dans votre patrimoine.",
        "Vous conservez la police d'assurance avec sa date de renouvellement dans le calendrier.",
        "Vous avez votre carte d'identité et vos autres documents de base sous la main quand il le faut.",
      ],
      howItWorks: [
        { title: 'Téléversez le document', body: "Il est stocké dans votre propre espace de stockage, pas sur notre serveur." },
        { title: 'Associez-le', body: "Vous l'associez à l'actif ou à la dette correspondant." },
        { title: 'Retrouvez-le au besoin', body: "Un seul endroit, pas dix e-mails ni dossiers différents." },
      ],
      benefits: [
        "Documents stockés sur votre propre Drive, OneDrive ou Dropbox",
        "Associés au patrimoine, pas éparpillés",
        "Un seul endroit pour les retrouver, pas une recherche dans vos e-mails",
        "Jamais stockés sur nos serveurs",
      ],
      faqs: [
        {
          q: 'Où sont stockés mes documents ?',
          a: "Prévu sur votre propre Drive, OneDrive ou Dropbox — pas encore implémenté à ce stade de validation.",
        },
        {
          q: "Quelqu'un d'autre peut-il voir mes documents ?",
          a: "Non, sauf si vous le décidez explicitement.",
        },
        {
          q: 'Quels types de documents puis-je stocker ?',
          a: "Tout document lié à votre patrimoine : identité, propriété, assurances ou revenus, entre autres.",
        },
      ],
      cta: 'Voir comment fonctionnent les documents',
      finalCta: 'Essayez-le maintenant avec des données fictives',
    },
    automatizacion: {
      name: 'Automatisation',
      tagline: "Laissez le système s'en souvenir pour vous, pas l'inverse.",
      intro:
        "Importer les données de vos banques et recevoir des rappels automatiques d'échéances — pour que tenir son patrimoine à jour ne soit pas une tâche de plus.",
      painPoints: [
        "Mettre à jour son patrimoine à la main chaque mois est une tâche toujours reportée",
        "Les alertes d'échéances dépendent de votre propre mémoire",
        "Chaque banque ou courtier a son propre format, difficile à combiner",
      ],
      useCases: [
        "Vous importez le solde de vos comptes au lieu de le saisir à la main chaque fois.",
        "Vous recevez un rappel automatique avant l'échéance d'un renouvellement.",
        "Votre patrimoine reste à jour sans y penser chaque semaine.",
      ],
      howItWorks: [
        { title: 'Connectez ou importez', body: "Depuis vos banques et courtiers, dès que disponible." },
        { title: 'Définissez les alertes', body: 'Quelles échéances rappeler, et avec quelle marge.' },
        { title: "Laissez-le fonctionner seul", body: "Votre patrimoine et votre calendrier restent à jour pour vous." },
      ],
      benefits: [
        "Moins de saisie manuelle de données",
        "Des rappels qui ne dépendent pas de votre mémoire",
        "Un patrimoine à jour sans effort hebdomadaire",
        "Conçu pour évoluer avec plus de banques et de courtiers",
      ],
      faqs: [
        {
          q: 'Peut-on déjà importer des données automatiquement ?',
          a: "Pas encore. C'est l'un des projets prévus pour le futur produit, non disponible à ce stade de validation.",
        },
        {
          q: 'Avec quelles banques cela fonctionnera-t-il ?',
          a: "Nous ne l'avons pas encore décidé — cela dépend de l'intérêt réel que nous validerons via l'accès privé.",
        },
        {
          q: 'Et si je préfère tout saisir à la main ?',
          a: "Aucun problème, la saisie manuelle restera toujours possible.",
        },
      ],
      cta: "Voir comment fonctionne l'automatisation",
      finalCta: 'Essayez-le maintenant avec des données fictives',
    },
  },

  topicLabels: {
    useCases: "Cas d'usage",
    howItWorks: 'Comment ça marche',
    benefits: 'Avantages',
    faq: 'Questions fréquentes',
    documentsPreview: 'Exemple de documents',
  },

  earlyAccess: {
    title: 'Accès privé',
    intro: "Inscrivez-vous pour être parmi les premiers à essayer InverDocs. Sans coût ni engagement.",
    emailLabel: 'Adresse e-mail',
    consentText:
      "En envoyant, vous acceptez que nous vous contactions au sujet d'InverDocs. Nous ne partagerons pas votre e-mail avec des tiers.",
    submitLabel: 'Envoyer',
    successTitle: 'Merci !',
    successBody: "Nous avons enregistré votre intérêt. Nous vous contacterons à l'ouverture de l'accès privé.",
    verificationNote: "Nous vous enverrons un e-mail pour confirmer votre adresse. Nous ne partagerons pas votre e-mail avec des tiers.",
    errorGeneric: "Nous n'avons pas pu envoyer le formulaire. Réessayez dans quelques minutes.",
  },

  security: {
    title: 'Sécurité',
    intro: "Nous séparons clairement ce qui est déjà réel aujourd'hui (ce site) de ce qui est prévu pour le futur produit.",
    currentTitle: "Sur ce site, aujourd'hui",
    currentItems: [
      'Connexion chiffrée (HTTPS) fournie par Cloudflare.',
      "Le formulaire d'accès privé enregistre déjà vos données et vous envoie un e-mail de vérification réel, avec des liens à usage unique qui expirent au bout de 24 heures.",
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
    body: "InverDocs est né en Catalogne pour résoudre un problème très concret : votre patrimoine vit éparpillé en dix endroits différents, et les échéances qui l'accompagnent (renouvellements, délais) nulle part. Nous voulons le réunir en un seul endroit, gratuit pour un usage personnel. Nous sommes en phase de validation : avant de construire le produit complet, nous voulons confirmer avec vous que cela en vaut la peine. Nous ne sommes pas encore une grande équipe, ni n'avons d'historique — c'est, délibérément, le point de départ.",
  },

  contact: {
    title: 'Contact',
    intro: 'Écrivez-nous directement ; nous sommes une petite entreprise en phase de validation, donc nous répondons nous-mêmes.',
    emailLabel: 'E-mail',
    note: 'Nous n’avons pas encore une grande équipe de support ni un délai de réponse garanti — nous vous répondrons dès que possible.',
  },


  demo: {
    title: 'Démo interactive',
    intro: 'Voyez à quoi ressembleraient votre patrimoine et votre calendrier financier, avec des données fictives.',
    fictitiousBadge: 'Données fictives',
    netWorthLabel: 'Patrimoine net (fictif)',
    netWorthValue: '184 300 €',
    netWorthCaption: "Somme des actifs (logement, comptes, placements) moins les dettes (crédit en cours).",
    calendarTitle: 'Prochaines échéances (fictives)',
    events: [
      { label: "Renouvellement de l'assurance habitation", when: 'Dans 12 jours' },
      { label: "Révision du taux d'intérêt du crédit immobilier", when: 'Dans 1 mois' },
      { label: "Échéance d'un dépôt à terme", when: 'Dans 2 mois' },
    ],
    disclaimer:
      "Cette démo est entièrement statique : aucune donnée réelle n'est enregistrée et elle ne représente le patrimoine d'aucune personne réelle.",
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

  auth: {
    fields: {
      email: 'Adresse e-mail',
      password: 'Mot de passe',
      newPassword: 'Nouveau mot de passe',
      mfaCode: 'Code de vérification (6 chiffres)',
    },
    login: {
      title: 'Connexion',
      intro: 'Accédez à votre compte privé InverDocs.',
      submit: 'Se connecter',
      googleButton: 'Continuer avec Google',
      forgotLink: 'Mot de passe oublié ?',
      registerPrompt: "Vous n'avez pas encore de compte ?",
      registerLink: "Demander l'accès",
      errorInvalidCredentials: 'E-mail ou mot de passe incorrect.',
      errorMfaRequired: "Saisissez le code de vérification de votre application d'authentification.",
      errorMfaInvalid: 'Code de vérification incorrect.',
      errorEmailNotVerified: "Vous n'avez pas encore confirmé votre e-mail. Vérifiez votre boîte de réception.",
      errorRateLimited: 'Trop de tentatives. Réessayez dans quelques minutes.',
      errorGeneric: 'Connexion impossible. Veuillez réessayer.',
    },
    register: {
      title: "Demander l'accès",
      intro: "InverDocs est gratuit et à accès privé pendant que nous validons le produit. Si votre e-mail figure sur la liste d'accès, vous pouvez créer votre compte ici.",
      submit: 'Créer un compte',
      googleButton: 'Continuer avec Google',
      loginPrompt: 'Vous avez déjà un compte ?',
      loginLink: 'Se connecter',
      privacyNote: 'En créant un compte, vous acceptez le traitement de vos données décrit dans la politique de confidentialité.',
      success: 'Compte créé. Vérifiez votre e-mail pour le confirmer avant de vous connecter.',
      errorNotAllowlisted: "Cet e-mail n'a pas encore d'accès privé. Si vous souhaitez participer à la validation, écrivez-nous depuis la page de contact.",
      errorRateLimited: 'Trop de tentatives. Réessayez dans quelques minutes.',
      errorGeneric: 'Impossible de créer le compte. Veuillez réessayer.',
    },
    forgotPassword: {
      title: 'Récupérer le mot de passe',
      intro: 'Saisissez votre e-mail et nous vous envoyons un lien pour réinitialiser votre mot de passe.',
      submit: 'Envoyer le lien',
      sent: "Si l'e-mail existe, vous recevrez un lien de réinitialisation du mot de passe dans quelques minutes.",
      backToLogin: 'Retour à la connexion',
    },
    resetPassword: {
      title: 'Réinitialiser le mot de passe',
      intro: 'Choisissez un nouveau mot de passe pour votre compte.',
      submit: 'Réinitialiser le mot de passe',
      success: 'Mot de passe mis à jour. Vous pouvez maintenant vous connecter avec votre nouveau mot de passe.',
      invalid: "Ce lien n'est plus valide ou a expiré. Demandez-en un autre.",
      backToLogin: 'Retour à la connexion',
    },
    verifyAccount: {
      title: 'Confirmez votre compte',
      intro: 'Appuyez sur le bouton pour confirmer votre e-mail et activer votre compte.',
      confirmButton: 'Confirmer le compte',
      successTitle: 'Compte confirmé',
      successBody: 'Vous pouvez maintenant vous connecter avec votre e-mail et votre mot de passe.',
      errorTitle: 'Lien invalide',
      errorBody: "Ce lien n'est plus valide ou a expiré. Vous pouvez en demander un autre ci-dessous.",
      resendLabel: 'Votre e-mail',
      resendButton: 'Renvoyer la confirmation',
      resendSent: "Si l'e-mail existe et n'est pas encore confirmé, vous recevrez un nouveau lien dans quelques minutes.",
    },
    app: {
      welcomeTitle: 'Bienvenue sur InverDocs',
      placeholderBody: "Voici votre espace privé. Le patrimoine, le calendrier et les documents arriveront dans les prochaines phases — pour l'instant vous pouvez seulement gérer votre session et la vérification en deux étapes.",
      logout: 'Se déconnecter',
      securityLink: 'Sécurité du compte',
      mfaRequiredBanner: 'En tant que propriétaire du compte, vous devez activer la vérification en deux étapes pour continuer.',
    },
    mfa: {
      setupTitle: 'Vérification en deux étapes',
      setupIntro: "Scannez ce code avec votre application d'authentification (Google Authenticator, 1Password, etc.) ou saisissez le secret manuellement.",
      secretLabel: 'Secret (saisie manuelle)',
      scanHint: "Une fois ajouté, saisissez le code à 6 chiffres affiché par l'application pour l'activer.",
      codeLabel: 'Code à 6 chiffres',
      enableButton: 'Activer la vérification en deux étapes',
      enabledNotice: 'La vérification en deux étapes est active sur ce compte.',
      requiredForOwner: 'En tant que propriétaire du compte, elle ne peut pas être désactivée.',
      disableTitle: 'Désactiver la vérification en deux étapes',
      disableIntro: 'Confirmez votre mot de passe pour la désactiver.',
      disablePasswordLabel: 'Mot de passe actuel',
      disableButton: 'Désactiver',
      errorInvalidCode: 'Code incorrect. Veuillez réessayer.',
      errorInvalidPassword: 'Mot de passe incorrect.',
    },
  },

  wealth: {
    nav: { dashboard: "Vue d'ensemble", assets: 'Actifs', liabilities: 'Passifs', movements: 'Mouvements' },
    common: {
      privacyShow: 'Afficher les montants',
      privacyHide: 'Masquer les montants',
      hiddenValue: '••••••',
      save: 'Enregistrer',
      cancel: 'Annuler',
      add: 'Ajouter',
      archive: 'Archiver',
      errorGeneric: 'Une erreur est survenue. Réessayez.',
      errorInvalidAmount: 'Saisissez un montant valide.',
      today: "aujourd'hui",
    },
    dashboard: {
      title: 'Votre patrimoine',
      netWorthLabel: 'Patrimoine net',
      totalAssetsLabel: 'Total des actifs',
      totalLiabilitiesLabel: 'Total des passifs',
      debtRatioLabel: "Taux d'endettement",
      emptyState: "Vous n'avez encore ajouté aucun actif ni passif.",
      assetsBreakdownTitle: 'Répartition des actifs',
      liabilitiesBreakdownTitle: 'Répartition des passifs',
      manageAssetsLink: 'Gérer les actifs',
      manageLiabilitiesLink: 'Gérer les passifs',
      manageMovementsLink: 'Gérer les mouvements',
    },
    assetTypes: {
      inmueble: 'Bien immobilier',
      cuenta: 'Compte bancaire',
      efectivo: 'Liquidités',
      fondo: "Fonds d'investissement",
      etf: 'ETF',
      acciones: 'Actions',
      cripto: 'Cryptomonnaies',
      deposito: 'Dépôt',
      pension: 'Plan de retraite',
      participacion_empresarial: 'Participation dans une entreprise',
      otro: 'Autre',
    },
    liabilityTypes: { hipoteca: 'Crédit immobilier', prestamo: 'Prêt', otro: 'Autre' },
    assets: {
      title: 'Actifs',
      intro: 'Ajoutez chaque actif que vous souhaitez suivre et mettez à jour sa valeur quand nécessaire.',
      addButton: 'Ajouter un actif',
      nameLabel: 'Nom',
      typeLabel: 'Type',
      ownershipLabel: 'Quote-part (%)',
      valueLabel: 'Valeur (€)',
      currentValueLabel: 'Valeur actuelle',
      emptyState: "Vous n'avez encore aucun actif enregistré.",
      archiveConfirm: 'Archiver cet actif ? Il ne comptera plus dans votre patrimoine, mais son historique est conservé.',
      updateValueButton: 'Mettre à jour la valeur',
      valueDateLabel: 'Date de la valeur',
    },
    liabilities: {
      title: 'Passifs',
      intro: 'Ajoutez chaque dette que vous souhaitez suivre et mettez à jour son solde restant quand nécessaire.',
      addButton: 'Ajouter un passif',
      nameLabel: 'Nom',
      typeLabel: 'Type',
      ownershipLabel: 'Quote-part (%)',
      valueLabel: 'Solde restant (€)',
      currentValueLabel: 'Solde actuel',
      emptyState: "Vous n'avez encore aucun passif enregistré.",
      archiveConfirm: 'Archiver ce passif ? Il ne comptera plus dans votre patrimoine, mais son historique est conservé.',
      updateValueButton: 'Mettre à jour le solde',
      valueDateLabel: 'Date du solde',
    },
    movements: {
      title: 'Mouvements',
      intro: "Enregistrez les revenus, dépenses, virements et apports. Les virements et apports ne comptent jamais comme un revenu ou une dépense.",
      addButton: 'Ajouter un mouvement',
      typeLabel: 'Type',
      amountLabel: 'Montant (€)',
      dateLabel: 'Date',
      assetLabel: 'Actif lié',
      assetNone: 'Aucun',
      categoryLabel: 'Catégorie',
      noteLabel: 'Note',
      principalLabel: 'Capital (€)',
      interestLabel: 'Intérêts (€)',
      emptyState: "Vous n'avez encore enregistré aucun mouvement.",
      errorMortgageSplit: 'Le capital et les intérêts doivent correspondre au montant total.',
    },
    movementTypes: {
      income: 'Revenu',
      expense: 'Dépense',
      transfer: 'Virement entre vos actifs',
      contribution: 'Apport',
      withdrawal: 'Retrait',
      mortgage_payment: 'Échéance de crédit',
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
        body: "Ce site (inverdocs.com) présente InverDocs, un projet en phase de validation : une plateforme personnelle et gratuite de gestion de patrimoine et de calendrier financier. Il n'offre pas encore le produit complet décrit : il s'agit d'une page de présentation et d'un formulaire d'accès privé pour recueillir l'intérêt réel de personnes intéressées.",
      },
      {
        heading: "Conditions d'utilisation",
        body: "L'utilisation de ce site implique l'acceptation de ces conditions. Vous vous engagez à en faire un usage licite, sans porter atteinte aux droits de tiers ni au fonctionnement du site. Il est interdit de saisir des données de tiers sans leur consentement, ou d'utiliser le formulaire d'accès privé à des fins autres que prévues.",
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
        body: "Lorsque vous vous inscrivez à l'accès privé, nous traitons : votre adresse e-mail et votre langue. Nous enregistrons aussi des données techniques d'attribution (source, campagne, page d'entrée) si vous arrivez via un lien avec des paramètres de suivi, ainsi que votre adresse IP de façon temporaire pour prévenir les abus du formulaire (limitation du nombre de requêtes et vérification anti-robots).",
      },
      {
        heading: 'Finalité et base juridique',
        body: "Nous traitons ces données pour gérer la liste d'accès privé, vous contacter au sujet du projet et, si vous l'indiquez expressément, vous considérer comme candidat à un entretien ou à un pilote. La base juridique est votre consentement explicite en cochant la case correspondante du formulaire.",
      },
      {
        heading: 'Conservation',
        body: "Nous conservons vos données tant qu'elles peuvent être utiles pour vous contacter au sujet de l'accès privé, ou jusqu'à ce que vous en demandiez la suppression. Vous pouvez à tout moment demander la suppression de vos données en écrivant à hola@inverdocs.com ; la demande est traitée manuellement depuis notre panneau interne.",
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
    intro: "Pour terminer votre inscription à l'accès privé, confirmez que cet e-mail est bien le vôtre.",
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
