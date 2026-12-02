/**
 * NOTE ON PRICING FIGURES
 * The amounts in `pricing.plans` are placeholders chosen to make the
 * build-own-operate model legible (fixed setup fee + fixed monthly operation).
 * Replace them with real numbers before this goes to production.
 */

export const translations = {
  en: {
    header: {
      descriptor: "Software your organization owns",
      nav: {
        model: "Model",
        services: "What we replace",
        work: "Work",
        pricing: "Pricing",
        contact: "Contact",
      },
      language: {
        en: "EN",
        de: "DE",
      },
    },
    hero: {
      eyebrow: "Build · Own · Operate",
      title:
        "The software your organization runs on should belong to your organization.",
      description:
        "Nordkins builds the tools German associations, unions and chambers actually need — membership administration, member services, event and application workflows — hands over the source code, and runs the whole thing for a fixed monthly fee.",
      primaryCta: "Request a software review",
      secondaryCta: "How the model works",
      highlights: [
        "Your repository, your data",
        "Hosted in Germany, GDPR-compliant",
        "Fixed monthly fee, no per-member licences",
      ],
    },
    contrast: {
      kicker: "What is changing",
      title:
        "Licence fees buy you features. They do not buy you the software.",
      intro:
        "Building custom tools has become dramatically cheaper. Running them properly has not. We separate the two: you own what was built, we carry the operational burden.",
      rentLabel: "Renting a platform",
      ownLabel: "Owning your tooling",
      rows: [
        {
          label: "Cost structure",
          rent: "Per member or per seat — the bill grows as your organization grows",
          own: "Fixed setup fee, fixed monthly operation, independent of membership size",
        },
        {
          label: "Changes",
          rent: "Feature request to the vendor, decided on their roadmap",
          own: "Built around your statutes and processes, adjusted in days",
        },
        {
          label: "Data",
          rent: "On infrastructure you do not control, under terms you did not write",
          own: "Hosted in Germany, you remain the data controller",
        },
        {
          label: "Leaving",
          rent: "Export limitations, migration projects, effective lock-in",
          own: "You keep the code, the data and the documentation",
        },
        {
          label: "Accountability",
          rent: "A support ticket in a queue",
          own: "A named contact who knows your system",
        },
      ],
    },
    model: {
      kicker: "The model",
      title: "Four steps from licence fee to ownership.",
      intro:
        "No long procurement cycle and no platform migration. We start with one tool — usually the one that costs the most or annoys your office the most.",
      steps: [
        {
          title: "Software review",
          description:
            "We go through what your organization pays for, what it costs per year, and how much of it is actually used. You get a written assessment, including where replacement makes no sense.",
          note: "1–2 weeks · free of charge",
        },
        {
          title: "Build",
          description:
            "We build the tool around your statutes, contribution rules and committee structures — not around a generic product. First usable version in weeks, not quarters.",
          note: "Fixed price, agreed in advance",
        },
        {
          title: "Handover",
          description:
            "Source code, infrastructure configuration and data become your property. Documented well enough that another team could take over.",
          note: "Unconditional, on completion",
        },
        {
          title: "Operation",
          description:
            "Hosting, backups, security updates, monitoring and ongoing changes. This is what you pay for monthly — and it is cancellable at any time.",
          note: "Fixed monthly fee",
        },
      ],
    },
    replaces: {
      kicker: "What we replace",
      title: "The systems member organizations overpay for.",
      intro:
        "Each of these is a well-understood, well-bounded problem. None of them justifies a per-member licence for the rest of your organization's life.",
      items: [
        {
          title: "Membership administration",
          description:
            "Member records, contribution tiers, history and transfers — modelled on your statutes and contribution rules instead of a generic CRM object model.",
        },
        {
          title: "Member communication",
          description:
            "Newsletters and notices to distribution lists, regional branches and committees, without a price tier based on recipient count.",
        },
        {
          title: "Events and registration",
          description:
            "Seminars, conferences and committee meetings, including participant lists, confirmations and attendance records.",
        },
        {
          title: "Applications and forms",
          description:
            "Membership applications, reimbursements and funding requests as proper digital workflows rather than PDFs sent by post.",
        },
        {
          title: "Member portals and self-service",
          description:
            "Calculators, entitlement checks and service journeys that answer the questions your office currently answers by phone.",
        },
        {
          title: "Documents and committee work",
          description:
            "Resolutions, minutes and papers — findable, versioned, and visible only to the people entitled to see them.",
        },
      ],
    },
    ownership: {
      kicker: "Ownership",
      title: "What ownership means in practice.",
      intro:
        "Ownership is a contractual fact here, not a marketing phrase. These four commitments are written into every engagement.",
      guarantees: [
        {
          title: "Source code",
          description:
            "Your repository from the first commit. No licence, no usage restrictions, no escrow arrangement that only triggers if we disappear.",
        },
        {
          title: "Data and hosting",
          description:
            "Servers in Germany. You are the controller under GDPR, we are the processor, with a standard data processing agreement.",
        },
        {
          title: "Documentation",
          description:
            "Every system is handed over in a state where another team could pick it up — architecture, deployment, and the decisions behind both.",
        },
        {
          title: "Exit",
          description:
            "Cancel the operating agreement and you keep everything. We support the handover to whoever comes next.",
        },
      ],
      closing:
        "We are not holding your software hostage, so you will never need to escape it. That is the point.",
    },
    pricing: {
      kicker: "Pricing",
      title: "A fixed price to build it. A fixed price to run it.",
      intro:
        "No per-member pricing, no seat counts, no annual uplift. The figures below are starting points; the review tells us what your case actually requires.",
      plans: [
        {
          name: "Software review",
          price: "Free",
          period: "1–2 weeks",
          description:
            "An assessment of what you currently pay for and what is worth replacing — including the cases where it is not.",
          features: [
            "Inventory of current licences and annual cost",
            "Assessment of what is realistically replaceable",
            "Written recommendation with priorities",
            "No obligation to proceed",
          ],
          note: "",
        },
        {
          name: "Single tool",
          price: "from €6,500",
          period: "setup, then from €450 / month",
          description:
            "One system, built, handed over and operated. The usual starting point for a first engagement.",
          features: [
            "Built around your processes and statutes",
            "Source code and data transferred to you",
            "Hosting, backups, monitoring and security updates",
            "Named contact, agreed response times",
          ],
          note: "Most organizations start here",
        },
        {
          name: "Operating partnership",
          price: "from €1,400",
          period: "per month",
          description:
            "Several systems built and operated together, with a continuous development budget for ongoing change.",
          features: [
            "Multiple systems under one agreement",
            "Monthly development capacity included",
            "Priority response and planned maintenance windows",
            "Annual review of cost against replaced licences",
          ],
          note: "",
        },
      ],
      footnote:
        "Indicative figures, net of VAT. Operating agreements are cancellable quarterly — and you keep the software either way.",
    },
    work: {
      kicker: "Selected work",
      title:
        "Member-facing tools already in production.",
      intro:
        "Work for organizations that answer to members, boards and the public — where usability, accessibility and credibility are not optional.",
      featuredLabel: "Featured project",
      featuredMeta: "Union / Member service / Germany",
      featuredDetails: [
        "Public-facing landing page and self-service calculator",
        "Translated a complex pay-classification question into a few clear steps",
        "Built for a large German union audience, in German, accessible by default",
      ],
      moreWorkTitle: "Further work",
      cases: [
        {
          title: "Pay classification calculator for a German union",
          description:
            "A landing page and calculator that let members check compensation questions themselves instead of contacting the office.",
          outcome:
            "A self-service tool that answers a question the organization previously answered one member at a time.",
          link: "https://eingruppierungscheck-verdi.de/",
          linkLabel: "Open project",
        },
        {
          title: "Website relaunch and CMS overhaul",
          description:
            "Restructured content and a rebuilt publishing experience for an established agency with operational needs across several teams.",
          outcome:
            "Editing moved back in-house; the team stopped depending on developers for routine changes.",
          link: "https://brightvision.com",
          linkLabel: "Open project",
        },
        {
          title: "Internal products with complex workflows",
          description:
            "Internal digital products requiring careful UX decisions, clear pathways and a stable front-end implementation.",
          outcome:
            "The same delivery discipline we apply to member-facing and service-oriented systems.",
          linkLabel: "Internal work",
        },
      ],
    },
    cta: {
      kicker: "Contact",
      title: "Which software do you pay for that you do not like?",
      description:
        "That question is usually enough to start. Tell us what your organization runs on today, and we will tell you honestly what is worth replacing and what is not.",
      button: "Send inquiry",
      submitting: "Sending...",
      nameLabel: "Name",
      namePlaceholder: "Your name",
      organizationLabel: "Organization",
      organizationPlaceholder: "Association or union",
      emailFieldLabel: "Email",
      emailPlaceholder: "you@organization.de",
      messageLabel: "What are you paying for?",
      messagePlaceholder:
        "Which systems do you currently license, roughly what do they cost, and what is not working?",
      successMessage:
        "Your message has been sent. We will get back to you shortly.",
      errorMessage:
        "Something went wrong while sending your message. Please try again or email us directly.",
      subject: "New Nordkins website inquiry",
      emailLabel: "contact@nordkins.com",
    },
    footer: {
      statement:
        "Nordkins builds, hands over and operates software for organizations that represent, inform and serve their members.",
      focusLabel: "Focus",
      focusValue:
        "Associations, unions, chambers and public-interest organizations in Germany",
      ownershipLabel: "Principle",
      ownershipValue:
        "You own the code. We run it. Cancel the operation, keep the software.",
    },
  },
  de: {
    header: {
      descriptor: "Software, die Ihrer Organisation gehört",
      nav: {
        model: "Modell",
        services: "Was wir ersetzen",
        work: "Referenzen",
        pricing: "Preise",
        contact: "Kontakt",
      },
      language: {
        en: "EN",
        de: "DE",
      },
    },
    hero: {
      eyebrow: "Entwickeln · Besitzen · Betreiben",
      title:
        "Die Software, mit der Ihre Organisation arbeitet, sollte Ihrer Organisation gehören.",
      description:
        "Nordkins entwickelt die Werkzeuge, die deutsche Verbände, Gewerkschaften und Kammern tatsächlich brauchen – Mitgliederverwaltung, Mitgliederservices, Veranstaltungs- und Antragsstrecken. Den Quellcode übergeben wir Ihnen. Den Betrieb übernehmen wir, zum monatlichen Festpreis.",
      primaryCta: "Bestandsaufnahme anfragen",
      secondaryCta: "So funktioniert das Modell",
      highlights: [
        "Ihr Repository, Ihre Daten",
        "Hosting in Deutschland, DSGVO-konform",
        "Monatlicher Festpreis, keine Lizenz pro Mitglied",
      ],
    },
    contrast: {
      kicker: "Was sich gerade ändert",
      title:
        "Lizenzgebühren kaufen Funktionen. Sie kaufen nicht die Software.",
      intro:
        "Eigene Werkzeuge zu entwickeln ist dramatisch günstiger geworden. Sie verlässlich zu betreiben nicht. Wir trennen beides: Ihnen gehört das Ergebnis, wir tragen den Betriebsaufwand.",
      rentLabel: "Plattform mieten",
      ownLabel: "Werkzeuge besitzen",
      rows: [
        {
          label: "Kostenstruktur",
          rent: "Pro Mitglied oder pro Platz – die Rechnung wächst mit Ihrer Organisation",
          own: "Feste Einrichtung, fester Betrieb, unabhängig von der Mitgliederzahl",
        },
        {
          label: "Anpassungen",
          rent: "Feature-Wunsch beim Hersteller, Entscheidung nach dessen Roadmap",
          own: "Gebaut nach Ihrer Satzung und Ihren Prozessen, angepasst in Tagen",
        },
        {
          label: "Daten",
          rent: "Auf Infrastruktur, die Sie nicht kontrollieren, zu Bedingungen, die Sie nicht formuliert haben",
          own: "Hosting in Deutschland, Sie bleiben Verantwortlicher",
        },
        {
          label: "Ausstieg",
          rent: "Exportgrenzen, Migrationsprojekte, faktische Abhängigkeit",
          own: "Sie behalten Code, Daten und Dokumentation",
        },
        {
          label: "Verantwortung",
          rent: "Ein Support-Ticket in der Warteschlange",
          own: "Ein benannter Ansprechpartner, der Ihr System kennt",
        },
      ],
    },
    model: {
      kicker: "Das Modell",
      title: "In vier Schritten von der Lizenzgebühr zum Eigentum.",
      intro:
        "Kein langes Vergabeverfahren, keine Plattformmigration. Wir beginnen mit einem Werkzeug – meist dem teuersten oder dem, das die Geschäftsstelle am meisten Zeit kostet.",
      steps: [
        {
          title: "Bestandsaufnahme",
          description:
            "Wir sehen uns an, wofür Ihre Organisation zahlt, was es im Jahr kostet und wie viel davon tatsächlich genutzt wird. Sie erhalten eine schriftliche Einschätzung – einschließlich der Fälle, in denen ein Ersatz nicht sinnvoll ist.",
          note: "1–2 Wochen · kostenfrei",
        },
        {
          title: "Entwicklung",
          description:
            "Wir bauen das Werkzeug entlang Ihrer Satzung, Beitragsordnung und Gremienstruktur – nicht entlang eines Standardprodukts. Erste nutzbare Version in Wochen, nicht in Quartalen.",
          note: "Festpreis, vorab vereinbart",
        },
        {
          title: "Übergabe",
          description:
            "Quellcode, Infrastruktur-Konfiguration und Daten gehen in Ihr Eigentum über. So dokumentiert, dass ein anderes Team übernehmen könnte.",
          note: "Bedingungslos, mit Fertigstellung",
        },
        {
          title: "Betrieb",
          description:
            "Hosting, Backups, Sicherheitsupdates, Monitoring und laufende Anpassungen. Das ist die monatliche Leistung – jederzeit kündbar.",
          note: "Monatlicher Festpreis",
        },
      ],
    },
    replaces: {
      kicker: "Was wir ersetzen",
      title: "Die Systeme, für die Mitgliederorganisationen zu viel zahlen.",
      intro:
        "Jedes davon ist ein klar umrissenes, gut verstandenes Problem. Keines rechtfertigt eine Lizenz pro Mitglied für den Rest der Organisationsgeschichte.",
      items: [
        {
          title: "Mitgliederverwaltung",
          description:
            "Mitgliederdaten, Beitragsstufen, Historie und Übertritte – abgebildet nach Ihrer Satzung und Beitragsordnung statt nach einem generischen CRM-Datenmodell.",
        },
        {
          title: "Mitgliederkommunikation",
          description:
            "Rundschreiben und Newsletter an Verteiler, Gliederungen und Gremien, ohne Preisstaffel nach Empfängerzahl.",
        },
        {
          title: "Veranstaltungen und Anmeldungen",
          description:
            "Seminare, Tagungen und Gremiensitzungen inklusive Teilnehmerlisten, Bestätigungen und Anwesenheitsnachweisen.",
        },
        {
          title: "Anträge und Formularstrecken",
          description:
            "Aufnahmeanträge, Erstattungen und Förderanträge als saubere digitale Abläufe statt als PDF per Post.",
        },
        {
          title: "Mitgliederportale und Self-Service",
          description:
            "Rechner, Anspruchsprüfungen und Servicestrecken, die genau die Fragen beantworten, die heute telefonisch in der Geschäftsstelle landen.",
        },
        {
          title: "Dokumente und Gremienarbeit",
          description:
            "Beschlüsse, Protokolle und Unterlagen – auffindbar, versioniert und nur für die Berechtigten sichtbar.",
        },
      ],
    },
    ownership: {
      kicker: "Eigentum",
      title: "Was Eigentum konkret bedeutet.",
      intro:
        "Eigentum ist hier eine vertragliche Tatsache, keine Marketingformel. Diese vier Zusagen stehen in jedem Vertrag.",
      guarantees: [
        {
          title: "Quellcode",
          description:
            "Ihr Repository ab dem ersten Commit. Keine Lizenz, keine Nutzungsbeschränkung, keine Hinterlegung, die erst greift, wenn es uns nicht mehr gibt.",
        },
        {
          title: "Daten und Hosting",
          description:
            "Server in Deutschland. Sie sind Verantwortlicher im Sinne der DSGVO, wir sind Auftragsverarbeiter, mit ordentlichem AV-Vertrag.",
        },
        {
          title: "Dokumentation",
          description:
            "Jedes System wird so übergeben, dass ein anderes Team es übernehmen kann – Architektur, Deployment und die Entscheidungen dahinter.",
        },
        {
          title: "Ausstieg",
          description:
            "Kündigen Sie den Betrieb, behalten Sie alles. Wir begleiten die Übergabe an diejenigen, die danach kommen.",
        },
      ],
      closing:
        "Wir halten Ihre Software nicht fest – deshalb werden Sie nie vor ihr fliehen müssen. Genau das ist der Punkt.",
    },
    pricing: {
      kicker: "Preise",
      title: "Ein Festpreis für den Bau. Ein Festpreis für den Betrieb.",
      intro:
        "Keine Abrechnung pro Mitglied, keine Platzzahlen, keine jährliche Preisanpassung. Die folgenden Angaben sind Einstiegswerte; was Ihr Fall braucht, klärt die Bestandsaufnahme.",
      plans: [
        {
          name: "Bestandsaufnahme",
          price: "Kostenfrei",
          period: "1–2 Wochen",
          description:
            "Eine Einschätzung, wofür Sie heute zahlen und was sich zu ersetzen lohnt – einschließlich der Fälle, in denen es sich nicht lohnt.",
          features: [
            "Übersicht der laufenden Lizenzen und Jahreskosten",
            "Einschätzung, was realistisch ersetzbar ist",
            "Schriftliche Empfehlung mit Prioritäten",
            "Ohne Verpflichtung zur Beauftragung",
          ],
          note: "",
        },
        {
          name: "Einzelnes Werkzeug",
          price: "ab 6.500 €",
          period: "Einrichtung, danach ab 450 € / Monat",
          description:
            "Ein System, gebaut, übergeben und betrieben. Der übliche Einstieg in die Zusammenarbeit.",
          features: [
            "Entwickelt entlang Ihrer Prozesse und Satzung",
            "Quellcode und Daten gehen an Sie über",
            "Hosting, Backups, Monitoring und Sicherheitsupdates",
            "Benannter Ansprechpartner, vereinbarte Reaktionszeiten",
          ],
          note: "Üblicher Einstieg",
        },
        {
          name: "Betriebspartnerschaft",
          price: "ab 1.400 €",
          period: "pro Monat",
          description:
            "Mehrere Systeme gemeinsam gebaut und betrieben, mit laufendem Entwicklungsbudget für Anpassungen.",
          features: [
            "Mehrere Systeme in einem Vertrag",
            "Monatliches Entwicklungskontingent enthalten",
            "Bevorzugte Reaktion und geplante Wartungsfenster",
            "Jährlicher Abgleich der Kosten mit den ersetzten Lizenzen",
          ],
          note: "",
        },
      ],
      footnote:
        "Richtwerte, zzgl. USt. Betriebsverträge sind quartalsweise kündbar – die Software behalten Sie in jedem Fall.",
    },
    work: {
      kicker: "Referenzen",
      title: "Mitgliederorientierte Werkzeuge, bereits im Einsatz.",
      intro:
        "Arbeiten für Organisationen, die sich gegenüber Mitgliedern, Gremien und Öffentlichkeit verantworten – wo Nutzbarkeit, Barrierefreiheit und Glaubwürdigkeit nicht verhandelbar sind.",
      featuredLabel: "Im Fokus",
      featuredMeta: "Gewerkschaft / Mitgliederservice / Deutschland",
      featuredDetails: [
        "Öffentlich zugängliche Landingpage mit Self-Service-Rechner",
        "Eine komplexe Eingruppierungsfrage in wenige klare Schritte übersetzt",
        "Für eine große gewerkschaftliche Zielgruppe, auf Deutsch, barrierearm",
      ],
      moreWorkTitle: "Weitere Arbeiten",
      cases: [
        {
          title: "Eingruppierungsrechner für eine deutsche Gewerkschaft",
          description:
            "Landingpage und Rechner, mit denen Mitglieder Vergütungsfragen selbst prüfen können, statt in der Geschäftsstelle anzurufen.",
          outcome:
            "Ein Self-Service-Werkzeug für eine Frage, die die Organisation vorher einzeln beantwortet hat.",
          link: "https://eingruppierungscheck-verdi.de/",
          linkLabel: "Projekt ansehen",
        },
        {
          title: "Website-Relaunch und CMS-Überarbeitung",
          description:
            "Neu strukturierte Inhalte und erneuerte Publishing-Prozesse für eine etablierte Agentur mit Anforderungen über mehrere Teams hinweg.",
          outcome:
            "Die Pflege wanderte zurück ins Haus; das Team braucht für Routineänderungen keine Entwickler mehr.",
          link: "https://brightvision.com",
          linkLabel: "Projekt ansehen",
        },
        {
          title: "Interne Produkte mit komplexen Abläufen",
          description:
            "Interne digitale Produkte mit anspruchsvoller Nutzerführung, klaren Wegen und stabiler Frontend-Umsetzung.",
          outcome:
            "Dieselbe Umsetzungsdisziplin wie bei mitglieder- und serviceorientierten Systemen.",
          linkLabel: "Interne Arbeit",
        },
      ],
    },
    cta: {
      kicker: "Kontakt",
      title: "Welche Software bezahlen Sie, die Sie nicht mögen?",
      description:
        "Diese Frage genügt meistens als Anfang. Schreiben Sie uns, womit Ihre Organisation heute arbeitet – wir sagen Ihnen ehrlich, was sich zu ersetzen lohnt und was nicht.",
      button: "Anfrage senden",
      submitting: "Wird gesendet...",
      nameLabel: "Name",
      namePlaceholder: "Ihr Name",
      organizationLabel: "Organisation",
      organizationPlaceholder: "Verband oder Gewerkschaft",
      emailFieldLabel: "E-Mail",
      emailPlaceholder: "sie@organisation.de",
      messageLabel: "Wofür zahlen Sie?",
      messagePlaceholder:
        "Welche Systeme lizenzieren Sie derzeit, was kosten sie ungefähr, und was funktioniert nicht?",
      successMessage:
        "Ihre Nachricht wurde gesendet. Wir melden uns in Kürze.",
      errorMessage:
        "Beim Senden ist etwas schiefgelaufen. Bitte versuchen Sie es erneut oder schreiben Sie uns direkt per E-Mail.",
      subject: "Neue Anfrage über die Nordkins-Website",
      emailLabel: "contact@nordkins.com",
    },
    footer: {
      statement:
        "Nordkins entwickelt, übergibt und betreibt Software für Organisationen, die ihre Mitglieder vertreten, informieren und versorgen.",
      focusLabel: "Schwerpunkt",
      focusValue:
        "Verbände, Gewerkschaften, Kammern und gemeinwohlorientierte Einrichtungen in Deutschland",
      ownershipLabel: "Grundsatz",
      ownershipValue:
        "Ihnen gehört der Code. Wir betreiben ihn. Betrieb kündbar, Software bleibt.",
    },
  },
};

export type Language = keyof typeof translations;
