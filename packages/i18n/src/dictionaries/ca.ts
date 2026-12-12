import type { Dictionary } from '../types';

export default {
  languageSwitchLabel: 'Idioma',
  suggestionTemplate: 'Sembla que prefereixes {lang}. Vols veure aquesta pàgina en {lang}?',
  suggestionAccept: 'Canvia',
  suggestionDismiss: 'No, gràcies',

  nav: {
    patrimonio: 'Patrimoni',
    calendario: 'Calendari',
    inmobiliario: 'Immobiliari',
    demo: 'Demo',
    earlyAccess: 'Accés privat',
    menuLabel: 'Obre el menú',
  },

  footerNav: {
    libertadFinanciera: 'Llibertat financera',
    documentos: 'Documents',
    automatizacion: 'Automatització',
    security: 'Seguretat',
    about: 'Sobre nosaltres',
    contact: 'Contacte',
  },

  footer: {
    identity: "Fet a Catalunya. Pensat per a professionals d'arreu.",
    prelaunchNotice: 'InverDocs és en fase de prellançament — encara no és un producte disponible.',
  },

  home: {
    heroEyebrow: 'Prellançament',
    tagline: 'El teu patrimoni, no cent pestanyes.',
    heroSubtitle:
      'Pisos, comptes, inversions i terminis en un sol lloc — amb un calendari que t\'avisa abans que se\'t passi res, no només un número que es queda quiet.',
    ctaPrimary: 'Accés privat',
    ctaSecondary: 'Com funciona',
    problemTitle: 'El teu patrimoni viu repartit en deu llocs. I els terminis, en cap.',
    problemBody:
      "El pis, el compte del banc, les inversions, l'assegurança que toca renovar: cadascú al seu propi racó, sense que ningú els miri junts. El resultat no és només desordre — és no saber, amb certesa, com estàs ni què se t'acosta.",
    stepsTitle: 'Com funciona',
    steps: [
      { title: 'Afegeix el que tens', body: 'Comptes, immobles, inversions i deutes — manual o important des d\'on ja ho portes.' },
      { title: 'Veu el conjunt', body: "El teu patrimoni net, actualitzat, amb la seva evolució al llarg del temps." },
      {
        title: 'No se t\'escapa res',
        body: 'El calendari t\'avisa de venciments, renovacions i terminis abans que arribin.',
      },
    ],
    demoTitle: 'Demo interactiva',
    demoBody: "Mira com es veu amb dades fictícies, sense registrar-te ni introduir res real.",
    demoCta: 'Prova la demo',
    topicsTitle: 'El que trobaràs',
    topicsBody:
      "Patrimoni, calendari, immobiliari i documents: cada peça per separat, i totes juntes quan les necessites.",
    topicsOtherTitle: 'Tens un cas diferent?',
    topicsOtherBody: "Escriu-nos directament — t'expliquem si encaixa.",
    benefitsTitle: 'Per què InverDocs',
    benefits: [
      {
        title: 'Un sol lloc, no deu',
        body: "El teu patrimoni complet en una vista, en lloc d'anar saltant d'app en app.",
      },
      {
        title: 'Calendari, no només un número',
        body: "El que et distingeix d'una simple calculadora: avisos de terminis, no només una xifra estàtica.",
      },
      {
        title: 'Les teves dades, al teu control',
        body: "Tu decideixes què hi entra i qui ho veu — sense compartir-ho amb ningú més.",
      },
      {
        title: 'Gratuït per a ús personal',
        body: "Pensat per a tu, no per vendre't un pla superior.",
      },
    ],
    automationTitle: 'Automatització prevista',
    automationBody: "Importació des dels teus bancs i corredores, i recordatoris automàtics de terminis — encara no implementat.",
    automationCta: 'Veure què està previst',
    languagesTitle: 'En el teu idioma',
    languagesBody: 'Disponible en català, castellà, anglès, francès, alemany, italià i portuguès.',
    faqTitle: 'Preguntes freqüents',
    faq: [
      {
        q: 'Ja és un producte disponible?',
        a: "No. Som en fase de validació prellançament; l'accés privat et permet ser dels primers quan obrim.",
      },
      {
        q: 'Costa algun diner?',
        a: 'És gratuït per a ús personal. No hi ha pla de pagament previst per a aquest producte.',
      },
      { q: "Apuntar-me suposa cap compromís?", a: "No. L'accés privat no té cap cost ni compromís." },
    ],
    finalCtaTitle: 'Vols ser dels primers?',
    finalCtaBody: "Apunta't a l'accés privat — sense cost ni compromís.",
    finalCtaButton: 'Accés privat',
  },

  topics: {
    patrimonio: {
      name: 'Patrimoni',
      tagline: 'Tot el que tens, en una sola xifra de veritat.',
      intro:
        "El patrimoni net és la suma del que tens menys el que deus — comptes, immobles, inversions i deutes junts, no cadascun pel seu compte.",
      painPoints: [
        "Tens el pis en una llibreta, les inversions en una altra app i el compte del banc al cap",
        'No saps si vas millor o pitjor que fa sis mesos, només ho notes',
        "Calcular-ho a mà cada vegada et fa no fer-ho mai",
      ],
      useCases: [
        "Afegeixes el pis, els comptes i les inversions: veus el teu patrimoni net a l'instant.",
        "Tornes al cap d'un mes: veus si ha pujat o baixat, i per què.",
        "Compares actius i deutes per separat per saber on t'estàs movent.",
      ],
      howItWorks: [
        { title: 'Afegeix els teus actius', body: 'Comptes, immobles, inversions i altres béns, un a un.' },
        { title: 'Afegeix els teus deutes', body: 'Hipoteca, préstecs i altres deutes pendents.' },
        { title: "Veu l'evolució", body: 'El patrimoni net es calcula sol i es guarda la seva història.' },
      ],
      benefits: [
        'Una sola xifra que resumeix com estàs, de veritat',
        "Evolució al llarg del temps, no només una foto fixa",
        'Actius i deutes separats, per entendre d\'on ve el número',
        "Tu decideixes què hi entra — sense connectar comptes si no vols",
      ],
      faqs: [
        {
          q: 'He de connectar els meus bancs per fer-ho servir?',
          a: "No. Pots introduir els valors manualment; la importació automàtica és un pla futur, no un requisit.",
        },
        {
          q: 'Qui pot veure el meu patrimoni?',
          a: 'Només tu, llevat que convidis explícitament algú altre a veure\'l.',
        },
        {
          q: 'Serveix per a parelles o només per a una persona?',
          a: "Avui està pensat per a una persona; compartir-ho amb algú altre és un pla futur.",
        },
      ],
      cta: 'Veure com funciona el patrimoni',
      finalCta: "Prova-ho ara amb dades fictícies",
    },
    calendario: {
      name: 'Calendari',
      tagline: 'El que et distingeix d\'una simple calculadora.',
      intro:
        "No n'hi ha prou amb saber quant tens: cal saber què toca i quan. El calendari financer t'avisa de venciments i terminis abans que arribin.",
      painPoints: [
        "T'assabentes que una assegurança s'ha renovat quan ja t'han cobrat",
        'Cada termini financer viu en un racó diferent — el mòbil, el correu, el cap',
        "Descobreixes un venciment quan ja ha passat, no abans",
      ],
      useCases: [
        'Apuntes quan venç una hipoteca a tipus fix i reps avís amb temps de marge.',
        'Hi afegeixes la renovació de les assegurances de la llar i del cotxe.',
        "Veus d'un cop d'ull tots els terminis financers del mes que ve.",
      ],
      howItWorks: [
        { title: 'Afegeix un esdeveniment', body: 'Venciment, renovació o qualsevol data financera que t\'importi.' },
        { title: 'Tria quan vols l\'avís', body: "Amb prou marge per decidir, no el mateix dia." },
        { title: 'Rep el recordatori', body: "Et notifiquem abans que arribi la data." },
      ],
      benefits: [
        "Cap venciment et pren per sorpresa",
        'Tots els terminis financers en un sol calendari',
        "Avisos amb el marge que tu decideixis",
        'La diferència real amb una calculadora de patrimoni a seques',
      ],
      faqs: [
        {
          q: 'Quin tipus de recordatoris puc afegir?',
          a: "Qualsevol data financera: venciments, renovacions, pagaments puntuals o revisions que vulguis no oblidar.",
        },
        {
          q: 'Rebré els avisos per correu?',
          a: "Previst, encara no implementat en aquesta fase de validació.",
        },
        {
          q: "És això el que fa diferent InverDocs d'una calculadora de patrimoni?",
          a: 'Sí — unir patrimoni i calendari en un sol lloc és precisament el que volem provar que val la pena.',
        },
      ],
      cta: 'Veure com funciona el calendari',
      finalCta: "Prova-ho ara amb dades fictícies",
    },
    inmobiliario: {
      name: 'Immobiliari',
      tagline: "El teu pis també és patrimoni, no només un lloc on viure.",
      intro:
        "Si tens un pis en propietat o de lloguer, forma part del teu patrimoni com qualsevol altre actiu — amb el seu propi valor i les seves pròpies dates.",
      painPoints: [
        "No saps quant val realment el teu pis avui, només quan el vas comprar",
        "La hipoteca viu separada de la resta del teu patrimoni",
        'Si lloguers un pis, portes el seguiment en un full a part',
      ],
      useCases: [
        'Afegeixes el teu pis en propietat amb el seu valor estimat actual.',
        "Hi vincules la hipoteca pendent com a deute associat.",
        "Si el llogues, en segueixes els ingressos dins del mateix patrimoni.",
      ],
      howItWorks: [
        { title: 'Afegeix l\'immoble', body: 'Valor estimat, i si és propietat o lloguer.' },
        { title: 'Vincula\'l amb el deute', body: "La hipoteca pendent es resta automàticament del valor." },
        { title: 'Segueix-ne l\'evolució', body: "Veus com canvia el seu pes dins del teu patrimoni total." },
      ],
      benefits: [
        "El teu pis, integrat amb la resta del patrimoni, no apart",
        'Hipoteca i valor de l\'immoble junts, no en dos llocs',
        "Una sola vista si tens més d'un immoble",
        "Base per decidir si et convé vendre, llogar o mantenir",
      ],
      faqs: [
        {
          q: "Com s'actualitza el valor de l'immoble?",
          a: "Avui, manualment. Una actualització automàtica basada en dades de mercat és un pla futur, no implementat encara.",
        },
        {
          q: "Puc afegir més d'un immoble?",
          a: 'Sí, cada immoble s\'afegeix per separat amb el seu propi valor i deute.',
        },
        {
          q: 'Serveix si estic de lloguer, no de propietari?',
          a: "Sí, pots portar el seguiment dels ingressos per lloguer encara que no tinguis cap immoble en propietat.",
        },
      ],
      cta: "Veure com funciona l'immobiliari",
      finalCta: "Prova-ho ara amb dades fictícies",
    },
    libertadFinanciera: {
      name: 'Llibertat financera',
      tagline: "Saber cap a on vas, no només on ets ara.",
      intro:
        "Un objectiu financer sense una data i un número concrets es queda en bona intenció. Fixa'l i segueix-ne el progrés real.",
      painPoints: [
        "Tens una idea vaga d'estalviar més, sense cap xifra ni data",
        'No saps si el teu ritme actual t\'hi porta o no',
        "Cada \"objectiu\" es queda en un propòsit d'any nou que s'oblida al febrer",
      ],
      useCases: [
        "Fixes un objectiu de patrimoni net per a una data concreta.",
        "Veus el progrés real cap a aquest objectiu, actualitzat amb el teu patrimoni.",
        "Ajustes l'objectiu si la teva situació canvia.",
      ],
      howItWorks: [
        { title: "Defineix l'objectiu", body: 'Una xifra de patrimoni net i una data per assolir-la.' },
        { title: 'Segueix el progrés', body: "Es compara automàticament amb el teu patrimoni actual." },
        { title: 'Ajusta el rumb', body: "Si et desvies, ho veus a temps per corregir-ho." },
      ],
      benefits: [
        "Un objectiu amb xifra i data, no una bona intenció",
        'Progrés visible, no una sensació difusa',
        "Basat en el teu patrimoni real, no en una estimació a part",
        'Et deixa veure si el teu ritme actual és suficient',
      ],
      faqs: [
        {
          q: 'Puc tenir més d\'un objectiu alhora?',
          a: 'Previst, encara no implementat en aquesta fase de validació.',
        },
        {
          q: "Això és una calculadora d'inversions?",
          a: "No. No fem projeccions ni recomanacions d'inversió — només seguim el progrés cap a la xifra que tu fixis.",
        },
        {
          q: "Què necessito per començar?",
          a: 'Tenir el teu patrimoni net introduït; a partir d\'aquí, només cal fixar la xifra i la data.',
        },
      ],
      cta: 'Veure com funciona la llibertat financera',
      finalCta: "Prova-ho ara amb dades fictícies",
    },
    documentos: {
      name: 'Documents',
      tagline: "Els papers importants, no perduts entre correus.",
      intro:
        "DNI, escriptures, assegurances, nòmines: els documents que acompanyen el teu patrimoni, guardats al teu propi espai, no al nostre servidor.",
      painPoints: [
        "L'escriptura del pis la tens en un correu de fa tres anys, si la trobes",
        'Cada document important viu en un lloc diferent',
        "No saps si tens tots els papers que et podrien demanar",
      ],
      docExamples: ['DNI o NIE', 'Escriptura de propietat', 'Pòlissa d\'assegurança de la llar', 'Nòmina o justificant d\'ingressos'],
      useCases: [
        "Vincules l'escriptura del pis amb el propi immoble al teu patrimoni.",
        'Guardes la pòlissa de l\'assegurança amb la data de renovació al calendari.',
        "Tens el DNI i altres documents bàsics a mà quan et calen.",
      ],
      howItWorks: [
        { title: 'Puja el document', body: "Es desa al teu propi espai d'emmagatzematge, no al nostre servidor." },
        { title: "Vincula'l", body: "L'associes a l'actiu o deute al qual correspon." },
        { title: 'Troba\'l quan calgui', body: "Un sol lloc, no deu correus ni carpetes diferents." },
      ],
      benefits: [
        "Els documents guardats al teu propi Drive, OneDrive o Dropbox",
        'Vinculats al patrimoni, no solts',
        "Un sol lloc per trobar-los, no una cerca al correu",
        'Mai es guarden als nostres servidors',
      ],
      faqs: [
        {
          q: 'On es guarden els meus documents?',
          a: "Previst al teu propi Drive, OneDrive o Dropbox — encara no implementat en aquesta fase de validació.",
        },
        {
          q: 'Pot algú altre veure els meus documents?',
          a: 'No, llevat que ho decideixis tu explícitament.',
        },
        {
          q: 'Quins tipus de documents puc guardar?',
          a: "Qualsevol document relacionat amb el teu patrimoni: identitat, propietat, assegurances o ingressos, entre altres.",
        },
      ],
      cta: 'Veure com funcionen els documents',
      finalCta: "Prova-ho ara amb dades fictícies",
    },
    automatizacion: {
      name: 'Automatització',
      tagline: "Que el sistema recordi per tu, no al revés.",
      intro:
        "Importar dades dels teus bancs i rebre recordatoris automàtics de terminis — perquè mantenir el patrimoni al dia no sigui una altra tasca pendent.",
      painPoints: [
        "Actualitzar el patrimoni a mà cada mes és una tasca que sempre s'ajorna",
        'Els avisos de terminis depenen de si te\'n recordes tu mateix',
        "Cada banc o corredora té el seu propi format, difícil de combinar",
      ],
      useCases: [
        "Importes el saldo dels teus comptes en lloc d'introduir-lo a mà cada vegada.",
        "Reps un recordatori automàtic abans que venci una renovació.",
        "El patrimoni es manté actualitzat sense haver-hi de pensar cada setmana.",
      ],
      howItWorks: [
        { title: 'Connecta o importa', body: "Des dels teus bancs i corredores, quan estigui disponible." },
        { title: 'Defineix els avisos', body: 'Quins terminis vols que et recordin i amb quant marge.' },
        { title: 'Deixa que funcioni sol', body: "El patrimoni i el calendari es mantenen al dia per tu." },
      ],
      benefits: [
        "Menys introducció manual de dades",
        'Recordatoris que no depenen de la teva memòria',
        "Patrimoni actualitzat sense feina setmanal",
        'Pensat per créixer amb més bancs i corredores',
      ],
      faqs: [
        {
          q: 'Ja es poden importar dades automàticament?',
          a: "No encara. És un dels plans previstos per al futur producte, no disponible en aquesta fase de validació.",
        },
        {
          q: 'Amb quins bancs funcionarà?',
          a: 'Encara no ho hem decidit — depèn de l\'interès real que validem amb l\'accés privat.',
        },
        {
          q: 'I si prefereixo introduir-ho tot a mà?',
          a: "Perfecte, la introducció manual seguirà sent sempre una opció.",
        },
      ],
      cta: "Veure com funciona l'automatització",
      finalCta: "Prova-ho ara amb dades fictícies",
    },
  },

  topicLabels: {
    useCases: "Casos d'ús",
    howItWorks: 'Com funciona',
    benefits: 'Beneficis',
    faq: 'Preguntes freqüents',
    documentsPreview: 'Exemple de documents',
  },

  earlyAccess: {
    title: 'Accés privat',
    intro: "Apunta't per ser dels primers a provar InverDocs. Sense cost ni compromís.",
    emailLabel: 'Correu electrònic',
    consentText: 'En enviar, acceptes que et contactem sobre InverDocs. No compartirem el teu correu amb tercers.',
    submitLabel: 'Enviar',
    successTitle: 'Gràcies!',
    successBody: "Hem registrat el teu interès. Et contactarem quan obrim l'accés privat.",
    verificationNote: "T'enviarem un correu per confirmar la teva adreça. No compartirem el teu correu amb tercers.",
    errorGeneric: "No hem pogut enviar el formulari. Torna-ho a provar en uns minuts.",
  },

  security: {
    title: 'Seguretat',
    intro: 'Separem clarament el que ja és real avui (aquesta web) del que està previst per al futur producte.',
    currentTitle: 'En aquesta web, avui',
    currentItems: [
      'Connexió xifrada (HTTPS) servida per Cloudflare.',
      "El formulari d'accés privat ja desa les teves dades i t'envia un correu de verificació real, amb enllaços d'un sol ús que caduquen a les 24 hores.",
      'Capçaleres de seguretat bàsiques (política de contingut, HSTS) a tot el lloc.',
      "El panell d'administració intern ja està protegit amb autenticació forta (Cloudflare Access) i tokens verificats a cada petició.",
      "No hi ha comptes d'usuari públics ni contrasenyes en aquesta fase.",
    ],
    plannedTitle: 'Previst per al futur producte (no implementat)',
    plannedItems: [
      'Els teus documents es guardarien al teu propi Drive, OneDrive o Dropbox — no als nostres servidors.',
      'Protecció anti-bot (Turnstile) en mode de producció — avui només configurada en mode de proves.',
      'Minimització de dades, registres sense informació sensible, i política de conservació i esborrat configurable.',
    ],
    disclaimer: 'No afirmem cap certificació ni auditoria externa — encara no se n\'ha fet cap.',
  },

  about: {
    title: 'Sobre InverDocs',
    body: "InverDocs neix a Catalunya per resoldre un problema molt concret: el teu patrimoni viu repartit en deu llocs diferents, i els terminis que l'acompanyen (venciments, renovacions) en cap. Volem unir-ho en un sol lloc, gratuït per a ús personal. Som en fase de validació: abans de construir el producte complet, volem confirmar amb vosaltres que val la pena fer-ho. Encara no som un equip ampli ni tenim un historial — això és, deliberadament, el principi.",
  },


  contact: {
    title: 'Contacte',
    intro: 'Escriu-nos directament; som una empresa petita en fase de validació, així que responem nosaltres mateixos.',
    emailLabel: 'Correu',
    note: "Encara no tenim un equip de suport ampli ni un horari garantit de resposta — t'escriurem tan aviat com puguem.",
  },


  demo: {
    title: 'Demo interactiva',
    intro: 'Mira com es veuria el teu patrimoni i el teu calendari financer, amb dades fictícies.',
    fictitiousBadge: 'Dades fictícies',
    netWorthLabel: 'Patrimoni net (fictici)',
    netWorthValue: '184.300 €',
    netWorthCaption: "Suma d'actius (pis, comptes, inversions) menys deutes (hipoteca pendent).",
    calendarTitle: 'Pròxims terminis (ficticis)',
    events: [
      { label: 'Renovació assegurança de la llar', when: 'En 12 dies' },
      { label: 'Revisió del tipus d\'interès de la hipoteca', when: 'En 1 mes' },
      { label: 'Venciment d\'un dipòsit a termini', when: 'En 2 mesos' },
    ],
    disclaimer:
      'Aquesta demo és totalment estàtica: no es registra cap dada real ni representa el patrimoni d\'una persona de veritat.',
  },

  playground: {
    fictitiousBadge: 'Document fictici — sense validesa',
    create: {
      title: 'Crea un expedient de prova',
      intro:
        'Aquest expedient és real a la base de dades de proves, però cap document és real: tot són fitxers ficticis. Obtindràs dos enllaços: un per a tu i un per al client.',
      templateLabel: 'Tipus de tràmit',
      titleLabel: 'Nom de l\'expedient',
      titlePlaceholder: 'Ex. Pis a l\'Eixample, 3r 2a',
      submitButton: 'Crea l\'expedient',
      submitting: 'Creant...',
      disclaimer: 'No es demana cap dada real ni cap document real. No fa falta registre.',
      errorGeneric: 'No s\'ha pogut crear l\'expedient. Torna-ho a provar.',
      previewLabel: 'Documents que se sol·licitaran al client:',
      customizeButton: 'Personalitza els documents',
      useTemplateButton: 'Torna a la plantilla',
      customDocLabelPlaceholder: 'Ex. Última nòmina',
      customQuantityLabel: 'Quantitat',
      addDocumentButton: 'Afegeix un document',
      removeDocumentLabel: 'Elimina',
      customEmptyError: 'Afegeix almenys un document.',
    },
    templates: {
      rental: {
        label: 'Lloguer',
        defaultTitle: 'Lloguer — Pis a l\'Eixample',
        documents: ['DNI o NIE del llogater', 'Justificant d\'ingressos', 'Vida laboral', 'Aval bancari o fiador'],
      },
      sale: {
        label: 'Compravenda',
        defaultTitle: 'Compravenda — Pis al centre',
        documents: ['DNI o NIE del venedor', 'Nota simple registral', 'Certificat energètic', 'Últim rebut de l\'IBI'],
      },
      mortgage: {
        label: 'Intermediació hipotecària',
        defaultTitle: 'Hipoteca — Client nou',
        documents: ['DNI o NIE', 'Últimes 3 nòmines', 'Vida laboral', 'Extracte bancari dels últims 3 mesos'],
      },
      management: {
        label: 'Gestoria',
        defaultTitle: 'Gestoria — Tràmit nou',
        documents: ['DNI o NIE', 'Escriptura de la propietat', 'Últim rebut de l\'IBI', 'Certificat d\'empadronament'],
      },
    },
    created: {
      title: 'Expedient creat',
      intro: 'Desa aquests dos enllaços: no es poden tornar a mostrar.',
      ownerLinkLabel: 'El teu enllaç (panell de gestió)',
      clientLinkLabel: 'Enllaç per al client',
      copyButton: 'Copia',
      copiedLabel: 'Copiat',
      openOwnerButton: 'Obre el panell',
    },
    manage: {
      title: 'Panell de gestió',
      clientLinkLabel: 'Enllaç per al client',
      refreshButton: 'Actualitza',
      deleteButton: 'Elimina l\'expedient',
      deleteConfirm: 'Vols eliminar aquest expedient de prova? No es pot desfer.',
      statusPending: 'Pendent',
      statusReceived: 'Rebut',
      statusApproved: 'Aprovat',
      statusRejected: 'Rebutjat',
      approveButton: 'Aprova',
      rejectButton: 'Rebutja',
      rejectionReasonLabel: 'Motiu del rebuig',
      rejectionReasonPlaceholder: 'Ex. Document il·legible',
      noDocumentsYet: 'El client encara no ha adjuntat cap document.',
      errorNotFound: 'Aquest expedient no existeix o l\'enllaç no és correcte.',
      errorExpired: 'Aquest expedient de prova ha caducat.',
    },
    client: {
      title: 'Documents sol·licitats',
      intro: 'Adjunta cada document fictici per simular l\'enviament. No es puja cap fitxer real.',
      attachButton: 'Adjunta (fictici)',
      attaching: 'Adjuntant...',
      statusPending: 'Pendent',
      statusReceived: 'Enviat',
      statusApproved: 'Aprovat',
      statusRejected: 'Rebutjat — torna\'l a enviar',
      rejectionReasonPrefix: 'Motiu: ',
      errorNotFound: 'Aquest enllaç no existeix o no és correcte.',
      errorExpired: 'Aquest enllaç ha caducat.',
    },
  },

  auth: {
    fields: {
      email: 'Correu electrònic',
      password: 'Contrasenya',
      newPassword: 'Contrasenya nova',
      mfaCode: 'Codi de verificació (6 xifres)',
    },
    login: {
      title: 'Inicia sessió',
      intro: 'Accedeix al teu compte privat d\'InverDocs.',
      submit: 'Entrar',
      googleButton: 'Continuar amb Google',
      forgotLink: 'Has oblidat la contrasenya?',
      registerPrompt: 'Encara no tens compte?',
      registerLink: 'Demana accés',
      errorInvalidCredentials: 'Correu o contrasenya incorrectes.',
      errorMfaRequired: 'Introdueix el codi de verificació de la teva app d\'autenticació.',
      errorMfaInvalid: 'Codi de verificació incorrecte.',
      errorEmailNotVerified: 'Encara no has confirmat el teu correu. Revisa la safata d\'entrada.',
      errorRateLimited: 'Massa intents. Torna-ho a provar d\'aquí a uns minuts.',
      errorGeneric: 'No s\'ha pogut iniciar sessió. Torna-ho a provar.',
    },
    register: {
      title: 'Demana accés',
      intro: 'InverDocs és gratuït i d\'accés privat mentre validem el producte. Si el teu correu està a la llista d\'accés, pots crear el compte aquí.',
      submit: 'Crear compte',
      googleButton: 'Continuar amb Google',
      loginPrompt: 'Ja tens compte?',
      loginLink: 'Inicia sessió',
      privacyNote: 'En crear el compte acceptes el tractament de les teves dades descrit a la política de privacitat.',
      success: 'Compte creat. Revisa el teu correu per confirmar-lo abans d\'iniciar sessió.',
      errorNotAllowlisted: 'Aquest correu encara no té accés privat. Si vols participar en la validació, escriu-nos des de la pàgina de contacte.',
      errorRateLimited: 'Massa intents. Torna-ho a provar d\'aquí a uns minuts.',
      errorGeneric: 'No s\'ha pogut crear el compte. Torna-ho a provar.',
    },
    forgotPassword: {
      title: 'Recupera la contrasenya',
      intro: 'Introdueix el teu correu i t\'enviarem un enllaç per restablir la contrasenya.',
      submit: 'Enviar enllaç',
      sent: 'Si el correu existeix, rebràs un enllaç per restablir la contrasenya en pocs minuts.',
      backToLogin: 'Tornar a l\'inici de sessió',
    },
    resetPassword: {
      title: 'Restableix la contrasenya',
      intro: 'Tria una contrasenya nova per al teu compte.',
      submit: 'Restablir contrasenya',
      success: 'Contrasenya actualitzada. Ja pots iniciar sessió amb la contrasenya nova.',
      invalid: 'Aquest enllaç ja no és vàlid o ha caducat. Demana\'n un altre.',
      backToLogin: 'Tornar a l\'inici de sessió',
    },
    verifyAccount: {
      title: 'Confirma el teu compte',
      intro: 'Prem el botó per confirmar el teu correu i activar el compte.',
      confirmButton: 'Confirmar compte',
      successTitle: 'Compte confirmat',
      successBody: 'Ja pots iniciar sessió amb el teu correu i contrasenya.',
      errorTitle: 'Enllaç no vàlid',
      errorBody: 'Aquest enllaç ja no és vàlid o ha caducat. Pots demanar-ne un altre a continuació.',
      resendLabel: 'El teu correu',
      resendButton: 'Reenviar confirmació',
      resendSent: 'Si el correu existeix i encara no està confirmat, rebràs un enllaç nou en pocs minuts.',
    },
    app: {
      welcomeTitle: 'Benvingut a InverDocs',
      placeholderBody: 'Aquesta és l\'àrea privada. El patrimoni, el calendari i els documents arribaran en les properes fases — de moment només pots gestionar la teva sessió i la verificació en dos passos.',
      logout: 'Tancar sessió',
      securityLink: 'Seguretat del compte',
      mfaRequiredBanner: 'Com a propietari del compte, has d\'activar la verificació en dos passos per continuar.',
    },
    mfa: {
      setupTitle: 'Verificació en dos passos',
      setupIntro: 'Escaneja aquest codi amb la teva app d\'autenticació (Google Authenticator, 1Password, etc.) o introdueix el secret manualment.',
      secretLabel: 'Secret (entrada manual)',
      scanHint: 'Un cop afegit, introdueix el codi de 6 xifres que mostra l\'app per activar-ho.',
      codeLabel: 'Codi de 6 xifres',
      enableButton: 'Activar verificació en dos passos',
      enabledNotice: 'La verificació en dos passos està activa en aquest compte.',
      requiredForOwner: 'Com a propietari del compte, no es pot desactivar.',
      disableTitle: 'Desactivar verificació en dos passos',
      disableIntro: 'Confirma la teva contrasenya per desactivar-la.',
      disablePasswordLabel: 'Contrasenya actual',
      disableButton: 'Desactivar',
      errorInvalidCode: 'Codi incorrecte. Torna-ho a provar.',
      errorInvalidPassword: 'Contrasenya incorrecta.',
    },
  },

  wealth: {
    nav: { dashboard: 'Resum', assets: 'Actius', liabilities: 'Passius', movements: 'Moviments' },
    common: {
      privacyShow: 'Mostra els imports',
      privacyHide: 'Amaga els imports',
      hiddenValue: '••••••',
      save: 'Desa',
      cancel: 'Cancel·la',
      add: 'Afegeix',
      archive: 'Arxiva',
      errorGeneric: "No s'ha pogut completar l'acció. Torna-ho a provar.",
      errorInvalidAmount: 'Introdueix un import vàlid.',
      today: 'avui',
    },
    dashboard: {
      title: 'El teu patrimoni',
      netWorthLabel: 'Patrimoni net',
      totalAssetsLabel: 'Total actius',
      totalLiabilitiesLabel: 'Total passius',
      debtRatioLabel: 'Endeutament',
      emptyState: 'Encara no has afegit cap actiu ni passiu.',
      assetsBreakdownTitle: 'Distribució dels actius',
      liabilitiesBreakdownTitle: 'Distribució dels passius',
      manageAssetsLink: 'Gestiona els actius',
      manageLiabilitiesLink: 'Gestiona els passius',
      manageMovementsLink: 'Gestiona els moviments',
    },
    assetTypes: {
      inmueble: 'Immoble',
      cuenta: 'Compte bancari',
      efectivo: 'Efectiu',
      fondo: "Fons d'inversió",
      etf: 'ETF',
      acciones: 'Accions',
      cripto: 'Criptomonedes',
      deposito: 'Dipòsit',
      pension: 'Pla de pensions',
      participacion_empresarial: 'Participació empresarial',
      otro: 'Altre',
    },
    liabilityTypes: { hipoteca: 'Hipoteca', prestamo: 'Préstec', otro: 'Altre' },
    assets: {
      title: 'Actius',
      intro: "Afegeix cada actiu que vulguis fer seguir i actualitza'n el valor quan calgui.",
      addButton: 'Afegeix un actiu',
      nameLabel: 'Nom',
      typeLabel: 'Tipus',
      ownershipLabel: 'Titularitat (%)',
      valueLabel: 'Valor (€)',
      currentValueLabel: 'Valor actual',
      emptyState: 'Encara no tens cap actiu registrat.',
      archiveConfirm: "Vols arxivar aquest actiu? Deixarà de comptar en el patrimoni, però l'històric es conserva.",
      updateValueButton: 'Actualitza el valor',
      valueDateLabel: 'Data del valor',
    },
    liabilities: {
      title: 'Passius',
      intro: "Afegeix cada deute que vulguis fer seguir i actualitza'n el saldo pendent quan calgui.",
      addButton: 'Afegeix un passiu',
      nameLabel: 'Nom',
      typeLabel: 'Tipus',
      ownershipLabel: 'Titularitat (%)',
      valueLabel: 'Saldo pendent (€)',
      currentValueLabel: 'Saldo actual',
      emptyState: 'Encara no tens cap passiu registrat.',
      archiveConfirm: "Vols arxivar aquest passiu? Deixarà de comptar en el patrimoni, però l'històric es conserva.",
      updateValueButton: 'Actualitza el saldo',
      valueDateLabel: 'Data del saldo',
    },
    movements: {
      title: 'Moviments',
      intro: "Registra ingressos, despeses, transferències i aportacions. Les transferències i aportacions no compten com a ingrés ni despesa.",
      addButton: 'Afegeix un moviment',
      typeLabel: 'Tipus',
      amountLabel: 'Import (€)',
      dateLabel: 'Data',
      assetLabel: 'Actiu relacionat',
      assetNone: 'Cap',
      categoryLabel: 'Categoria',
      noteLabel: 'Nota',
      principalLabel: 'Amortització (€)',
      interestLabel: 'Interessos (€)',
      emptyState: 'Encara no has registrat cap moviment.',
      errorMortgageSplit: "L'amortització i els interessos han de sumar l'import total.",
    },
    movementTypes: {
      income: 'Ingrés',
      expense: 'Despesa',
      transfer: 'Transferència pròpia',
      contribution: 'Aportació',
      withdrawal: 'Retirada',
      mortgage_payment: "Quota d'hipoteca",
    },
  },

  legalDraftNotice:
    'Aquesta pàgina és un esborrany: encara falta confirmar la identitat legal del responsable del tractament (nom o raó social, NIF i domicili). S\'actualitzarà abans del llançament real.',

  legalNotice: {
    title: 'Avís legal',
    updated: 'Darrera actualització: 4 de desembre de 2026',
    sections: [
      {
        heading: 'Identificació del titular',
        body: 'Titular pendent de confirmar (nom o raó social, NIF i domicili). Mentre aquesta informació no estigui confirmada, aquest lloc web es troba en fase de prellançament i validació, i no s\'ha de considerar un servei comercial plenament operatiu. Pots contactar-nos a hola@inverdocs.com.',
      },
      {
        heading: 'Objecte',
        body: 'Aquest lloc web (inverdocs.com) presenta InverDocs, un projecte en fase de validació: una plataforma personal i gratuïta de gestió de patrimoni i calendari financer. No ofereix encara el producte complet descrit: és una pàgina de presentació i un formulari d\'accés privat per recollir interès real de persones interessades.',
      },
      {
        heading: 'Condicions d\'ús',
        body: 'L\'ús d\'aquest lloc web n\'implica l\'acceptació d\'aquestes condicions. Et comprometes a fer-ne un ús lícit, sense perjudicar els drets de tercers ni el funcionament del lloc. No es permet introduir dades de tercers sense el seu consentiment, ni utilitzar el formulari d\'accés privat amb finalitats diferents de les previstes.',
      },
      {
        heading: 'Propietat intel·lectual',
        body: 'Els continguts d\'aquest lloc (textos, disseny, marca i logotip InverDocs) són propietat del seu creador i no es poden reproduir, distribuir ni modificar sense autorització, excepte quan la llei ho permeti expressament.',
      },
      {
        heading: 'Responsabilitat',
        body: 'Es fan servir dades i documents ficticis a la demo interactiva: cap fitxer real es puja, es desa ni s\'envia. Els preus mostrats són provisionals, orientatius i no contractables mentre el producte estigui en fase de validació. No es garanteix la disponibilitat contínua del lloc ni l\'absència total d\'errors.',
      },
      {
        heading: 'Legislació aplicable',
        body: 'Aquestes condicions es regeixen per la legislació espanyola. Per a qualsevol controvèrsia, les parts se sotmeten als jutjats i tribunals que correspongui segons la normativa aplicable.',
      },
    ],
  },

  privacyPolicy: {
    title: 'Política de privacitat',
    updated: 'Darrera actualització: 4 de desembre de 2026',
    sections: [
      {
        heading: 'Responsable del tractament',
        body: 'Responsable pendent de confirmar (nom o raó social, NIF i domicili). Mentre aquesta informació no estigui confirmada, pots adreçar qualsevol consulta sobre privacitat a hola@inverdocs.com.',
      },
      {
        heading: 'Quines dades tractem',
        body: 'Quan t\'apuntes a l\'accés privat, tractem: el teu correu electrònic i l\'idioma. També registrem dades tècniques d\'atribució (font, campanya, pàgina d\'entrada) si arribes des d\'un enllaç amb paràmetres de seguiment, i la teva adreça IP de manera temporal per prevenir abús del formulari (límit de peticions i verificació anti-robots).',
      },
      {
        heading: 'Finalitat i base jurídica',
        body: 'Tractem aquestes dades per gestionar la llista d\'accés privat, contactar-te sobre el projecte i, si ho indiques expressament, per valorar-te com a candidat a una entrevista o pilot. La base jurídica és el teu consentiment explícit en marcar la casella corresponent del formulari.',
      },
      {
        heading: 'Conservació',
        body: 'Conservem les teves dades mentre puguin ser útils per contactar-te sobre l\'accés privat, o fins que sol·licitis la seva supressió. Pots demanar en qualsevol moment que eliminem les teves dades escrivint a hola@inverdocs.com; la sol·licitud es gestiona manualment des del nostre panell intern.',
      },
      {
        heading: 'A qui cedim les dades',
        body: 'No venem ni cedim les teves dades a tercers amb finalitats comercials. Utilitzem proveïdors tècnics que hi tenen accés com a encarregats del tractament, únicament per prestar el servei: Cloudflare (allotjament, base de dades i protecció anti-robots Turnstile) i Resend (enviament dels correus de verificació).',
      },
      {
        heading: 'Transferències internacionals',
        body: 'Alguns dels proveïdors anteriors poden processar dades en servidors fora de l\'Espai Econòmic Europeu, emparats en els mecanismes de transferència internacional vigents (com les clàusules contractuals tipus de la Comissió Europea).',
      },
      {
        heading: 'Els teus drets',
        body: 'Pots exercir en qualsevol moment els teus drets d\'accés, rectificació, supressió, oposició, limitació i portabilitat escrivint a hola@inverdocs.com. També tens dret a presentar una reclamació davant l\'Agència Espanyola de Protecció de Dades (aepd.es) si consideres que no hem tractat les teves dades correctament.',
      },
      {
        heading: 'Seguretat',
        body: 'Els enllaços de verificació de correu són d\'un sol ús, caduquen a les 24 hores i es generen amb un algoritme criptogràficament segur. L\'accés al nostre panell intern està protegit amb autenticació de doble pas (Cloudflare Access) i només hi accedeix l\'equip del projecte.',
      },
      {
        heading: 'Menors d\'edat',
        body: 'Aquest lloc web no està dirigit a menors de 16 anys. Si ets menor d\'aquesta edat, si us plau no ens enviïs les teves dades.',
      },
      {
        heading: 'Canvis en aquesta política',
        body: 'Podem actualitzar aquesta política a mesura que el projecte avanci; la data de l\'última actualització apareix a dalt d\'aquesta pàgina.',
      },
    ],
  },

  notFound: {
    title: 'Pàgina no trobada',
    body: "Aquesta pàgina no existeix o s'ha mogut.",
    cta: "Torna a l'inici",
  },

  verify: {
    title: 'Confirma el teu correu',
    intro: "Per acabar de registrar-te a l'accés privat, confirma que aquest correu és teu.",
    confirmButton: 'Confirmar correu',
    successTitle: 'Correu confirmat',
    successBody: 'Gràcies, el teu correu ja està verificat.',
    errorTitle: 'Enllaç no vàlid o caducat',
    errorBody: "Aquest enllaç ja no és vàlid. Pots demanar-ne un de nou amb el teu correu.",
    resendLabel: 'El teu correu',
    resendButton: 'Reenviar enllaç de confirmació',
    resendSent: "Si el correu existeix al nostre sistema, t'hem enviat un nou enllaç.",
  },
} satisfies Dictionary;
