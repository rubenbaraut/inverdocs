import type { Dictionary } from '../types';

export default {
  languageSwitchLabel: 'Sprache',
  suggestionTemplate: 'Es sieht so aus, als bevorzugen Sie {lang}. Diese Seite auf {lang} anzeigen?',
  suggestionAccept: 'Wechseln',
  suggestionDismiss: 'Nein danke',

  nav: {
    solutions: 'Lösungen',
    features: 'Funktionen',
    pricing: 'Preise',
    demo: 'Demo',
    earlyAccess: 'Früher Zugang',
    menuLabel: 'Menü öffnen',
  },

  footerNav: {
    howItWorks: "So funktioniert's",
    integrations: 'Integrationen',
    security: 'Sicherheit',
    about: 'Über uns',
    contact: 'Kontakt',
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
    demoTitle: 'Interaktive Demo',
    demoBody: 'Probieren Sie den gesamten Ablauf mit einem fiktiven Fall aus, ohne eine echte Datei hochzuladen.',
    demoCta: 'Demo ausprobieren',
    sectorsTitle: 'Für Ihre Branche gemacht',
    sectorsBody:
      'Jede Branche hat ihre eigenen Dokumente, Fristen und Kopfschmerzen. InverDocs passt sich Ihrer Branche an — nicht umgekehrt.',
    sectorsCta: 'Alle Branchen ansehen',
    sectorsOtherTitle: 'Ein anderer Fall?',
    sectorsOtherBody: 'Schreib uns direkt — wir sagen dir, ob es passt.',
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
      valueProp: 'InverDocs ist kein Ort zum Speichern von Dokumenten: Es erspart Ihnen, sie per E-Mail und WhatsApp einzutreiben.',
      useCases: [
        'Vermietung: Fordern Sie Ausweis, Gehaltsabrechnungen und Arbeitsvertrag mit einem einzigen Link vom Interessenten an.',
        'Verkauf: Fordern Sie Grundbuchauszug, Bewohnbarkeitsbescheinigung und Energieausweis an, ohne dem Eigentümer per E-Mail nachzulaufen.',
        'Vertragsverlängerung: Fordern Sie nur die abgelaufenen Dokumente erneut an, ohne den ganzen Fall neu aufzubauen.',
      ],
      docExamples: [
        'Ausweis oder Aufenthaltstitel des Interessenten',
        'Letzte 3 Gehaltsabrechnungen',
        'Aktueller Arbeitsvertrag',
        'Nachweis der Bankeinzugsermächtigung',
      ],
      howItWorks: [
        { title: 'Vorlage wählen', body: 'Wählen Sie Vermietung oder Verkauf, die Dokumentenliste wird automatisch erstellt.' },
        { title: 'Link senden', body: 'Der Kunde lädt die Dokumente über einen einzigen Link hoch, ohne Konto oder Passwort.' },
        { title: 'Fall verfolgen', body: 'Sie sehen sofort, was eingegangen ist und was noch fehlt.' },
      ],
      comparisonTraditional: [
        'Dokumente einzeln per E-Mail oder WhatsApp anfordern',
        'Den Überblick verlieren, wer was geschickt hat',
        'Anrufen, um an ausstehende Dokumente zu erinnern',
        'Den ganzen Fall neu aufbauen, wenn eine Datei verloren geht',
      ],
      comparisonInverdocs: [
        'Ein einziger Link mit der kompletten Dokumentenliste',
        'Status jedes Dokuments in Echtzeit sichtbar',
        'Erinnerungen, ohne anrufen zu müssen',
        'Fall immer zugänglich, nie neu aufzubauen',
      ],
      benefits: [
        'Weniger Verwaltungsaufwand pro Abschluss',
        'Interessenten und Eigentümer wissen genau, was fehlt',
        'Fallverlauf immer griffbereit',
        'Weniger Dokumente, die in Konversationen verloren gehen',
      ],
      pricingNote:
        'Wir befinden uns noch im Early Access: Die endgültigen Preise werden vor dem Launch bestätigt. Melden Sie sich an, um sich die Einstiegskonditionen zu sichern.',
      faqs: [
        {
          q: 'Müssen meine Kunden ein Konto erstellen?',
          a: 'Nein. Sie erhalten einen Link und laden die Dokumente direkt hoch, ohne Registrierung.',
        },
        {
          q: 'Kann ich meine eigene Dokumentenliste verwenden?',
          a: 'Ja, Sie können die Liste für jeden Fall anpassen, mit der benötigten Menge je Dokument.',
        },
        {
          q: 'Was passiert mit den Dokumenten nach Eingang?',
          a: 'Sie können im Fall eingesehen werden; diese Demo umfasst noch keine Langzeitspeicherung oder CRM-Integrationen.',
        },
        {
          q: 'Wann wird es für alle verfügbar sein?',
          a: 'Sie können es schon jetzt mit fiktiven Daten auf dieser Seite ausprobieren; der Early Access gibt Ihnen Priorität, wenn wir das vollständige Produkt öffnen.',
        },
      ],
      finalCta: 'Jetzt mit einem fiktiven Mietfall testen',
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
      valueProp:
        'InverDocs ist keine Dokumentenverwaltung: Es erspart Ihnen, Gehaltsabrechnungen, Kontoauszüge und Steuerunterlagen einzutreiben, um den Fall abzuschließen.',
      useCases: [
        'Finanzierung für Angestellte: Fordern Sie Gehaltsabrechnungen, Vertrag und Beschäftigungsnachweis in einer einzigen Anfrage an.',
        'Finanzierung für Selbstständige: Fordern Sie Quartals- und Jahressteuererklärungen an, ohne Kunde für Kunde vorzugehen.',
        'Mehrere Darlehensnehmer: Jeder Darlehensnehmer erhält seinen eigenen Link und lädt nur seine eigenen Dokumente hoch.',
      ],
      docExamples: [
        'Letzte 3 Gehaltsabrechnungen',
        'Steuererklärung',
        'Beschäftigungsnachweis',
        'Kontoauszüge der letzten 3 Monate',
      ],
      howItWorks: [
        { title: 'Finanzierungs-Vorlage wählen', body: 'Die Liste der erforderlichen Dokumente wird automatisch erstellt.' },
        { title: 'Link an den Kunden senden', body: 'Jeder Darlehensnehmer lädt seine Dokumente hoch, ohne Konto oder Passwort.' },
        { title: 'Fall verfolgen', body: 'Sie sehen sofort, welche Dokumente noch fehlen, um die Akte abzuschließen.' },
      ],
      comparisonTraditional: [
        'Gehaltsabrechnungen und Kontoauszüge per E-Mail oder Telefon eintreiben',
        'Die Anfrage wiederholen, wenn ein Dokument abläuft',
        'Nicht wissen, ob der Kunde schon alles geschickt hat',
        'Unvollständige Akten, die die Bank verzögern',
      ],
      comparisonInverdocs: [
        'Klare Dokumentenliste von Tag eins an',
        'Status jedes Dokuments, pro Darlehensnehmer',
        'Automatische Erinnerungen ohne Anrufe',
        'Vollständige Akte, bevor sie an die Bank geht',
      ],
      benefits: [
        'Weniger Zeit mit der Suche nach Dokumenten, bevor die Akte verschickt wird',
        'Kunden wissen genau, was fehlt',
        'Weniger Hin und Her per E-Mail',
        'Schnellere Fallabschlüsse',
      ],
      pricingNote:
        'Die Preise stehen während des Early Access noch nicht endgültig fest. Melden Sie sich an, um sich die Einstiegskonditionen zu sichern.',
      faqs: [
        {
          q: 'Kann ich mehrere Darlehensnehmer im selben Fall verwalten?',
          a: 'Ja, jeder Darlehensnehmer kann seinen eigenen Link erhalten, um nur die ihn betreffenden Dokumente hochzuladen.',
        },
        {
          q: 'Werden Dokumente automatisch validiert?',
          a: 'Diese Demo zeigt den Status jedes Dokuments als eingegangen oder ausstehend; die Inhaltsprüfung ist nicht Teil der aktuellen Demo.',
        },
        {
          q: 'Ist es mit der Bank oder dem Institut verbunden?',
          a: 'Nein, aktuell gibt es keine aktive Bankintegration; es ist eine Demonstration des Dokumentensammel-Ablaufs.',
        },
        {
          q: 'Wann kann ich es mit echten Kunden nutzen?',
          a: 'Wir validieren das Produkt noch. Testen Sie es mit fiktiven Daten und melden Sie sich für den Early Access an, um einer der ersten zu sein.',
        },
      ],
      finalCta: 'Jetzt mit einem fiktiven Finanzierungsfall testen',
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
      valueProp:
        'InverDocs ist kein Archiv für Eigentümergemeinschaften: Es erspart Ihnen, jedem Eigentümer per E-Mail nachzulaufen, um Fehlendes zu bekommen.',
      useCases: [
        'Neue Gemeinschaft: Fordern Sie Grundbuchauszug, Grundsteuerbescheid und Kontaktdaten von jedem Eigentümer mit einem einzigen Link an.',
        'Versicherungserneuerung: Fordern Sie aktualisierte Policen und Belege an, ohne Gemeinschaft für Gemeinschaft anzurufen.',
        'Lieferantenwechsel: Sammeln Sie Angebote und Unterlagen des neuen Lieferanten in einem einzigen Fall.',
      ],
      docExamples: ['Grundbuchauszug', 'Letzter Grundsteuerbescheid', 'Meldebescheinigung', 'Versicherungspolice der Gemeinschaft'],
      howItWorks: [
        { title: 'Verwaltungs-Vorlage wählen', body: 'Die Liste der erforderlichen Dokumente wird automatisch erstellt.' },
        { title: 'Link an jeden Eigentümer senden', body: 'Jeder Eigentümer lädt seine Dokumente hoch, ohne Konto oder Passwort.' },
        { title: 'Alle Gemeinschaften verfolgen', body: 'Sie sehen auf einen Blick, welche Eigentümer noch nichts geschickt haben.' },
      ],
      comparisonTraditional: [
        'Gemeinschaft für Gemeinschaft anrufen oder schreiben, um Dokumente anzufordern',
        'Papiere und E-Mails auf mehrere Personen verteilt',
        'Nicht wissen, wer die erneuerte Versicherung geschickt hat',
        'Dieselbe Anfrage jedes Jahr wiederholen',
      ],
      comparisonInverdocs: [
        'Ein Link pro Eigentümer, ohne Anrufe',
        'Unterlagen jeder Gemeinschaft zentralisiert',
        'Status jedes Eigentümers auf einen Blick',
        'Gleiche Vorlage Jahr für Jahr wiederverwendbar',
      ],
      benefits: [
        'Weniger Anrufe, um Papiere anzufordern',
        'Eigentümer, die genau wissen, was sie schicken müssen',
        'Unterlagen jeder Gemeinschaft immer auffindbar',
        'Weniger verlorene Zeit zwischen verschiedenen Gemeinschaften',
      ],
      pricingNote:
        'Wir befinden uns noch im Early Access: Die endgültigen Preise werden vor dem Launch bestätigt. Melden Sie sich an, um sich die Einstiegskonditionen zu sichern.',
      faqs: [
        {
          q: 'Kann ich mehrere Gemeinschaften gleichzeitig verwalten?',
          a: 'Ja, jede Gemeinschaft ist ein eigenständiger Fall mit ihrem eigenen Link pro Eigentümer.',
        },
        { q: 'Müssen Eigentümer ein Konto erstellen?', a: 'Nein. Sie erhalten einen Link und laden die Dokumente direkt hoch, ohne Registrierung.' },
        {
          q: 'Kann ich dieselbe Dokumentenliste wiederverwenden?',
          a: 'Ja, Sie können sie einmal anpassen und als Vorlage für künftige Gemeinschaften nutzen.',
        },
        {
          q: 'Wann wird es für alle verfügbar sein?',
          a: 'Sie können es schon jetzt mit fiktiven Daten auf dieser Seite ausprobieren; der Early Access gibt Ihnen Priorität, wenn wir das vollständige Produkt öffnen.',
        },
      ],
      finalCta: 'Jetzt mit einem fiktiven Gemeinschaftsfall testen',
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
      valueProp: 'InverDocs ist keine Dokumentenverwaltung: Es erspart Ihnen, Rechnungen und Beschäftigungsunterlagen Mandant für Mandant einzutreiben.',
      useCases: [
        'Quartalsabschluss: Fordern Sie Rechnungen und Steuerunterlagen von jedem Mandanten mit einem einzigen Link an.',
        'Monatliche Gehaltsabrechnung: Fordern Sie fehlende Belege an, ohne einzeln anzurufen.',
        'Neuer Mandant: Sammeln Sie alle Erstunterlagen in einem einzigen Fall.',
      ],
      docExamples: ['Ausweis', 'Letzte ausgestellte und erhaltene Rechnungen', 'Letzter Grundsteuerbescheid', 'Meldebescheinigung'],
      howItWorks: [
        { title: 'Verwaltungs-Vorlage wählen', body: 'Die Liste der erforderlichen Dokumente wird automatisch erstellt.' },
        { title: 'Link an den Mandanten senden', body: 'Jeder Mandant lädt seine Dokumente hoch, ohne Konto oder Passwort.' },
        { title: 'Alle Mandanten verfolgen', body: 'Sie sehen auf einen Blick, wer vor dem Abschluss noch nichts geschickt hat.' },
      ],
      comparisonTraditional: [
        'Rechnungen per E-Mail Mandant für Mandant eintreiben',
        'Abschlüsse durch ausstehende Dokumente verzögert',
        'Nicht wissen, wer die Unterlagen des Monats geschickt hat',
        'Dieselbe Anfrage bei jedem Abschluss wiederholen',
      ],
      comparisonInverdocs: [
        'Ein Link pro Mandant, ohne Nachlaufen',
        'Unterlagen jedes Mandanten zentralisiert',
        'Status jedes Mandanten vor dem Abschluss sichtbar',
        'Gleiche Vorlage jeden Monat wiederverwendbar',
      ],
      benefits: [
        'Weniger Zeit mit dem Eintreiben von Dokumenten bei jedem Abschluss',
        'Mandanten, die genau wissen, was sie schicken müssen',
        'Unterlagen jedes Mandanten immer auffindbar',
        'Pünktlichere Abschlüsse',
      ],
      pricingNote:
        'Wir befinden uns noch im Early Access: Die endgültigen Preise werden vor dem Launch bestätigt. Melden Sie sich an, um sich die Einstiegskonditionen zu sichern.',
      faqs: [
        { q: 'Kann ich viele Mandanten gleichzeitig verwalten?', a: 'Ja, jeder Mandant hat seinen eigenen Fall und Link.' },
        {
          q: 'Müssen meine Mandanten ein Konto erstellen?',
          a: 'Nein. Sie erhalten einen Link und laden die Dokumente direkt hoch, ohne Registrierung.',
        },
        { q: 'Kann ich dieselbe Liste bei jedem Abschluss verwenden?', a: 'Ja, Sie können sie einmal anpassen und als Vorlage wiederverwenden.' },
        {
          q: 'Wann wird es für alle verfügbar sein?',
          a: 'Sie können es schon jetzt mit fiktiven Daten auf dieser Seite ausprobieren; der Early Access gibt Ihnen Priorität, wenn wir das vollständige Produkt öffnen.',
        },
      ],
      finalCta: 'Jetzt mit einem fiktiven Steuerbüro-Fall testen',
    },
    landlord: {
      name: 'Private Vermieter',
      tagline: 'Eine Nachricht für alle. Ein Link für jeden.',
      intro:
        'Wenn Sie eine Wohnung zur Miete inserieren, bewerben sich an einem Tag Dutzende Personen. Erstellen Sie einen Fall und teilen Sie mit jedem Interessenten einen individuellen Link, statt dasselbe Gespräch immer wieder zu wiederholen.',
      painPoints: [
        'Dutzende wiederholte Nachrichten bei jeder Anzeige',
        'Dokumente jedes Interessenten verstreut zwischen E-Mail und WhatsApp',
        'Schwer zu vergleichen, wer vollständige Unterlagen hat, bevor Sie entscheiden',
      ],
      cta: "So funktioniert's für private Vermieter",
      valueProp: 'InverDocs ist kein Ort zum Speichern von Dokumenten: Es erspart Ihnen, mit jedem Interessenten dasselbe Gespräch zu wiederholen.',
      useCases: [
        'Sie schalten eine Anzeige: Senden Sie denselben Link an alle, die sich am ersten Tag bewerben.',
        'Sie vergleichen Interessenten: Sehen Sie auf einen Blick, wer bereits alle Dokumente geschickt hat.',
        'Sie wählen den Mieter: Teilen Sie den Fall nur mit der ausgewählten Person.',
      ],
      docExamples: ['Ausweis des Interessenten', 'Einkommensnachweis', 'Beschäftigungsnachweis', 'Bankbürgschaft oder Bürge'],
      howItWorks: [
        { title: 'Vermietungs-Vorlage wählen', body: 'Die Liste der erforderlichen Dokumente wird automatisch erstellt.' },
        { title: 'Denselben Link teilen', body: 'Jeder Interessent öffnet ihn und lädt seine eigenen Dokumente separat hoch.' },
        { title: 'Vergleichen, wer einen vollständigen Fall hat', body: 'Sie sehen sofort, wer alles geschickt hat und wer nicht.' },
      ],
      comparisonTraditional: [
        'Jedem, der schreibt, dieselbe Erklärung wiederholen',
        'Dokumente verschiedener Interessenten im selben Chat vermischt',
        'Nicht wissen, wer alles geschickt hat und wer nicht',
        'Entscheiden, ohne alle Informationen zur Hand zu haben',
      ],
      comparisonInverdocs: [
        'Ein Link für alle Interessenten',
        'Dokumente jedes Interessenten automatisch getrennt',
        'Status jedes Interessenten auf einen Blick',
        'Einfachere Entscheidungen mit allen Informationen zusammen',
      ],
      benefits: [
        'Weniger wiederholte Nachrichten pro Anzeige',
        'Interessenten, die genau wissen, was sie schicken müssen',
        'Einfacherer Vergleich zwischen Interessenten',
        'Weniger Zeit, um die Vermietung abzuschließen',
      ],
      pricingNote:
        'Wir befinden uns noch im Early Access: Die endgültigen Preise werden vor dem Launch bestätigt. Melden Sie sich an, um sich die Einstiegskonditionen zu sichern.',
      faqs: [
        {
          q: 'Kann ich denselben Link mit mehreren Interessenten teilen?',
          a: 'Ja, jede Person, die ihn öffnet, lädt ihre eigenen Dokumente separat hoch.',
        },
        { q: 'Müssen Interessenten ein Konto erstellen?', a: 'Nein. Sie öffnen den Link und laden die Dokumente direkt hoch, ohne Registrierung.' },
        {
          q: 'Was passiert, wenn ich viele Interessenten bekomme?',
          a: 'Sie können den Status jedes Einzelnen im selben Fall sehen, ohne separate Gespräche zu öffnen.',
        },
        {
          q: 'Wann wird es für alle verfügbar sein?',
          a: 'Sie können es schon jetzt mit fiktiven Daten auf dieser Seite ausprobieren; der Early Access gibt Ihnen Priorität, wenn wir das vollständige Produkt öffnen.',
        },
      ],
      finalCta: 'Jetzt mit einem fiktiven Mietfall testen',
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
      landlord: 'Privater Vermieter',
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
    verificationNote: 'Wir senden dir eine E-Mail, um deine Adresse zu bestätigen. Wir geben deine E-Mail nicht an Dritte weiter.',
    errorGeneric: 'Das Formular konnte nicht gesendet werden. Bitte versuche es in ein paar Minuten erneut.',
  },

  features: {
    title: 'Funktionen',
    intro: 'Was InverDocs schon beim ersten Fall nützlich macht.',
    items: [
      {
        title: 'Branchenvorlagen',
        body: 'Wählen Sie die Vorlage Ihrer Branche und starten Sie mit den Dokumenten, die Sie ohnehin brauchen.',
      },
      {
        title: 'Ein widerrufbarer Link',
        body: 'Ein Link pro Fall, kein Konto für den Kunden, jederzeit widerrufbar.',
      },
      {
        title: 'Verfolgung in Echtzeit',
        body: 'Sehen Sie den Status jedes Falls und was fehlt, ohne nachfragen zu müssen.',
      },
      {
        title: 'Automatische Erinnerungen',
        body: 'Verfügbar in den Paketen Professional und Business: Erinnerungen, damit der Kunde nichts vergisst.',
      },
      {
        title: 'Teams und Berechtigungen',
        body: 'Verfügbar im Paket Business: mehrere Nutzer mit unterschiedlichen Berechtigungen.',
      },
    ],
  },

  security: {
    title: 'Sicherheit',
    intro: 'Wir trennen klar, was heute schon real ist (diese Website), von dem, was für das zukünftige Produkt geplant ist.',
    currentTitle: 'Auf dieser Website, heute',
    currentItems: [
      'Verschlüsselte Verbindung (HTTPS), bereitgestellt von Cloudflare.',
      'Das Formular für den Frühzugang speichert deine Daten bereits und sendet eine echte Bestätigungs-E-Mail mit einmal verwendbaren Links, die nach 24 Stunden ablaufen.',
      'Grundlegende Sicherheits-Header (Content-Policy, HSTS) auf der gesamten Website.',
      'Unser internes Admin-Panel ist bereits mit starker Authentifizierung (Cloudflare Access) geschützt, mit bei jeder Anfrage geprüften Tokens.',
      'In dieser Phase gibt es keine öffentlichen Benutzerkonten oder Passwörter.',
    ],
    plannedTitle: 'Geplant für das zukünftige Produkt (noch nicht umgesetzt)',
    plannedItems: [
      'Deine Dokumente würden in deinem eigenen Drive, OneDrive oder Dropbox gespeichert — nicht auf unseren Servern.',
      'Anti-Bot-Schutz (Turnstile) im Produktionsmodus — heute nur im Testmodus konfiguriert.',
      'Datenminimierung, Protokolle ohne sensible Informationen sowie eine konfigurierbare Aufbewahrungs- und Löschrichtlinie.',
    ],
    disclaimer: 'Wir behaupten keine Zertifizierung oder externe Prüfung — es wurde noch keine durchgeführt.',
  },

  about: {
    title: 'Über InverDocs',
    body: 'InverDocs entstand in Katalonien, um ein sehr konkretes Problem zu lösen: Das Einsammeln von Dokumenten bei Kunden kostet Fachleute in Branchen wie Immobilien, Hypothekenvermittlung, Hausverwaltung und Steuerberatung zu viel Zeit. Wir befinden uns in einer Validierungsphase: Bevor wir das vollständige Produkt bauen, wollen wir mit Ihnen bestätigen, dass es sich lohnt. Wir sind noch kein großes Team und haben noch keine Erfolgsbilanz — das ist bewusst der Ausgangspunkt.',
  },

  howItWorks: {
    title: "So funktioniert's",
    intro: 'Drei Schritte, ohne dass Ihr Kunde ein Konto braucht.',
  },

  integrationsPage: {
    title: 'Speicher und Integrationen',
    intro: 'Dokumente werden in Ihrem eigenen Bereich gespeichert, nicht bei uns.',
  },

  contact: {
    title: 'Kontakt',
    intro: 'Schreiben Sie uns direkt; wir sind ein kleines Unternehmen in der Validierungsphase und antworten selbst.',
    emailLabel: 'E-Mail',
    note: 'Wir haben noch kein großes Support-Team und keine garantierte Antwortzeit — wir melden uns, sobald wir können.',
  },

  demo: {
    title: 'Interaktive Demo',
    intro: 'Probieren Sie den gesamten Ablauf mit einem fiktiven Fall aus. Es wird keine echte Datei hochgeladen und keine echte Daten werden abgefragt.',
    caseLabel: 'Fiktiver Fall',
    caseName: 'Miete — Wohnung im Eixample, 3. Stock',
    createLinkButton: 'Fiktiven Link erstellen',
    linkLabel: 'Fiktiver Link für den Mieter',
    linkValue: 'inverdocs.com/d/demo-7f3a2b',
    docsTitle: 'Angeforderte Dokumente (fiktiv)',
    docs: [
      { id: 'id', label: 'Personalausweis oder Reisepass' },
      { id: 'payslips', label: 'Letzte 3 Gehaltsabrechnungen' },
      { id: 'contract', label: 'Arbeitsvertrag' },
      { id: 'guarantee', label: 'Bankbürgschaft oder Bürge' },
    ],
    statusPending: 'Ausstehend',
    statusReceived: 'Erhalten',
    sendButton: 'Link senden (simuliert)',
    progressTitle: 'Fortschritt des Falls',
    markReceivedHint: 'Klicken Sie auf ein Dokument, um den Empfang zu simulieren.',
    reminderButton: 'Erinnerung senden (simuliert)',
    reminderSent: 'Simulierte Erinnerung gesendet — es wurde keine echte E-Mail verschickt.',
    reviewTitle: 'Überprüfung',
    reviewComplete: 'Alle fiktiven Dokumente sind als erhalten markiert. Sie können den Fall als überprüft markieren.',
    reviewPending: 'Es fehlen noch Dokumente.',
    resetButton: 'Demo zurücksetzen',
    disclaimer:
      'Diese Demo ist vollständig lokal: Es wird keine Datei hochgeladen, keine Daten werden gespeichert oder gesendet, und sie stellt keinen echten Kunden oder Fall dar.',
  },

  playground: {
    fictitiousBadge: 'Fiktives Dokument — ungültig',
    create: {
      title: 'Testfall erstellen',
      intro:
        'Dieser Fall ist real in unserer Testdatenbank, aber kein Dokument ist es: alles ist fiktiv. Sie erhalten zwei Links: einen für Sie und einen für den Kunden.',
      templateLabel: 'Art des Vorgangs',
      titleLabel: 'Name des Falls',
      titlePlaceholder: 'z. B. Wohnung im Eixample, 3. Stock',
      submitButton: 'Fall erstellen',
      submitting: 'Wird erstellt...',
      disclaimer: 'Es werden keine echten Daten oder echten Dokumente abgefragt. Keine Registrierung nötig.',
      errorGeneric: 'Der Fall konnte nicht erstellt werden. Bitte versuchen Sie es erneut.',
      previewLabel: 'Dokumente, die vom Kunden angefordert werden:',
      customizeButton: 'Dokumente anpassen',
      useTemplateButton: 'Zurück zur Vorlage',
      customDocLabelPlaceholder: 'z. B. Letzte Gehaltsabrechnung',
      customQuantityLabel: 'Anzahl',
      addDocumentButton: 'Dokument hinzufügen',
      removeDocumentLabel: 'Entfernen',
      customEmptyError: 'Füge mindestens ein Dokument hinzu.',
    },
    templates: {
      rental: {
        label: 'Vermietung',
        defaultTitle: 'Vermietung — Wohnung im Eixample',
        documents: ['Personalausweis oder Reisepass des Mieters', 'Einkommensnachweis', 'Beschäftigungsnachweis', 'Bankbürgschaft oder Bürge'],
      },
      sale: {
        label: 'Verkauf',
        defaultTitle: 'Verkauf — Wohnung im Zentrum',
        documents: ['Personalausweis oder Reisepass des Verkäufers', 'Grundbuchauszug', 'Energieausweis', 'Letzte Grundsteuerquittung'],
      },
      mortgage: {
        label: 'Hypothekenvermittlung',
        defaultTitle: 'Hypothek — Neuer Kunde',
        documents: ['Personalausweis oder Reisepass', 'Letzte 3 Gehaltsabrechnungen', 'Beschäftigungsnachweis', 'Kontoauszug der letzten 3 Monate'],
      },
      management: {
        label: 'Immobilienverwaltung',
        defaultTitle: 'Verwaltung — Neuer Fall',
        documents: ['Personalausweis oder Reisepass', 'Eigentumsurkunde', 'Letzte Grundsteuerquittung', 'Meldebescheinigung'],
      },
    },
    created: {
      title: 'Fall erstellt',
      intro: 'Speichern Sie diese beiden Links: Sie können nicht erneut angezeigt werden.',
      ownerLinkLabel: 'Ihr Link (Verwaltungspanel)',
      clientLinkLabel: 'Link für den Kunden',
      copyButton: 'Kopieren',
      copiedLabel: 'Kopiert',
      openOwnerButton: 'Panel öffnen',
    },
    manage: {
      title: 'Verwaltungspanel',
      clientLinkLabel: 'Link für den Kunden',
      refreshButton: 'Aktualisieren',
      deleteButton: 'Fall löschen',
      deleteConfirm: 'Diesen Testfall löschen? Das kann nicht widerrufen werden.',
      statusPending: 'Ausstehend',
      statusReceived: 'Erhalten',
      statusApproved: 'Genehmigt',
      statusRejected: 'Abgelehnt',
      approveButton: 'Genehmigen',
      rejectButton: 'Ablehnen',
      rejectionReasonLabel: 'Ablehnungsgrund',
      rejectionReasonPlaceholder: 'z. B. Dokument unleserlich',
      noDocumentsYet: 'Der Kunde hat noch kein Dokument angehängt.',
      errorNotFound: 'Dieser Fall existiert nicht oder der Link ist falsch.',
      errorExpired: 'Dieser Testfall ist abgelaufen.',
    },
    client: {
      title: 'Angeforderte Dokumente',
      intro: 'Hängen Sie jedes fiktive Dokument an, um das Senden zu simulieren. Es wird keine echte Datei hochgeladen.',
      attachButton: 'Anhängen (fiktiv)',
      attaching: 'Wird angehängt...',
      statusPending: 'Ausstehend',
      statusReceived: 'Gesendet',
      statusApproved: 'Genehmigt',
      statusRejected: 'Abgelehnt — erneut senden',
      rejectionReasonPrefix: 'Grund: ',
      errorNotFound: 'Dieser Link existiert nicht oder ist falsch.',
      errorExpired: 'Dieser Link ist abgelaufen.',
    },
  },

  legalDraftNotice:
    'Diese Seite ist ein Entwurf: Die rechtliche Identität des Verantwortlichen (Name oder Firmenname, Steuernummer und Anschrift) steht noch aus. Sie wird vor dem tatsächlichen Start aktualisiert.',

  legalNotice: {
    title: 'Impressum',
    updated: 'Letzte Aktualisierung: 4. Dezember 2026',
    sections: [
      {
        heading: 'Angaben zum Betreiber',
        body: 'Betreiberangaben noch zu bestätigen (Name oder Firmenname, Steuernummer und Anschrift). Solange diese Angaben nicht bestätigt sind, befindet sich diese Website in der Vorstart- und Validierungsphase und sollte nicht als voll funktionsfähiger kommerzieller Dienst betrachtet werden. Du erreichst uns unter hola@inverdocs.com.',
      },
      {
        heading: 'Zweck',
        body: 'Diese Website (inverdocs.com) stellt InverDocs vor, ein Projekt in der Phase der kommerziellen Validierung. Das beschriebene vollständige Produkt wird noch nicht angeboten: Es handelt sich um eine Präsentationsseite mit einem Formular für den Frühzugang, um echtes Interesse von Fachleuten aus den Bereichen Immobilien, Hypothekenvermittlung, Hausverwaltung, Steuerberatung und private Vermietung zu erfassen.',
      },
      {
        heading: 'Nutzungsbedingungen',
        body: 'Die Nutzung dieser Website setzt die Annahme dieser Bedingungen voraus. Du verpflichtest dich zu einer rechtmäßigen Nutzung, ohne Rechte Dritter oder den Betrieb der Website zu beeinträchtigen. Es ist nicht erlaubt, Daten Dritter ohne deren Zustimmung einzugeben oder das Formular für den Frühzugang zu anderen als den vorgesehenen Zwecken zu nutzen.',
      },
      {
        heading: 'Geistiges Eigentum',
        body: 'Die Inhalte dieser Website (Texte, Design, Marke und Logo InverDocs) gehören ihrem Urheber und dürfen ohne Genehmigung weder vervielfältigt noch verbreitet oder verändert werden, außer soweit das Gesetz dies ausdrücklich erlaubt.',
      },
      {
        heading: 'Haftung',
        body: 'Die interaktive Demo verwendet fiktive Daten und Dokumente: Es wird keine echte Datei hochgeladen, gespeichert oder versendet. Die angezeigten Preise sind vorläufig, unverbindlich und nicht abschließbar, solange sich das Produkt in der Validierungsphase befindet. Eine durchgehende Verfügbarkeit der Website oder völlige Fehlerfreiheit wird nicht garantiert.',
      },
      {
        heading: 'Anwendbares Recht',
        body: 'Diese Bedingungen unterliegen spanischem Recht. Bei Streitigkeiten unterwerfen sich die Parteien den nach den geltenden Vorschriften zuständigen Gerichten.',
      },
    ],
  },

  privacyPolicy: {
    title: 'Datenschutzerklärung',
    updated: 'Letzte Aktualisierung: 4. Dezember 2026',
    sections: [
      {
        heading: 'Verantwortlicher',
        body: 'Verantwortliche Angaben noch zu bestätigen (Name oder Firmenname, Steuernummer und Anschrift). Solange diese Angaben nicht bestätigt sind, kannst du dich mit Datenschutzfragen an hola@inverdocs.com wenden.',
      },
      {
        heading: 'Welche Daten wir verarbeiten',
        body: 'Wenn du dich für den Frühzugang anmeldest, verarbeiten wir: deine E-Mail-Adresse, den angegebenen Berufssektor, deine Sprache und optional das Paket, an dem du interessiert bist. Außerdem erfassen wir technische Zuordnungsdaten (Quelle, Kampagne, Landingpage), wenn du über einen Link mit Tracking-Parametern kommst, sowie vorübergehend deine IP-Adresse, um Missbrauch des Formulars zu verhindern (Ratenbegrenzung und Anti-Bot-Prüfung).',
      },
      {
        heading: 'Zweck und Rechtsgrundlage',
        body: 'Wir verarbeiten diese Daten, um die Liste der Frühzugangsinteressenten zu verwalten, dich zum Projekt zu kontaktieren und, wenn du dies ausdrücklich angibst, dich als Kandidaten für ein Interview oder einen Pilotversuch zu berücksichtigen. Rechtsgrundlage ist deine ausdrückliche Einwilligung durch Ankreuzen des entsprechenden Kästchens im Formular.',
      },
      {
        heading: 'Aufbewahrung',
        body: 'Wir bewahren deine Daten auf, solange sie nützlich sein können, um dich zum Frühzugang zu kontaktieren, oder bis du deren Löschung beantragst. Du kannst jederzeit die Löschung deiner Daten beantragen, indem du an hola@inverdocs.com schreibst; die Anfrage wird manuell über unser internes Panel bearbeitet.',
      },
      {
        heading: 'An wen wir Daten weitergeben',
        body: 'Wir verkaufen oder teilen deine Daten nicht zu kommerziellen Zwecken mit Dritten. Wir nutzen technische Dienstleister, die als Auftragsverarbeiter Zugriff darauf haben, ausschließlich zur Erbringung des Dienstes: Cloudflare (Hosting, Datenbank und Anti-Bot-Schutz Turnstile) und Resend (Versand der Bestätigungs-E-Mails).',
      },
      {
        heading: 'Internationale Übermittlungen',
        body: 'Einige der oben genannten Anbieter können Daten auf Servern außerhalb des Europäischen Wirtschaftsraums verarbeiten, abgesichert durch die geltenden Mechanismen für internationale Datenübermittlungen (etwa die Standardvertragsklauseln der Europäischen Kommission).',
      },
      {
        heading: 'Deine Rechte',
        body: 'Du kannst jederzeit deine Rechte auf Auskunft, Berichtigung, Löschung, Widerspruch, Einschränkung und Datenübertragbarkeit ausüben, indem du an hola@inverdocs.com schreibst. Du hast außerdem das Recht, bei der spanischen Datenschutzbehörde (aepd.es) Beschwerde einzulegen, wenn du der Ansicht bist, dass wir deine Daten nicht korrekt verarbeitet haben.',
      },
      {
        heading: 'Sicherheit',
        body: 'E-Mail-Bestätigungslinks sind nur einmal verwendbar, laufen nach 24 Stunden ab und werden mit einem kryptografisch sicheren Algorithmus erzeugt. Der Zugriff auf unser internes Panel ist mit Zwei-Schritt-Authentifizierung (Cloudflare Access) geschützt und wird nur vom Projektteam genutzt.',
      },
      {
        heading: 'Minderjährige',
        body: 'Diese Website richtet sich nicht an Personen unter 16 Jahren. Solltest du jünger sein, sende uns bitte keine Daten.',
      },
      {
        heading: 'Änderungen dieser Richtlinie',
        body: 'Wir können diese Richtlinie im Zuge des Projektfortschritts aktualisieren; das Datum der letzten Aktualisierung erscheint oben auf dieser Seite.',
      },
    ],
  },

  notFound: {
    title: 'Seite nicht gefunden',
    body: 'Diese Seite existiert nicht oder wurde verschoben.',
    cta: 'Zurück zur Startseite',
  },

  verify: {
    title: 'Bestätige deine E-Mail',
    intro: 'Um die Anmeldung zum frühen Zugang abzuschließen, bestätige, dass diese E-Mail dir gehört.',
    confirmButton: 'E-Mail bestätigen',
    successTitle: 'E-Mail bestätigt',
    successBody: 'Danke, deine E-Mail ist jetzt verifiziert.',
    errorTitle: 'Ungültiger oder abgelaufener Link',
    errorBody: 'Dieser Link ist nicht mehr gültig. Du kannst mit deiner E-Mail einen neuen anfordern.',
    resendLabel: 'Deine E-Mail',
    resendButton: 'Bestätigungslink erneut senden',
    resendSent: 'Falls die E-Mail in unserem System existiert, haben wir dir einen neuen Link geschickt.',
  },
} satisfies Dictionary;
