import type { Dictionary } from '../types';

export default {
  languageSwitchLabel: 'Lingua',
  suggestionTemplate: 'Sembra che tu preferisca {lang}. Vuoi vedere questa pagina in {lang}?',
  suggestionAccept: 'Cambia',
  suggestionDismiss: 'No grazie',

  nav: {
    patrimonio: 'Patrimonio',
    calendario: 'Calendario',
    inmobiliario: 'Immobiliare',
    demo: 'Demo',
    earlyAccess: 'Accesso privato',
    menuLabel: 'Apri il menu',
  },

  footerNav: {
    libertadFinanciera: 'Libertà finanziaria',
    documentos: 'Documenti',
    automatizacion: 'Automazione',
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
    tagline: 'Il tuo patrimonio, non cento schede.',
    heroSubtitle:
      'Immobili, conti, investimenti e scadenze in un unico posto — con un calendario che ti avvisa prima che ti perda qualcosa, non solo un numero che resta fermo.',
    ctaPrimary: 'Accesso privato',
    ctaSecondary: 'Come funziona',
    problemTitle: 'Il tuo patrimonio vive sparso in dieci posti. E le scadenze, in nessuno.',
    problemBody:
      "La casa, il conto in banca, gli investimenti, l'assicurazione da rinnovare: ognuno nel suo angolo, senza che nessuno li guardi insieme. Il risultato non è solo disordine — è non sapere, con certezza, come stai o cosa si avvicina.",
    stepsTitle: 'Come funziona',
    steps: [
      { title: 'Aggiungi ciò che hai', body: 'Conti, immobili, investimenti e debiti — a mano o importati da dove li gestisci già.' },
      { title: "Vedi il quadro completo", body: "Il tuo patrimonio netto, aggiornato, con la sua evoluzione nel tempo." },
      {
        title: 'Niente ti scappa',
        body: 'Il calendario ti avvisa di scadenze, rinnovi e termini prima che arrivino.',
      },
    ],
    demoTitle: 'Demo interattiva',
    demoBody: "Guarda come appare con dati fittizi, senza registrarti né inserire nulla di reale.",
    demoCta: 'Prova la demo',
    topicsTitle: 'Cosa troverai',
    topicsBody:
      'Patrimonio, calendario, immobiliare e documenti: ogni parte a sé, e tutte insieme quando ti servono.',
    topicsOtherTitle: 'Un caso diverso?',
    topicsOtherBody: 'Scrivici direttamente — ti diciamo se fa al caso tuo.',
    benefitsTitle: 'Perché InverDocs',
    benefits: [
      {
        title: 'Un solo posto, non dieci',
        body: "Tutto il tuo patrimonio in un'unica vista, invece di saltare da un'app all'altra.",
      },
      {
        title: 'Un calendario, non solo un numero',
        body: "Ciò che lo distingue da un semplice calcolatore di patrimonio: avvisi di scadenze, non solo una cifra statica.",
      },
      {
        title: 'I tuoi dati, sotto il tuo controllo',
        body: 'Decidi tu cosa inserire e chi lo vede — senza condividerlo con nessun altro.',
      },
      {
        title: 'Gratuito per uso personale',
        body: "Pensato per te, non per venderti un piano superiore.",
      },
    ],
    automationTitle: 'Automazione prevista',
    automationBody: "Importazione dalle tue banche e broker, e promemoria automatici di scadenze — non ancora implementato.",
    automationCta: "Vedi cosa è previsto",
    languagesTitle: 'Nella tua lingua',
    languagesBody: 'Disponibile in catalano, spagnolo, inglese, francese, tedesco, italiano e portoghese.',
    faqTitle: 'Domande frequenti',
    faq: [
      {
        q: 'È già un prodotto disponibile?',
        a: "No. Siamo in fase di validazione pre-lancio; l'accesso privato ti permette di essere tra i primi all'apertura.",
      },
      {
        q: 'Costa qualcosa?',
        a: "È gratuito per uso personale. Non è previsto alcun piano a pagamento per questo prodotto.",
      },
      { q: 'Iscrivermi comporta qualche impegno?', a: "No. L'accesso privato non ha costi né impegni." },
    ],
    finalCtaTitle: 'Vuoi essere tra i primi?',
    finalCtaBody: 'Iscriviti all’accesso privato — senza costi né impegni.',
    finalCtaButton: 'Accesso privato',
  },

  topics: {
    patrimonio: {
      name: 'Patrimonio',
      tagline: 'Tutto ciò che hai, in un unico numero vero.',
      intro:
        'Il patrimonio netto è la somma di ciò che hai meno ciò che devi — conti, immobili, investimenti e debiti insieme, non ognuno per conto suo.',
      painPoints: [
        'Hai la casa in un quaderno, gli investimenti in un\'altra app e il saldo del conto a mente',
        'Non sai se stai andando meglio o peggio di sei mesi fa, lo senti soltanto',
        'Calcolarlo a mano ogni volta fa sì che tu non lo faccia mai',
      ],
      useCases: [
        'Aggiungi la casa, i conti e gli investimenti: vedi il tuo patrimonio netto all\'istante.',
        'Torni dopo un mese: vedi se è salito o sceso, e perché.',
        'Confronti attivi e debiti separatamente per capire dove stai andando.',
      ],
      howItWorks: [
        { title: 'Aggiungi i tuoi attivi', body: 'Conti, immobili, investimenti e altri beni, uno per uno.' },
        { title: 'Aggiungi i tuoi debiti', body: 'Mutuo, prestiti e altri debiti in corso.' },
        { title: "Guarda l'evoluzione", body: 'Il patrimonio netto si calcola da solo, con lo storico conservato.' },
      ],
      benefits: [
        'Un unico numero che riassume davvero come stai',
        'Evoluzione nel tempo, non solo una foto fissa',
        "Attivi e debiti separati, per capire da dove viene il numero",
        'Decidi tu cosa inserire — senza collegare conti se non vuoi',
      ],
      faqs: [
        {
          q: 'Devo collegare le mie banche per usarlo?',
          a: "No. Puoi inserire i valori manualmente; l'importazione automatica è un piano futuro, non un requisito.",
        },
        {
          q: 'Chi può vedere il mio patrimonio?',
          a: 'Solo tu, a meno che tu non inviti esplicitamente qualcun altro a vederlo.',
        },
        {
          q: 'Funziona per le coppie o solo per una persona?',
          a: "Oggi è pensato per una persona; condividerlo con qualcun altro è un piano futuro.",
        },
      ],
      cta: 'Vedi come funziona il patrimonio',
      finalCta: 'Provalo ora con dati fittizi',
    },
    calendario: {
      name: 'Calendario',
      tagline: 'Ciò che lo distingue da un semplice calcolatore.',
      intro:
        "Sapere quanto hai non basta: serve sapere cosa scade e quando. Il calendario finanziario ti avvisa delle scadenze prima che arrivino.",
      painPoints: [
        "Scopri che un'assicurazione si è rinnovata quando ti hanno già addebitato l'importo",
        'Ogni scadenza finanziaria vive in un angolo diverso — il telefono, la posta, la testa',
        "Scopri una scadenza quando è già passata, non prima",
      ],
      useCases: [
        'Annoti quando finisce un periodo a tasso fisso e ricevi un avviso con margine.',
        "Aggiungi il rinnovo delle assicurazioni casa e auto.",
        "Vedi a colpo d'occhio tutte le scadenze finanziarie del mese prossimo.",
      ],
      howItWorks: [
        { title: 'Aggiungi un evento', body: 'Scadenza, rinnovo o qualsiasi data finanziaria che ti interessa.' },
        { title: "Scegli quando vuoi l'avviso", body: 'Con margine sufficiente per decidere, non lo stesso giorno.' },
        { title: 'Ricevi il promemoria', body: "Ti avvisiamo prima che arrivi la data." },
      ],
      benefits: [
        'Nessuna scadenza ti prende di sorpresa',
        'Tutte le scadenze finanziarie in un unico calendario',
        'Avvisi con il margine che scegli tu',
        'La vera differenza rispetto a un semplice calcolatore di patrimonio',
      ],
      faqs: [
        {
          q: 'Che tipo di promemoria posso aggiungere?',
          a: "Qualsiasi data finanziaria: scadenze, rinnovi, pagamenti puntuali o revisioni che non vuoi dimenticare.",
        },
        {
          q: 'Riceverò gli avvisi via e-mail?',
          a: "Previsto, non ancora implementato in questa fase di validazione.",
        },
        {
          q: 'È questo che distingue InverDocs da un calcolatore di patrimonio?',
          a: 'Sì — unire patrimonio e calendario in un unico posto è esattamente ciò che vogliamo validare.',
        },
      ],
      cta: 'Vedi come funziona il calendario',
      finalCta: 'Provalo ora con dati fittizi',
    },
    inmobiliario: {
      name: 'Immobiliare',
      tagline: 'La tua casa è anche patrimonio, non solo un posto dove vivere.',
      intro:
        "Che tu possieda o affitti una casa, fa parte del tuo patrimonio come qualsiasi altro attivo — con un suo valore e le sue date.",
      painPoints: [
        "Non sai quanto valga davvero la tua casa oggi, solo quando l'hai comprata",
        'Il mutuo vive separato dal resto del tuo patrimonio',
        "Se affitti una casa, ne tieni traccia in un foglio separato",
      ],
      useCases: [
        'Aggiungi la tua casa in proprietà con il suo valore stimato attuale.',
        "Ci collegi il mutuo residuo come debito associato.",
        "Se la affitti, segui le entrate all'interno dello stesso patrimonio.",
      ],
      howItWorks: [
        { title: "Aggiungi l'immobile", body: 'Valore stimato, e se è di proprietà o in affitto.' },
        { title: 'Collegalo al debito', body: 'Il mutuo residuo viene sottratto automaticamente dal valore.' },
        { title: "Segui la sua evoluzione", body: 'Vedi come cambia il suo peso nel tuo patrimonio totale.' },
      ],
      benefits: [
        'La tua casa, integrata con il resto del patrimonio, non a parte',
        'Mutuo e valore dell\'immobile insieme, non in due posti',
        'Una sola vista se hai più di un immobile',
        'Base per decidere se vendere, affittare o mantenere',
      ],
      faqs: [
        {
          q: "Come si aggiorna il valore dell'immobile?",
          a: "Oggi, manualmente. Un aggiornamento automatico basato sui dati di mercato è un piano futuro, non ancora implementato.",
        },
        {
          q: 'Posso aggiungere più di un immobile?',
          a: 'Sì, ogni immobile si aggiunge separatamente con il proprio valore e debito.',
        },
        {
          q: 'Funziona se sono in affitto, non proprietario?',
          a: "Sì, puoi tenere traccia delle entrate da affitto anche senza possedere alcun immobile.",
        },
      ],
      cta: "Vedi come funziona l'immobiliare",
      finalCta: 'Provalo ora con dati fittizi',
    },
    libertadFinanciera: {
      name: 'Libertà finanziaria',
      tagline: 'Sapere dove stai andando, non solo dove sei ora.',
      intro:
        'Un obiettivo finanziario senza una data e un numero concreti resta una buona intenzione. Fissalo e segui il progresso reale.',
      painPoints: [
        "Hai un'idea vaga di risparmiare di più, senza nessuna cifra né data",
        'Non sai se il tuo ritmo attuale ti ci porta o no',
        'Ogni "obiettivo" finisce come un propposito di capodanno dimenticato a febbraio',
      ],
      useCases: [
        'Fissi un obiettivo di patrimonio netto per una data precisa.',
        'Vedi il progresso reale verso quell\'obiettivo, aggiornato con il tuo patrimonio.',
        "Aggiusti l'obiettivo se la tua situazione cambia.",
      ],
      howItWorks: [
        { title: "Definisci l'obiettivo", body: 'Una cifra di patrimonio netto e una data per raggiungerla.' },
        { title: 'Segui il progresso', body: 'Viene confrontato automaticamente con il tuo patrimonio attuale.' },
        { title: 'Correggi la rotta', body: 'Se ti allontani, lo vedi in tempo per correggere.' },
      ],
      benefits: [
        'Un obiettivo con cifra e data, non solo una buona intenzione',
        'Progresso visibile, non una sensazione vaga',
        'Basato sul tuo patrimonio reale, non su una stima separata',
        'Ti permette di vedere se il tuo ritmo attuale è sufficiente',
      ],
      faqs: [
        {
          q: 'Posso avere più obiettivi contemporaneamente?',
          a: 'Previsto, non ancora implementato in questa fase di validazione.',
        },
        {
          q: 'È questo un calcolatore di investimenti?',
          a: "No. Non facciamo proiezioni né raccomandazioni di investimento — seguiamo solo il progresso verso la cifra che fissi tu.",
        },
        {
          q: 'Cosa serve per iniziare?',
          a: 'Avere il tuo patrimonio netto inserito; da lì, basta fissare la cifra e la data.',
        },
      ],
      cta: 'Vedi come funziona la libertà finanziaria',
      finalCta: 'Provalo ora con dati fittizi',
    },
    documentos: {
      name: 'Documenti',
      tagline: 'I documenti importanti, non persi tra le e-mail.',
      intro:
        "Carta d'identità, atti, assicurazioni, buste paga: i documenti che accompagnano il tuo patrimonio, conservati nel tuo spazio, non sul nostro server.",
      painPoints: [
        "L'atto di proprietà della casa è in una e-mail di tre anni fa, se la trovi",
        'Ogni documento importante vive in un posto diverso',
        "Non sai se hai tutti i documenti che potrebbero chiederti",
      ],
      docExamples: ["Carta d'identità o passaporto", 'Atto di proprietà', "Polizza assicurativa della casa", 'Busta paga o prova di reddito'],
      useCases: [
        "Collega l'atto della casa all'immobile stesso nel tuo patrimonio.",
        "Conservi la polizza assicurativa con la data di rinnovo nel calendario.",
        "Hai la carta d'identità e altri documenti di base a portata di mano quando ti servono.",
      ],
      howItWorks: [
        { title: 'Carica il documento', body: 'Viene conservato nel tuo spazio di archiviazione, non sul nostro server.' },
        { title: 'Collegalo', body: "Lo associ all'attivo o al debito corrispondente." },
        { title: 'Trovalo quando ti serve', body: 'Un unico posto, non dieci e-mail o cartelle diverse.' },
      ],
      benefits: [
        'Documenti conservati nel tuo Drive, OneDrive o Dropbox',
        'Collegati al patrimonio, non sparsi',
        'Un unico posto per trovarli, non una ricerca nella posta',
        'Mai conservati sui nostri server',
      ],
      faqs: [
        {
          q: 'Dove vengono conservati i miei documenti?',
          a: "Previsto sul tuo Drive, OneDrive o Dropbox — non ancora implementato in questa fase di validazione.",
        },
        {
          q: 'Qualcun altro può vedere i miei documenti?',
          a: 'No, a meno che tu non lo decida esplicitamente.',
        },
        {
          q: 'Che tipo di documenti posso conservare?',
          a: "Qualsiasi documento legato al tuo patrimonio: identità, proprietà, assicurazioni o reddito, tra altri.",
        },
      ],
      cta: 'Vedi come funzionano i documenti',
      finalCta: 'Provalo ora con dati fittizi',
    },
    automatizacion: {
      name: 'Automazione',
      tagline: 'Lascia che il sistema si ricordi per te, non il contrario.',
      intro:
        "Importare dati dalle tue banche e ricevere promemoria automatici di scadenze — perché mantenere aggiornato il patrimonio non sia un altro compito da fare.",
      painPoints: [
        "Aggiornare il patrimonio a mano ogni mese è un compito che si rimanda sempre",
        'Gli avvisi di scadenza dipendono dal fatto che tu te ne ricordi',
        'Ogni banca o broker ha il suo formato, difficile da combinare',
      ],
      useCases: [
        'Importi il saldo dei tuoi conti invece di inserirlo a mano ogni volta.',
        "Ricevi un promemoria automatico prima che scada un rinnovo.",
        "Il patrimonio resta aggiornato senza doverci pensare ogni settimana.",
      ],
      howItWorks: [
        { title: 'Connetti o importa', body: 'Dalle tue banche e broker, quando disponibile.' },
        { title: 'Definisci gli avvisi', body: 'Quali scadenze vuoi che ti ricordino e con quanto margine.' },
        { title: 'Lascia che funzioni da solo', body: 'Patrimonio e calendario restano aggiornati per te.' },
      ],
      benefits: [
        'Meno inserimento manuale di dati',
        'Promemoria che non dipendono dalla tua memoria',
        'Patrimonio aggiornato senza lavoro settimanale',
        'Pensato per crescere con più banche e broker',
      ],
      faqs: [
        {
          q: 'Si possono già importare dati automaticamente?',
          a: "Non ancora. È uno dei piani previsti per il futuro prodotto, non disponibile in questa fase di validazione.",
        },
        {
          q: 'Con quali banche funzionerà?',
          a: "Non lo abbiamo ancora deciso — dipende dall'interesse reale che valideremo tramite l'accesso privato.",
        },
        {
          q: 'E se preferisco inserire tutto a mano?',
          a: 'Nessun problema, l\'inserimento manuale resterà sempre un\'opzione.',
        },
      ],
      cta: "Vedi come funziona l'automazione",
      finalCta: 'Provalo ora con dati fittizi',
    },
  },

  topicLabels: {
    useCases: "Casi d'uso",
    howItWorks: 'Come funziona',
    benefits: 'Vantaggi',
    faq: 'Domande frequenti',
    documentsPreview: 'Esempio di documenti',
  },

  earlyAccess: {
    title: 'Accesso privato',
    intro: 'Iscriviti per essere tra i primi a provare InverDocs. Senza costi né impegni.',
    emailLabel: 'Indirizzo e-mail',
    consentText: 'Inviando, accetti che ti contattiamo per InverDocs. Non condivideremo la tua e-mail con terzi.',
    submitLabel: 'Invia',
    successTitle: 'Grazie!',
    successBody: "Abbiamo registrato il tuo interesse. Ti contatteremo all'apertura dell'accesso privato.",
    verificationNote: 'Ti invieremo un\'email per confermare il tuo indirizzo. Non condivideremo la tua email con terzi.',
    errorGeneric: 'Non siamo riusciti a inviare il modulo. Riprova tra qualche minuto.',
  },

  security: {
    title: 'Sicurezza',
    intro: 'Separiamo chiaramente ciò che è già reale oggi (questo sito) da ciò che è previsto per il futuro prodotto.',
    currentTitle: 'Su questo sito, oggi',
    currentItems: [
      'Connessione cifrata (HTTPS) fornita da Cloudflare.',
      'Il modulo di accesso privato salva già i tuoi dati e invia una vera email di verifica, con link monouso che scadono dopo 24 ore.',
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
    body: 'InverDocs nasce in Catalogna per risolvere un problema molto concreto: il tuo patrimonio vive sparso in dieci posti diversi, e le scadenze che lo accompagnano (rinnovi, termini) in nessuno. Vogliamo unirlo in un unico posto, gratuito per uso personale. Siamo in fase di validazione: prima di costruire il prodotto completo, vogliamo confermare con voi che valga la pena farlo. Non siamo ancora un team ampio né abbiamo una storia alle spalle — è, deliberatamente, il punto di partenza.',
  },


  contact: {
    title: 'Contatti',
    intro: 'Scrivici direttamente; siamo una piccola azienda in fase di validazione, quindi rispondiamo noi stessi.',
    emailLabel: 'Email',
    note: 'Non abbiamo ancora un team di supporto ampio né un tempo di risposta garantito — ti risponderemo appena possibile.',
  },


  demo: {
    title: 'Demo interattiva',
    intro: 'Guarda come apparirebbero il tuo patrimonio e il tuo calendario finanziario, con dati fittizi.',
    fictitiousBadge: 'Dati fittizi',
    netWorthLabel: 'Patrimonio netto (fittizio)',
    netWorthValue: '184.300 €',
    netWorthCaption: 'Somma degli attivi (casa, conti, investimenti) meno i debiti (mutuo residuo).',
    calendarTitle: 'Prossime scadenze (fittizie)',
    events: [
      { label: "Rinnovo dell'assicurazione casa", when: 'In 12 giorni' },
      { label: 'Revisione del tasso del mutuo', when: 'In 1 mese' },
      { label: 'Scadenza di un deposito a termine', when: 'In 2 mesi' },
    ],
    disclaimer:
      "Questa demo è interamente statica: nessun dato reale viene registrato e non rappresenta il patrimonio di nessuna persona reale.",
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

  auth: {
    fields: {
      email: 'Indirizzo email',
      password: 'Password',
      newPassword: 'Nuova password',
      mfaCode: 'Codice di verifica (6 cifre)',
    },
    login: {
      title: 'Accedi',
      intro: 'Accedi al tuo account privato InverDocs.',
      submit: 'Accedi',
      googleButton: 'Continua con Google',
      forgotLink: 'Hai dimenticato la password?',
      registerPrompt: 'Non hai ancora un account?',
      registerLink: 'Richiedi accesso',
      errorInvalidCredentials: 'Email o password non corretti.',
      errorMfaRequired: "Inserisci il codice di verifica dalla tua app di autenticazione.",
      errorMfaInvalid: 'Codice di verifica non corretto.',
      errorEmailNotVerified: 'Non hai ancora confermato la tua email. Controlla la posta in arrivo.',
      errorRateLimited: 'Troppi tentativi. Riprova tra qualche minuto.',
      errorGeneric: 'Impossibile accedere. Riprova.',
    },
    register: {
      title: 'Richiedi accesso',
      intro: "InverDocs è gratuito e ad accesso privato mentre validiamo il prodotto. Se la tua email è nella lista di accesso, puoi creare l'account qui.",
      submit: 'Crea account',
      googleButton: 'Continua con Google',
      loginPrompt: 'Hai già un account?',
      loginLink: 'Accedi',
      privacyNote: 'Creando un account accetti il trattamento dei tuoi dati descritto nell\'informativa sulla privacy.',
      success: "Account creato. Controlla la tua email per confermarlo prima di accedere.",
      errorNotAllowlisted: "Questa email non ha ancora accesso privato. Se vuoi partecipare alla validazione, scrivici dalla pagina contatti.",
      errorRateLimited: 'Troppi tentativi. Riprova tra qualche minuto.',
      errorGeneric: "Impossibile creare l'account. Riprova.",
    },
    forgotPassword: {
      title: 'Recupera la password',
      intro: 'Inserisci la tua email e ti invieremo un link per reimpostare la password.',
      submit: 'Invia link',
      sent: "Se l'email esiste, riceverai un link per reimpostare la password in pochi minuti.",
      backToLogin: "Torna all'accesso",
    },
    resetPassword: {
      title: 'Reimposta la password',
      intro: 'Scegli una nuova password per il tuo account.',
      submit: 'Reimposta password',
      success: 'Password aggiornata. Ora puoi accedere con la nuova password.',
      invalid: 'Questo link non è più valido o è scaduto. Richiedine un altro.',
      backToLogin: "Torna all'accesso",
    },
    verifyAccount: {
      title: 'Conferma il tuo account',
      intro: "Premi il pulsante per confermare la tua email e attivare l'account.",
      confirmButton: 'Conferma account',
      successTitle: 'Account confermato',
      successBody: 'Ora puoi accedere con la tua email e password.',
      errorTitle: 'Link non valido',
      errorBody: 'Questo link non è più valido o è scaduto. Puoi richiederne un altro qui sotto.',
      resendLabel: 'La tua email',
      resendButton: 'Invia di nuovo la conferma',
      resendSent: "Se l'email esiste e non è ancora confermata, riceverai un nuovo link in pochi minuti.",
    },
    app: {
      welcomeTitle: 'Benvenuto su InverDocs',
      placeholderBody: "Questa è l'area privata. Patrimonio, calendario e documenti arriveranno nelle prossime fasi — per ora puoi gestire solo la tua sessione e la verifica in due passaggi.",
      logout: 'Esci',
      securityLink: "Sicurezza dell'account",
      mfaRequiredBanner: "Come proprietario dell'account, devi attivare la verifica in due passaggi per continuare.",
    },
    mfa: {
      setupTitle: 'Verifica in due passaggi',
      setupIntro: "Scansiona questo codice con la tua app di autenticazione (Google Authenticator, 1Password, ecc.) oppure inserisci il secret manualmente.",
      secretLabel: 'Secret (inserimento manuale)',
      scanHint: "Una volta aggiunto, inserisci il codice a 6 cifre mostrato dall'app per attivarlo.",
      codeLabel: 'Codice a 6 cifre',
      enableButton: 'Attiva verifica in due passaggi',
      enabledNotice: 'La verifica in due passaggi è attiva su questo account.',
      requiredForOwner: "Come proprietario dell'account, non può essere disattivata.",
      disableTitle: 'Disattiva verifica in due passaggi',
      disableIntro: 'Conferma la tua password per disattivarla.',
      disablePasswordLabel: 'Password attuale',
      disableButton: 'Disattiva',
      errorInvalidCode: 'Codice non corretto. Riprova.',
      errorInvalidPassword: 'Password non corretta.',
    },
  },

  wealth: {
    nav: { dashboard: 'Panoramica', assets: 'Attività', liabilities: 'Passività', movements: 'Movimenti' },
    common: {
      privacyShow: 'Mostra gli importi',
      privacyHide: 'Nascondi gli importi',
      hiddenValue: '••••••',
      save: 'Salva',
      cancel: 'Annulla',
      add: 'Aggiungi',
      archive: 'Archivia',
      errorGeneric: 'Qualcosa è andato storto. Riprova.',
      errorInvalidAmount: 'Inserisci un importo valido.',
      today: 'oggi',
    },
    dashboard: {
      title: 'Il tuo patrimonio',
      netWorthLabel: 'Patrimonio netto',
      totalAssetsLabel: 'Totale attività',
      totalLiabilitiesLabel: 'Totale passività',
      debtRatioLabel: 'Indebitamento',
      emptyState: 'Non hai ancora aggiunto nessuna attività o passività.',
      assetsBreakdownTitle: 'Distribuzione delle attività',
      liabilitiesBreakdownTitle: 'Distribuzione delle passività',
      manageAssetsLink: 'Gestisci le attività',
      manageLiabilitiesLink: 'Gestisci le passività',
      manageMovementsLink: 'Gestisci i movimenti',
    },
    assetTypes: {
      inmueble: 'Immobile',
      cuenta: 'Conto bancario',
      efectivo: 'Contanti',
      fondo: 'Fondo di investimento',
      etf: 'ETF',
      acciones: 'Azioni',
      cripto: 'Criptovalute',
      deposito: 'Deposito',
      pension: 'Piano pensionistico',
      participacion_empresarial: 'Partecipazione societaria',
      otro: 'Altro',
    },
    liabilityTypes: { hipoteca: 'Mutuo', prestamo: 'Prestito', otro: 'Altro' },
    assets: {
      title: 'Attività',
      intro: 'Aggiungi ogni attività che vuoi monitorare e aggiornane il valore quando serve.',
      addButton: 'Aggiungi attività',
      nameLabel: 'Nome',
      typeLabel: 'Tipo',
      ownershipLabel: 'Quota di proprietà (%)',
      valueLabel: 'Valore (€)',
      currentValueLabel: 'Valore attuale',
      emptyState: 'Non hai ancora registrato nessuna attività.',
      archiveConfirm: 'Vuoi archiviare questa attività? Non conterà più nel patrimonio, ma lo storico resta conservato.',
      updateValueButton: 'Aggiorna valore',
      valueDateLabel: 'Data del valore',
    },
    liabilities: {
      title: 'Passività',
      intro: 'Aggiungi ogni debito che vuoi monitorare e aggiornane il saldo residuo quando serve.',
      addButton: 'Aggiungi passività',
      nameLabel: 'Nome',
      typeLabel: 'Tipo',
      ownershipLabel: 'Quota di proprietà (%)',
      valueLabel: 'Saldo residuo (€)',
      currentValueLabel: 'Saldo attuale',
      emptyState: 'Non hai ancora registrato nessuna passività.',
      archiveConfirm: 'Vuoi archiviare questa passività? Non conterà più nel patrimonio, ma lo storico resta conservato.',
      updateValueButton: 'Aggiorna saldo',
      valueDateLabel: 'Data del saldo',
    },
    movements: {
      title: 'Movimenti',
      intro: 'Registra entrate, uscite, trasferimenti e versamenti. Trasferimenti e versamenti non contano mai come entrata o uscita.',
      addButton: 'Aggiungi movimento',
      typeLabel: 'Tipo',
      amountLabel: 'Importo (€)',
      dateLabel: 'Data',
      assetLabel: 'Attività collegata',
      assetNone: 'Nessuna',
      categoryLabel: 'Categoria',
      noteLabel: 'Nota',
      principalLabel: 'Quota capitale (€)',
      interestLabel: 'Interessi (€)',
      emptyState: 'Non hai ancora registrato nessun movimento.',
      errorMortgageSplit: "La quota capitale e gli interessi devono corrispondere all'importo totale.",
    },
    movementTypes: {
      income: 'Entrata',
      expense: 'Uscita',
      transfer: 'Trasferimento tra le tue attività',
      contribution: 'Versamento',
      withdrawal: 'Prelievo',
      mortgage_payment: 'Rata del mutuo',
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
        body: "Questo sito (inverdocs.com) presenta InverDocs, un progetto in fase di validazione: una piattaforma personale e gratuita per la gestione del patrimonio e un calendario finanziario. Non offre ancora il prodotto completo descritto: è una pagina di presentazione con un modulo di accesso privato per raccogliere interesse reale da persone interessate.",
      },
      {
        heading: "Condizioni d'uso",
        body: "L'uso di questo sito implica l'accettazione di queste condizioni. Ti impegni a farne un uso lecito, senza ledere i diritti di terzi né il funzionamento del sito. Non è consentito inserire dati di terzi senza il loro consenso, né utilizzare il modulo di accesso privato per finalità diverse da quelle previste.",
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
        body: "Quando ti iscrivi all'accesso privato, trattiamo: il tuo indirizzo email e la lingua. Registriamo anche dati tecnici di attribuzione (fonte, campagna, pagina di atterraggio) se arrivi da un link con parametri di tracciamento, e temporaneamente il tuo indirizzo IP per prevenire abusi del modulo (limite di richieste e verifica anti-bot).",
      },
      {
        heading: 'Finalità e base giuridica',
        body: "Trattiamo questi dati per gestire la lista di accesso privato, contattarti riguardo al progetto e, se lo indichi espressamente, per valutarti come candidato a un colloquio o a un pilota. La base giuridica è il tuo consenso esplicito nel selezionare la relativa casella nel modulo.",
      },
      {
        heading: 'Conservazione',
        body: "Conserviamo i tuoi dati finché possono essere utili per contattarti riguardo all'accesso privato, o fino a quando ne richiedi la cancellazione. Puoi chiedere in qualsiasi momento la cancellazione dei tuoi dati scrivendo a hola@inverdocs.com; la richiesta viene gestita manualmente dal nostro pannello interno.",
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
    intro: "Per completare l'iscrizione all'accesso privato, conferma che questa email è tua.",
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
