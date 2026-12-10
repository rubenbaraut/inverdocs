import type { Dictionary } from '../types';

export default {
  languageSwitchLabel: 'Idioma',
  suggestionTemplate: 'Sembla que prefereixes {lang}. Vols veure aquesta pàgina en {lang}?',
  suggestionAccept: 'Canvia',
  suggestionDismiss: 'No, gràcies',

  nav: {
    solutions: 'Solucions',
    features: 'Funcionalitats',
    pricing: 'Preus',
    demo: 'Demo',
    earlyAccess: 'Accés anticipat',
    menuLabel: 'Obre el menú',
  },

  footerNav: {
    howItWorks: 'Com funciona',
    integrations: 'Integracions',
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
    demoTitle: 'Demo interactiva',
    demoBody: 'Prova el flux complet amb un expedient fictici, sense pujar cap fitxer real.',
    demoCta: 'Prova la demo',
    sectorsTitle: 'Pensat per al teu sector',
    sectorsBody:
      "Cada sector té els seus propis documents, terminis i maldecaps. InverDocs s'adapta al teu, no al revés.",
    sectorsCta: 'Veure tots els sectors',
    sectorsOtherTitle: 'Tens un cas diferent?',
    sectorsOtherBody: "Escriu-nos directament — t'expliquem si encaixa.",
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
      valueProp: "InverDocs no és un lloc on guardar documents: és qui t'estalvia perseguir-los per correu i WhatsApp.",
      useCases: [
        'Lloguer: demana DNI, nòmines i contracte de feina al candidat amb un sol enllaç.',
        "Compravenda: reclama escriptura, cèdula d'habitabilitat i certificat energètic sense perseguir el propietari per correu.",
        "Renovació de contracte: torna a demanar només els documents caducats, sense refer tot l'expedient.",
      ],
      docExamples: [
        'DNI o NIE del candidat',
        'Últimes 3 nòmines',
        'Contracte de feina vigent',
        'Justificant de domiciliació bancària',
      ],
      howItWorks: [
        { title: 'Tria la plantilla', body: 'Selecciona lloguer o compravenda i la llista de documents es genera sola.' },
        { title: "Envia l'enllaç", body: 'El client puja els documents amb un enllaç únic, sense compte ni contrasenya.' },
        { title: "Segueix l'expedient", body: "Veus a l'instant què ha arribat i què falta encara." },
      ],
      comparisonTraditional: [
        'Demanar documents un per un per correu o WhatsApp',
        'Perdre el fil de qui ha enviat què',
        'Trucar per recordar els documents pendents',
        "Refer tot l'expedient si es perd algun fitxer",
      ],
      comparisonInverdocs: [
        'Un sol enllaç amb tota la llista de documents',
        'Estat de cada document a la vista, en temps real',
        'Recordatoris sense haver de trucar',
        'Expedient sempre accessible, sense refer-lo',
      ],
      benefits: [
        'Menys temps administratiu per operació',
        'Candidats i propietaris que saben exactament què els falta',
        "Historial de l'expedient sempre a mà",
        'Menys documents perduts entre converses',
      ],
      pricingNote:
        "Encara estem en accés anticipat: els preus definitius es confirmaran abans del llançament. Apunta't per assegurar-te les condicions inicials.",
      faqs: [
        {
          q: 'Els meus clients necessiten crear un compte?',
          a: 'No. Reben un enllaç i pugen els documents directament, sense registre.',
        },
        {
          q: 'Puc fer servir la meva pròpia llista de documents?',
          a: 'Sí, pots personalitzar la llista per cada expedient, amb la quantitat que necessitis de cada document.',
        },
        {
          q: 'Què passa amb els documents un cop rebuts?',
          a: "Es poden veure des de l'expedient; aquesta demo encara no inclou emmagatzematge a llarg termini ni integracions amb el teu CRM.",
        },
        {
          q: 'Quan estarà disponible per a tothom?',
          a: "Ara pots provar-ho amb dades fictícies des d'aquesta pàgina; l'accés anticipat et dona prioritat quan obrim el producte complet.",
        },
      ],
      finalCta: 'Prova-ho ara amb un expedient de lloguer fictici',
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
      valueProp:
        "InverDocs no és un gestor documental: és qui t'estalvia perseguir nòmines, extractes i impostos per tancar l'expedient.",
      useCases: [
        'Hipoteca per a assalariat: demana nòmines, contracte i vida laboral en un sol enviament.',
        'Hipoteca per a autònom: reclama declaracions trimestrals i renda sense anar client per client.',
        'Doble titular: cada titular rep el seu propi enllaç i puja només els seus documents.',
      ],
      docExamples: [
        'Últimes 3 nòmines',
        'Declaració de la renda',
        'Vida laboral',
        'Extractes bancaris dels últims 3 mesos',
      ],
      howItWorks: [
        { title: "Tria la plantilla d'hipoteca", body: 'La llista de documents necessaris es genera automàticament.' },
        { title: "Envia l'enllaç al client", body: 'Cada titular puja els seus documents sense compte ni contrasenya.' },
        { title: "Fes seguiment de l'expedient", body: 'Saps a l\'instant quins documents falten per tancar el dossier.' },
      ],
      comparisonTraditional: [
        'Perseguir nòmines i extractes per correu o telèfon',
        'Repetir la petició quan un document caduca',
        'No saber si el client ja ho ha enviat tot',
        'Dossiers incomplets que endarrereixen el banc',
      ],
      comparisonInverdocs: [
        'Llista de documents clara des del primer dia',
        'Estat de cada document, titular per titular',
        'Avisos sense haver de trucar',
        "Dossier complet abans d'enviar-lo al banc",
      ],
      benefits: [
        "Menys temps buscant documents abans d'enviar el dossier",
        'Clients que saben exactament què els falta',
        'Menys anades i vingudes per correu',
        'Expedients més ràpids de tancar',
      ],
      pricingNote:
        "Preus encara pendents de confirmació durant l'accés anticipat. Apunta't per assegurar les condicions inicials.",
      faqs: [
        {
          q: 'Puc gestionar diversos titulars en el mateix expedient?',
          a: 'Sí, cada titular pot rebre el seu propi enllaç per pujar només els documents que li corresponen.',
        },
        {
          q: 'Els documents es validen automàticament?',
          a: "Aquesta demo mostra l'estat de rebut o pendent; la validació de contingut no forma part de la demo actual.",
        },
        {
          q: "Es connecta amb el banc o l'entitat?",
          a: 'No, ara mateix no hi ha cap integració bancària activa; és una demostració del flux de recollida de documents.',
        },
        {
          q: 'Quan podré fer-ho servir amb clients reals?',
          a: "Encara estem validant el producte. Prova-ho amb dades fictícies i apunta't a l'accés anticipat per ser dels primers.",
        },
      ],
      finalCta: "Prova-ho ara amb un expedient d'hipoteca fictici",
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
      valueProp: "InverDocs no és un arxiu de comunitats: és qui t'estalvia perseguir cada propietari per correu per aconseguir el que falta.",
      useCases: [
        'Nova comunitat: demana escriptura, IBI i dades de contacte a cada propietari amb un sol enllaç.',
        'Renovació d\'assegurança: reclama pòlisses i rebuts actualitzats sense trucar comunitat per comunitat.',
        'Canvi de proveïdor: demana pressupostos i documentació del nou proveïdor en un sol expedient.',
      ],
      docExamples: [
        'Escriptura de la propietat',
        "Últim rebut de l'IBI",
        "Certificat d'empadronament",
        "Pòlissa d'assegurança de la comunitat",
      ],
      howItWorks: [
        { title: 'Tria la plantilla de gestoria', body: 'La llista de documents necessaris es genera automàticament.' },
        { title: 'Envia l\'enllaç a cada propietari', body: 'Cada propietari puja els seus documents sense compte ni contrasenya.' },
        { title: 'Segueix totes les comunitats', body: "Veus d'un cop d'ull quins propietaris encara no han enviat res." },
      ],
      comparisonTraditional: [
        'Trucar o escriure comunitat per comunitat per demanar documents',
        'Papers i correus repartits entre diverses persones',
        "No saber qui ha enviat l'assegurança renovada",
        'Repetir la mateixa petició cada any',
      ],
      comparisonInverdocs: [
        'Un enllaç per propietari, sense trucades',
        'Documentació de cada comunitat centralitzada',
        'Estat de cada propietari a la vista',
        'Mateixa plantilla reutilitzable any rere any',
      ],
      benefits: [
        'Menys trucades per demanar papers',
        'Propietaris que saben exactament què han d\'enviar',
        'Documentació de cada comunitat sempre localitzable',
        'Menys temps perdut entre comunitats diferents',
      ],
      pricingNote:
        "Encara estem en accés anticipat: els preus definitius es confirmaran abans del llançament. Apunta't per assegurar-te les condicions inicials.",
      faqs: [
        {
          q: 'Puc gestionar diverses comunitats alhora?',
          a: 'Sí, cada comunitat és un expedient independent amb el seu propi enllaç per propietari.',
        },
        {
          q: 'Els propietaris necessiten crear un compte?',
          a: 'No. Reben un enllaç i pugen els documents directament, sense registre.',
        },
        {
          q: 'Puc reutilitzar la mateixa llista de documents?',
          a: 'Sí, pots personalitzar-la una vegada i fer-la servir com a plantilla per a properes comunitats.',
        },
        {
          q: 'Quan estarà disponible per a tothom?',
          a: "Ara pots provar-ho amb dades fictícies des d'aquesta pàgina; l'accés anticipat et dona prioritat quan obrim el producte complet.",
        },
      ],
      finalCta: 'Prova-ho ara amb un expedient de comunitat fictici',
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
      valueProp: "InverDocs no és un gestor documental: és qui t'estalvia perseguir factures i documentació laboral client per client.",
      useCases: [
        'Tancament trimestral: demana factures i documentació fiscal a cada client amb un sol enllaç.',
        'Nòmines del mes: reclama els justificants que falten sense trucar un per un.',
        "Alta d'un client nou: recull tota la documentació inicial en un sol expedient.",
      ],
      docExamples: [
        'DNI o NIE',
        'Últimes factures emeses i rebudes',
        "Últim rebut de l'IBI",
        "Certificat d'empadronament",
      ],
      howItWorks: [
        { title: 'Tria la plantilla de gestoria', body: 'La llista de documents necessaris es genera automàticament.' },
        { title: "Envia l'enllaç al client", body: 'Cada client puja els seus documents sense compte ni contrasenya.' },
        { title: 'Segueix tots els clients', body: "Veus d'un cop d'ull qui encara no ha enviat res abans del tancament." },
      ],
      comparisonTraditional: [
        'Perseguir factures per correu client a client',
        'Tancaments endarrerits per documents pendents',
        'No saber qui ha enviat la documentació del mes',
        'Repetir la mateixa petició cada tancament',
      ],
      comparisonInverdocs: [
        'Un enllaç per client, sense perseguir-lo',
        'Documentació de cada client centralitzada',
        'Estat de cada client a la vista abans del tancament',
        'Mateixa plantilla reutilitzable cada mes',
      ],
      benefits: [
        'Menys temps perseguint documents cada tancament',
        'Clients que saben exactament què han d\'enviar',
        'Documentació de cada client sempre localitzable',
        'Tancaments més puntuals',
      ],
      pricingNote:
        "Encara estem en accés anticipat: els preus definitius es confirmaran abans del llançament. Apunta't per assegurar-te les condicions inicials.",
      faqs: [
        {
          q: 'Puc gestionar molts clients alhora?',
          a: 'Sí, cada client té el seu propi expedient i enllaç independent.',
        },
        {
          q: 'Els meus clients necessiten crear un compte?',
          a: 'No. Reben un enllaç i pugen els documents directament, sense registre.',
        },
        {
          q: 'Puc fer servir la mateixa llista cada tancament?',
          a: 'Sí, pots personalitzar-la una vegada i reutilitzar-la com a plantilla.',
        },
        {
          q: 'Quan estarà disponible per a tothom?',
          a: "Ara pots provar-ho amb dades fictícies des d'aquesta pàgina; l'accés anticipat et dona prioritat quan obrim el producte complet.",
        },
      ],
      finalCta: 'Prova-ho ara amb un expedient de gestoria fictici',
    },
    landlord: {
      name: 'Propietaris particulars',
      tagline: 'Un missatge per a tots. Un enllaç per a cadascú.',
      intro:
        'Quan publiques un pis de lloguer, desenes de persones hi apliquen el mateix dia. Crea un expedient i comparteix-ne un enllaç individual amb cada interessat, sense repetir la mateixa conversa una vegada i una altra.',
      painPoints: [
        'Desenes de missatges repetits cada vegada que publiques un anunci',
        'Documentació de cada interessat barrejada entre correu i WhatsApp',
        'Difícil comparar qui té tota la documentació abans de decidir',
      ],
      cta: 'Veure com funciona per a propietaris particulars',
      valueProp: "InverDocs no és un lloc on guardar documents: és qui t'estalvia repetir la mateixa conversa amb cada interessat.",
      useCases: [
        'Publiques un anunci: envia el mateix enllaç a tots els interessats que escriuen el primer dia.',
        "Compares candidats: veus d'un cop d'ull qui ja ha enviat tota la documentació i qui no.",
        "Tries l'inquilí: comparteixes l'expedient només amb la persona escollida.",
      ],
      docExamples: ['DNI o NIE del candidat', "Justificant d'ingressos", 'Vida laboral', 'Aval bancari o fiador'],
      howItWorks: [
        { title: 'Tria la plantilla de lloguer', body: 'La llista de documents necessaris es genera automàticament.' },
        { title: 'Comparteix el mateix enllaç', body: "Cada interessat l'obre i puja els seus documents per separat." },
        { title: 'Compara qui té l\'expedient complet', body: 'Veus a l\'instant qui ha enviat tot i qui encara no.' },
      ],
      comparisonTraditional: [
        'Repetir la mateixa explicació a cada persona que escriu',
        'Documents de diferents candidats barrejats al mateix xat',
        'No saber qui ha enviat tot i qui no',
        'Decidir sense tenir tota la informació a mà',
      ],
      comparisonInverdocs: [
        'Un sol enllaç per a tots els interessats',
        'Documents de cada candidat separats automàticament',
        'Estat de cada candidat a la vista',
        'Decisió més fàcil amb tota la informació junta',
      ],
      benefits: [
        'Menys missatges repetits per cada anunci',
        'Candidats que saben exactament què han d\'enviar',
        'Comparació més senzilla entre candidats',
        'Menys temps per tancar el lloguer',
      ],
      pricingNote:
        "Encara estem en accés anticipat: els preus definitius es confirmaran abans del llançament. Apunta't per assegurar-te les condicions inicials.",
      faqs: [
        {
          q: 'Puc compartir el mateix enllaç amb diversos interessats?',
          a: 'Sí, cada persona que l\'obre puja els seus propis documents per separat.',
        },
        {
          q: 'Els interessats necessiten crear un compte?',
          a: 'No. Obren l\'enllaç i pugen els documents directament, sense registre.',
        },
        {
          q: 'Què passa si rebo molts candidats?',
          a: "Pots veure l'estat de cadascun des del mateix expedient, sense obrir converses per separat.",
        },
        {
          q: 'Quan estarà disponible per a tothom?',
          a: "Ara pots provar-ho amb dades fictícies des d'aquesta pàgina; l'accés anticipat et dona prioritat quan obrim el producte complet.",
        },
      ],
      finalCta: 'Prova-ho ara amb un expedient de lloguer fictici',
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
      landlord: 'Propietari particular',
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
    verificationNote: "T'enviarem un correu per confirmar la teva adreça. No compartirem el teu correu amb tercers.",
    errorGeneric: "No hem pogut enviar el formulari. Torna-ho a provar en uns minuts.",
  },

  features: {
    title: 'Funcionalitats',
    intro: 'El que fa InverDocs útil des del primer expedient.',
    items: [
      {
        title: 'Plantilles per sector',
        body: 'Tria la plantilla del teu sector i comença amb els documents que ja saps que necessitaràs.',
      },
      {
        title: 'Enllaç únic revocable',
        body: 'Un enllaç per expedient, sense compte per al client, que pots revocar quan calgui.',
      },
      {
        title: 'Seguiment en temps real',
        body: "Veus l'estat de cada expedient i què falta, sense haver de preguntar.",
      },
      {
        title: 'Recordatoris automàtics',
        body: "Disponible als plans Professional i Business: recordatoris perquè el client no s'oblidi.",
      },
      {
        title: 'Equips i permisos',
        body: 'Disponible al pla Business: diversos usuaris amb permisos diferenciats.',
      },
    ],
  },

  security: {
    title: 'Seguretat',
    intro: 'Separem clarament el que ja és real avui (aquesta web) del que està previst per al futur producte.',
    currentTitle: 'En aquesta web, avui',
    currentItems: [
      'Connexió xifrada (HTTPS) servida per Cloudflare.',
      "El formulari d'accés anticipat ja desa les teves dades i t'envia un correu de verificació real, amb enllaços d'un sol ús que caduquen a les 24 hores.",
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
    body: "InverDocs neix a Catalunya per resoldre un problema molt concret: la recopilació de documents amb clients consumeix massa temps a professionals de sectors com l'immobiliari, les hipoteques, l'administració de finques i les gestories. Som en fase de validació: abans de construir el producte complet, volem confirmar amb vosaltres que val la pena fer-ho. Encara no som un equip ampli ni tenim un historial — això és, deliberadament, el principi.",
  },

  howItWorks: {
    title: 'Com funciona',
    intro: 'Tres passos, sense que el teu client necessiti cap compte.',
  },

  integrationsPage: {
    title: 'Emmagatzematge i integracions',
    intro: 'Els documents es guarden al teu propi espai, no al nostre.',
  },

  contact: {
    title: 'Contacte',
    intro: 'Escriu-nos directament; som una empresa petita en fase de validació, així que responem nosaltres mateixos.',
    emailLabel: 'Correu',
    note: "Encara no tenim un equip de suport ampli ni un horari garantit de resposta — t'escriurem tan aviat com puguem.",
  },

  demo: {
    title: 'Demo interactiva',
    intro: 'Prova el flux sencer amb un expedient fictici. No es puja cap fitxer real ni es demana cap dada real.',
    caseLabel: 'Expedient fictici',
    caseName: 'Lloguer — Pis a l\'Eixample, 3r 2a',
    createLinkButton: "Crea l'enllaç fictici",
    linkLabel: 'Enllaç fictici per al llogater',
    linkValue: 'inverdocs.com/d/demo-7f3a2b',
    docsTitle: 'Documents sol·licitats (ficticis)',
    docs: [
      { id: 'id', label: 'DNI o NIE' },
      { id: 'payslips', label: 'Últimes 3 nòmines' },
      { id: 'contract', label: 'Contracte de treball' },
      { id: 'guarantee', label: 'Aval bancari o fiador' },
    ],
    statusPending: 'Pendent',
    statusReceived: 'Rebut',
    sendButton: "Envia l'enllaç (simulat)",
    progressTitle: "Progrés de l'expedient",
    markReceivedHint: "Clica un document per simular que s'ha rebut.",
    reminderButton: 'Envia un recordatori (simulat)',
    reminderSent: "Recordatori simulat enviat — no s'ha enviat cap correu real.",
    reviewTitle: 'Revisió',
    reviewComplete: "Tots els documents ficticis estan marcats com a rebuts. Pots marcar l'expedient com a revisat.",
    reviewPending: 'Encara falten documents per rebre.',
    resetButton: 'Reinicia la demo',
    disclaimer:
      'Aquesta demo és totalment local: no es puja cap fitxer, no es desa ni s\'envia cap dada, i no representa un client ni un expedient real.',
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
        body: 'Aquest lloc web (inverdocs.com) presenta InverDocs, un projecte en fase de validació comercial. No ofereix encara el producte complet descrit: és una pàgina de presentació i un formulari d\'accés anticipat per recollir interès real de professionals dels sectors immobiliari, hipotecari, d\'administració de finques, de gestoria i de lloguer particular.',
      },
      {
        heading: 'Condicions d\'ús',
        body: 'L\'ús d\'aquest lloc web n\'implica l\'acceptació d\'aquestes condicions. Et comprometes a fer-ne un ús lícit, sense perjudicar els drets de tercers ni el funcionament del lloc. No es permet introduir dades de tercers sense el seu consentiment, ni utilitzar el formulari d\'accés anticipat amb finalitats diferents de les previstes.',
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
        body: 'Quan t\'apuntes a l\'accés anticipat, tractem: el teu correu electrònic, el sector professional que indiques, l\'idioma, i opcionalment el pla pel qual mostres interès. També registrem dades tècniques d\'atribució (font, campanya, pàgina d\'entrada) si arribes des d\'un enllaç amb paràmetres de seguiment, i la teva adreça IP de manera temporal per prevenir abús del formulari (límit de peticions i verificació anti-robots).',
      },
      {
        heading: 'Finalitat i base jurídica',
        body: 'Tractem aquestes dades per gestionar la llista d\'accés anticipat, contactar-te sobre el projecte i, si ho indiques expressament, per valorar-te com a candidat a una entrevista o pilot. La base jurídica és el teu consentiment explícit en marcar la casella corresponent del formulari.',
      },
      {
        heading: 'Conservació',
        body: 'Conservem les teves dades mentre puguin ser útils per contactar-te sobre l\'accés anticipat, o fins que sol·licitis la seva supressió. Pots demanar en qualsevol moment que eliminem les teves dades escrivint a hola@inverdocs.com; la sol·licitud es gestiona manualment des del nostre panell intern.',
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
    intro: "Per acabar de registrar-te a l'accés anticipat, confirma que aquest correu és teu.",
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
