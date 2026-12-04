import type { Dictionary } from '../types';

export default {
  languageSwitchLabel: 'Lingua',
  suggestionTemplate: 'Sembra che tu preferisca {lang}. Vuoi vedere questa pagina in {lang}?',
  suggestionAccept: 'Cambia',
  suggestionDismiss: 'No grazie',

  nav: {
    solutions: 'Soluzioni',
    features: 'Funzionalità',
    pricing: 'Prezzi',
    demo: 'Demo',
    earlyAccess: 'Accesso anticipato',
  },

  footerNav: {
    howItWorks: 'Come funziona',
    integrations: 'Integrazioni',
    security: 'Sicurezza',
    about: 'Chi siamo',
    contact: 'Contatti',
  },

  footer: {
    identity: 'Creato in Catalogna. Pensato per professionisti ovunque.',
    prelaunchNotice: 'InverDocs è in fase di pre-lancio — non è ancora un prodotto disponibile.',
  },

  home: {
    heroEyebrow: 'Pre-lancio',
    tagline: 'Meno scartoffie. Più business.',
    heroSubtitle:
      'Un link revocabile per far caricare i documenti ai tuoi clienti — tu smetti di inseguirli via e-mail e WhatsApp.',
    ctaPrimary: 'Accesso anticipato',
    ctaSecondary: 'Come funziona',
    problemTitle: 'Il problema non è il cliente. È come gli chiedi i documenti.',
    problemBody:
      "E-mail sparse, messaggi WhatsApp persi, cartelle che non tornano mai. Ogni pratica diventa una caccia ai documenti che non dovrebbe essere necessaria.",
    stepsTitle: 'Come funziona',
    steps: [
      { title: 'Crea la pratica', body: 'Scegli il modello del tuo settore e i documenti necessari.' },
      { title: 'Invia il link', body: 'Il tuo cliente riceve un link unico, senza bisogno di creare un account.' },
      {
        title: 'Monitora',
        body: 'Vedi cosa manca, invia promemoria e ricevi un avviso quando la pratica è completa.',
      },
    ],
    demoTitle: 'Demo interattiva',
    demoBody: 'Prova il flusso completo con una pratica fittizia, senza caricare alcun file reale.',
    demoCta: 'Prova la demo',
    sectorsTitle: 'Pensato per il tuo settore',
    sectorsBody:
      'Ogni settore ha i propri documenti, scadenze e grattacapi. InverDocs si adatta al tuo, non il contrario.',
    sectorsCta: 'Vedi tutti i settori',
    benefitsTitle: 'Perché InverDocs',
    benefits: [
      {
        title: 'Un link, non dieci e-mail',
        body: "Un unico link revocabile sostituisce l'infinita catena di e-mail e messaggi.",
      },
      {
        title: 'Monitoraggio automatico',
        body: 'Vedi in ogni momento cosa manca e chi deve completarlo, senza doverlo chiedere tu.',
      },
      {
        title: 'Il tuo archivio',
        body: 'I documenti vengono salvati sul tuo Drive, OneDrive o Dropbox — non sui nostri server.',
      },
      {
        title: "Si affianca a ciò che usi già",
        body: "Non è un nuovo CRM né un nuovo ERP: funziona insieme a ciò che hai già.",
      },
    ],
    integrationsTitle: 'Archiviazione e integrazioni previste',
    integrationsBody: 'È prevista una connessione con Google Drive, OneDrive e Dropbox.',
    integrationsNote: 'Pre-lancio — non ancora implementato.',
    languagesTitle: 'Nella tua lingua',
    languagesBody: 'Disponibile in catalano, spagnolo, inglese, francese, tedesco, italiano e portoghese.',
    pricingTeaserTitle: 'Prezzi indicativi',
    pricingTeaserBody: 'Prezzi provvisori in EUR al mese + IVA, mentre validiamo il prodotto con voi.',
    pricingTeaserCta: 'Vedi i prezzi',
    faqTitle: 'Domande frequenti',
    faq: [
      {
        q: 'È già un prodotto disponibile?',
        a: "No. Siamo in fase di validazione pre-lancio; l'accesso anticipato ti permette di essere tra i primi all'apertura.",
      },
      {
        q: 'Dove vengono salvati i miei documenti?',
        a: 'Previsto sul tuo Drive, OneDrive o Dropbox — non ancora implementato.',
      },
      { q: 'Iscrivermi comporta qualche impegno?', a: "No. L'accesso anticipato non ha costi né impegni." },
    ],
    finalCtaTitle: 'Vuoi essere tra i primi?',
    finalCtaBody: 'Iscriviti all’accesso anticipato — senza costi né impegni.',
    finalCtaButton: 'Accesso anticipato',
  },

  solutions: {
    title: 'Soluzioni per settore',
    intro: 'Ogni professione ha i propri documenti e scadenze. Scegli il tuo settore.',
  },

  sectors: {
    realEstate: {
      name: 'Agenzie immobiliari',
      tagline: 'Dedica più tempo a chiudere trattative, non a inseguire documenti.',
      intro:
        'Affitti e compravendite comportano documentazione sparsa, e candidati e proprietari diversi ad ogni trattativa.',
      painPoints: [
        'Documentazione sparsa tra e-mail e WhatsApp',
        'Candidati e proprietari con requisiti diversi',
        'Monitoraggio manuale delle pratiche aperte',
      ],
      cta: 'Scopri come funziona per le agenzie immobiliari',
    },
    mortgage: {
      name: 'Mediatori creditizi',
      tagline: 'Meno documenti in sospeso. Più mutui erogati.',
      intro:
        'Le pratiche di mutuo dipendono da documentazione lavorativa, fiscale e bancaria che spesso arriva incompleta.',
      painPoints: [
        "Pratiche incomplete che bloccano l'erogazione",
        'Documentazione lavorativa, fiscale e bancaria sparsa',
        'Promemoria manuali al cliente',
      ],
      cta: 'Scopri come funziona per i mediatori creditizi',
    },
    property: {
      name: 'Amministratori di condominio',
      tagline: 'Gestisci i condomini, non le e-mail in sospeso.',
      intro: 'Ogni condominio comporta titolarità, fornitori e assicurazioni da tenere aggiornati.',
      painPoints: [
        'Titolarità e fornitori sparsi',
        'Assicurazioni e documenti da verificare',
        'Comunicazione ripetitiva con ogni proprietario',
      ],
      cta: 'Scopri come funziona per gli amministratori di condominio',
    },
    accounting: {
      name: 'Studi di consulenza',
      tagline: 'I tuoi clienti, aggiornati. Anche i tuoi documenti.',
      intro:
        'Fatture, chiusure e documentazione lavorativa e fiscale arrivano da ogni cliente in momenti diversi.',
      painPoints: [
        'Fatture e documentazione sparse per cliente',
        'Chiusure che dipendono da documenti in sospeso',
        'Documentazione lavorativa e fiscale ricorrente',
      ],
      cta: 'Scopri come funziona per gli studi di consulenza',
    },
    landlord: {
      name: 'Proprietari privati',
      tagline: 'Un solo messaggio per tutti. Un link per ciascuno.',
      intro:
        'Quando pubblichi un annuncio di affitto, decine di persone si candidano lo stesso giorno. Crea una pratica e condividi un link individuale con ogni candidato, invece di ripetere la stessa conversazione ogni volta.',
      painPoints: [
        'Decine di messaggi ripetuti ogni volta che pubblichi un annuncio',
        'Documenti di ogni candidato sparsi tra email e WhatsApp',
        'Difficile confrontare chi ha la documentazione completa prima di decidere',
      ],
      cta: 'Scopri come funziona per i proprietari privati',
    },
  },

  pricing: {
    title: 'Prezzi indicativi',
    intro:
      "Prezzi provvisori in EUR al mese + IVA, mentre validiamo il prodotto. Nessun addebito né impegno iscrivendosi all'accesso anticipato.",
    prelaunchNote: 'Pre-lancio — prezzi soggetti a modifiche prima del lancio.',
    plans: [
      {
        id: 'starter',
        name: 'Starter',
        price: '29€/mese',
        features: ['1 utente', '10 pratiche attive', 'Modelli, link e monitoraggio'],
        cta: 'Scegli Starter',
      },
      {
        id: 'professional',
        name: 'Professional',
        price: '49€/mese',
        features: ['3 utenti', '50 pratiche attive', 'Promemoria e personalizzazione'],
        cta: 'Scegli Professional',
        highlighted: true,
      },
      {
        id: 'business',
        name: 'Business',
        price: '99€/mese',
        features: ['10 utenti', '200 pratiche attive', 'Team e permessi avanzati'],
        cta: 'Scegli Business',
      },
    ],
  },

  earlyAccess: {
    title: 'Accesso anticipato',
    intro: 'Iscriviti per essere tra i primi a provare InverDocs. Senza costi né impegni.',
    emailLabel: 'E-mail professionale',
    sectorLabel: 'Settore',
    sectorOptions: {
      realEstate: 'Agenzie immobiliari',
      mortgage: 'Mediatori creditizi',
      property: 'Amministratori di condominio',
      accounting: 'Studi di consulenza',
      landlord: 'Proprietario privato',
      other: 'Altro',
    },
    planLabel: 'Piano di interesse (facoltativo)',
    planOptions: {
      unknown: 'Non lo so ancora',
      starter: 'Starter',
      professional: 'Professional',
      business: 'Business',
    },
    consentText: 'Inviando, accetti che ti contattiamo per InverDocs. Non condivideremo la tua e-mail con terzi.',
    submitLabel: 'Invia',
    successTitle: 'Grazie!',
    successBody: "Abbiamo registrato il tuo interesse. Ti contatteremo all'apertura dell'accesso anticipato.",
    verificationNote: 'Ti invieremo un\'email per confermare il tuo indirizzo. Non condivideremo la tua email con terzi.',
    errorGeneric: 'Non siamo riusciti a inviare il modulo. Riprova tra qualche minuto.',
  },

  features: {
    title: 'Funzionalità',
    intro: 'Ciò che rende utile InverDocs fin dalla prima pratica.',
    items: [
      {
        title: 'Modelli per settore',
        body: 'Scegli il modello del tuo settore e parti con i documenti che sai già ti serviranno.',
      },
      {
        title: 'Un link unico revocabile',
        body: 'Un link per pratica, senza account per il cliente, revocabile quando serve.',
      },
      {
        title: 'Monitoraggio in tempo reale',
        body: 'Vedi lo stato di ogni pratica e cosa manca, senza doverlo chiedere.',
      },
      {
        title: 'Promemoria automatici',
        body: 'Disponibile nei piani Professional e Business: promemoria perché il cliente non dimentichi.',
      },
      {
        title: 'Team e permessi',
        body: 'Disponibile nel piano Business: più utenti con permessi differenziati.',
      },
    ],
  },

  security: {
    title: 'Sicurezza',
    intro: 'Separiamo chiaramente ciò che è già reale oggi (questo sito) da ciò che è previsto per il futuro prodotto.',
    currentTitle: 'Su questo sito, oggi',
    currentItems: [
      'Connessione cifrata (HTTPS) fornita da Cloudflare.',
      'Questa pagina non ha un backend: il modulo di accesso anticipato non salva né invia ancora alcun dato.',
      'In questa fase non esistono account utente, password né documenti reali.',
    ],
    plannedTitle: 'Previsto per il futuro prodotto (non ancora implementato)',
    plannedItems: [
      'I tuoi documenti verrebbero salvati sul tuo Drive, OneDrive o Dropbox — non sui nostri server.',
      'Accesso amministrativo protetto con autenticazione forte (Cloudflare Access) e token verificati ad ogni richiesta.',
      'Protezione anti-bot (Turnstile) sui moduli pubblici.',
      'Minimizzazione dei dati, log senza informazioni sensibili, e politica di conservazione ed eliminazione configurabile.',
    ],
    disclaimer: "Non dichiariamo alcuna certificazione né audit esterno — non ne è stato ancora svolto nessuno.",
  },

  about: {
    title: 'Chi siamo',
    body: 'InverDocs nasce in Catalogna per risolvere un problema molto concreto: raccogliere documenti dai clienti richiede troppo tempo ai professionisti di settori come immobiliare, mediazione creditizia, amministrazione di condomini e consulenza fiscale. Siamo in fase di validazione: prima di costruire il prodotto completo, vogliamo confermare con voi che valga la pena farlo. Non siamo ancora un team ampio né abbiamo una storia alle spalle — è, deliberatamente, il punto di partenza.',
  },

  howItWorks: {
    title: 'Come funziona',
    intro: 'Tre passaggi, senza che il tuo cliente debba creare un account.',
  },

  integrationsPage: {
    title: 'Archiviazione e integrazioni',
    intro: 'I documenti vengono salvati nel tuo spazio, non nel nostro.',
  },

  contact: {
    title: 'Contatti',
    intro: 'Scrivici direttamente; siamo una piccola azienda in fase di validazione, quindi rispondiamo noi stessi.',
    emailLabel: 'Email',
    note: 'Non abbiamo ancora un team di supporto ampio né un tempo di risposta garantito — ti risponderemo appena possibile.',
  },

  demo: {
    title: 'Demo interattiva',
    intro: 'Prova il flusso completo con una pratica fittizia. Nessun file reale viene caricato e nessun dato reale viene richiesto.',
    caseLabel: 'Pratica fittizia',
    caseName: "Affitto — Appartamento nell'Eixample, 3° piano",
    createLinkButton: 'Crea il link fittizio',
    linkLabel: "Link fittizio per l'inquilino",
    linkValue: 'inverdocs.com/d/demo-7f3a2b',
    docsTitle: 'Documenti richiesti (fittizi)',
    docs: [
      { id: 'id', label: "Carta d'identità o passaporto" },
      { id: 'payslips', label: 'Ultime 3 buste paga' },
      { id: 'contract', label: 'Contratto di lavoro' },
      { id: 'guarantee', label: 'Garanzia bancaria o garante' },
    ],
    statusPending: 'In attesa',
    statusReceived: 'Ricevuto',
    sendButton: 'Invia il link (simulato)',
    progressTitle: 'Avanzamento della pratica',
    markReceivedHint: 'Clicca su un documento per simulare che sia stato ricevuto.',
    reminderButton: 'Invia un promemoria (simulato)',
    reminderSent: 'Promemoria simulato inviato — non è stata inviata alcuna email reale.',
    reviewTitle: 'Revisione',
    reviewComplete: 'Tutti i documenti fittizi sono contrassegnati come ricevuti. Puoi contrassegnare la pratica come revisionata.',
    reviewPending: 'Mancano ancora documenti da ricevere.',
    resetButton: 'Reimposta la demo',
    disclaimer:
      'Questa demo è interamente locale: nessun file viene caricato, nessun dato viene salvato o inviato, e non rappresenta alcun cliente o pratica reale.',
  },

  notFound: {
    title: 'Pagina non trovata',
    body: 'Questa pagina non esiste o è stata spostata.',
    cta: 'Torna alla home',
  },

  verify: {
    title: 'Conferma la tua email',
    intro: "Per completare l'iscrizione all'accesso anticipato, conferma che questa email è tua.",
    confirmButton: 'Conferma email',
    successTitle: 'Email confermata',
    successBody: 'Grazie, la tua email è ora verificata.',
    errorTitle: 'Link non valido o scaduto',
    errorBody: 'Questo link non è più valido. Puoi richiederne uno nuovo con la tua email.',
    resendLabel: 'La tua email',
    resendButton: 'Invia di nuovo il link di conferma',
    resendSent: 'Se l\'email esiste nel nostro sistema, ti abbiamo inviato un nuovo link.',
  },
} satisfies Dictionary;
