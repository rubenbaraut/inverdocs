import type { Dictionary } from '../types';

export default {
  languageSwitchLabel: 'Idioma',
  suggestionTemplate: 'Sembla que prefereixes {lang}. Vols veure aquesta pàgina en {lang}?',
  suggestionAccept: 'Canvia',
  suggestionDismiss: 'No, gràcies',

  nav: {
    solutions: 'Solucions',
    pricing: 'Preus',
    earlyAccess: 'Accés anticipat',
  },

  footer: {
    identity: "Fet a Catalunya. Pensat per a professionals d'arreu.",
    prelaunchNotice: 'InverDocs és en fase de prellançament — encara no és un producte disponible.',
  },

  home: {
    heroEyebrow: 'Prellançament',
    tagline: 'Menys paperassa. Més negoci.',
    heroSubtitle:
      'Un enllaç revocable perquè els teus clients pugin documents — tu deixes de perseguir-los per correu i WhatsApp.',
    ctaPrimary: 'Accés anticipat',
    ctaSecondary: 'Com funciona',
    problemTitle: 'El problema no és el client. És com li demanes els documents.',
    problemBody:
      'Correus solts, WhatsApps perduts, carpetes que no quadren. Cada expedient acaba sent una cacera de documents que no hauria de fer falta.',
    stepsTitle: 'Com funciona',
    steps: [
      { title: "Crea l'expedient", body: 'Tries la plantilla del teu sector i els documents que necessites.' },
      { title: "Envia l'enllaç", body: 'El teu client rep un enllaç únic, sense necessitat de crear cap compte.' },
      {
        title: 'Fes seguiment',
        body: "Veus què falta, envies recordatoris i reps avís quan l'expedient està complet.",
      },
    ],
    sectorsTitle: 'Pensat per al teu sector',
    sectorsBody:
      "Cada sector té els seus propis documents, terminis i maldecaps. InverDocs s'adapta al teu, no al revés.",
    sectorsCta: 'Veure tots els sectors',
    benefitsTitle: 'Per què InverDocs',
    benefits: [
      {
        title: 'Un enllaç, no deu correus',
        body: 'Un sol enllaç revocable substitueix la cadena interminable de correus i missatges.',
      },
      {
        title: 'Seguiment automàtic',
        body: "Veus en tot moment què falta i qui l'ha de completar, sense preguntar-ho tu mateix.",
      },
      {
        title: 'El teu emmagatzematge',
        body: 'Els documents es guarden al teu propi Drive, OneDrive o Dropbox — no als nostres servidors.',
      },
      {
        title: 'Complementa el que ja fas servir',
        body: "No és un CRM ni un ERP nou: funciona al costat del que ja tens.",
      },
    ],
    integrationsTitle: 'Emmagatzematge i integracions previstes',
    integrationsBody: 'Es preveu connectar amb Google Drive, OneDrive i Dropbox.',
    integrationsNote: 'Prellançament — encara no implementat.',
    languagesTitle: 'En el teu idioma',
    languagesBody: 'Disponible en català, castellà, anglès, francès, alemany, italià i portuguès.',
    pricingTeaserTitle: 'Preus orientatius',
    pricingTeaserBody: 'Preus provisionals en EUR al mes + IVA, mentre validem el producte amb vosaltres.',
    pricingTeaserCta: 'Veure preus',
    faqTitle: 'Preguntes freqüents',
    faq: [
      {
        q: 'Ja és un producte disponible?',
        a: "No. Som en fase de validació prellançament; l'accés anticipat et permet ser dels primers quan obrim.",
      },
      {
        q: 'On es guarden els meus documents?',
        a: 'Previst al teu propi Drive, OneDrive o Dropbox — encara no implementat.',
      },
      { q: 'Apuntar-me suposa cap compromís?', a: "No. L'accés anticipat no té cap cost ni compromís." },
    ],
    finalCtaTitle: 'Vols ser dels primers?',
    finalCtaBody: "Apunta't a l'accés anticipat — sense cost ni compromís.",
    finalCtaButton: 'Accés anticipat',
  },

  solutions: {
    title: 'Solucions per sector',
    intro: 'Cada professió té els seus propis documents i terminis. Tria el teu sector.',
  },

  sectors: {
    realEstate: {
      name: 'Immobiliàries',
      tagline: 'Dedica més temps a tancar operacions, no a perseguir documents.',
      intro:
        'Lloguer i compravenda impliquen documentació dispersa, i candidats i propietaris diferents a cada operació.',
      painPoints: [
        'Documentació dispersa entre correu i WhatsApp',
        'Candidats i propietaris amb requisits diferents',
        "Seguiment manual d'expedients oberts",
      ],
      cta: 'Veure com funciona per a immobiliàries',
    },
    mortgage: {
      name: 'Intermediaris hipotecaris',
      tagline: 'Menys documents pendents. Més hipoteques tramitades.',
      intro:
        'Els expedients hipotecaris depenen de documentació laboral, fiscal i bancària que sovint arriba incompleta.',
      painPoints: [
        'Expedients incomplets que bloquegen la tramitació',
        'Documentació laboral, fiscal i bancària dispersa',
        'Recordatoris manuals al client',
      ],
      cta: 'Veure com funciona per a intermediaris hipotecaris',
    },
    property: {
      name: 'Administradors de finques',
      tagline: 'Gestiona comunitats, no correus pendents.',
      intro: 'Cada comunitat implica titularitats, proveïdors i assegurances que cal mantenir al dia.',
      painPoints: [
        'Titularitats i proveïdors dispersos',
        'Assegurances i documentació que cal revisar',
        'Comunicació repetitiva amb cada propietari',
      ],
      cta: 'Veure com funciona per a administradors de finques',
    },
    accounting: {
      name: 'Gestories i assessories',
      tagline: 'Els teus clients, al dia. Els teus documents, també.',
      intro: 'Factures, tancaments i documentació laboral i fiscal arriben de cada client en moments diferents.',
      painPoints: [
        'Factures i documentació dispersa per client',
        'Tancaments que depenen de documents pendents',
        'Documentació laboral i fiscal recurrent',
      ],
      cta: 'Veure com funciona per a gestories',
    },
  },

  pricing: {
    title: 'Preus orientatius',
    intro:
      "Preus provisionals en EUR al mes + IVA, mentre validem el producte. Sense cobrament ni compromís en apuntar-te a l'accés anticipat.",
    prelaunchNote: 'Prellançament — preus subjectes a canvis abans del llançament.',
    plans: [
      {
        id: 'starter',
        name: 'Starter',
        price: '29€/mes',
        features: ['1 usuari', '10 expedients actius', 'Plantilles, enllaços i seguiment'],
        cta: 'Tria Starter',
      },
      {
        id: 'professional',
        name: 'Professional',
        price: '49€/mes',
        features: ['3 usuaris', '50 expedients actius', 'Recordatoris i personalització'],
        cta: 'Tria Professional',
        highlighted: true,
      },
      {
        id: 'business',
        name: 'Business',
        price: '99€/mes',
        features: ['10 usuaris', '200 expedients actius', 'Equips i permisos avançats'],
        cta: 'Tria Business',
      },
    ],
  },

  earlyAccess: {
    title: 'Accés anticipat',
    intro: "Apunta't per ser dels primers a provar InverDocs. Sense cost ni compromís.",
    emailLabel: 'Correu professional',
    sectorLabel: 'Sector',
    sectorOptions: {
      realEstate: 'Immobiliàries',
      mortgage: 'Intermediaris hipotecaris',
      property: 'Administradors de finques',
      accounting: 'Gestories i assessories',
      other: 'Un altre',
    },
    planLabel: "Pla d'interès (opcional)",
    planOptions: {
      unknown: 'Encara no ho sé',
      starter: 'Starter',
      professional: 'Professional',
      business: 'Business',
    },
    consentText: 'En enviar, acceptes que et contactem sobre InverDocs. No compartirem el teu correu amb tercers.',
    submitLabel: 'Enviar',
    successTitle: 'Gràcies!',
    successBody: "Hem registrat el teu interès. Et contactarem quan obrim l'accés anticipat.",
    prototypeNote:
      "Vista prèvia del formulari: l'enviament real s'activarà quan connectem el backend (Fase 5). Ara mateix no es desa ni s'envia cap dada.",
  },
} satisfies Dictionary;
