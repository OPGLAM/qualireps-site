/**
 * German interface texts. Same keys as en.ts (`satisfies Dict`: a missing
 * key or a list of another length is a type error). Conventions: see en.ts.
 *
 * Du-Form (wie die App); die Rechtstexte (`legal`) siezen wie die
 * Rechtsseiten. Wörter der App: qualireps-v2/messages/de.json, Glossar
 * qualireps-v2/i18n/de/glossary.md (§ 15 geht vor). Geschützte
 * Leerzeichen (U+00A0) zwischen Zahl und Einheit.
 */
import type { Dict } from './en';

export const de = {
  site: {
    /** src/lib/site.ts SITE_TAGLINE. */
    tagline: 'Das Trainingstagebuch fürs Krafttraining.',
    /** Alt text of the share image (og:image:alt, twitter:image:alt). */
    ogImageAlt: 'QualiReps – Das Trainingstagebuch fürs Krafttraining. Körpergewicht, Kettlebell, eigene Übungen.',
  },

  /** Header, footer and navigation (src/layouts/Base.astro). */
  layout: {
    logoLabel: 'QualiReps-Startseite',
    navPrimaryLabel: 'Hauptnavigation',
    navFooterLabel: 'Fußzeile',
    nav: {
      home: 'Start',
      howItWorks: 'So funktioniert’s',
      forms: 'Anleitungen',
      science: 'Wissenschaft',
      pricing: 'Preise',
    },
    footer: {
      meta: 'Trainingstagebuch fürs Krafttraining · v1.0',
      howItWorks: 'So funktioniert’s',
      forms: 'Anleitungen',
      science: 'Wissenschaft',
      pricing: 'Preise',
      privacy: 'Datenschutz',
      terms: 'Nutzungsbedingungen',
      refund: 'Rückerstattung',
      legal: 'Impressum',
      contact: 'Kontakt',
      copyright: '© 2026 {site}',
      built: 'Kein Tracking in der App · Keine Werbung · Kein Abo',
      /** Label of the language switcher (a nav landmark). */
      languagesLabel: 'Sprache',
    },
    /**
     * The browser-language suggestion, written in the language it suggests:
     * an English visitor on a French page reads the English line.
     */
    suggest: {
      text: 'Diese Seite gibt es auf Deutsch.',
      link: 'Auf Deutsch lesen',
      dismiss: 'Schließen',
    },
  },

  /** Shared bits used by several pages. */
  common: {
    installFree: 'QualiReps kostenlos installieren',
    breadcrumbHome: 'Start',
  },

  /** The Free / Paid lists (src/lib/offer.ts), shared by home, /pricing and /buy. */
  offer: {
    free: [
      'Eine aktive Übung, in einer Progression deiner Wahl, mit allen ihren Stufen',
      'Archiviere sie und beginne jederzeit eine andere',
      'Kontrollsätze, passend bemessene Sätze, Pausen, Verlauf, Export und Backup',
      'Alle Übungsanleitungen',
    ],
    paid: [
      'So viele Übungen aus den Progressionen, wie du willst, gleichzeitig',
      'Unbegrenzt viele eigene Übungen',
      'Eigene Übungen mit Gewicht, in kg oder lb',
      'Ein Lizenzschlüssel für deine anderen Geräte',
    ],
    lockup: 'Einmal kaufen, unbefristet nutzen. Kein Abo, keine Werbung.',
  },

  /** The install block (src/components/PlatformInstall.astro). `{host}` = app.qualireps.app. */
  install: {
    android: {
      label: 'Android',
      badge: 'Android',
      platform: 'Chrome · aus dem Browser installieren',
      title: 'Android',
      steps: [
        'Öffne {host} in Chrome.',
        'Tippe auf das Menü (⋮) und dann auf „App installieren“ (oder „Zum Startbildschirm hinzufügen“).',
        'QualiReps wird wie eine normale App installiert und funktioniert komplett offline.',
      ],
      qrLabel: 'Mit dem Handy scannen:',
      qrAlt: 'QR-Code zu QualiReps bei Google Play',
    },
    desktop: {
      label: 'Desktop',
      badge: 'Desktop',
      platform: 'Chrome · Edge',
      title: 'Desktop',
      steps: [
        'Öffne {host} in Chrome oder Edge.',
        'Klicke auf das Installationssymbol in der Adressleiste.',
        'QualiReps läuft dann offline als eigene App.',
      ],
    },
    ios: {
      label: 'iOS',
      badge: 'iOS',
      platform: 'Safari',
      title: 'iOS',
      steps: [
        'Öffne {host} in Safari. (Hat sich die Seite in einer anderen App geöffnet – Reddit, Instagram, E-Mail –, tippe auf ⋯ oder auf das Safari-Symbol und dann auf „In Safari öffnen“.)',
        'Tippe auf „Teilen“ – das Quadrat mit dem Pfeil nach oben. (Auf dem iPhone unten am Bildschirm, auf dem iPad oben.)',
        'Scrolle nach unten und tippe auf „Zum Home-Bildschirm“.',
        'Tippe oben rechts auf „Hinzufügen“.',
      ],
      note: 'QualiReps liegt jetzt auf deinem Home-Bildschirm und öffnet sich im Vollbild, ohne Browserleiste.',
    },
    open: '{host} öffnen',
  },

  /** src/components/PlayBadge.astro (gated out while PLAY_TWA_ENABLED is false). */
  playBadge: {
    label: 'Jetzt bei Google Play',
    small: 'JETZT BEI',
    strong: 'Google Play',
  },

  /** Home page (src/views/HomePage.astro). */
  home: {
    title: 'QualiReps – das Trainingstagebuch fürs Krafttraining',
    description:
      'Das Trainingstagebuch fürs Krafttraining, das nie Muskelversagen verlangt – nicht einmal, um dein Max zu messen. Jeder Satz nach deinem Max bemessen, mit Wiederholungen in Reserve (RIR). Calisthenics, Kettlebell, eigene Übungen.',
    hero: {
      eyebrow: 'Trainingstagebuch · v1.0',
      h1: 'Stärker werden, ohne zu raten.',
      sub: 'Jeder Satz, jedes Max, jede Stufe, jedes Gewicht – gespeichert auf deinem Handy. QualiReps bemisst jeden Satz nach deinem Max und hält fest, wie viele Wiederholungen noch gegangen wären: Die App verlangt nie Training bis zum Muskelversagen, nicht einmal, um dein Max zu messen. Ein Werkzeug, kein Coach.',
      note: 'Kein Programm zum Abarbeiten, keine Einheiten, die du planen musst. App öffnen, sehen, was bereit ist, Satz machen.',
      howItWorks: 'So funktioniert’s',
      priceLeadIn: 'Unbefristete Lizenz –',
      priceTerms: '· einmal zahlen, wie für ein Buch. Kein Konto, keine Werbung, kein Abo.',
      metaTrainK: 'Training',
      metaTrainV: 'Körpergewichts-Progressionen · Kettlebell · Eigene Übungen',
      metaPlatformK: 'Plattform',
      metaPlatformV: 'Web-App · Android, iOS, Desktop',
      metaPricingK: 'Preis',
      /** HTML: `{price}` is the price element. */
      metaPricingVHtml: 'Eine Übung kostenlos · {price} einmalig',
      shotAlt:
        'Startseite von QualiReps: sechs Übungen, nach Verfügbarkeit sortiert, jede mit ihrem Max und ihren Sätzen von heute. Zuerst die bereiten Übungen, ihr nächster Satz als Bereich: eine eigene Übung „Dumbbell Row“ mit 22 kg (Max 12, 6–9 Wdh. pro Seite), der einarmige Kettlebell-Press mit 16 kg (Max 7, 3–4 Wdh. pro Seite), ein Split Squat auf Stufe 1 (Max 8, 4–5 Wdh. pro Seite) und ein Klassischer Liegestütz auf Stufe 4 (Max 10, 5–7 Wdh.). Dann ein Hollow Body Hold in der Pause (noch 2 min) und ein Klassischer Klimmzug in der Pause nach einem Max-Test.',
    },
    ledger: {
      eyebrow: '01 / Das Tagebuch',
      h2: 'Was es festhält.',
      paras: [
        'Dein Max für jede Übung und das Datum, an dem du es festgelegt hast. Jeden Satz, den du einträgst, mit Wiederholungen oder Sekunden, Gewicht und Uhrzeit – auch die Sätze, die du vergessen und später nachgetragen hast. Jedes Max, das du festlegst, auf jeder Stufe und mit jedem Gewicht. Verlauf nach Übung und nach Tag, eine Kurve deiner Maxwerte, CSV-Export und eine vollständige Backup-Datei.',
        'Ein Notizbuch, das für dich rechnet. QualiReps bekommt keine deiner Trainingsdaten. Bei einem Kauf im Web bekommt Paddle, das die Zahlung abwickelt, deine E-Mail-Adresse.',
        'Was Waage und Spiegel zeigen, ändert sich langsam – und nicht immer in die richtige Richtung. Wenn alles stillzustehen scheint, zeigt dein Trainingstagebuch, was sich bewegt hat: ein höheres Max, eine schwerere Stufe, mehr Gewicht.',
      ],
    },
    method: {
      eyebrow: '02 / Die Rechnung',
      h2: 'Was es ausrechnet.',
      principles: [
        {
          t: 'Der nächste Satz.',
          d: 'Ein Bereich, nach deinem Max bemessen: von der Hälfte deines Max für Kraft bis zu deinem Max minus 3 für Muskeln, immer mindestens zwei Wiederholungen unter deinem Max. Wie viele du machst, entscheidest du.',
        },
        {
          t: 'Die Pause.',
          d: 'Tippe nach jedem Satz an, wie viele Wiederholungen du noch geschafft hättest: 0, 1, 2 oder 3+. Danach richtet sich die Mindestpause: 2 Minuten bei 3+, 3 bei 2, 5 bei 1, 15 bei 0. Eine 0 markiert dein Limit: Dein Max wird die Zahl der geschafften Wiederholungen, höher oder niedriger als vorher.',
        },
        {
          t: 'Dein Max.',
          d: 'Du legst es mit einem Kontrollsatz fest: so viele saubere Wiederholungen wie möglich, 2 bleiben in Reserve. Bei einer Halteübung mit einer Haltekontrolle: Hör beim ersten Anzeichen auf, dass deine Position nachgibt. Beides ohne Maximalversuch. Einen Max-Test kannst du trotzdem machen, wenn du willst; danach hat die Übung mindestens 15 Minuten Pause.',
        },
      ],
      /** HTML: the link to the Science page. */
      researchLineHtml:
        'Warum vor dem Muskelversagen aufhören? Lies, <a href="/science/training-to-failure" class="inline-link">was die Forschung sagt</a>.',
      /** HTML: the link to How it works. */
      afterGridHtml:
        'Die Eingabe für den nächsten Satz bleibt gesperrt, bis die Pause vorbei ist. Die Regeln sind aufgeschrieben und gelten jeden Tag gleich: <a href="/how-it-works" class="inline-link">So funktioniert’s →</a>',
      closing: 'QualiReps ist ein Werkzeug, kein Coach. Die App zeigt dir, wann der nächste Satz sicher ist.',
    },
    research: {
      eyebrow: '03 / Forschung',
      h2: 'Auf Forschung gebaut.',
      intro: 'Die Regeln stammen aus veröffentlichten Studien, nicht aus Gewohnheit. Vier davon:',
      /** `textHtml` is HTML; the links (href) stay in the page. */
      studies: [
        {
          textHtml:
            '<strong>Die ersten Kraftzuwächse kommen vor allem aus deinem Nervensystem</strong>: Nach vier Wochen Training feuerten die motorischen Einheiten schneller, um etwa 3 Impulse pro Sekunde.',
          label: 'Del Vecchio et al., 2019 →',
        },
        {
          textHtml:
            '<strong>Sätze, die vor dem Muskelversagen enden, bauen etwa genauso viel Kraft auf wie Sätze bis zum Versagen</strong>.',
          label: 'Robinson et al., 2024 →',
        },
        {
          textHtml:
            '<strong>Von Sätzen deutlich vor dem Muskelversagen erholst du dich innerhalb von Stunden, von Sätzen bis zum Versagen in ein bis zwei Tagen.</strong> Darum misst QualiReps dein Max mit 2 Wiederholungen in Reserve und verlangt nie, dass du bis zum Versagen gehst.',
          label: 'Morán-Navarro et al., 2017 →',
        },
        {
          textHtml:
            '<strong>Mehr Wiederholungen oder mehr Gewicht: Beides macht dich stärker.</strong> Wann du aufsteigst, entscheidest du.',
          label: 'Plotkin et al., 2022 →',
        },
      ],
      /** The second link of the third study. */
      moreLabel: 'González-Badillo et al., 2016 →',
    },
    train: {
      eyebrow: '04 / Übungen',
      h2: 'Was du trainierst.',
      /** The two families of paths, by equipment (lot 5, 2026-12-06). */
      noEquipH: 'Ohne Equipment',
      noEquipP:
        'Liegestütze und Kniebeugen, jeweils eine Folge immer schwererer Varianten – vom Wandliegestütz bis zum einarmigen Liegestütz, von der Kniebeuge mit Halt bis zum freien Pistol Squat. Ein Stuhl oder eine Bank reicht. Jede Stufe hat ein Kriterium für den Aufstieg; wann du wechselst, entscheidest du.',
      withEquipH: 'Mit Equipment',
      withEquipP:
        'Klimmzüge an der Stange – vom unterstützten Hängen bis zum einarmigen Klimmzug, jede Stufe mit ihrem Kriterium für den Aufstieg. Dazu der Kettlebell-Press: eine Bewegung, deine Kettlebell. Trag das Gewicht ein, das du hast; wechsle es, wann du willst.',
      ownH: 'Deine eigenen Übungen',
      ownP: 'Alles, was in keiner Progression vorkommt, auf Wunsch mit Gewicht – Kurzhanteln, Langhantel, Maschine. In kg oder lb.',
      lockup: 'Mit Lizenz so viele Übungen, wie du willst – aus den Progressionen und eigene.',
    },
    practice: {
      eyebrow: '05 / Training',
      h2: 'Nichts zu planen.',
      p1: 'QualiReps funktioniert wie ein Trainingstagebuch: Du stellst keinen Trainingsplan zusammen und arbeitest kein Programm ab. Jede Übung wird für sich bemessen und hat ihre eigene Pause, deshalb weiß die App immer, was bereit ist. Ein Satz zwischen zwei Meetings, ein ganzer Trainingsabend oder beides: Wann du trainierst, entscheidest du; die App sorgt dafür, dass jeder Satz passend bemessen ist und erst nach genug Pause kommt.',
      /** HTML: <em> around the practice's name. */
      p2Html:
        'Kraft und Muskeln trainierst du mit derselben Übung: Jeder Satz ist ein Bereich, und du wählst die Zahl darin. Kurze Sätze über den Tag verteilt – bekannt als <em>Greasing the Groove</em> – oder ein ganzes Training am Stück: Beides funktioniert.',
    },
    calm: {
      eyebrow: '06 / Prinzipien',
      h2: 'Bewusst ruhig.',
      intro:
        'QualiReps folgt den Prinzipien der Calm Technology: so wenig Aufmerksamkeit wie möglich beanspruchen, informieren, ohne zu drängen.',
      items: [
        'Kein Konto, keine E-Mail, kein Passwort.',
        'QualiReps bekommt keine deiner Trainingsdaten, und die App funktioniert offline. Bei einem Kauf im Web bekommt Paddle, das die Zahlung abwickelt, deine E-Mail-Adresse.',
        'Keine Werbung, kein Tracking in der App.',
        'Keine Abzeichen, keine Serien, keine Nachrichten, die dich zu mehr antreiben.',
        'Verlangt nie Training bis zum Muskelversagen.',
        'Einmal zahlen, wie für ein Buch. Kein Abo.',
      ],
    },
    why: {
      eyebrow: '07 / Ursprung',
      h2: 'Warum ich die App gebaut habe.',
      paras: [
        'Ich habe QualiReps gebaut, um meine eigenen Fortschritte festzuhalten und meine Erholung richtig zu steuern. Ich trainiere gern, so oft ich will, und der Muskelkater nach Sätzen bis zum Muskelversagen hat mich immer wieder Tage gekostet. Also bin ich nicht mehr bis zum Versagen gegangen, nicht einmal, um mein Max zu testen, und wollte ein Werkzeug, mit dem das einfach ist: jeder Satz bemessen, jede Pause gemessen, alles ehrlich festgehalten.',
        'QualiReps bringt einige Körpergewichts-Progressionen mit, die auf dem aufbauen, was sich im Calisthenics seit Langem bewährt hat, und ein Notizbuch für alles andere – damit du eintragen kannst, was du übst, und in deinem eigenen Tempo vorankommst.',
      ],
      signature: '– Olivier, unabhängiger Entwickler aus der Nähe von Paris',
    },
    pricing: {
      eyebrow: '08 / Preis',
      h2: 'Kostenlos und Vollversion.',
      freeH: 'Kostenlos',
      /** HTML: `{price}` is the price element. */
      paidHHtml: 'Vollversion · {price} einmalig',
    },
    screenshots: {
      eyebrow: '09 / Screenshots',
      h2: 'So sieht es aus.',
      /** In the order of the gallery (screens 03, 08, 09, 06). */
      shots: [
        {
          caption: 'Die Pause richtet sich nach der Reserve',
          alt: 'Split Squat, Kniebeugen-Progression Stufe 1 von 10, Max 9 links und 8 rechts: heute ein Satz eingetragen (4 links, 4 rechts). Nächster Satz 4–5 Wdh. pro Seite, mit einem Zähler für jede Seite; Pause · 02:50, die Reserve-Buttons 0, 1, 2 und 3+ ausgegraut, „Satz nachtragen“ weiter verfügbar',
        },
        {
          caption: 'Dein Gewicht, deine Entscheidung',
          alt: 'Bildschirm „Max festlegen“ beim Wechsel zu 62,5 kg: „Wie willst du dein Max festlegen?“ mit vier Möglichkeiten – Kontrollsatz, als empfohlen markiert (so viele saubere Wiederholungen wie möglich, 2 bleiben in Reserve), Geschätztes Max übernehmen (Vorschlag zum Start: 8 Wdh.), Schon getestet und Max-Test',
        },
        {
          caption: 'Jeder Satz, festgehalten',
          alt: 'Verlauf: eine Kurve der Max-Entwicklung mit je einem Reiter für 16 kg und 12 kg, drei gemessene Maxwerte, steigend vom 29. September bis 26. Oktober 2026, darunter die Einheiten nach Tag – Heute, Gestern, vor 4 Tagen, vor 5 Tagen – mit ihren Sätzen und Wiederholungen',
        },
        {
          caption: 'Eigene Übungen, mit Gewicht',
          alt: 'Formular für eine eigene Übung: Wiederholungen oder Sekunden, beidseitig oder einseitig, „Mit Gewicht“ auf 10 kg (kg oder lb) – „Optional. Wähle ein Gewicht, das du 5- bis 10-mal sauber bewegen kannst. Dein Max gilt für dieses Gewicht.“ – und ein Kriterium von 10 Wdh.: „Sobald dein Max diesen Wert erreicht, schlägt die App mehr Gewicht vor.“',
        },
      ],
    },
    install: {
      eyebrow: '10 / QualiReps holen',
      h2: 'Installieren.',
      lead: 'Kostenlos aus dem Browser installieren. Android, Desktop und iOS nutzen dieselbe Web-App; nach dem ersten Laden funktioniert sie offline, nur der Kauf braucht eine Verbindung.',
    },
    forms: {
      eyebrow: '11 / Übungsanleitungen',
      h2: 'Übungsanleitungen.',
      lead: 'Eine Anleitung für jede Stufe der Körpergewichts-Progressionen und eine für den Kettlebell-Press: Ausgangsposition, Bewegungsablauf, worauf du achten solltest. Kostenlos, hier und in der App.',
      /** The count on each path card: " guide" after 1, " guides" otherwise. */
      guideOne: ' Anleitung',
      guideMany: ' Anleitungen',
      browseAll: 'Alle Übungsanleitungen ansehen →',
    },
    faq: {
      eyebrow: '12 / Häufige Fragen',
      h2: 'Fragen.',
      /** `a` is HTML; `{price}` is the price element. */
      items: [
        {
          q: 'Kann ich die App vor dem Kauf ausprobieren?',
          a: 'Ja. Die kostenlose Version umfasst eine aktive Übung, in einer Progression deiner Wahl, mit allen ihren Stufen. Alles funktioniert damit: Kontrollsätze, passend bemessene Sätze, Pausen, Verlauf, Export und Backup. Willst du etwas anderes trainieren, archiviere sie und beginne eine andere.',
        },
        {
          q: 'Was bringt der Kauf?',
          a: 'So viele Übungen gleichzeitig, wie du willst – aus den Progressionen und eigene, auch mit Gewicht. {price} einmalig: eine unbefristete Lizenz, kein Abo, keine Werbung.',
        },
        {
          q: 'Wie bezahle ich, und wie nutze ich meine anderen Geräte?',
          a: 'Du zahlst einmal über Paddle, entweder in der App oder <a href="/buy">im Web</a>. Der Lizenzschlüssel kommt per E-Mail, und in der App steht er unter Einstellungen → Lizenz. Tippe auf einem anderen Gerät auf „Ich habe eine Lizenz“ oder „Schlüssel eingeben →“ und gib den Schlüssel ein. Er wird auf dem Gerät geprüft; ein Konto gibt es nicht.',
        },
        {
          q: 'Funktioniert die App offline?',
          a: 'Ja, nach dem ersten Laden. Die Dateien der App werden auf deinem Gerät zwischengespeichert, und deine Daten liegen ebenfalls dort. Nur der Kauf braucht eine Verbindung.',
        },
        {
          q: 'Welche Daten verlassen mein Gerät?',
          a: 'QualiReps bekommt keine deiner Trainingsdaten. Deine Übungen, Sätze und Maxwerte bleiben im Speicher deines Browsers auf dem Gerät. Die App hat kein Konto, keine Werbung, keine Analyse, keine Tracker und keine Schriften von Dritten. Der Kauf ist die einzige Ausnahme: Die App lädt den Bezahlvorgang von Paddle, wo du deine E-Mail-Adresse eingibst; unser Server erhält dann die Transaktions-ID von Paddle, ruft deine E-Mail-Adresse bei Paddle ab und schickt dir den Lizenzschlüssel über einen E-Mail-Dienst, Resend. Diese Website ist etwas anderes als die App: Sie zählt Besuche mit GoatCounter, und einige Seiten laden das Skript von Paddle, um den Preis in deiner Währung anzuzeigen. Mehr dazu in der <a href="/privacy">Datenschutzerklärung</a>.',
        },
        {
          q: 'Was ist, wenn ich mein Handy verliere oder wechsle?',
          a: 'Deine Daten liegen nur auf dem Gerät, also mach ein Backup. Einstellungen → Daten → „Backup exportieren“ schreibt eine JSON-Datei mit allem, auch mit deinem Lizenzschlüssel; die Datei ist nicht verschlüsselt, bewahre sie also sicher auf. „Backup importieren“ auf einem anderen Gerät ersetzt dessen Daten durch die aus der Datei. Nach 30 Tagen ohne Backup erinnert dich die App daran.',
        },
        {
          q: 'Kraft oder Muskeln?',
          a: 'Beides, aus derselben Übung. Jeder Satz wird als Bereich angegeben: Das untere Ende, die Hälfte deines Max, baut mit kurzen, sauberen Sätzen Kraft auf; das obere Ende, dein Max minus 3, bringt dich näher an dein Max, dorthin, wo Muskeln wachsen. Nach jedem Satz tippst du an, wie viele Wiederholungen du noch geschafft hättest, und daraus ergibt sich die Pause. Jeder Satz lässt Reserve.',
        },
        {
          q: 'Ist das Greasing the Groove?',
          a: 'Wenn du willst, ja. Greasing the Groove heißt: kurze Sätze, über den Tag verteilt, deutlich vor dem Muskelversagen. QualiReps führt das Tagebuch dazu: Bleib am unteren Ende des Bereichs oder darunter. Für Sätze direkt hintereinander in einer Trainingseinheit funktioniert QualiReps genauso gut.',
        },
      ],
    },
  },

  /** How it works (src/views/HowItWorksPage.astro). */
  howItWorks: {
    title: 'So funktioniert’s: Sätze, Pausen, Max – QualiReps',
    description:
      'Wie Kraft entsteht – erst im Nervensystem, dann im Muskel – und die genauen Regeln von QualiReps: wie jeder Satz bemessen wird, Reserve und Pause, Kontrollsatz und Haltekontrolle, Max-Test, Trainingspausen.',
    breadcrumb: 'So funktioniert’s',
    eyebrow: 'So funktioniert’s',
    h1: 'Die Regeln, schwarz auf weiß.',
    lead: 'QualiReps folgt jeden Tag und bei jeder Übung denselben Regeln. Hier sind sie, in einfachen Worten.',
    pricing: 'Preise',
    /**
     * Each rule: a heading and either explanatory prose (`paras`) or a list
     * (`items`). The texts are HTML, limited to <em> for the app's on-screen
     * labels (and one link).
     */
    rules: [
      {
        h: 'Wie du stärker wirst',
        paras: [
          'Kraft wächst zuerst in deinem Nervensystem. Für jede Bewegung steuert dein Gehirn motorische Einheiten an (man spricht von Rekrutierung) – Gruppen von Muskelfasern, die gemeinsam feuern. Training bringt ihm bei, sie schneller und besser anzusteuern: mehr Fasern auf einmal, mit höherer Frequenz, besser aufeinander abgestimmt. Daher kommt der größte Teil deiner ersten Fortschritte, und darum ist Kraft an die Bewegung gebunden, die du übst. Sie wächst mit sauberen, oft wiederholten Sätzen.',
          'Dann zieht der Muskel nach. Wird er immer wieder nah an seiner Grenze gefordert, werden seine Fasern dicker – ihre Zahl ändert sich kaum. Das ist Hypertrophie, und sie dient der Kraft: Dickere Fasern geben deinem Nervensystem mehr Kraft, die es abrufen kann. Sie kommt langsamer, über Monate.',
          'QualiReps trainiert beides mit derselben Übung. Das untere Ende jedes Bereichs hält die Sätze kurz und sauber, weit vom Muskelversagen entfernt; das obere Ende bringt jeden Satz näher an dein Max, dorthin, wo Muskeln wachsen.',
        ],
        items: [],
      },
      {
        h: 'Dein Max',
        paras: [],
        items: [
          'Jede Übung beginnt mit einem Max: so vielen sauberen Wiederholungen, wie du am Stück schaffst – bei einer Halteübung der längsten sauberen Haltezeit.',
          'Du legst dein Max auf eine von vier Arten fest. Empfohlen ist der Kontrollsatz: so viele saubere Wiederholungen wie möglich, 2 bleiben in Reserve; dein Max ist dann diese Zahl plus 2, höher oder niedriger als vorher, ohne Maximalversuch. Ein Max-Test bis zur letzten sauberen Wiederholung; danach hat die Übung mindestens 15 Minuten Pause. Ein Test, den du schon gemacht hast. Oder eine Schätzung, als solche markiert; die App schlägt dir vor, sie mit einem Kontrollsatz zu bestätigen. Wenn du eine Übung beginnst, wähle eine Stufe oder ein Gewicht, bei dem du 5 bis 10 saubere Wiederholungen schaffst: Dort lassen sich die Sätze am besten bemessen. Eine Halteübung hat ihre eigene Kontrolle, die Haltekontrolle, ebenfalls empfohlen: Halte bis zum ersten Anzeichen, dass deine Position nachgibt (die Hüfte hängt durch, der Griff rutscht oder Zittern bringt dich aus der Position), dann hör auf; die gehaltene Zeit wird dein Max, als geschätzt markiert, ohne Maximalversuch. Liegt dein Max unter 3 Wiederholungen, bei einer Halteübung unter 10 Sekunden, machst du einen Max-Test: Ein Kontrollsatz braucht Platz für mindestens eine Wiederholung mit 2 in Reserve.',
          'Dein Max steigt auch, wenn ein Satz zeigt, dass mehr geht: auf die Wiederholungen, die du gemacht hast, plus die, die noch gegangen wären, als geschätzt markiert. Senken können es nur ein Kontrollsatz, eine Haltekontrolle, ein Test oder ein Satz mit 0 in Reserve.',
        ],
      },
      {
        h: 'Die Größe jedes Satzes',
        paras: [],
        items: [
          'Jeder nächste Satz wird als Bereich angegeben. Unteres Ende: die Hälfte deines Max, abgerundet. Oberes Ende: dein Max minus 3, nie unter dem unteren Ende. Jeder Satz lässt mindestens 2 Wiederholungen in Reserve.',
          'Bei einem Max von 1 oder 2 wird kein voller Satz vorgeschlagen: Die App schlägt eine leichtere Variante (oder weniger Gewicht) vor, langsame Negativwiederholungen oder das Halten der schwersten Position. Einzelne Wiederholungen mit großen Abständen bleiben möglich.',
          'Halteübungen: die Hälfte deiner Max-Zeit, höchstens 30 Sekunden.',
          'Einseitige Übungen werden nach deiner schwächeren Seite bemessen.',
        ],
      },
      {
        h: 'Pause',
        paras: [],
        items: [
          'Tippe nach jedem Satz an, wie viele Wiederholungen du noch geschafft hättest: 0, 1, 2 oder 3+. Die Übung hat dann mindestens 2 Minuten Pause bei 3+, 3 Minuten bei 2, 5 Minuten bei 1 und 15 Minuten bei 0. Die App nimmt dabei den vorsichtigeren Wert: das, was du antippst, oder den Abstand des Satzes zu deinem Max.',
          '0 markiert dein Limit: Die Übung hat mindestens 15 Minuten Pause, und dein Max wird die Zahl der geschafften Wiederholungen, höher oder niedriger als vorher. Das ist kein Test. Die App zeigt dann: <em>Mindestens 15 min Pause. Wenn du dich noch nicht erholt fühlst, warte länger.</em>',
          'Hältst du eine Halteübung bis zu deinem Max oder darüber hinaus, ist das ebenfalls dein Limit: Die gehaltene Zeit wird dein Max, und die Übung hat mindestens 15 Minuten Pause.',
          'Die Pause läuft für jede Übung einzeln. Die Reserve-Buttons (bei einer Halteübung <em>Satz eintragen</em>) bleiben gesperrt, bis die Übung wieder <em>Bereit</em> ist.',
        ],
      },
      {
        h: 'Kontrollen und Tests',
        paras: [],
        items: [
          'Wärm dich vor einem Max-Test auf: ein paar Minuten locker bewegen, dann 2 oder 3 kurze Sätze, die schwerer werden, eine kurze Pause, dann der Test.',
          'Nach einem Max-Test hat die Übung mindestens 15 Minuten Pause, mit demselben Hinweis: <em>Mindestens 15 min Pause. Wenn du dich noch nicht erholt fühlst, warte länger.</em> Ein Kontrollsatz oder eine Haltekontrolle braucht keinen Maximalversuch: Nach einem Kontrollsatz folgen 3 Minuten Pause, wie nach einem Satz mit 2 in Reserve; nach einer Haltekontrolle 5 Minuten, wie mit 1 in Reserve. Deine anderen Übungen sind nicht betroffen.',
          'Ein neuer Max-Test auf derselben Stufe ist erst nach 48 Stunden möglich.',
          'Ein Kontrollsatz, eine Haltekontrolle oder ein geschätztes Max ist nie ein Maximalversuch: keine Pause über die übliche hinaus.',
          'Etwa alle drei Wochen oder nach einer ordentlichen Trainingsmenge schlägt dir die App einen Kontrollsatz vor, damit dein Max aktuell bleibt (bei einer Halteübung eine Haltekontrolle, bei kleinem Max einen Max-Test) – frühestens eine Woche nach dem letzten.',
        ],
      },
      {
        h: 'Nach einer Trainingspause',
        paras: [],
        items: [
          'Nach 2 Wochen ohne Satz bei einer Übung schlägt dir die App an dem Tag, an dem du sie wieder aufnimmst, etwas leichtere Sätze vor: nach 90 % deines Max bemessen (nach 4 Wochen: 80 %). Ab dem nächsten Tag zählt wieder dein Max; dein Max selbst ändert sich nie.',
          'Nach 4 Wochen wird ein Kontrollsatz empfohlen (bei einer Halteübung eine Haltekontrolle, bei kleinem Max ein Max-Test). Nichts wird gesperrt.',
        ],
      },
      {
        h: 'Stufen und Gewichte',
        paras: [],
        items: [
          'Jede Stufe einer Körpergewichts-Progression hat ein Kriterium für den Aufstieg. Erreicht dein Max es, sagt die App das und bietet <em>Stufe wechseln</em> an.',
          'Deine eigenen Übungen mit Gewicht haben, wie der Kettlebell-Press, ein Kriterium, das du festlegst: standardmäßig 10 Wiederholungen. Erreicht dein Max das Kriterium, schlägt die App mehr Gewicht vor.',
          'Wechselst du Stufe oder Gewicht, legst du ein neues Max fest, auf Wunsch mit einem Kontrollsatz (mit einer Haltekontrolle, wenn die neue Stufe eine Halteübung ist). Würde dein Max mit einem schwereren Gewicht unter 5 fallen, sagt die App das und schlägt einen kleineren Schritt vor, außer bei Kettlebells, die in großen Schritten schwerer werden.',
        ],
      },
      {
        h: 'Nachgetragene Sätze',
        paras: [],
        items: [
          'Mit <em>Satz nachtragen</em> speicherst du einen Satz, den du vergessen hast. Er zählt zu deiner Trainingsmenge und wird nie abgelehnt: nicht in der Pause, nicht an einem Ruhetag.',
          'Ein nachgetragener Satz kann nicht in der Zukunft liegen und nicht vor deinem letzten Kontrollsatz, deiner letzten Haltekontrolle oder deinem letzten Max-Test.',
        ],
      },
      {
        h: 'Ruhetage',
        paras: [],
        items: [
          'Unter Einstellungen → <em>Trainingstage</em> wählst du die Tage, an denen du trainierst. Standardmäßig sind alle sieben Tage aktiv.',
          'An einem Ruhetag lässt sich kein Satz live eintragen. Nachtragen geht weiterhin.',
        ],
      },
      {
        h: 'Was die App nicht tut',
        paras: [],
        items: [
          'Kein Programm. Kein vorgegebenes Ziel. Kein automatischer Wechsel zur nächsten Stufe oder zum nächsten Gewicht.',
          'Die App verlangt nie Training bis zum Muskelversagen. Warum vorher aufhören? Lies, <a href="/science/training-to-failure">was die Forschung sagt</a>.',
          'Sie zeigt dir, wann der nächste Satz sicher ist. Was du trainierst, entscheidest du.',
        ],
      },
    ],
  },

  /** Pricing (src/views/PricingPage.astro). */
  pricing: {
    title: 'Preise – QualiReps',
    /** Plain text (meta description): `{price}` is the price label. */
    description:
      'Eine Übung kostenlos, mit allen Stufen ihrer Progression. Für {price} einmalig kommen dazu: unbegrenzt viele Übungen, aus den Progressionen und eigene, und Gewicht in kg oder lb. Bezahlung über Paddle; kein Abo, keine Werbung.',
    eyebrow: 'Preise',
    /** HTML: `{price}` is the price element. */
    h1OfferHtml: 'Eine Übung kostenlos. So viele du willst für {price}.',
    lead: 'Installiere die App kostenlos aus dem Browser und nutze das ganze Trainingstagebuch mit einer Übung, so lange du willst. Zahlst du einmal, bekommst du so viele Übungen, wie du willst, aus den Progressionen und eigene, auch mit Gewicht. Kein Abo.',
    freeLabel: 'Kostenlos',
    freeH: 'Kostenlos',
    freeAmount: '0 €',
    freeSub: 'Das Trainingstagebuch, für eine Übung.',
    /** HTML: `{app}` is the link to the web app. */
    freeFootHtml: 'Installation über {app}, auf jeder Plattform.',
    paidLabel: 'Unbefristet',
    paidH: 'Unbefristet',
    paidPeriod: 'einmalig',
    paidSubOffer: 'Unbegrenzt viele Übungen, aus den Progressionen und eigene.',
    ctaInstall: 'Kostenlos installieren',
    reassure:
      'Installiere kostenlos und kaufe in der App, wenn du so weit bist. Das Gerät wird dann von selbst freigeschaltet, ohne dass du einen Schlüssel kopieren musst.',
    /** HTML: the link to /buy. */
    buyNowHtml: 'Kaufen, bevor du installierst? <a href="/buy">Jetzt kaufen</a> – wir schicken dir den Lizenzschlüssel per E-Mail.',
    checkoutAtLaunch: 'Kauf ab Veröffentlichung möglich',
    faqLabel: 'Fragen zum Preis',
    faqTitle: 'Fragen',
    /** `a` is HTML. */
    faq: [
      {
        q: 'Wie läuft der Kauf ab?',
        a: 'Öffne QualiReps, tippe auf „QualiReps kaufen“ und zahle einmal über Paddle. Die App holt dann deinen Lizenzschlüssel und schaltet sich auf diesem Gerät frei. Den Schlüssel bekommst du auch per E-Mail, und in der App steht er unter Einstellungen → Lizenz. Du kannst auch zuerst <a href="/buy">im Web kaufen</a>; der Schlüssel kommt dann per E-Mail.',
      },
      {
        q: 'Ist die Zahl der Übungen begrenzt?',
        a: 'Mit Lizenz nicht: so viele Übungen, wie du willst, aus den Progressionen und eigene, mit Gewicht in kg oder lb. Die kostenlose Version hat eine aktive Übung; archiviere sie, um eine andere zu beginnen.',
      },
      {
        q: 'Gilt eine Lizenz für alle meine Geräte?',
        a: 'Ja. Derselbe Schlüssel funktioniert auf Android, iOS und Desktop: Gib ihn überall ein, wo du QualiReps installierst. Er wird auf dem Gerät geprüft.',
      },
      {
        q: 'Brauche ich ein Konto?',
        a: 'Nein. Keine Registrierung, keine E-Mail, kein Passwort. Der Lizenzschlüssel ist der einzige Nachweis: Bewahre ihn auf und gib ihn nach einer Neuinstallation wieder ein.',
      },
      {
        q: 'Wie ist die Erstattung geregelt?',
        a: 'Das steht in der <a href="/refund">Erstattungsrichtlinie</a>.',
      },
    ],
  },

  /** Buy (src/views/BuyPage.astro). */
  buy: {
    title: 'QualiReps kaufen – unbefristete Lizenz',
    /** Plain text (meta description): `{price}` is the price label. */
    description:
      'Einmalkauf für {price}: eine unbefristete Lizenz, kein Abo, keine Werbung. Du bekommst einen Lizenzschlüssel per E-Mail und auf der Bestätigungsseite.',
    eyebrow: 'Bezahlen',
    h1: 'QualiReps – unbefristete Lizenz',
    /** HTML: `{price}` is the price element. */
    leadHtml:
      'Ein Kauf, {price}. Unbefristeter Zugang, kein Abo, keine Werbung. Nach der Zahlung bekommst du einen Lizenzschlüssel – per E-Mail und auf der nächsten Seite. Gib ihn in der App ein, um die Vollversion freizuschalten.',
    /** HTML: `{price}` is the price element. */
    buttonHtml: 'QualiReps kaufen – {price}',
    error: 'Der Bezahlvorgang konnte nicht starten. Lade die Seite neu oder schreib an support@qualireps.app.',
    /** HTML: links to the legal pages. */
    fineHtml:
      'Die Zahlung wickelt Paddle ab, als Verkäufer im eigenen Namen (Merchant of Record). Mit dem Kauf stimmst du den <a href="/terms">Nutzungsbedingungen</a> zu. Siehe auch <a href="/privacy">Datenschutzerklärung</a> und <a href="/refund">Erstattungsrichtlinie</a>.',
  },

  /** Thanks (src/views/ThanksPage.astro). */
  thanks: {
    title: 'Danke – QualiReps',
    description: 'Dein Kauf von QualiReps ist abgeschlossen. Hier ist dein Lizenzschlüssel.',
    eyebrow: 'Kauf abgeschlossen',
    h1: 'Danke.',
    lead: 'Dein Lizenzschlüssel steht unten. Wir haben ihn dir auch per E-Mail geschickt.',
    loading: 'Dein Lizenzschlüssel wird abgerufen …',
    keyLabel: 'Lizenzschlüssel',
    copy: 'Kopieren',
    copied: 'Kopiert',
    /** HTML: `{app}` is the link to the web app. */
    keyNoteHtml: 'Öffne {app} und gib ihn ein: Einstellungen → Lizenz. Eine Lizenz gilt für Android, iOS und Desktop.',
    error:
      'Wir konnten deinen Schlüssel nicht automatisch abrufen. Er wurde dir per E-Mail geschickt. Kommt er nicht innerhalb weniger Minuten an, schreib an support@qualireps.app.',
    /** HTML: the link to the refund policy. */
    fineHtml: 'Die Zahlung wickelt Paddle ab. Siehe die <a href="/refund">Erstattungsrichtlinie</a>.',
  },

  /** The form guides: index, guide pages, cards (src/lib/content.ts names). */
  forms: {
    /** Path names, in the order of coach-content/index.md. */
    chains: {
      push: 'Liegestütz-Progression',
      pull: 'Klimmzug-Progression',
      squat: 'Kniebeugen-Progression',
      kb_press_path: 'Kettlebell-Press',
    },
    /** The two families of paths, by equipment (lot 5): headings of the guide index. */
    families: {
      noEquipment: 'Ohne Equipment',
      withEquipment: 'Mit Equipment',
    },
    /** Name of the group of a guide with no path (none today). */
    otherChain: 'Sonstiges',
    breadcrumb: 'Übungsanleitungen',
    index: {
      title: 'Übungsanleitungen für Calisthenics und Kettlebell – QualiReps',
      /** `{bodyweight}` = number of bodyweight levels. */
      description:
        'Kostenlose Übungsanleitungen von QualiReps: eine für jede der {bodyweight} Stufen der Körpergewichts-Progressionen und eine für den Kettlebell-Press, mit dem Gewicht deiner Wahl.',
      /** Soft hyphen (U+00AD): the word is wider than a 360 px screen at h1 size. */
      h1: 'Übungs­anleitungen',
      /** `{total}` = number of guides, `{bodyweight}` = number of bodyweight levels. */
      intro:
        '{total} Übungsanleitungen: eine für jede der {bodyweight} Stufen der Körpergewichts-Progressionen und eine für den Kettlebell-Press, mit dem Gewicht deiner Wahl. Du kannst sie kostenlos lesen, hier und in der App.',
      safety:
        'Trainiere sicher. Frag eine qualifizierte Fachperson, wenn du unsicher bist, ob eine Bewegung für dich geeignet ist.',
    },
    /** The level badge on a guide card: `{n}` = level number. */
    levelBadge: 'Stufe {n}',
    guide: {
      /** `{name}` = the exercise name. */
      title: '{name} – Übungsanleitung | QualiReps',
      /** Fallback meta description: `{name}`, `{chain}`. */
      descriptionFallback:
        '{name} – Übungsanleitung von QualiReps ({chain}): die Bewegung, die Ausgangsposition, was du spürst, häufige Fehler.',
      breadcrumbLabel: 'Navigationspfad',
      levelNavLabel: 'Navigation zwischen den Stufen',
      previous: '← Vorherige Stufe',
      next: 'Nächste Stufe →',
      ctaLead: 'Hol dir QualiReps und setz diese Anleitung in die Praxis um.',
      /** HTML: `{price}` is the price element; the link goes to /pricing. */
      ctaAltHtml:
        'Installation über den Browser auf Android, iOS und Desktop. Eine Übung kostenlos; <a href="/pricing">{price} einmalig</a> bringt unbegrenzt viele Übungen, aus den Progressionen und eigene, mit Gewicht.',
      /** Label before the English name of a translated guide (screen readers). */
      nameEnLabel: 'Englischer Name:',
    },
  },

  /** Legal pages: titles and descriptions (the texts are the repo-root .md files). Sie-Form, like the legal texts. */
  legal: {
    terms: {
      title: 'Nutzungsbedingungen – QualiReps',
      description:
        'Die Bedingungen für die Nutzung von QualiReps, einem Trainingstagebuch fürs Krafttraining. Ein Werkzeug – kein Coaching, keine medizinische Beratung, keine Verordnung. Käufe auf dieser Website und bei Google Play.',
    },
    privacy: {
      title: 'Datenschutzerklärung – QualiReps',
      description:
        'QualiReps hat kein Konto und erhält keine Ihrer Trainingsdaten. Bei einem Kauf im Web erhält Paddle, das die Zahlung abwickelt, Ihre E-Mail-Adresse. In der Android-App kann Android Ihre Trainingsdaten in Ihrem Google-Konto sichern; Sie können das in den Einstellungen Ihres Telefons ausschalten. Käufe auf dieser Website und bei Google Play, Erinnerungen.',
    },
    refund: {
      title: 'Erstattungsrichtlinie – QualiReps',
      description:
        'Käufe auf dieser Website wickelt Paddle als Verkäufer im eigenen Namen (Merchant of Record) ab. Sie können innerhalb von 14 Tagen nach dem Kauf ohne Angabe von Gründen widerrufen und erhalten den vollen Betrag zurück.',
    },
    androidRefund: {
      title: 'Erstattungsrichtlinie für Google Play – QualiReps',
      description:
        'Käufe in der Android-App laufen über Google Play: Wenden Sie sich innerhalb von 48 Stunden an Google Play, danach an uns. Das EU-Widerrufsrecht für digitale Inhalte, erklärt.',
    },
    notice: {
      title: 'Impressum – QualiReps',
      description:
        'Herausgeber, Verantwortlicher für die Veröffentlichung und Hosting-Anbieter von qualireps.app und der Anwendung QualiReps.',
    },
    /** Label of the list of the other language versions. */
    otherVersionsLabel: 'Andere Sprachen',
  },

  /** The license e-mail (src/server/email.ts). Plain text. */
  email: {
    subject: 'Dein Lizenzschlüssel für QualiReps',
    /** The lines of the body; `{key}` is the license key, `{refundUrl}` the refund page. */
    lines: [
      'Danke, dass du QualiReps gekauft hast.',
      '',
      'Dein Lizenzschlüssel:',
      '',
      '{key}',
      '',
      'Gib ihn in der App ein: Einstellungen → Lizenz.',
      '',
      'Eine Lizenz gilt für alle Plattformen – Android, iOS und Desktop. Bewahre',
      'diese E-Mail auf; gib den Schlüssel nach einer Neuinstallation wieder ein.',
      '',
      'Erstattungsrichtlinie: {refundUrl}',
    ],
  },
} satisfies Dict;
