import type { Dictionary } from "./en"

/**
 * German UI strings. satisfies Dictionary keeps locales structurally identical so a missing key is a type error.
 */
const dict = {
  "nav": {
    "blog": "Blog",
    "projects": "Projekte",
    "about": "Über mich",
    "ariaLabel": "Hauptnavigation",
    "skipToContent": "Zum Inhalt springen"
  },
  "home": {
    "kicker": "Hallo, ich bin",
    "heroNote": "Ich schreibe über Webentwicklung, Entwickler-Tooling und den Aufbau von Websites, die sowohl Google als auch KI-Assistenten gerne empfehlen.",
    "viewWork": "Meine Arbeiten ansehen",
    "readBlog": "Blog lesen",
    "featuredProjects": "Ausgewählte Projekte",
    "featuredProjectsNote": "Dinge, die ich entworfen, gebaut und veröffentlicht habe.",
    "allProjects": "Alle Projekte →",
    "latestWriting": "Neueste Beiträge",
    "latestWritingNote": "Notizen, Anleitungen und Erkenntnisse aus der Softwareentwicklung.",
    "lastUpdated": "Zuletzt aktualisiert am {date}",
    "allPosts": "Alle Beiträge →"
  },
  "blog": {
    "title": "Blog",
    "metaDescription": "Anleitungen, Notizen und Erkenntnisse zu Webentwicklung, Next.js, SEO, Entwickler-Tooling und side projects.",
    "countLine": "{count} {count|Artikel|Artikel} über die Entwicklung für das Web — Engineering-Notizen, praktische Anleitungen und gelegentlich eine eigene Meinung.",
    "tagCountLine": "{count} {count|Artikel|Artikel} mit „{tag}“ markiert.",
    "tagIntro": "Alle Beiträge zu diesem Thema, neueste zuerst. {count} {count|Artikel|Artikel} über {tag} — geschrieben auf Basis tatsächlich gebauter und veröffentlichter Projekte.",
    "tagSingleIntro": "Bisher deckt ein Beitrag {tag} ab. Mehr zu diesem Thema folgt.",
    "tagRelatedHeading": "Verwandte Themen",
    "tagMeta": "{count} Artikel über {tag} in diesem Blog: {titles}. Notizen und praktische Anleitungen aus tatsächlich gebauten Projekten.",
    "tagMetaSingle": "Ein Artikel über {tag} in diesem Blog: „{title}“. Eine praktische Anleitung aus einer echten Implementierung.",
    "allPosts": "← Alle Beiträge"
  },
  "post": {
    "home": "Startseite",
    "blog": "Blog",
    "breadcrumbAria": "Breadcrumb",
    "languageAria": "Artikelsprache",
    "updated": "aktualisiert",
    "minRead": "{count} Min. Lesezeit",
    "faqHeading": "Häufig gestellte Fragen",
    "older": "← Ältere",
    "newer": "Neuere →",
    "postNavAria": "Beitragsnavigation",
    "interactiveEarthquakeHeading": "Europas seismischer Puls, auf einer Wandtafel",
    "interactiveChargingHeading": "Interaktive Karte und Bericht",
    "interactiveHkEvHeading": "Hong Kongs öffentliche Lade-Infrastruktur-Karte",
    "interactiveElNinoHeading": "Der ENSO-Explorer",
    "interactiveElNinoExplainerHeading": "El Niño selbst sehen",
    "interactiveElNino2026Heading": "Das Rekordereignis, Grafik für Grafik",
  },
  "explorer": {
    "searchLabel": "Finde etwas Lesenswertes",
    "searchPlaceholder": "Artikel, Themen oder Tools suchen…",
    "sortAria": "Artikel sortieren",
    "sortNewest": "Neueste zuerst",
    "sortOldest": "Älteste zuerst",
    "sortShortest": "Schnelle Lektüre zuerst",
    "allTopics": "Alle Themen",
    "filterByTopicAria": "Nach Thema filtern",
    "filterByTagAria": "Nach {tag} filtern",
    "countLine": "{count} {count|Artikel|Artikel}{inTag}",
    "clearFilters": "Filter zurücksetzen",
    "noResultsTitle": "Keine Artikel gefunden",
    "noResultsHint": "Versuche ein anderes Stichwort oder wähle ein anderes Thema.",
    "showAll": "Alle Artikel anzeigen",
    "minRead": "{count} Min. Lesezeit",
    "resultArrow": "→"
  },
  "projects": {
    "title": "Projekte",
    "metaDescription": "Ausgewählte Projekte und Nebenbauten von {name} — Web-Apps, Entwickler-Tools und Open-Source-Experimente, mit Live-Demos und Quellcode.",
    "intro": "Eine Auswahl von Dingen, die ich gebaut habe — von kleinen Experimenten bis zu Tools, die ich täglich nutze. Jede Projektseite enthält die ganze Geschichte, den Tech-Stack und Links zum Ausprobieren.",
    "allProjects": "← Alle Projekte",
    "liveDemo": "Live-Demo ↗",
    "sourceCode": "Quellcode ↗",
    "techStackAria": "Tech-Stack",
    "cardReadMore": "Mehr lesen →",
    "cardLiveDemo": "Live-Demo",
    "cardSource": "Quelle"
  },
  "about": {
    "title": "Über mich",
    "metaDescription": "Wer {name} ist — ein Softwareentwickler, der für das Web baut. Hintergrund, Skills und wie man Kontakt aufnimmt.",
    "heading": "Über mich",
    "intro": [
      "Hi — ich bin {name}, ein Softwareingenieur, der es genießt, Ideen in fertige Produkte zu verwandeln. Den Großteil meiner Zeit stecke ich in Webentwicklung: schnelle statische Websites, sauberes TypeScript und Tooling, das Entwickler glücklicher macht.",
      "In den letzten Jahren habe ich an Frontend- und Full-Stack-Projekten aller Größen gearbeitet — von Marketing-Websites, die überall auf der Welt sofort laden müssen, über interne Dashboards bis hin zu kleinen Open-Source-Tools. Mir sind die langweiligen Grundlagen besonders wichtig: Performance, Barrierefreiheit und Auffindbarkeit in Suchmaschinen.",
      "Abseits der Tastatur lese ich gerne, trinke Kaffee und mache lange Spaziergänge, die verdächtig nach Bug-Fixing-Sessions aussehen."
    ],
    "stackHeading": "Womit ich arbeite",
    "stack": [
      [
        "Frontend",
        " — TypeScript, React, Next.js, Tailwind CSS"
      ],
      [
        "Backend & Tooling",
        " — Node.js, CI/CD, Pipelines für statische Websites"
      ],
      [
        "Web-Qualität",
        " — Core Web Vitals, SEO, strukturierte Daten, KI-Crawler-Freundlichkeit (GEO)"
      ]
    ],
    "siteHeading": "Diese Website",
    "siteBody": [
      "Diese Website ist ein vollständig statischer Build — kein Server, keine Datenbank, keine monatliche Rechnung. Sie offenlegt, wie sie funktioniert: Lies"
    ],
    "siteBodyLink": "Blogbeiträge dazu",
    "siteBodyAfter": " wenn du etwas Ähnliches bauen möchtest.",
    "contactHeading": "Kontakt",
    "contactBody": "Am besten erreichst du mich per E-Mail — ich lese alles und antworte normalerweise innerhalb von ein paar Tagen. Wenn du nur sehen willst, woran ich gerade arbeite, helfen dir die Links unten weiter.",
    "github": "GitHub",
    "twitter": "X / Twitter",
    "email": "Schreib mir"
  },
  "notFound": {
    "code": "404",
    "title": "Seite nicht gefunden",
    "body": "Die Seite, die du suchst, existiert nicht oder wurde verschoben. Kommt vor.",
    "backHome": "Zurück zur Startseite",
    "readBlog": "Zum Blog"
  },
  "readingTools": {
    "progressAria": "Lesefortschritt des Artikels",
    "comfort": "Mach es dir bequem",
    "largerText": "Größerer Text",
    "defaultText": "Standardtext",
    "copyLink": "Link kopieren",
    "linkCopied": "Link kopiert!",
    "copyFailed": "Kopieren fehlgeschlagen. Kopiere die URL aus deiner Adressleiste.",
    "backToTop": "Nach oben"
  },
  "toc": {
    "aria": "Inhaltsverzeichnis",
    "heading": "Auf dieser Seite"
  },
  "comments": {
    "aria": "Kommentare",
    "heading": "Kommentare"
  },
  "copyCode": {
    "copy": "Kopieren",
    "copied": "Kopiert!",
    "failed": "Fehler"
  },
  "footer": {
    "rights": "© {year} {name}. Alle Rechte vorbehalten.",
    "builtWith": "Gebaut mit Next.js · statisch exportiert · kostenlos gehostet",
    "socialAria": "Soziale Links",
    "privacy": "Datenschutzerklärung"
  },
  "privacy": {
    "effective": "Datum des Inkrafttretens",
    "backHome": "← Zurück zur Startseite"
  },
  "themeToggle": {
    "toLight": "Zum hellen Modus wechseln",
    "toDark": "Zum dunklen Modus wechseln"
  },
  "localeSwitcher": {
    "aria": "Sprache wechseln"
  },
  "tags": {
    "aria": "Tags"
  },
  "earthquake": {
    "loadingKicker": "Katalog wird geladen",
    "loadingTitle": "Zehn Jahre Erdbeben werden verweben…",
    "loadingNote": "99.423 EMSC-Ereignisse, vorab in eine Tag-für-Zone-Matrix aggregiert.",
    "errorTitle": "Die interaktiven Erdbebendaten konnten nicht geladen werden.",
    "errorHintBefore": "Versuche, die",
    "errorDataLink": "Datendateien direkt",
    "errorHintAfter": " oder laden Sie die Seite neu.",
    "kicker": "Interaktiv · 2016–2025",
    "heading": "Europas seismischer Puls auf einer Wand",
    "intro": "Eine Punktekarte verwandelt zehn Jahre Erdbeben in ein gleichförmiges Rauschen. Diese Wand bewahrt den Rhythmus: Jede Spalte ist ein Tag, jede Zeile eine Seismikzone, jede Markierung ein Ereignis. Spielen Sie das Jahrzehnt ab, zoomen Sie per Ziehen oder klicken Sie auf eine Zone.",
    "statEvents": "Ereignisse ab M2,5",
    "statEnergy": "geschätzte Energie",
    "statRatio": "2023 gegenüber den anderen neun Jahren",
    "statShare": "der Ereignisse in {zone}",
    "viewTabsAria": "Interaktive Ansicht",
    "tabWall": "Pulswand",
    "tabMap": "Heatmap",
    "mapTitle": "Seismische Dichte auf der Karte",
    "mapSubtitleByEnergy": "Jedes Ereignis in eine 0,25°-Zelle eingeordnet und nach freigesetzter Energie eingefärbt. Klicken Sie unten auf eine Zone, um sie aufleuchten zu lassen.",
    "mapSubtitleByCount": "Jedes Ereignis in eine 0,25°-Zelle eingeordnet und nach Ereignisanzahl eingefärbt. Klicken Sie unten auf eine Zone, um sie aufleuchten zu lassen.",
    "mapMeasureAria": "Kartenmessgröße",
    "measureEnergy": "Energie",
    "measureEvents": "Ereignisse",
    "mapTimelineAria": "Jahreszeitleiste",
    "mapTimelineModeAria": "Zeitleisten-Modus",
    "mapByYear": "Nach Jahr",
    "mapCumulative": "Kumuliert",
    "mapDecadeReset": "Gesamtes Jahrzehnt",
    "mapPlayNote": "Die Gewichte sind auf das Jahrzehnts-Maximum skaliert — sehen Sie zu, wie Anatolien 2023 aufflammt.",
    "mapNoteEnergy": "Niedrige Werte verschwinden im Hintergrund; der Rahmen ist die Küstenlinie von 38 europäischen und angrenzenden Gebieten. Die Energie folgt der Näherung log₁₀E = 4,8 + 1,5M.",
    "mapNoteCount": "Niedrige Werte verschwinden im Hintergrund; der Rahmen ist die Küstenlinie von 38 europäischen und angrenzenden Gebieten. Die Zählung umfasst Katalogereignisse ab M2,5.",
    "allZones": "Alle Zonen",
    "zoneChipTitle": "{zone}: {count} Ereignisse",
    "depthTitle": "Wo das Beben beginnt",
    "depthSubtitle": "Ereignisse nach Tiefe. Die rumänische Zeile hat eine zweite, tiefe Population bei etwa 90–160 km.",
    "depthHint": "Klicken, um diese Zone zu fokussieren",
    "depthNote": "Die Farbintensität ist logarithmisch. Klicken Sie auf eine Zeile, um die Pulswand auf diese Zone zu fokussieren.",
    "ledgerTitle2023": "Die Anomalie von 2023",
    "ledgerTitleDefault": "Ein Jahrzehnt Energie",
    "ledgerSubtitleEnergy": "{energy} in zehn Jahren freigesetzt. 2023 allein macht {energy2023} aus, etwa {ratio}× die anderen neun Jahre zusammen.",
    "ledgerSubtitleCount": "{count} Ereignisse in zehn Jahren. 2023 war das aktivste Jahr, aber der Abstand ist kleiner als der Energieabstand.",
    "exclude2023": "2023 aus der Skala ausschließen",
    "ledgerNoteExcluded": "Die Skala schließt nun 2023 aus ({value}). Klicken Sie auf einen Balken, um die Wand auf dieses Jahr zu zoomen.",
    "ledgerMeasureAria": "Bilanz-Messgröße",
    "ledgerBarsAria": "Erdbebengesamtwerte nach Jahr",
    "ledgerBarAria": "{year}: {count} Ereignisse, {energy}. Klicken, um die Wand auf dieses Jahr zu zoomen.",
    "ledgerNoteEnergy": "Energie ist die Gutenberg–Richter-Näherung log₁₀E = 4.8 + 1.5M, keine gemessene Strahlungsenergie.",
    "ledgerNoteCount": "Die Zählungen sind EMSC-Katalogereignisse ab M2.5. Klicke auf einen Balken, um die Wand auf dieses Jahr zu zoomen.",
    "wallAria": "Europa-Erdbeben-Pulswand. Nutze die Pfeiltasten links und rechts, um sich tageweise zu bewegen, mit Umschalttaste wochenweise, mit Alttaste monatsweise. Drücke Enter, um das Jahrzehnt abzuspielen.",
    "play": "Das Jahrzehnt abspielen",
    "pause": "Pause",
    "hoverEvents": "{count|event|events}",
    "readingSummary": "{count} {events} · größtes M{mag}",
    "selectedSummary": "{count} Ereignisse · größtes M{mag} · tiefstes {depth} km",
    "wallHint": "Ziehe nach links oder rechts, um zu zoomen; doppelklicke die Wand, um zurückzusetzen. {largest}",
    "wallLargest": "Das größte Ereignis ist M{mag} am {date}.",
    "sourceBefore": "Daten: ",
    "sourceAfter": ", Euro-Mediterraner Katalog, 2016–2025, M≥{minMag}, 34–72°N / 25°W–45°E. {events} Ereignisse nach dem Entfernen von {rejected} Datensätzen mit unbrauchbarer Magnitude oder Zeitstempel. Energie ist abgeleitet, nicht gemessen. Erstellt am {built}."
  },
  "charging": {
    "heading": "Entdecke Europas Ladeinfrastruktur",
    "description": "Karte und Bericht behalten ihre Filter beim Wechseln der Ansicht, sodass du weitersuchen kannst.",
    "group": "Ladeinfrastruktur-Ansichten",
    "fullscreen": "Vollbild",
    "open": "Separat öffnen ↗",
    "unavailable": "Vollbild ist nicht verfügbar. Nutze stattdessen „Separat öffnen“.",
    "note": "Stationen und Analysen verwenden feste Projekt-Snapshots. Online-Basiskarten benötigen eine Verbindung; die Karte kann auf eine Offline-Länderumriss zurückfallen. Die Beschriftung der höchsten Leistungsklasse ist korrigiert auf >50 kW.",
    "tablistAria": "Ladeinfrastruktur-Ansichten",
    "views": [
      {
        "id": "map",
        "label": "Interaktive Karte",
        "hint": "Filtere nach Land, Leistung und Betreiber. Klicke auf Cluster oder Stationen für Details; Übersichtszahlen und Diagramme aktualisieren sich mit deinen Filtern.",
        "title": "Europäische Ladestationen: interaktive Karte und Filter"
      },
      {
        "id": "report",
        "label": "Räumliche Analyse & Bericht",
        "hint": "Wechsle die Hexagon-Metriken, ziehe den Jahres-Slider für Deutschland oder öffne die detaillierte Galerie mit 23 Diagrammen im Bericht.",
        "title": "Europäisches Ladenetz: räumliche Analyse und interaktiver Bericht"
      }
    ]
  },
  "elNino": {
    loadingKicker: "Klimadaten werden geladen",
    loadingTitle: "Siebenundsiebzig Jahre pazifischer Jahreszeiten werden geordnet…",
    loadingNote: "NOAA ONI, SOI, GISTEMP und ERSSTv5, vorab in einem Datenbündel zusammengefasst.",
    errorTitle: "Die interaktiven ENSO-Daten konnten nicht geladen werden.",
    errorHint: "Prüfe die Verbindung und lade die Seite neu.",
    kicker: "Interaktiv · 1950–2026",
    heading: "Der langsame Herzschlag des Pazifiks",
    intro:
      "Der Oceanic Niño Index verfolgt die Meeresoberflächentemperatur in einer kleinen Zone des äquatorialen Pazifiks – und diese Zone schubst die globale Temperatur Monate später an. Erkunde über neunhundert überlappende Dreimonats-Saisons, die stärksten Ereignisse der Messreihe, das äquatoriale Temperaturprofil und wie eng die Atmosphäre dem Ozean folgt.",
    statLatest: "ONI, {season} – {phase}",
    statElNinoMonths: "El-Niño-Monate in {episodes} Episoden",
    statLaNinaMonths: "La-Niña-Monate in {episodes} Episoden",
    statSoi: "Korrelation zwischen SOI und ONI (Atmosphäre vs. Ozean)",
    phaseElNino: "El Niño",
    phaseLaNina: "La Niña",
    phaseNeutral: "neutral",
    legendElNino: "El Niño (ONI ≥ +0,5 °C)",
    legendLaNina: "La Niña (ONI ≤ −0,5 °C)",
    legendNeutral: "neutral",
    timelineTitle: "Über neunhundert überlappende Saisons",
    timelineSubtitle: "Jeder Balken ist eine Dreimonats-Saison um einen Mittelsmonat, 1950–2026. Hover zeigt den Wert; ein Klick auf ein Ereignis unten blendet es ein.",
    timelineAria: "Oceanic Niño Index 1950 bis 2026, ein Balken pro Saison",
    timelineNote: "Gestrichelte Linien markieren die ±0,5-°C-Schwellen des NOAA zwischen El Niño, neutral und La Niña.",
    timelineSelectedNote: "Das gewählte Ereignis ist hervorgehoben; alles außerhalb seiner El-Niño-Folge ist abgeblendet. Erneut klicken hebt die Auswahl auf.",
    eventsTitle: "Die stärksten Ereignisse der Messreihe",
    eventsSubtitle: "Episoden mit einem Peak von mindestens +1,5 °C. Globale Temperatur aus GISTEMP, trendbereinigt; die letzte Spalte ist zwölf Monate nach dem Peak.",
    eventsHeadEvent: "Ereignis",
    eventsHeadPeak: "ONI-Peak",
    eventsHeadTempAtPeak: "T beim Peak",
    eventsHeadTempAfter: "T +12 Mon.",
    eventsNote: "Temperaturanomalien beziehen sich auf die Basis 1951–1980. Beachte: derselbe ONI-Peak macht den Planeten mit jedem Jahrzehnt wärmer.",
    sstTitle: "Am Äquator, Monat für Monat",
    sstSubtitle: "Anomalie der Meeresoberflächentemperatur von 120°O bis 280°O innerhalb 5° vom Äquator (ERSSTv5, Basis 1991–2020). Zieh den Slider.",
    sstAria: "Anomalie der Meeresoberflächentemperatur am Äquator für den gewählten Monat",
    sstSliderAria: "Monat für das äquatoriale Profil wählen",
    sstNote: "El Niño ist eine umfassende Umordnung des ganzen Beckens, kein einzelner warmer Fleck: Warmwasser breitet sich über den gesamten äquatorialen Pazifik nach Osten aus.",
    lagTitle: "Die globale Temperatur folgt dem Ozean",
    lagSubtitle: "Pearson-Korrelation zwischen trendbereinigtem ONI und trendbereinigter globaler Temperatur bei Lags von 0–12 Monaten.",
    lagAria: "Korrelation zwischen ONI und globaler Temperatur nach Lag in Monaten",
    lagNote: "Der Zusammenhang gipfelt etwa zwei Monate nach dem ONI und verblasst im Folgejahr. Korrelation ist nicht Kausalität – aber der Mechanismus ist gut verstanden.",
    sourceBefore: "Daten: ",
    sourceBuilt: "Erstellt",
    sourceDefinition:
      "ONI ist der dreimonatige gleitende Mittelwert der SST-Anomalie in der Niño-3.4-Region (5°N–5°S, 120°W–170°W), Basis 1991–2020.",
  },
  "elNinoExplainer": {
    "profilesTitle": "Ein Ozean, zwei Gesichter",
    "profilesSubtitle": "Anomalie der Meeresoberflächentemperatur entlang des Äquators, von Indonesien bis Südamerika. Links: Juli 2025, der Pazifik war neutral. Rechts: Oktober 2026, mitten im Ereignis. Der dunkelrote Buckel rechts ist El Niño selbst – der östliche Pazifik, normalerweise das kälteste offene Ozeangebiet der Erde, liegt 3–4 °C über dem Normalwert.",
    "profilesNormalLabel": "Neutraler Pazifik",
    "profilesNinoLabel": "El Niño",
    "profilesNote": "Beide Kurven sind echte Messungen aus NOAA ERSSTv5, über fünf Monate geglättet. Im neutralen Zustand liegt die Warmwasserkammer im Westen; bei El Niño ist die Wärme nach Osten gewandert, bis an die Küste Südamerikas.",
    "axisLongitude": "Entlang des Äquators",
    "travelTitle": "Dem warmen Wasser bei der Reise zusehen",
    "travelSubtitle": "Ziehe den Regler, um jeden Monat seit Januar 1950 zu durchlaufen. Jeder Balken ist ein Längenschnitt des äquatorialen Pazifiks; rot ist wärmer als normal, blau kühler. Der warme Klecks, der über das gesamte Becken nach Osten wandert, ist der Motor jedes El Niño.",
    "travelAria": "Anomalie der Meeresoberflächentemperatur am Äquator für den ausgewählten Monat",
    "travelSliderAria": "Monat auswählen",
    "travelWarm": "wärmer als normal",
    "travelCool": "kühler als normal",
    "travelNote": "Probiere November 1997, Januar 1983 oder Oktober 2026, um die drei stärksten Ereignisse zu sehen. Bei starken El Niños wird der Osten tiefrot, während der Westen leicht blau wird – der Warmwasserkern ist wirklich umgezogen.",
    "scatterTitle": "Derselbe Ozean, wärmerer Planet",
    "scatterSubtitle": "Jeder Punkt ist ein starkes El-Niño-Ereignis: horizontal sein ONI-Höchstwert, vertikal die globale Temperaturanomalie im selben Moment (NASA GISTEMP). Punkt für Details berühren; die Punktgröße entspricht der Dauer des Ereignisses.",
    "scatterAria": "ONI-Höchstwert gegenüber globaler Temperaturanomalie für acht starke El-Niño-Ereignisse",
    "scatterXAxis": "ONI-Höchstwert (°C)",
    "scatterYAxis": "Globale Temperaturanomalie (°C)",
    "scatterNote": "Lies die Verschiebung von links nach rechts: Ereignisse von nahezu gleicher Stärke treffen heute auf einen Planeten, der 1 °C wärmer ist als in den 1970ern. El Niño ist nicht stärker geworden – das Fundament darunter ist gestiegen.",
    "sourceNote": "Daten: NOAA-CPC-Ozeanischer-Niño-Index und Southern Oscillation Index, NOAA ERSSTv5-Meeresoberflächentemperaturen, NASA GISTEMP v4 globale Temperaturanomalien. Alle Werte sind direkte Beobachtungen; Verarbeitungshinweise liegen im Repository.",
  },
  "elNino2026": {
    "recordStrongest": "ONI, SON 2026 — die stärkste Messung in 77 Jahren",
    "recordFastest": "steilster 6-Monats-Anstieg eines starken Ereignisses",
    "recordTemp": "globale Temperaturanomalie, August 2026 — der damals heißeste je gemessene Monat",
    "recordTempSub": " Aug",
    "trajectoryTitle": "Drei Giganten, ein Verlaufsdiagramm",
    "trajectorySubtitle": "Das Ereignis 2026 (rot) neben den drei stärksten El Niños zuvor, jeweils am ersten Monat über +0,5 °C ausgerichtet (Monat 0). Für exakte Werte die roten Punkte berühren.",
    "trajectoryAria": "ONI-Verläufe der Ereignisse 2026, 2015-16, 1997-98 und 1982-83, nach Beginn ausgerichtet",
    "trajectoryMonthLabel": "Monat {n}",
    "trajectoryLatest": "aktuell",
    "trajectoryNote": "Die rote Kurve endet im Oktober 2026 — der letzten veröffentlichten Beobachtung; der gestrichelte Stummel markiert, dass das Ereignis noch läuft. Frühere Ereignisse gipfelten im Winter; 2026 erreichte den Rekordbereich zwei Monate vor diesem Kalender.",
    "riseTitle": "Die steilsten Anstiege",
    "riseSubtitle": "Größter Sechs-Monats-Anstieg des ONI im Zeitfenster jedes starken Ereignisses. 2026 stieg mehr als einen halben Grad schneller als der bisherige Rekord von 1997.",
    "riseNote": "Ein schneller Anstieg bedeutet, dass die Ozean-Atmosphäre-Kopplung ungewöhnlich früh einrastete — genau dies geschah zwischen Februar und August 2026.",
    "sourceNote": "Daten: NOAA-CPC-Ozeanischer-Niño-Index (bis SON 2026) und NASA GISTEMP v4 (bis September 2026). Das Ereignis läuft noch; jeder „Rekord“ hier ist ein Rekord bislang, spätere Monate können ihn erweitern. Abgerufen Dezember 2026.",
  },
} satisfies Dictionary

export default dict
