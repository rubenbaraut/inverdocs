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
    menuLabel: 'Apri il menu',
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
    sectorsOtherTitle: 'Un caso diverso?',
    sectorsOtherBody: 'Scrivici direttamente — ti diciamo se fa al caso tuo.',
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
      valueProp: "InverDocs non è un posto dove archiviare documenti: è ciò che ti evita di rincorrerli via e-mail e WhatsApp.",
      useCases: [
        "Affitto: chiedi documento d'identità, buste paga e contratto di lavoro al candidato con un solo link.",
        'Compravendita: richiedi atto, certificato di abitabilità e attestato di prestazione energetica senza rincorrere il proprietario via e-mail.',
        'Rinnovo del contratto: richiedi di nuovo solo i documenti scaduti, senza ricostruire tutta la pratica.',
      ],
      docExamples: [
        "Documento d'identità del candidato",
        'Ultime 3 buste paga',
        'Contratto di lavoro in corso',
        'Attestazione di domiciliazione bancaria',
      ],
      howItWorks: [
        { title: 'Scegli il modello', body: 'Seleziona affitto o compravendita e la lista dei documenti si genera da sola.' },
        { title: 'Invia il link', body: 'Il cliente carica i documenti tramite un link unico, senza account né password.' },
        { title: 'Segui la pratica', body: "Vedi all'istante cosa è arrivato e cosa manca ancora." },
      ],
      comparisonTraditional: [
        'Chiedere i documenti uno a uno via e-mail o WhatsApp',
        'Perdere il filo di chi ha inviato cosa',
        'Telefonare per ricordare i documenti mancanti',
        'Ricostruire tutta la pratica se si perde un file',
      ],
      comparisonInverdocs: [
        'Un solo link con tutta la lista dei documenti',
        'Stato di ogni documento visibile in tempo reale',
        'Promemoria senza bisogno di telefonare',
        'Pratica sempre accessibile, senza doverla ricostruire',
      ],
      benefits: [
        'Meno tempo amministrativo per ogni trattativa',
        'Candidati e proprietari che sanno esattamente cosa manca',
        'Storico della pratica sempre a portata di mano',
        'Meno documenti persi tra le conversazioni',
      ],
      pricingNote:
        'Siamo ancora in accesso anticipato: i prezzi definitivi saranno confermati prima del lancio. Iscriviti per assicurarti le condizioni iniziali.',
      faqs: [
        { q: 'I miei clienti devono creare un account?', a: 'No. Ricevono un link e caricano i documenti direttamente, senza registrazione.' },
        {
          q: 'Posso usare una mia lista personalizzata di documenti?',
          a: 'Sì, puoi personalizzare la lista per ogni pratica, con la quantità che ti serve per ogni documento.',
        },
        {
          q: 'Cosa succede ai documenti una volta ricevuti?',
          a: "Si possono vedere dalla pratica; questa demo non include ancora l'archiviazione a lungo termine né integrazioni con il tuo CRM.",
        },
        {
          q: 'Quando sarà disponibile per tutti?',
          a: "Puoi già provarlo con dati fittizi da questa pagina; l'accesso anticipato ti dà priorità quando apriremo il prodotto completo.",
        },
      ],
      finalCta: 'Provalo ora con una pratica di affitto fittizia',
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
      valueProp:
        "InverDocs non è una gestione documentale: è ciò che ti evita di rincorrere buste paga, estratti conto e documenti fiscali per chiudere la pratica.",
      useCases: [
        'Mutuo per lavoratore dipendente: chiedi buste paga, contratto e attestato di servizio in un solo invio.',
        'Mutuo per lavoratore autonomo: richiedi dichiarazioni trimestrali e annuali senza procedere cliente per cliente.',
        'Doppio richiedente: ogni richiedente riceve il proprio link e carica solo i propri documenti.',
      ],
      docExamples: [
        'Ultime 3 buste paga',
        'Dichiarazione dei redditi',
        'Attestato di servizio',
        'Estratti conto degli ultimi 3 mesi',
      ],
      howItWorks: [
        { title: 'Scegli il modello di mutuo', body: 'La lista dei documenti necessari si genera automaticamente.' },
        { title: 'Invia il link al cliente', body: 'Ogni richiedente carica i propri documenti senza account né password.' },
        { title: 'Segui la pratica', body: "Sai all'istante quali documenti mancano per chiudere il dossier." },
      ],
      comparisonTraditional: [
        'Rincorrere buste paga ed estratti conto via e-mail o telefono',
        'Ripetere la richiesta quando un documento scade',
        'Non sapere se il cliente ha già inviato tutto',
        'Dossier incompleti che ritardano la banca',
      ],
      comparisonInverdocs: [
        'Lista dei documenti chiara dal primo giorno',
        'Stato di ogni documento, richiedente per richiedente',
        'Promemoria automatici senza telefonare',
        'Dossier completo prima di inviarlo alla banca',
      ],
      benefits: [
        'Meno tempo a cercare documenti prima di inviare il dossier',
        'Clienti che sanno esattamente cosa manca',
        'Meno scambi di e-mail avanti e indietro',
        'Pratiche più veloci da chiudere',
      ],
      pricingNote: "I prezzi sono ancora da confermare durante l'accesso anticipato. Iscriviti per assicurarti le condizioni iniziali.",
      faqs: [
        {
          q: 'Posso gestire più richiedenti nella stessa pratica?',
          a: 'Sì, ogni richiedente può ricevere il proprio link per caricare solo i documenti che gli competono.',
        },
        {
          q: 'I documenti vengono validati automaticamente?',
          a: 'Questa demo mostra lo stato di ricevuto o in attesa di ogni documento; la validazione del contenuto non fa parte della demo attuale.',
        },
        {
          q: "Si collega alla banca o all'istituto?",
          a: "No, al momento non c'è nessuna integrazione bancaria attiva; è una dimostrazione del flusso di raccolta documenti.",
        },
        {
          q: 'Quando potrò usarlo con clienti reali?',
          a: "Stiamo ancora validando il prodotto. Provalo con dati fittizi e iscriviti all'accesso anticipato per essere tra i primi.",
        },
      ],
      finalCta: 'Provalo ora con una pratica di mutuo fittizia',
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
      valueProp: "InverDocs non è un archivio di condomini: è ciò che ti evita di rincorrere ogni proprietario via e-mail per ottenere ciò che manca.",
      useCases: [
        "Nuovo condominio: chiedi atto, IMU e dati di contatto a ogni proprietario con un solo link.",
        'Rinnovo assicurazione: richiedi polizze e ricevute aggiornate senza telefonare condominio per condominio.',
        'Cambio fornitore: raccogli preventivi e documenti del nuovo fornitore in una sola pratica.',
      ],
      docExamples: [
        'Atto di proprietà',
        'Ultima ricevuta IMU',
        'Certificato di residenza',
        'Polizza assicurativa del condominio',
      ],
      howItWorks: [
        { title: 'Scegli il modello di gestione', body: 'La lista dei documenti necessari si genera automaticamente.' },
        { title: 'Invia il link a ogni proprietario', body: 'Ogni proprietario carica i propri documenti senza account né password.' },
        { title: "Segui tutti i condomini", body: "Vedi a colpo d'occhio quali proprietari non hanno ancora inviato nulla." },
      ],
      comparisonTraditional: [
        'Telefonare o scrivere condominio per condominio per chiedere documenti',
        'Carte ed e-mail distribuite tra diverse persone',
        "Non sapere chi ha inviato l'assicurazione rinnovata",
        'Ripetere la stessa richiesta ogni anno',
      ],
      comparisonInverdocs: [
        'Un link per proprietario, senza telefonate',
        'Documentazione di ogni condominio centralizzata',
        "Stato di ogni proprietario a colpo d'occhio",
        'Stesso modello riutilizzabile anno dopo anno',
      ],
      benefits: [
        'Meno telefonate per chiedere carte',
        'Proprietari che sanno esattamente cosa inviare',
        'Documentazione di ogni condominio sempre reperibile',
        'Meno tempo perso tra condomini diversi',
      ],
      pricingNote:
        'Siamo ancora in accesso anticipato: i prezzi definitivi saranno confermati prima del lancio. Iscriviti per assicurarti le condizioni iniziali.',
      faqs: [
        {
          q: 'Posso gestire più condomini contemporaneamente?',
          a: 'Sì, ogni condominio è una pratica indipendente con il proprio link per proprietario.',
        },
        { q: 'I proprietari devono creare un account?', a: 'No. Ricevono un link e caricano i documenti direttamente, senza registrazione.' },
        {
          q: 'Posso riutilizzare la stessa lista di documenti?',
          a: 'Sì, puoi personalizzarla una volta e usarla come modello per i prossimi condomini.',
        },
        {
          q: 'Quando sarà disponibile per tutti?',
          a: "Puoi già provarlo con dati fittizi da questa pagina; l'accesso anticipato ti dà priorità quando apriremo il prodotto completo.",
        },
      ],
      finalCta: 'Provalo ora con una pratica di condominio fittizia',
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
      valueProp: "InverDocs non è una gestione documentale: è ciò che ti evita di rincorrere fatture e documenti lavorativi cliente per cliente.",
      useCases: [
        'Chiusura trimestrale: chiedi fatture e documentazione fiscale a ogni cliente con un solo link.',
        'Buste paga del mese: richiedi i documenti mancanti senza telefonare uno per uno.',
        'Nuovo cliente: raccogli tutta la documentazione iniziale in una sola pratica.',
      ],
      docExamples: [
        "Documento d'identità",
        'Ultime fatture emesse e ricevute',
        'Ultima ricevuta IMU',
        'Certificato di residenza',
      ],
      howItWorks: [
        { title: 'Scegli il modello di gestione', body: 'La lista dei documenti necessari si genera automaticamente.' },
        { title: 'Invia il link al cliente', body: 'Ogni cliente carica i propri documenti senza account né password.' },
        { title: 'Segui tutti i clienti', body: "Vedi a colpo d'occhio chi non ha ancora inviato nulla prima della chiusura." },
      ],
      comparisonTraditional: [
        'Rincorrere le fatture via e-mail cliente per cliente',
        'Chiusure in ritardo per documenti in sospeso',
        'Non sapere chi ha inviato la documentazione del mese',
        'Ripetere la stessa richiesta a ogni chiusura',
      ],
      comparisonInverdocs: [
        'Un link per cliente, senza rincorrerlo',
        'Documentazione di ogni cliente centralizzata',
        "Stato di ogni cliente a colpo d'occhio prima della chiusura",
        'Stesso modello riutilizzabile ogni mese',
      ],
      benefits: [
        'Meno tempo a rincorrere documenti a ogni chiusura',
        'Clienti che sanno esattamente cosa inviare',
        'Documentazione di ogni cliente sempre reperibile',
        'Chiusure più puntuali',
      ],
      pricingNote:
        'Siamo ancora in accesso anticipato: i prezzi definitivi saranno confermati prima del lancio. Iscriviti per assicurarti le condizioni iniziali.',
      faqs: [
        { q: 'Posso gestire molti clienti contemporaneamente?', a: 'Sì, ogni cliente ha la propria pratica e il proprio link indipendenti.' },
        { q: 'I miei clienti devono creare un account?', a: 'No. Ricevono un link e caricano i documenti direttamente, senza registrazione.' },
        { q: 'Posso usare la stessa lista a ogni chiusura?', a: 'Sì, puoi personalizzarla una volta e riutilizzarla come modello.' },
        {
          q: 'Quando sarà disponibile per tutti?',
          a: "Puoi già provarlo con dati fittizi da questa pagina; l'accesso anticipato ti dà priorità quando apriremo il prodotto completo.",
        },
      ],
      finalCta: 'Provalo ora con una pratica di gestione fittizia',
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
      valueProp: "InverDocs non è un posto dove archiviare documenti: è ciò che ti evita di ripetere la stessa conversazione con ogni candidato.",
      useCases: [
        'Pubblichi un annuncio: invia lo stesso link a tutti quelli che si candidano il primo giorno.',
        "Confronti i candidati: vedi a colpo d'occhio chi ha già inviato tutta la documentazione.",
        "Scegli l'inquilino: condividi la pratica solo con la persona scelta.",
      ],
      docExamples: [
        "Documento d'identità del candidato",
        'Giustificativo di reddito',
        'Attestato di servizio',
        'Garanzia bancaria o garante',
      ],
      howItWorks: [
        { title: "Scegli il modello di affitto", body: 'La lista dei documenti necessari si genera automaticamente.' },
        { title: 'Condividi lo stesso link', body: 'Ogni candidato lo apre e carica i propri documenti separatamente.' },
        { title: 'Confronta chi ha una pratica completa', body: "Vedi all'istante chi ha inviato tutto e chi no." },
      ],
      comparisonTraditional: [
        'Ripetere la stessa spiegazione a ogni persona che scrive',
        'Documenti di diversi candidati mischiati nella stessa chat',
        'Non sapere chi ha inviato tutto e chi no',
        'Decidere senza avere tutte le informazioni a disposizione',
      ],
      comparisonInverdocs: [
        'Un solo link per tutti i candidati',
        'Documenti di ogni candidato separati automaticamente',
        "Stato di ogni candidato a colpo d'occhio",
        'Decisione più facile con tutte le informazioni insieme',
      ],
      benefits: [
        'Meno messaggi ripetuti per ogni annuncio',
        'Candidati che sanno esattamente cosa inviare',
        'Confronto più semplice tra candidati',
        "Meno tempo per chiudere l'affitto",
      ],
      pricingNote:
        'Siamo ancora in accesso anticipato: i prezzi definitivi saranno confermati prima del lancio. Iscriviti per assicurarti le condizioni iniziali.',
      faqs: [
        { q: 'Posso condividere lo stesso link con più candidati?', a: 'Sì, ogni persona che lo apre carica i propri documenti separatamente.' },
        { q: 'I candidati devono creare un account?', a: 'No. Aprono il link e caricano i documenti direttamente, senza registrazione.' },
        {
          q: 'Cosa succede se ricevo molti candidati?',
          a: 'Puoi vedere lo stato di ciascuno dalla stessa pratica, senza aprire conversazioni separate.',
        },
        {
          q: 'Quando sarà disponibile per tutti?',
          a: "Puoi già provarlo con dati fittizi da questa pagina; l'accesso anticipato ti dà priorità quando apriremo il prodotto completo.",
        },
      ],
      finalCta: "Provalo ora con una pratica di affitto fittizia",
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
      'Il modulo di accesso anticipato salva già i tuoi dati e invia una vera email di verifica, con link monouso che scadono dopo 24 ore.',
      'Intestazioni di sicurezza di base (policy dei contenuti, HSTS) su tutto il sito.',
      'Il nostro pannello di amministrazione interno è già protetto con autenticazione forte (Cloudflare Access) e token verificati a ogni richiesta.',
      'Nessun account utente pubblico né password in questa fase.',
    ],
    plannedTitle: 'Previsto per il futuro prodotto (non ancora implementato)',
    plannedItems: [
      'I tuoi documenti verrebbero salvati nel tuo Drive, OneDrive o Dropbox personale — non sui nostri server.',
      'Protezione anti-bot (Turnstile) in modalità produzione — oggi configurata solo in modalità test.',
      'Minimizzazione dei dati, log senza informazioni sensibili e una politica di conservazione ed eliminazione configurabile.',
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

  playground: {
    fictitiousBadge: 'Documento fittizio — non valido',
    create: {
      title: 'Crea una pratica di prova',
      intro:
        'Questa pratica è reale nel nostro database di prova, ma nessun documento lo è: tutto è fittizio. Riceverai due link: uno per te e uno per il cliente.',
      templateLabel: 'Tipo di pratica',
      titleLabel: 'Nome della pratica',
      titlePlaceholder: "Es. Appartamento nell'Eixample, 3° piano",
      submitButton: 'Crea la pratica',
      submitting: 'Creazione...',
      disclaimer: 'Non viene richiesto alcun dato reale né alcun documento reale. Non è necessaria la registrazione.',
      errorGeneric: 'Non è stato possibile creare la pratica. Riprova.',
      previewLabel: 'Documenti che verranno richiesti al cliente:',
      customizeButton: 'Personalizza i documenti',
      useTemplateButton: 'Torna al modello',
      customDocLabelPlaceholder: 'Es. Ultima busta paga',
      customQuantityLabel: 'Quantità',
      addDocumentButton: 'Aggiungi un documento',
      removeDocumentLabel: 'Rimuovi',
      customEmptyError: 'Aggiungi almeno un documento.',
    },
    templates: {
      rental: {
        label: 'Affitto',
        defaultTitle: "Affitto — Appartamento nell'Eixample",
        documents: ["Carta d'identità o passaporto dell'inquilino", 'Documentazione del reddito', 'Attestato di lavoro', 'Garanzia bancaria o garante'],
      },
      sale: {
        label: 'Compravendita',
        defaultTitle: 'Compravendita — Appartamento in centro',
        documents: ["Carta d'identità o passaporto del venditore", 'Visura catastale', 'Attestato di prestazione energetica', 'Ultima ricevuta IMU'],
      },
      mortgage: {
        label: 'Intermediazione ipotecaria',
        defaultTitle: 'Mutuo — Nuovo cliente',
        documents: ["Carta d'identità o passaporto", 'Ultime 3 buste paga', 'Attestato di lavoro', 'Estratto conto degli ultimi 3 mesi'],
      },
      management: {
        label: 'Gestione immobiliare',
        defaultTitle: 'Gestione — Nuova pratica',
        documents: ["Carta d'identità o passaporto", 'Atto di proprietà', 'Ultima ricevuta IMU', 'Certificato di residenza'],
      },
    },
    created: {
      title: 'Pratica creata',
      intro: 'Salva questi due link: non potranno essere mostrati di nuovo.',
      ownerLinkLabel: 'Il tuo link (pannello di gestione)',
      clientLinkLabel: 'Link per il cliente',
      copyButton: 'Copia',
      copiedLabel: 'Copiato',
      openOwnerButton: 'Apri il pannello',
    },
    manage: {
      title: 'Pannello di gestione',
      clientLinkLabel: 'Link per il cliente',
      refreshButton: 'Aggiorna',
      deleteButton: 'Elimina la pratica',
      deleteConfirm: 'Eliminare questa pratica di prova? Non può essere annullato.',
      statusPending: 'In attesa',
      statusReceived: 'Ricevuto',
      statusApproved: 'Approvato',
      statusRejected: 'Rifiutato',
      approveButton: 'Approva',
      rejectButton: 'Rifiuta',
      rejectionReasonLabel: 'Motivo del rifiuto',
      rejectionReasonPlaceholder: 'Es. Documento illeggibile',
      noDocumentsYet: 'Il cliente non ha ancora allegato alcun documento.',
      errorNotFound: 'Questa pratica non esiste o il link non è corretto.',
      errorExpired: 'Questa pratica di prova è scaduta.',
    },
    client: {
      title: 'Documenti richiesti',
      intro: "Allega ogni documento fittizio per simulare l'invio. Nessun file reale viene caricato.",
      attachButton: 'Allega (fittizio)',
      attaching: 'Allegando...',
      statusPending: 'In attesa',
      statusReceived: 'Inviato',
      statusApproved: 'Approvato',
      statusRejected: 'Rifiutato — invialo di nuovo',
      rejectionReasonPrefix: 'Motivo: ',
      errorNotFound: 'Questo link non esiste o non è corretto.',
      errorExpired: 'Questo link è scaduto.',
    },
  },

  legalDraftNotice:
    "Questa pagina è una bozza: manca ancora la conferma dell'identità legale del titolare del trattamento (nome o ragione sociale, partita IVA e indirizzo). Sarà aggiornata prima del lancio reale.",

  legalNotice: {
    title: 'Note legali',
    updated: 'Ultimo aggiornamento: 4 dicembre 2026',
    sections: [
      {
        heading: 'Identificazione del titolare',
        body: "Titolare in attesa di conferma (nome o ragione sociale, partita IVA e indirizzo). Finché queste informazioni non saranno confermate, questo sito web si trova in fase di prelancio e validazione e non deve essere considerato un servizio commerciale pienamente operativo. Puoi contattarci all'indirizzo hola@inverdocs.com.",
      },
      {
        heading: 'Oggetto',
        body: "Questo sito (inverdocs.com) presenta InverDocs, un progetto in fase di validazione commerciale. Non offre ancora il prodotto completo descritto: è una pagina di presentazione con un modulo di accesso anticipato per raccogliere interesse reale da professionisti dei settori immobiliare, dell'intermediazione creditizia, dell'amministrazione di condominio, della consulenza fiscale e della locazione privata.",
      },
      {
        heading: "Condizioni d'uso",
        body: "L'uso di questo sito implica l'accettazione di queste condizioni. Ti impegni a farne un uso lecito, senza ledere i diritti di terzi né il funzionamento del sito. Non è consentito inserire dati di terzi senza il loro consenso, né utilizzare il modulo di accesso anticipato per finalità diverse da quelle previste.",
      },
      {
        heading: 'Proprietà intellettuale',
        body: 'I contenuti di questo sito (testi, design, marchio e logo InverDocs) appartengono al suo creatore e non possono essere riprodotti, distribuiti né modificati senza autorizzazione, salvo quando la legge lo consenta espressamente.',
      },
      {
        heading: 'Responsabilità',
        body: 'La demo interattiva utilizza dati e documenti fittizi: nessun file reale viene caricato, salvato o inviato. I prezzi mostrati sono provvisori, indicativi e non acquistabili finché il prodotto è in fase di validazione. Non si garantisce la disponibilità continua del sito né la totale assenza di errori.',
      },
      {
        heading: 'Legge applicabile',
        body: 'Queste condizioni sono disciplinate dalla legge spagnola. Per qualsiasi controversia, le parti si sottopongono ai tribunali competenti secondo la normativa applicabile.',
      },
    ],
  },

  privacyPolicy: {
    title: 'Informativa sulla privacy',
    updated: 'Ultimo aggiornamento: 4 dicembre 2026',
    sections: [
      {
        heading: 'Titolare del trattamento',
        body: "Titolare in attesa di conferma (nome o ragione sociale, partita IVA e indirizzo). Finché queste informazioni non saranno confermate, puoi rivolgere qualsiasi domanda sulla privacy a hola@inverdocs.com.",
      },
      {
        heading: 'Quali dati trattiamo',
        body: "Quando ti iscrivi all'accesso anticipato, trattiamo: il tuo indirizzo email, il settore professionale indicato, la lingua e, facoltativamente, il piano di tuo interesse. Registriamo anche dati tecnici di attribuzione (fonte, campagna, pagina di atterraggio) se arrivi da un link con parametri di tracciamento, e temporaneamente il tuo indirizzo IP per prevenire abusi del modulo (limite di richieste e verifica anti-bot).",
      },
      {
        heading: 'Finalità e base giuridica',
        body: "Trattiamo questi dati per gestire la lista di accesso anticipato, contattarti riguardo al progetto e, se lo indichi espressamente, per valutarti come candidato a un colloquio o a un pilota. La base giuridica è il tuo consenso esplicito nel selezionare la relativa casella nel modulo.",
      },
      {
        heading: 'Conservazione',
        body: "Conserviamo i tuoi dati finché possono essere utili per contattarti riguardo all'accesso anticipato, o fino a quando ne richiedi la cancellazione. Puoi chiedere in qualsiasi momento la cancellazione dei tuoi dati scrivendo a hola@inverdocs.com; la richiesta viene gestita manualmente dal nostro pannello interno.",
      },
      {
        heading: 'A chi comunichiamo i dati',
        body: "Non vendiamo né cediamo i tuoi dati a terzi per finalità commerciali. Utilizziamo fornitori tecnici che vi hanno accesso in qualità di responsabili del trattamento, unicamente per erogare il servizio: Cloudflare (hosting, database e protezione anti-bot Turnstile) e Resend (invio delle email di verifica).",
      },
      {
        heading: 'Trasferimenti internazionali',
        body: "Alcuni dei fornitori sopra indicati possono trattare dati su server situati al di fuori dello Spazio Economico Europeo, con le garanzie previste dai meccanismi di trasferimento internazionale vigenti (come le clausole contrattuali tipo della Commissione Europea).",
      },
      {
        heading: 'I tuoi diritti',
        body: "Puoi esercitare in qualsiasi momento i tuoi diritti di accesso, rettifica, cancellazione, opposizione, limitazione e portabilità scrivendo a hola@inverdocs.com. Hai inoltre diritto di presentare reclamo all'Agenzia spagnola per la protezione dei dati (aepd.es) se ritieni che i tuoi dati non siano stati trattati correttamente.",
      },
      {
        heading: 'Sicurezza',
        body: "I link di verifica dell'email sono monouso, scadono dopo 24 ore e vengono generati con un algoritmo crittograficamente sicuro. L'accesso al nostro pannello interno è protetto da autenticazione a due fattori (Cloudflare Access) ed è utilizzato solo dal team del progetto.",
      },
      {
        heading: 'Minori',
        body: 'Questo sito non è destinato a minori di 16 anni. Se hai meno di questa età, ti preghiamo di non inviarci i tuoi dati.',
      },
      {
        heading: "Modifiche a questa informativa",
        body: "Potremmo aggiornare questa informativa con l'avanzare del progetto; la data dell'ultimo aggiornamento è indicata in alto in questa pagina.",
      },
    ],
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
