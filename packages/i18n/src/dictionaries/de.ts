import type { Dictionary } from '../types';

export default {
  languageSwitchLabel: 'Sprache',
  suggestionTemplate: 'Es sieht so aus, als bevorzugen Sie {lang}. Diese Seite auf {lang} anzeigen?',
  suggestionAccept: 'Wechseln',
  suggestionDismiss: 'Nein danke',

  nav: {
    solutions: 'Lösungen',
    pricing: 'Preise',
    earlyAccess: 'Früher Zugang',
  },

  footer: {
    identity: 'Entwickelt in Katalonien. Für Fachleute überall.',
    prelaunchNotice: 'InverDocs befindet sich vor dem Launch — noch kein verfügbares Produkt.',
  },

  home: {
    heroEyebrow: 'Vor dem Launch',
    tagline: 'Weniger Papierkram. Mehr Geschäft.',
    heroSubtitle:
      'Ein widerrufbarer Link, über den Ihre Kunden Dokumente hochladen — Sie hören auf, ihnen per E-Mail und WhatsApp hinterherzulaufen.',
    ctaPrimary: 'Früher Zugang',
    ctaSecondary: "So funktioniert's",
    problemTitle: 'Das Problem ist nicht der Kunde. Es ist die Art, wie Sie die Dokumente anfordern.',
    problemBody:
      'Verstreute E-Mails, verlorene WhatsApp-Nachrichten, Ordner, die nie zusammenpassen. Jeder Fall wird zu einer Dokumentenjagd, die eigentlich unnötig wäre.',
    stepsTitle: "So funktioniert's",
    steps: [
      { title: 'Fall anlegen', body: 'Wählen Sie die Vorlage Ihrer Branche und die benötigten Dokumente.' },
      { title: 'Link senden', body: 'Ihr Kunde erhält einen einzigen Link — ohne ein Konto erstellen zu müssen.' },
      {
        title: 'Verfolgen',
        body: 'Sehen Sie, was fehlt, senden Sie Erinnerungen und werden Sie benachrichtigt, sobald der Fall vollständig ist.',
      },
    ],
    sectorsTitle: 'Für Ihre Branche gemacht',
    sectorsBody:
      'Jede Branche hat ihre eigenen Dokumente, Fristen und Kopfschmerzen. InverDocs passt sich Ihrer Branche an — nicht umgekehrt.',
    sectorsCta: 'Alle Branchen ansehen',
    benefitsTitle: 'Warum InverDocs',
    benefits: [
      {
        title: 'Ein Link statt zehn E-Mails',
        body: 'Ein einziger widerrufbarer Link ersetzt die endlose Kette von E-Mails und Nachrichten.',
      },
      {
        title: 'Automatische Verfolgung',
        body: 'Sehen Sie jederzeit, was fehlt und wer es vervollständigen muss, ohne selbst nachfragen zu müssen.',
      },
      {
        title: 'Ihr eigener Speicher',
        body: 'Dokumente werden in Ihrem eigenen Drive, OneDrive oder Dropbox gespeichert — nicht auf unseren Servern.',
      },
      {
        title: 'Ergänzt, was Sie bereits nutzen',
        body: 'Es ist kein neues CRM oder ERP: Es funktioniert neben dem, was Sie bereits haben.',
      },
    ],
    integrationsTitle: 'Geplanter Speicher und Integrationen',
    integrationsBody: 'Eine Anbindung an Google Drive, OneDrive und Dropbox ist geplant.',
    integrationsNote: 'Vor dem Launch — noch nicht umgesetzt.',
    languagesTitle: 'In Ihrer Sprache',
    languagesBody: 'Verfügbar auf Katalanisch, Spanisch, Englisch, Französisch, Deutsch, Italienisch und Portugiesisch.',
    pricingTeaserTitle: 'Richtpreise',
    pricingTeaserBody: 'Vorläufige Preise in EUR pro Monat + MwSt., während wir das Produkt mit Ihnen validieren.',
    pricingTeaserCta: 'Preise ansehen',
    faqTitle: 'Häufig gestellte Fragen',
    faq: [
      {
        q: 'Ist das schon ein verfügbares Produkt?',
        a: 'Nein. Wir befinden uns in der Validierungsphase vor dem Launch; der frühe Zugang lässt Sie beim Start dabei sein.',
      },
      {
        q: 'Wo werden meine Dokumente gespeichert?',
        a: 'Geplant: in Ihrem eigenen Drive, OneDrive oder Dropbox — noch nicht umgesetzt.',
      },
      { q: 'Verpflichtet mich die Anmeldung zu etwas?', a: 'Nein. Der frühe Zugang ist kostenlos und unverbindlich.' },
    ],
    finalCtaTitle: 'Wollen Sie dabei sein?',
    finalCtaBody: 'Melden Sie sich für den frühen Zugang an — kostenlos und unverbindlich.',
    finalCtaButton: 'Früher Zugang',
  },

  solutions: {
    title: 'Lösungen nach Branche',
    intro: 'Jeder Beruf hat seine eigenen Dokumente und Fristen. Wählen Sie Ihre Branche.',
  },

  sectors: {
    realEstate: {
      name: 'Immobilienmakler',
      tagline: 'Mehr Zeit für Abschlüsse, weniger Zeit für die Jagd nach Dokumenten.',
      intro:
        'Vermietung und Verkauf bedeuten verstreute Unterlagen sowie unterschiedliche Interessenten und Eigentümer bei jedem Geschäft.',
      painPoints: [
        'Unterlagen verstreut zwischen E-Mail und WhatsApp',
        'Interessenten und Eigentümer mit unterschiedlichen Anforderungen',
        'Manuelle Verfolgung offener Fälle',
      ],
      cta: "So funktioniert's für Immobilienmakler",
    },
    mortgage: {
      name: 'Hypothekenmakler',
      tagline: 'Weniger offene Dokumente. Mehr abgeschlossene Finanzierungen.',
      intro:
        'Finanzierungsfälle hängen von Beschäftigungs-, Steuer- und Bankunterlagen ab, die oft unvollständig eintreffen.',
      painPoints: [
        'Unvollständige Fälle blockieren die Bearbeitung',
        'Verstreute Beschäftigungs-, Steuer- und Bankunterlagen',
        'Manuelle Erinnerungen an Kunden',
      ],
      cta: "So funktioniert's für Hypothekenmakler",
    },
    property: {
      name: 'Hausverwaltungen',
      tagline: 'Verwalten Sie Gemeinschaften, nicht offene E-Mails.',
      intro:
        'Jede Eigentümergemeinschaft bedeutet Eigentumsnachweise, Lieferanten und Versicherungen, die aktuell gehalten werden müssen.',
      painPoints: [
        'Verstreute Eigentumsnachweise und Lieferanten',
        'Versicherungen und Unterlagen, die geprüft werden müssen',
        'Wiederkehrende Kommunikation mit jedem Eigentümer',
      ],
      cta: "So funktioniert's für Hausverwaltungen",
    },
    accounting: {
      name: 'Steuerbüros',
      tagline: 'Ihre Mandanten, auf dem neuesten Stand. Ihre Dokumente auch.',
      intro:
        'Rechnungen, Abschlüsse sowie Beschäftigungs- und Steuerunterlagen treffen von jedem Mandanten zu unterschiedlichen Zeiten ein.',
      painPoints: [
        'Rechnungen und Unterlagen verstreut je Mandant',
        'Abschlüsse, die von offenen Dokumenten abhängen',
        'Wiederkehrende Beschäftigungs- und Steuerunterlagen',
      ],
      cta: "So funktioniert's für Steuerbüros",
    },
  },

  pricing: {
    title: 'Richtpreise',
    intro:
      'Vorläufige Preise in EUR pro Monat + MwSt., während wir das Produkt validieren. Keine Kosten oder Verpflichtung bei der Anmeldung zum frühen Zugang.',
    prelaunchNote: 'Vor dem Launch — Preise können sich vor dem Start noch ändern.',
    plans: [
      {
        id: 'starter',
        name: 'Starter',
        price: '29€/Monat',
        features: ['1 Nutzer', '10 aktive Fälle', 'Vorlagen, Links und Verfolgung'],
        cta: 'Starter wählen',
      },
      {
        id: 'professional',
        name: 'Professional',
        price: '49€/Monat',
        features: ['3 Nutzer', '50 aktive Fälle', 'Erinnerungen und Anpassung'],
        cta: 'Professional wählen',
        highlighted: true,
      },
      {
        id: 'business',
        name: 'Business',
        price: '99€/Monat',
        features: ['10 Nutzer', '200 aktive Fälle', 'Teams und erweiterte Berechtigungen'],
        cta: 'Business wählen',
      },
    ],
  },

  earlyAccess: {
    title: 'Früher Zugang',
    intro: 'Melden Sie sich an, um zu den Ersten zu gehören, die InverDocs ausprobieren. Kostenlos und unverbindlich.',
    emailLabel: 'Geschäftliche E-Mail',
    sectorLabel: 'Branche',
    sectorOptions: {
      realEstate: 'Immobilienmakler',
      mortgage: 'Hypothekenmakler',
      property: 'Hausverwaltungen',
      accounting: 'Steuerbüros',
      other: 'Andere',
    },
    planLabel: 'Interessiertes Paket (optional)',
    planOptions: {
      unknown: 'Noch nicht sicher',
      starter: 'Starter',
      professional: 'Professional',
      business: 'Business',
    },
    consentText:
      'Mit dem Absenden stimmen Sie zu, dass wir Sie zu InverDocs kontaktieren dürfen. Wir geben Ihre E-Mail nicht an Dritte weiter.',
    submitLabel: 'Absenden',
    successTitle: 'Danke!',
    successBody: 'Wir haben Ihr Interesse erfasst. Wir melden uns, sobald der frühe Zugang startet.',
    prototypeNote:
      'Formularvorschau: Das echte Absenden wird aktiviert, sobald das Backend angebunden ist (Phase 5). Derzeit werden keine Daten gespeichert oder gesendet.',
  },
} satisfies Dictionary;
