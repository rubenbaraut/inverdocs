import type { Dictionary } from '../types';

export default {
  languageSwitchLabel: 'Sprache',
  suggestionTemplate: 'Es sieht so aus, als bevorzugen Sie {lang}. Diese Seite auf {lang} anzeigen?',
  suggestionAccept: 'Wechseln',
  suggestionDismiss: 'Nein danke',

  nav: {
    patrimonio: 'Vermögen',
    calendario: 'Kalender',
    inmobiliario: 'Immobilien',
    demo: 'Demo',
    earlyAccess: 'Privater Zugang',
    menuLabel: 'Menü öffnen',
  },

  footerNav: {
    libertadFinanciera: 'Finanzielle Freiheit',
    documentos: 'Dokumente',
    automatizacion: 'Automatisierung',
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
    tagline: 'Ihr Vermögen, nicht hundert Tabs.',
    heroSubtitle:
      'Immobilien, Konten, Anlagen und Fristen an einem Ort — mit einem Kalender, der Sie warnt, bevor Sie etwas verpassen, nicht nur einer Zahl, die stillsteht.',
    ctaPrimary: 'Privater Zugang',
    ctaSecondary: "So funktioniert's",
    problemTitle: 'Ihr Vermögen lebt verteilt an zehn Orten. Und die Fristen an keinem.',
    problemBody:
      'Die Wohnung, das Bankkonto, die Anlagen, die Versicherung, die zur Erneuerung steht: jedes in seiner eigenen Ecke, ohne dass jemand sie zusammen betrachtet. Das Ergebnis ist nicht nur Unordnung — es ist, mit Sicherheit nicht zu wissen, wie es um Sie steht oder was sich nähert.',
    stepsTitle: "So funktioniert's",
    steps: [
      { title: 'Fügen Sie hinzu, was Sie haben', body: 'Konten, Immobilien, Anlagen und Schulden — manuell oder importiert von dort, wo Sie es bereits führen.' },
      { title: 'Sehen Sie das Gesamtbild', body: 'Ihr Nettovermögen, aktuell, mit seiner Entwicklung über die Zeit.' },
      {
        title: 'Nichts entgeht Ihnen',
        body: 'Der Kalender warnt Sie vor Fristen, Erneuerungen und Terminen, bevor sie eintreten.',
      },
    ],
    demoTitle: 'Interaktive Demo',
    demoBody: 'Sehen Sie, wie es mit fiktiven Daten aussieht, ohne sich anzumelden oder etwas Echtes einzugeben.',
    demoCta: 'Demo ausprobieren',
    topicsTitle: 'Was Sie finden werden',
    topicsBody:
      'Vermögen, Kalender, Immobilien und Dokumente: jeder Teil für sich, und alle zusammen, wenn Sie sie brauchen.',
    topicsOtherTitle: 'Ein anderer Fall?',
    topicsOtherBody: 'Schreib uns direkt — wir sagen dir, ob es passt.',
    benefitsTitle: 'Warum InverDocs',
    benefits: [
      {
        title: 'Ein einziger Ort, nicht zehn',
        body: 'Ihr gesamtes Vermögen in einer Ansicht, statt von App zu App zu springen.',
      },
      {
        title: 'Ein Kalender, nicht nur eine Zahl',
        body: 'Was es von einem einfachen Vermögensrechner unterscheidet: Fristenwarnungen, nicht nur eine statische Zahl.',
      },
      {
        title: 'Ihre Daten, unter Ihrer Kontrolle',
        body: 'Sie entscheiden, was eingetragen wird und wer es sieht — ohne es mit jemand anderem zu teilen.',
      },
      {
        title: 'Kostenlos für private Nutzung',
        body: 'Für Sie gemacht, nicht um Ihnen ein höheres Abo zu verkaufen.',
      },
    ],
    automationTitle: 'Geplante Automatisierung',
    automationBody: 'Import von Ihren Banken und Brokern, und automatische Fristenerinnerungen — noch nicht umgesetzt.',
    automationCta: 'Sehen Sie, was geplant ist',
    languagesTitle: 'In Ihrer Sprache',
    languagesBody: 'Verfügbar auf Katalanisch, Spanisch, Englisch, Französisch, Deutsch, Italienisch und Portugiesisch.',
    faqTitle: 'Häufig gestellte Fragen',
    faq: [
      {
        q: 'Ist das schon ein verfügbares Produkt?',
        a: 'Nein. Wir befinden uns in der Validierungsphase vor dem Launch; der private Zugang lässt Sie beim Start dabei sein.',
      },
      {
        q: 'Kostet das etwas?',
        a: 'Es ist kostenlos für die private Nutzung. Für dieses Produkt ist kein kostenpflichtiger Plan vorgesehen.',
      },
      { q: 'Verpflichtet mich die Anmeldung zu etwas?', a: 'Nein. Der private Zugang ist kostenlos und unverbindlich.' },
    ],
    finalCtaTitle: 'Wollen Sie dabei sein?',
    finalCtaBody: 'Melden Sie sich für den privaten Zugang an — kostenlos und unverbindlich.',
    finalCtaButton: 'Privater Zugang',
  },

  topics: {
    patrimonio: {
      name: 'Vermögen',
      tagline: 'Alles, was Sie haben, in einer einzigen echten Zahl.',
      intro:
        'Das Nettovermögen ist die Summe von dem, was Sie haben, minus dem, was Sie schulden — Konten, Immobilien, Anlagen und Schulden zusammen, nicht jedes für sich.',
      painPoints: [
        'Ihre Wohnung steht in einem Notizbuch, Ihre Anlagen in einer anderen App und Ihr Kontostand im Kopf',
        'Sie wissen nicht, ob es Ihnen besser oder schlechter geht als vor sechs Monaten, Sie spüren es nur',
        'Es jedes Mal von Hand zu berechnen führt dazu, dass Sie es nie tun',
      ],
      useCases: [
        'Sie fügen Ihre Wohnung, Konten und Anlagen hinzu: Sie sehen Ihr Nettovermögen sofort.',
        'Sie kommen einen Monat später zurück: Sie sehen, ob es gestiegen oder gesunken ist, und warum.',
        'Sie vergleichen Vermögenswerte und Schulden getrennt, um zu sehen, wohin es geht.',
      ],
      howItWorks: [
        { title: 'Fügen Sie Ihre Vermögenswerte hinzu', body: 'Konten, Immobilien, Anlagen und andere Besitztümer, einzeln.' },
        { title: 'Fügen Sie Ihre Schulden hinzu', body: 'Hypothek, Kredite und andere ausstehende Schulden.' },
        { title: 'Sehen Sie die Entwicklung', body: 'Das Nettovermögen wird automatisch berechnet, mit gespeichertem Verlauf.' },
      ],
      benefits: [
        'Eine einzige Zahl, die wirklich zusammenfasst, wie es Ihnen geht',
        'Entwicklung über die Zeit, nicht nur eine Momentaufnahme',
        'Vermögenswerte und Schulden getrennt, um zu verstehen, woher die Zahl kommt',
        'Sie entscheiden, was eingetragen wird — ohne Konten verbinden zu müssen',
      ],
      faqs: [
        {
          q: 'Muss ich meine Banken verbinden, um es zu nutzen?',
          a: 'Nein. Sie können die Werte manuell eingeben; der automatische Import ist für die Zukunft geplant, keine Voraussetzung.',
        },
        {
          q: 'Wer kann mein Vermögen sehen?',
          a: 'Nur Sie, außer Sie laden ausdrücklich jemand anderen ein, es zu sehen.',
        },
        {
          q: 'Ist das für Paare oder nur für eine Person gedacht?',
          a: 'Heute ist es für eine Person gedacht; es mit jemand anderem zu teilen ist für die Zukunft geplant.',
        },
      ],
      cta: 'Sehen, wie Vermögen funktioniert',
      finalCta: 'Jetzt mit fiktiven Daten ausprobieren',
    },
    calendario: {
      name: 'Kalender',
      tagline: 'Was es von einem einfachen Rechner unterscheidet.',
      intro:
        'Zu wissen, wie viel Sie haben, reicht nicht: Sie müssen wissen, was wann anfällt. Der Finanzkalender warnt Sie vor Fristen, bevor sie eintreten.',
      painPoints: [
        'Sie erfahren, dass eine Versicherung sich erneuert hat, wenn Sie schon belastet wurden',
        'Jede Finanzfrist lebt in einer anderen Ecke — Handy, Posteingang, Kopf',
        'Sie entdecken eine Frist, nachdem sie schon verstrichen ist, nicht vorher',
      ],
      useCases: [
        'Sie notieren, wann eine Festzinsperiode endet, und erhalten eine Warnung mit Vorlaufzeit.',
        'Sie fügen die Erneuerung von Haus- und Autoversicherung hinzu.',
        'Sie sehen auf einen Blick alle Finanzfristen des kommenden Monats.',
      ],
      howItWorks: [
        { title: 'Fügen Sie ein Ereignis hinzu', body: 'Frist, Erneuerung oder jedes finanzielle Datum, das Ihnen wichtig ist.' },
        { title: 'Wählen Sie, wann Sie gewarnt werden', body: 'Mit genug Vorlaufzeit, um zu entscheiden, nicht am selben Tag.' },
        { title: 'Erhalten Sie die Erinnerung', body: 'Wir benachrichtigen Sie, bevor das Datum eintritt.' },
      ],
      benefits: [
        'Keine Frist überrascht Sie',
        'Alle Finanzfristen in einem einzigen Kalender',
        'Warnungen mit der Vorlaufzeit, die Sie wählen',
        'Der echte Unterschied zu einem reinen Vermögensrechner',
      ],
      faqs: [
        {
          q: 'Welche Art von Erinnerungen kann ich hinzufügen?',
          a: 'Jedes finanzielle Datum: Fristen, Erneuerungen, einmalige Zahlungen oder Überprüfungen, die Sie nicht vergessen möchten.',
        },
        {
          q: 'Erhalte ich die Warnungen per E-Mail?',
          a: 'Geplant, in dieser Validierungsphase noch nicht umgesetzt.',
        },
        {
          q: 'Ist das der Unterschied zwischen InverDocs und einem Vermögensrechner?',
          a: 'Ja — Vermögen und Kalender an einem Ort zu vereinen ist genau das, was wir validieren wollen.',
        },
      ],
      cta: 'Sehen, wie der Kalender funktioniert',
      finalCta: 'Jetzt mit fiktiven Daten ausprobieren',
    },
    inmobiliario: {
      name: 'Immobilien',
      tagline: 'Ihre Wohnung ist auch Vermögen, nicht nur ein Ort zum Wohnen.',
      intro:
        'Egal ob Sie eine Wohnung besitzen oder vermieten, sie ist Teil Ihres Vermögens wie jeder andere Vermögenswert — mit eigenem Wert und eigenen Terminen.',
      painPoints: [
        'Sie wissen nicht, wie viel Ihre Wohnung heute wirklich wert ist, nur beim Kauf',
        'Die Hypothek lebt getrennt vom Rest Ihres Vermögens',
        'Wenn Sie eine Wohnung vermieten, führen Sie die Übersicht in einer separaten Tabelle',
      ],
      useCases: [
        'Sie fügen Ihre Eigentumswohnung mit ihrem aktuellen geschätzten Wert hinzu.',
        'Sie verknüpfen die ausstehende Hypothek als zugehörige Schuld.',
        'Wenn Sie sie vermieten, verfolgen Sie die Einnahmen innerhalb desselben Vermögens.',
      ],
      howItWorks: [
        { title: 'Fügen Sie die Immobilie hinzu', body: 'Geschätzter Wert, und ob sie Eigentum oder Mietobjekt ist.' },
        { title: 'Verknüpfen Sie sie mit der Schuld', body: 'Die ausstehende Hypothek wird automatisch vom Wert abgezogen.' },
        { title: 'Verfolgen Sie ihre Entwicklung', body: 'Sehen Sie, wie sich ihr Anteil an Ihrem Gesamtvermögen ändert.' },
      ],
      benefits: [
        'Ihre Wohnung, integriert mit dem Rest des Vermögens, nicht getrennt',
        'Hypothek und Immobilienwert zusammen, nicht an zwei Orten',
        'Eine einzige Ansicht, wenn Sie mehr als eine Immobilie haben',
        'Grundlage für die Entscheidung, zu verkaufen, zu vermieten oder zu behalten',
      ],
      faqs: [
        {
          q: 'Wie wird der Immobilienwert aktualisiert?',
          a: 'Heute manuell. Eine automatische Aktualisierung basierend auf Marktdaten ist für die Zukunft geplant, noch nicht umgesetzt.',
        },
        {
          q: 'Kann ich mehr als eine Immobilie hinzufügen?',
          a: 'Ja, jede Immobilie wird separat mit eigenem Wert und eigener Schuld hinzugefügt.',
        },
        {
          q: 'Funktioniert es, wenn ich Mieter bin, nicht Eigentümer?',
          a: 'Ja, Sie können Mieteinnahmen verfolgen, auch ohne eine Immobilie zu besitzen.',
        },
      ],
      cta: 'Sehen, wie Immobilien funktionieren',
      finalCta: 'Jetzt mit fiktiven Daten ausprobieren',
    },
    libertadFinanciera: {
      name: 'Finanzielle Freiheit',
      tagline: 'Wissen, wohin Sie gehen, nicht nur, wo Sie jetzt stehen.',
      intro:
        'Ein finanzielles Ziel ohne konkretes Datum und konkrete Zahl bleibt eine gute Absicht. Legen Sie es fest und verfolgen Sie den echten Fortschritt.',
      painPoints: [
        'Sie haben eine vage Idee, mehr zu sparen, ohne Zahl oder Datum',
        'Sie wissen nicht, ob Ihr derzeitiges Tempo Sie dorthin bringt oder nicht',
        'Jedes "Ziel" endet als Neujahrsvorsatz, der im Februar vergessen wird',
      ],
      useCases: [
        'Sie legen ein Nettovermögensziel für ein bestimmtes Datum fest.',
        'Sie sehen den echten Fortschritt zu diesem Ziel, aktualisiert mit Ihrem Vermögen.',
        'Sie passen das Ziel an, wenn sich Ihre Situation ändert.',
      ],
      howItWorks: [
        { title: 'Definieren Sie das Ziel', body: 'Eine Nettovermögenszahl und ein Datum, um sie zu erreichen.' },
        { title: 'Verfolgen Sie den Fortschritt', body: 'Er wird automatisch mit Ihrem aktuellen Vermögen verglichen.' },
        { title: 'Passen Sie den Kurs an', body: 'Wenn Sie abweichen, sehen Sie es rechtzeitig, um es zu korrigieren.' },
      ],
      benefits: [
        'Ein Ziel mit Zahl und Datum, nicht nur eine gute Absicht',
        'Sichtbarer Fortschritt, kein vages Gefühl',
        'Basierend auf Ihrem echten Vermögen, nicht auf einer separaten Schätzung',
        'Zeigt Ihnen, ob Ihr derzeitiges Tempo ausreicht',
      ],
      faqs: [
        {
          q: 'Kann ich mehrere Ziele gleichzeitig haben?',
          a: 'Geplant, in dieser Validierungsphase noch nicht umgesetzt.',
        },
        {
          q: 'Ist das ein Anlagenrechner?',
          a: 'Nein. Wir machen keine Anlageprognosen oder -empfehlungen — wir verfolgen nur den Fortschritt zur von Ihnen festgelegten Zahl.',
        },
        {
          q: 'Was brauche ich, um anzufangen?',
          a: 'Ihr Nettovermögen eingegeben; danach müssen Sie nur die Zahl und das Datum festlegen.',
        },
      ],
      cta: 'Sehen, wie finanzielle Freiheit funktioniert',
      finalCta: 'Jetzt mit fiktiven Daten ausprobieren',
    },
    documentos: {
      name: 'Dokumente',
      tagline: 'Die wichtigen Papiere, nicht in E-Mails verloren.',
      intro:
        'Ausweis, Urkunden, Versicherungen, Gehaltsabrechnungen: die Dokumente, die Ihr Vermögen begleiten, gespeichert in Ihrem eigenen Bereich, nicht auf unserem Server.',
      painPoints: [
        'Die Urkunde Ihrer Wohnung liegt in einer E-Mail von vor drei Jahren, falls Sie sie finden',
        'Jedes wichtige Dokument lebt an einem anderen Ort',
        'Sie wissen nicht, ob Sie alle Papiere haben, die man von Ihnen verlangen könnte',
      ],
      docExamples: ['Ausweis oder Pass', 'Eigentumsurkunde', 'Hausratversicherungspolice', 'Gehaltsabrechnung oder Einkommensnachweis'],
      useCases: [
        'Sie verknüpfen die Urkunde der Wohnung mit der Immobilie selbst in Ihrem Vermögen.',
        'Sie speichern die Versicherungspolice mit ihrem Erneuerungsdatum im Kalender.',
        'Sie haben Ihren Ausweis und andere Basisdokumente zur Hand, wenn Sie sie brauchen.',
      ],
      howItWorks: [
        { title: 'Laden Sie das Dokument hoch', body: 'Es wird in Ihrem eigenen Speicherbereich gespeichert, nicht auf unserem Server.' },
        { title: 'Verknüpfen Sie es', body: 'Sie ordnen es dem zugehörigen Vermögenswert oder der Schuld zu.' },
        { title: 'Finden Sie es bei Bedarf', body: 'Ein einziger Ort, nicht zehn E-Mails oder verschiedene Ordner.' },
      ],
      benefits: [
        'Dokumente gespeichert in Ihrem eigenen Drive, OneDrive oder Dropbox',
        'Mit dem Vermögen verknüpft, nicht verstreut',
        'Ein einziger Ort, um sie zu finden, keine Suche im Posteingang',
        'Nie auf unseren Servern gespeichert',
      ],
      faqs: [
        {
          q: 'Wo werden meine Dokumente gespeichert?',
          a: 'Geplant: in Ihrem eigenen Drive, OneDrive oder Dropbox — in dieser Validierungsphase noch nicht umgesetzt.',
        },
        {
          q: 'Kann jemand anderes meine Dokumente sehen?',
          a: 'Nein, außer Sie entscheiden es ausdrücklich.',
        },
        {
          q: 'Welche Arten von Dokumenten kann ich speichern?',
          a: 'Jedes Dokument im Zusammenhang mit Ihrem Vermögen: Identität, Eigentum, Versicherungen oder Einkommen, unter anderem.',
        },
      ],
      cta: 'Sehen, wie Dokumente funktionieren',
      finalCta: 'Jetzt mit fiktiven Daten ausprobieren',
    },
    automatizacion: {
      name: 'Automatisierung',
      tagline: 'Lassen Sie das System sich für Sie erinnern, nicht umgekehrt.',
      intro:
        'Daten von Ihren Banken importieren und automatische Fristenerinnerungen erhalten — damit das Aktualisieren des Vermögens keine weitere Aufgabe wird.',
      painPoints: [
        'Das Vermögen jeden Monat manuell zu aktualisieren ist eine Aufgabe, die immer verschoben wird',
        'Fristenwarnungen hängen davon ab, ob Sie sich selbst daran erinnern',
        'Jede Bank oder jeder Broker hat ihr eigenes Format, schwer zu kombinieren',
      ],
      useCases: [
        'Sie importieren den Kontostand, statt ihn jedes Mal manuell einzugeben.',
        'Sie erhalten eine automatische Erinnerung, bevor eine Erneuerung fällig ist.',
        'Das Vermögen bleibt aktuell, ohne jede Woche daran denken zu müssen.',
      ],
      howItWorks: [
        { title: 'Verbinden oder importieren', body: 'Von Ihren Banken und Brokern, sobald verfügbar.' },
        { title: 'Legen Sie die Warnungen fest', body: 'Welche Fristen Sie erinnert haben möchten und mit welcher Vorlaufzeit.' },
        { title: 'Lassen Sie es von selbst laufen', body: 'Vermögen und Kalender bleiben für Sie aktuell.' },
      ],
      benefits: [
        'Weniger manuelle Dateneingabe',
        'Erinnerungen, die nicht von Ihrem Gedächtnis abhängen',
        'Aktuelles Vermögen ohne wöchentliche Arbeit',
        'Gemacht, um mit mehr Banken und Brokern zu wachsen',
      ],
      faqs: [
        {
          q: 'Kann man Daten schon automatisch importieren?',
          a: 'Noch nicht. Es ist einer der geplanten Pläne für das zukünftige Produkt, in dieser Validierungsphase nicht verfügbar.',
        },
        {
          q: 'Mit welchen Banken wird es funktionieren?',
          a: 'Das haben wir noch nicht entschieden — es hängt vom echten Interesse ab, das wir über den privaten Zugang validieren.',
        },
        {
          q: 'Und wenn ich lieber alles manuell eingebe?',
          a: 'Kein Problem, die manuelle Eingabe wird immer eine Option bleiben.',
        },
      ],
      cta: 'Sehen, wie Automatisierung funktioniert',
      finalCta: 'Jetzt mit fiktiven Daten ausprobieren',
    },
  },

  topicLabels: {
    useCases: 'Anwendungsfälle',
    howItWorks: "So funktioniert's",
    benefits: 'Vorteile',
    faq: 'Häufig gestellte Fragen',
    documentsPreview: 'Beispieldokumente',
  },

  earlyAccess: {
    title: 'Privater Zugang',
    intro: 'Melden Sie sich an, um zu den Ersten zu gehören, die InverDocs ausprobieren. Kostenlos und unverbindlich.',
    emailLabel: 'E-Mail-Adresse',
    consentText:
      'Mit dem Absenden stimmen Sie zu, dass wir Sie zu InverDocs kontaktieren dürfen. Wir geben Ihre E-Mail nicht an Dritte weiter.',
    submitLabel: 'Absenden',
    successTitle: 'Danke!',
    successBody: 'Wir haben Ihr Interesse erfasst. Wir melden uns, sobald der private Zugang startet.',
    verificationNote: 'Wir senden dir eine E-Mail, um deine Adresse zu bestätigen. Wir geben deine E-Mail nicht an Dritte weiter.',
    errorGeneric: 'Das Formular konnte nicht gesendet werden. Bitte versuche es in ein paar Minuten erneut.',
  },

  security: {
    title: 'Sicherheit',
    intro: 'Wir trennen klar, was heute schon real ist (diese Website), von dem, was für das zukünftige Produkt geplant ist.',
    currentTitle: 'Auf dieser Website, heute',
    currentItems: [
      'Verschlüsselte Verbindung (HTTPS), bereitgestellt von Cloudflare.',
      'Das Formular für den privaten Zugang speichert deine Daten bereits und sendet eine echte Bestätigungs-E-Mail mit einmal verwendbaren Links, die nach 24 Stunden ablaufen.',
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
    body: 'InverDocs entstand in Katalonien, um ein sehr konkretes Problem zu lösen: Ihr Vermögen lebt verteilt an zehn verschiedenen Orten, und die damit verbundenen Fristen (Erneuerungen, Termine) an keinem. Wir wollen es an einem Ort vereinen, kostenlos für die private Nutzung. Wir befinden uns in einer Validierungsphase: Bevor wir das vollständige Produkt bauen, wollen wir mit Ihnen bestätigen, dass es sich lohnt. Wir sind noch kein großes Team und haben noch keine Erfolgsbilanz — das ist bewusst der Ausgangspunkt.',
  },


  contact: {
    title: 'Kontakt',
    intro: 'Schreiben Sie uns direkt; wir sind ein kleines Unternehmen in der Validierungsphase und antworten selbst.',
    emailLabel: 'E-Mail',
    note: 'Wir haben noch kein großes Support-Team und keine garantierte Antwortzeit — wir melden uns, sobald wir können.',
  },


  demo: {
    title: 'Interaktive Demo',
    intro: 'Sehen Sie, wie Ihr Vermögen und Ihr Finanzkalender mit fiktiven Daten aussehen würden.',
    fictitiousBadge: 'Fiktive Daten',
    netWorthLabel: 'Nettovermögen (fiktiv)',
    netWorthValue: '184.300 €',
    netWorthCaption: 'Vermögenswerte (Wohnung, Konten, Anlagen) minus Schulden (ausstehende Hypothek).',
    calendarTitle: 'Nächste Fristen (fiktiv)',
    events: [
      { label: 'Erneuerung der Hausratversicherung', when: 'In 12 Tagen' },
      { label: 'Überprüfung des Hypothekenzinssatzes', when: 'In 1 Monat' },
      { label: 'Fälligkeit einer Festgeldanlage', when: 'In 2 Monaten' },
    ],
    disclaimer:
      'Diese Demo ist vollständig statisch: Es werden keine echten Daten erfasst und sie stellt das Vermögen keiner echten Person dar.',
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

  auth: {
    fields: {
      email: 'E-Mail-Adresse',
      password: 'Passwort',
      newPassword: 'Neues Passwort',
      mfaCode: 'Bestätigungscode (6 Ziffern)',
    },
    login: {
      title: 'Anmelden',
      intro: 'Greife auf dein privates InverDocs-Konto zu.',
      submit: 'Anmelden',
      googleButton: 'Mit Google fortfahren',
      forgotLink: 'Passwort vergessen?',
      registerPrompt: 'Noch kein Konto?',
      registerLink: 'Zugang anfragen',
      errorInvalidCredentials: 'E-Mail oder Passwort falsch.',
      errorMfaRequired: 'Gib den Bestätigungscode aus deiner Authenticator-App ein.',
      errorMfaInvalid: 'Falscher Bestätigungscode.',
      errorEmailNotVerified: 'Du hast deine E-Mail noch nicht bestätigt. Überprüfe dein Postfach.',
      errorRateLimited: 'Zu viele Versuche. Versuche es in ein paar Minuten erneut.',
      errorGeneric: 'Anmeldung nicht möglich. Bitte versuche es erneut.',
    },
    register: {
      title: 'Zugang anfragen',
      intro: 'InverDocs ist kostenlos und privat zugänglich, während wir das Produkt validieren. Wenn deine E-Mail auf der Zugangsliste steht, kannst du hier dein Konto erstellen.',
      submit: 'Konto erstellen',
      googleButton: 'Mit Google fortfahren',
      loginPrompt: 'Hast du schon ein Konto?',
      loginLink: 'Anmelden',
      privacyNote: 'Mit der Erstellung eines Kontos akzeptierst du die in der Datenschutzerklärung beschriebene Verarbeitung deiner Daten.',
      success: 'Konto erstellt. Überprüfe deine E-Mail, um es zu bestätigen, bevor du dich anmeldest.',
      errorNotAllowlisted: 'Diese E-Mail hat noch keinen privaten Zugang. Wenn du an der Validierung teilnehmen möchtest, schreib uns über die Kontaktseite.',
      errorRateLimited: 'Zu viele Versuche. Versuche es in ein paar Minuten erneut.',
      errorGeneric: 'Konto konnte nicht erstellt werden. Bitte versuche es erneut.',
    },
    forgotPassword: {
      title: 'Passwort wiederherstellen',
      intro: 'Gib deine E-Mail ein und wir senden dir einen Link zum Zurücksetzen deines Passworts.',
      submit: 'Link senden',
      sent: 'Falls die E-Mail existiert, erhältst du in wenigen Minuten einen Link zum Zurücksetzen des Passworts.',
      backToLogin: 'Zurück zur Anmeldung',
    },
    resetPassword: {
      title: 'Passwort zurücksetzen',
      intro: 'Wähle ein neues Passwort für dein Konto.',
      submit: 'Passwort zurücksetzen',
      success: 'Passwort aktualisiert. Du kannst dich jetzt mit deinem neuen Passwort anmelden.',
      invalid: 'Dieser Link ist nicht mehr gültig oder abgelaufen. Fordere einen neuen an.',
      backToLogin: 'Zurück zur Anmeldung',
    },
    verifyAccount: {
      title: 'Bestätige dein Konto',
      intro: 'Drücke den Button, um deine E-Mail zu bestätigen und dein Konto zu aktivieren.',
      confirmButton: 'Konto bestätigen',
      successTitle: 'Konto bestätigt',
      successBody: 'Du kannst dich jetzt mit deiner E-Mail und deinem Passwort anmelden.',
      errorTitle: 'Ungültiger Link',
      errorBody: 'Dieser Link ist nicht mehr gültig oder abgelaufen. Du kannst unten einen neuen anfordern.',
      resendLabel: 'Deine E-Mail',
      resendButton: 'Bestätigung erneut senden',
      resendSent: 'Falls die E-Mail existiert und noch nicht bestätigt ist, erhältst du in wenigen Minuten einen neuen Link.',
    },
    app: {
      welcomeTitle: 'Willkommen bei InverDocs',
      placeholderBody: 'Das ist dein privater Bereich. Vermögen, Kalender und Dokumente kommen in den nächsten Phasen — vorerst kannst du nur deine Sitzung und die Zwei-Schritt-Verifizierung verwalten.',
      logout: 'Abmelden',
      securityLink: 'Kontosicherheit',
      mfaRequiredBanner: 'Als Kontoinhaber musst du die Zwei-Schritt-Verifizierung aktivieren, um fortzufahren.',
    },
    mfa: {
      setupTitle: 'Zwei-Schritt-Verifizierung',
      setupIntro: 'Scanne diesen Code mit deiner Authenticator-App (Google Authenticator, 1Password usw.) oder gib das Secret manuell ein.',
      secretLabel: 'Secret (manuelle Eingabe)',
      scanHint: 'Nach dem Hinzufügen gib den 6-stelligen Code aus der App ein, um es zu aktivieren.',
      codeLabel: '6-stelliger Code',
      enableButton: 'Zwei-Schritt-Verifizierung aktivieren',
      enabledNotice: 'Die Zwei-Schritt-Verifizierung ist für dieses Konto aktiv.',
      requiredForOwner: 'Als Kontoinhaber kann sie nicht deaktiviert werden.',
      disableTitle: 'Zwei-Schritt-Verifizierung deaktivieren',
      disableIntro: 'Bestätige dein Passwort, um sie zu deaktivieren.',
      disablePasswordLabel: 'Aktuelles Passwort',
      disableButton: 'Deaktivieren',
      errorInvalidCode: 'Falscher Code. Bitte versuche es erneut.',
      errorInvalidPassword: 'Falsches Passwort.',
    },
  },

  wealth: {
    nav: { dashboard: 'Übersicht', assets: 'Vermögenswerte', liabilities: 'Verbindlichkeiten', movements: 'Bewegungen' },
    common: {
      privacyShow: 'Beträge anzeigen',
      privacyHide: 'Beträge ausblenden',
      hiddenValue: '••••••',
      save: 'Speichern',
      cancel: 'Abbrechen',
      add: 'Hinzufügen',
      archive: 'Archivieren',
      errorGeneric: 'Etwas ist schiefgelaufen. Bitte versuche es erneut.',
      errorInvalidAmount: 'Gib einen gültigen Betrag ein.',
      today: 'heute',
    },
    dashboard: {
      title: 'Dein Vermögen',
      netWorthLabel: 'Nettovermögen',
      totalAssetsLabel: 'Vermögenswerte gesamt',
      totalLiabilitiesLabel: 'Verbindlichkeiten gesamt',
      debtRatioLabel: 'Verschuldungsgrad',
      emptyState: 'Du hast noch keine Vermögenswerte oder Verbindlichkeiten hinzugefügt.',
      assetsBreakdownTitle: 'Aufteilung der Vermögenswerte',
      liabilitiesBreakdownTitle: 'Aufteilung der Verbindlichkeiten',
      manageAssetsLink: 'Vermögenswerte verwalten',
      manageLiabilitiesLink: 'Verbindlichkeiten verwalten',
      manageMovementsLink: 'Bewegungen verwalten',
    },
    assetTypes: {
      inmueble: 'Immobilie',
      cuenta: 'Bankkonto',
      efectivo: 'Bargeld',
      fondo: 'Investmentfonds',
      etf: 'ETF',
      acciones: 'Aktien',
      cripto: 'Kryptowährungen',
      deposito: 'Festgeld',
      pension: 'Altersvorsorge',
      participacion_empresarial: 'Unternehmensbeteiligung',
      otro: 'Sonstiges',
    },
    liabilityTypes: { hipoteca: 'Hypothek', prestamo: 'Kredit', otro: 'Sonstiges' },
    assets: {
      title: 'Vermögenswerte',
      intro: 'Füge jeden Vermögenswert hinzu, den du verfolgen möchtest, und aktualisiere seinen Wert bei Bedarf.',
      addButton: 'Vermögenswert hinzufügen',
      nameLabel: 'Name',
      typeLabel: 'Art',
      ownershipLabel: 'Eigentumsanteil (%)',
      valueLabel: 'Wert (€)',
      currentValueLabel: 'Aktueller Wert',
      emptyState: 'Du hast noch keinen Vermögenswert erfasst.',
      archiveConfirm: 'Diesen Vermögenswert archivieren? Er zählt dann nicht mehr zum Vermögen, aber der Verlauf bleibt erhalten.',
      updateValueButton: 'Wert aktualisieren',
      valueDateLabel: 'Datum des Werts',
    },
    liabilities: {
      title: 'Verbindlichkeiten',
      intro: 'Füge jede Schuld hinzu, die du verfolgen möchtest, und aktualisiere den offenen Saldo bei Bedarf.',
      addButton: 'Verbindlichkeit hinzufügen',
      nameLabel: 'Name',
      typeLabel: 'Art',
      ownershipLabel: 'Eigentumsanteil (%)',
      valueLabel: 'Offener Saldo (€)',
      currentValueLabel: 'Aktueller Saldo',
      emptyState: 'Du hast noch keine Verbindlichkeit erfasst.',
      archiveConfirm: 'Diese Verbindlichkeit archivieren? Sie zählt dann nicht mehr zum Vermögen, aber der Verlauf bleibt erhalten.',
      updateValueButton: 'Saldo aktualisieren',
      valueDateLabel: 'Datum des Saldos',
    },
    movements: {
      title: 'Bewegungen',
      intro: 'Erfasse Einnahmen, Ausgaben, Umbuchungen und Einzahlungen. Umbuchungen und Einzahlungen zählen nie als Einnahme oder Ausgabe.',
      addButton: 'Bewegung hinzufügen',
      typeLabel: 'Art',
      amountLabel: 'Betrag (€)',
      dateLabel: 'Datum',
      assetLabel: 'Zugehöriger Vermögenswert',
      assetNone: 'Keiner',
      categoryLabel: 'Kategorie',
      noteLabel: 'Notiz',
      principalLabel: 'Tilgung (€)',
      interestLabel: 'Zinsen (€)',
      emptyState: 'Du hast noch keine Bewegung erfasst.',
      errorMortgageSplit: 'Tilgung und Zinsen müssen zusammen dem Gesamtbetrag entsprechen.',
    },
    movementTypes: {
      income: 'Einnahme',
      expense: 'Ausgabe',
      transfer: 'Umbuchung zwischen eigenen Vermögenswerten',
      contribution: 'Einzahlung',
      withdrawal: 'Entnahme',
      mortgage_payment: 'Hypothekenrate',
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
        body: 'Diese Website (inverdocs.com) stellt InverDocs vor, ein Projekt in der Validierungsphase: eine persönliche und kostenlose Plattform für Vermögensverwaltung und Finanzkalender. Das beschriebene vollständige Produkt wird noch nicht angeboten: Es handelt sich um eine Präsentationsseite mit einem Formular für den privaten Zugang, um echtes Interesse von interessierten Personen zu erfassen.',
      },
      {
        heading: 'Nutzungsbedingungen',
        body: 'Die Nutzung dieser Website setzt die Annahme dieser Bedingungen voraus. Du verpflichtest dich zu einer rechtmäßigen Nutzung, ohne Rechte Dritter oder den Betrieb der Website zu beeinträchtigen. Es ist nicht erlaubt, Daten Dritter ohne deren Zustimmung einzugeben oder das Formular für den privaten Zugang zu anderen als den vorgesehenen Zwecken zu nutzen.',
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
        body: 'Wenn du dich für den privaten Zugang anmeldest, verarbeiten wir: deine E-Mail-Adresse und deine Sprache. Außerdem erfassen wir technische Zuordnungsdaten (Quelle, Kampagne, Landingpage), wenn du über einen Link mit Tracking-Parametern kommst, sowie vorübergehend deine IP-Adresse, um Missbrauch des Formulars zu verhindern (Ratenbegrenzung und Anti-Bot-Prüfung).',
      },
      {
        heading: 'Zweck und Rechtsgrundlage',
        body: 'Wir verarbeiten diese Daten, um die Liste der Interessenten für privaten Zugang zu verwalten, dich zum Projekt zu kontaktieren und, wenn du dies ausdrücklich angibst, dich als Kandidaten für ein Interview oder einen Pilotversuch zu berücksichtigen. Rechtsgrundlage ist deine ausdrückliche Einwilligung durch Ankreuzen des entsprechenden Kästchens im Formular.',
      },
      {
        heading: 'Aufbewahrung',
        body: 'Wir bewahren deine Daten auf, solange sie nützlich sein können, um dich zum privaten Zugang zu kontaktieren, oder bis du deren Löschung beantragst. Du kannst jederzeit die Löschung deiner Daten beantragen, indem du an hola@inverdocs.com schreibst; die Anfrage wird manuell über unser internes Panel bearbeitet.',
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
    intro: 'Um die Anmeldung zum privaten Zugang abzuschließen, bestätige, dass diese E-Mail dir gehört.',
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
