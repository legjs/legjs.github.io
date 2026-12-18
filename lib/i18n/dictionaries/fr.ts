import type { Dictionary } from "./en"

/**
 * French UI strings. satisfies Dictionary keeps locales structurally identical so a missing key is a type error.
 */
const dict = {
  "nav": {
    "blog": "Blog",
    "projects": "Projets",
    "about": "À propos",
    "ariaLabel": "Navigation principale",
    "skipToContent": "Aller au contenu"
  },
  "home": {
    "kicker": "Bonjour, je m'appelle",
    "heroNote": "J'écris sur le développement web, les outils pour développeurs et la création de sites que Google comme les assistants IA aiment recommander.",
    "viewWork": "Voir mes travaux",
    "readBlog": "Lire le blog",
    "featuredProjects": "Projets en vedette",
    "featuredProjectsNote": "Des choses que j'ai conçues, développées et livrées.",
    "allProjects": "Tous les projets →",
    "latestWriting": "Derniers articles",
    "latestWritingNote": "Notes, guides et leçons tirés de la construction de logiciels.",
    "lastUpdated": "Dernière mise à jour {date}",
    "allPosts": "Tous les articles →"
  },
  "blog": {
    "title": "Blog",
    "metaDescription": "Guides, notes et leçons sur le développement web, Next.js, le SEO, les outils pour développeurs et la réalisation de projets personnels.",
    "countLine": "{count} {count|article|articles} sur la construction pour le web — notes techniques, guides pratiques et quelques opinions de temps en temps.",
    "tagCountLine": "{count} {count|article|articles} étiquetés « {tag} ».",
    "tagIntro": "Tous les articles classés sous ce sujet, du plus récent au plus ancien. {count} {count|article|articles} sur {tag} — écrits à partir de choses réellement construites et livrées.",
    "tagSingleIntro": "Un seul article traite de {tag} pour l'instant. D'autres sur ce sujet arrivent bientôt.",
    "tagRelatedHeading": "Sujets liés",
    "tagMeta": "{count} articles sur {tag} sur ce blog : {titles}. Notes et guides pratiques tirés de choses réellement construites.",
    "tagMetaSingle": "Un article sur {tag} sur ce blog : « {title} ». Un guide pratique basé sur une véritable implémentation.",
    "allPosts": "← Tous les articles"
  },
  "post": {
    "home": "Accueil",
    "blog": "Blog",
    "breadcrumbAria": "Fil d'Ariane",
    "languageAria": "Langue de l'article",
    "updated": "mis à jour",
    "minRead": "{count} min de lecture",
    "faqHeading": "Questions fréquentes",
    "older": "← Plus anciens",
    "newer": "Plus récents →",
    "postNavAria": "Navigation entre les articles",
    "interactiveEarthquakeHeading": "Le pouls sismique de l'Europe, sur un seul mur",
    "interactiveChargingHeading": "Carte interactive et rapport",
    "interactiveHkEvHeading": "La carte des bornes de recharge publiques de Hong Kong",
    "interactiveElNinoHeading": "L'explorateur ENSO",
    "interactiveElNinoExplainerHeading": "Voir El Niño par vous-même",
    "interactiveElNino2026Heading": "L'événement record, graphique par graphique",
  },
  "explorer": {
    "searchLabel": "Trouvez quelque chose à lire",
    "searchPlaceholder": "Rechercher des articles, des sujets ou des outils…",
    "sortAria": "Trier les articles",
    "sortNewest": "Plus récents d'abord",
    "sortOldest": "Plus anciens d'abord",
    "sortShortest": "Lectures rapides d'abord",
    "allTopics": "Tous les sujets",
    "filterByTopicAria": "Filtrer par sujet",
    "filterByTagAria": "Filtrer par {tag}",
    "countLine": "{count} {count|article|articles}{inTag}",
    "clearFilters": "Effacer les filtres",
    "noResultsTitle": "Aucun article trouvé",
    "noResultsHint": "Essayez un autre mot-clé ou choisissez un autre sujet.",
    "showAll": "Afficher tous les articles",
    "minRead": "{count} min de lecture",
    "resultArrow": "→"
  },
  "projects": {
    "title": "Projets",
    "metaDescription": "Une sélection de projets et de réalisations perso de {name} — applications web, outils de développement et expériences open-source, avec démos en ligne et code source.",
    "intro": "Une sélection de choses que j'ai construites — des petites expériences aux outils que j'utilise au quotidien. Chaque page de projet contient l'histoire complète, la stack technique et des liens pour l'essayer vous-même.",
    "allProjects": "← Tous les projets",
    "liveDemo": "Démo en ligne ↗",
    "sourceCode": "Code source ↗",
    "techStackAria": "Stack technique",
    "cardReadMore": "En savoir plus →",
    "cardLiveDemo": "Démo en ligne",
    "cardSource": "Source"
  },
  "about": {
    "title": "À propos",
    "metaDescription": "Qui est {name} — un ingénieur logiciel qui construit pour le web. Parcours, compétences et comment me contacter.",
    "heading": "À propos de moi",
    "intro": [
      "Bonjour — je suis {name}, ingénieur logiciel passionné par la transformation d'idées en produits livrés. La majeure partie de mon temps se consacre au développement web : sites statiques rapides, TypeScript propre et outillage qui rend les développeurs plus heureux.",
      "Au cours des dernières années, j'ai travaillé sur des projets frontend et full-stack de toutes tailles — des sites marketing devant se charger instantanément partout dans le monde, aux tableaux de bord internes, en passant par de petits outils open source. Je tiens beaucoup aux fondamentaux, moins glamoureux : la performance, l'accessibilité et le référencement sur les moteurs de recherche.",
      "Loin du clavier, j'aime la lecture, le café et les longues promenades qui ressemblent suspectement à des sessions de débogage."
    ],
    "stackHeading": "Avec quoi je travaille",
    "stack": [
      [
        "Frontend",
        " — TypeScript, React, Next.js, Tailwind CSS"
      ],
      [
        "Backend & outillage",
        " — Node.js, CI/CD, pipelines de sites statiques"
      ],
      [
        "Qualité web",
        " — Core Web Vitals, SEO, données structurées, convivialité pour les crawlers IA (GEO)"
      ]
    ],
    "siteHeading": "Ce site",
    "siteBody": [
      "Ce site web est une génération entièrement statique — pas de serveur, pas de base de données, pas de facture mensuelle. Il est transparent sur son fonctionnement : lisez"
    ],
    "siteBodyLink": "les articles de blog à ce sujet",
    "siteBodyAfter": " si vous voulez construire quelque chose de similaire.",
    "contactHeading": "Me contacter",
    "contactBody": "La meilleure façon de me joindre est l'email — je lis tout et réponds généralement sous quelques jours. Si vous voulez simplement voir ce que je fais, les liens ci-dessous sont là pour ça.",
    "github": "GitHub",
    "twitter": "X / Twitter",
    "email": "M'envoyer un email"
  },
  "notFound": {
    "code": "404",
    "title": "Page introuvable",
    "body": "La page que vous cherchez n'existe pas ou a été déplacée. Ça arrive.",
    "backHome": "Retour à l'accueil",
    "readBlog": "Lire le blog"
  },
  "readingTools": {
    "progressAria": "Progression de la lecture de l'article",
    "comfort": "Installez-vous confortablement",
    "largerText": "Texte plus grand",
    "defaultText": "Texte par défaut",
    "copyLink": "Copier le lien",
    "linkCopied": "Lien copié !",
    "copyFailed": "Impossible de copier. Copiez l'URL depuis votre barre d'adresse.",
    "backToTop": "Retour en haut"
  },
  "toc": {
    "aria": "Table des matières",
    "heading": "Sur cette page"
  },
  "comments": {
    "aria": "Commentaires",
    "heading": "Commentaires"
  },
  "copyCode": {
    "copy": "Copier",
    "copied": "Copié !",
    "failed": "Échec"
  },
  "footer": {
    "rights": "© {year} {name}. Tous droits réservés.",
    "builtWith": "Construit avec Next.js · exporté statiquement · hébergé gratuitement",
    "socialAria": "Liens sociaux",
    "privacy": "Politique de confidentialité"
  },
  "privacy": {
    "effective": "Date d'entrée en vigueur",
    "backHome": "← Retour à l'accueil"
  },
  "themeToggle": {
    "toLight": "Passer en mode clair",
    "toDark": "Passer en mode sombre"
  },
  "localeSwitcher": {
    "aria": "Changer de langue"
  },
  "tags": {
    "aria": "Étiquettes"
  },
  "earthquake": {
    "loadingKicker": "Chargement du catalogue",
    "loadingTitle": "Tissage de dix années de séismes…",
    "loadingNote": "99 423 événements EMSC, pré-agrégés en une matrice par jour et par zone.",
    "errorTitle": "Les données sismiques interactives n'ont pas pu être chargées.",
    "errorHintBefore": "Essayez les",
    "errorDataLink": "fichiers de données directement",
    "errorHintAfter": ", ou rechargez la page.",
    "kicker": "Interactif · 2016–2025",
    "heading": "Le pouls sismique de l’Europe, en un seul mur",
    "intro": "Une carte de points transforme dix ans de séismes en bruit uniforme. Ce mur conserve le rythme : chaque colonne est un jour, chaque ligne une zone sismique, et chaque marque un événement. Jouez la décennie, faites glisser pour zoomer, ou cliquez sur une zone.",
    "statEvents": "événements M2,5+",
    "statEnergy": "énergie estimée",
    "statRatio": "2023 face aux neuf autres années",
    "statShare": "des événements dans {zone}",
    "viewTabsAria": "Vue interactive",
    "tabWall": "Mur du pouls",
    "tabMap": "Carte de chaleur",
    "mapTitle": "Densité sismique, sur la carte",
    "mapSubtitleByEnergy": "Chaque événement est regroupé dans une cellule de 0,25° et coloré selon l’énergie libérée. Cliquez sur une zone ci-dessous pour l’illuminer.",
    "mapSubtitleByCount": "Chaque événement est regroupé dans une cellule de 0,25° et coloré selon le nombre d’événements. Cliquez sur une zone ci-dessous pour l’illuminer.",
    "mapMeasureAria": "Mesure de la carte",
    "measureEnergy": "Énergie",
    "measureEvents": "Événements",
    "mapTimelineAria": "Chronologie annuelle",
    "mapTimelineModeAria": "Mode chronologie",
    "mapByYear": "Par année",
    "mapCumulative": "Cumulatif",
    "mapDecadeReset": "Décennie entière",
    "mapPlayNote": "Les poids sont calibrés sur le maximum de la décennie — regardez l’Anatolie s’embraser en 2023.",
    "mapNoteEnergy": "Les valeurs faibles se fondent dans l’arrière-plan ; le cadre est le littoral de 38 territoires européens et voisins. L’énergie suit l’approximation log₁₀E = 4,8 + 1,5M.",
    "mapNoteCount": "Les valeurs faibles se fondent dans l’arrière-plan ; le cadre est le littoral de 38 territoires européens et voisins. Les effectifs sont les événements du catalogue de magnitude 2,5 ou plus.",
    "allZones": "Toutes les zones",
    "zoneChipTitle": "{zone} : {count} événements",
    "depthTitle": "Là où la secousse commence",
    "depthSubtitle": "Événements par profondeur. La ligne roumaine présente une seconde population, profonde, autour de 90–160 km.",
    "depthHint": "Cliquez pour cibler cette zone",
    "depthNote": "L’intensité de la couleur est logarithmique. Cliquez sur une ligne pour concentrer le mur du pouls sur cette zone.",
    "ledgerTitle2023": "L’anomalie de 2023",
    "ledgerTitleDefault": "Une décennie d’énergie",
    "ledgerSubtitleEnergy": "{energy} libérées en dix ans. 2023 représente à elle seule {energy2023}, soit environ {ratio}× les neuf autres années réunies.",
    "ledgerSubtitleCount": "{count} événements en dix ans. 2023 a été l’année la plus chargée, mais l’écart est moindre que celui de l’énergie.",
    "exclude2023": "Exclure 2023 de l’échelle",
    "ledgerNoteExcluded": "L’échelle exclut désormais 2023 ({value}). Cliquez sur une barre pour zoomer le mur sur cette année.",
    "ledgerMeasureAria": "Mesure du bilan",
    "ledgerBarsAria": "Totaux de séismes par année",
    "ledgerBarAria": "{year} : {count} événements, {energy}. Cliquez pour zoomer le mur sur cette année.",
    "ledgerNoteEnergy": "L'énergie est l'approximation de Gutenberg–Richter log₁₀E = 4.8 + 1.5M, et non une énergie rayonnée mesurée.",
    "ledgerNoteCount": "Les comptages sont les événements du catalogue EMSC de magnitude 2.5 ou plus. Cliquez sur une barre pour zoomer le mur sur cette année.",
    "wallAria": "Mur pulsé des séismes en Europe. Utilisez les flèches gauche et droite pour avancer d'un jour, maj pour une semaine, alt pour un mois. Appuyez sur Entrée pour lire la décennie.",
    "play": "Lire la décennie",
    "pause": "Pause",
    "hoverEvents": "{count|event|events}",
    "readingSummary": "{count} {events} · plus grand M{mag}",
    "selectedSummary": "{count} événements · plus grand M{mag} · plus profond {depth} km",
    "wallHint": "Faites glisser à gauche ou à droite pour zoomer ; double-cliquez sur le mur pour réinitialiser. {largest}",
    "wallLargest": "L'événement le plus important est M{mag} le {date}.",
    "sourceBefore": "Données : ",
    "sourceAfter": ", catalogue Euro-Méditerranée, 2016–2025, M≥{minMag}, 34–72°N / 25°O–45°E. {events} événements après suppression de {rejected} enregistrements avec une magnitude ou un horodatage inutilisable. L'énergie est dérivée, pas mesurée. Généré le {built}."
  },
  "charging": {
    "heading": "Explorer le réseau de recharge en Europe",
    "description": "La carte et le rapport conservent leurs filtres lorsque vous changez de vue, pour continuer votre exploration.",
    "group": "Vues du réseau de recharge",
    "fullscreen": "Plein écran",
    "open": "Ouvrir séparément ↗",
    "unavailable": "Le plein écran n'est pas disponible. Utilisez plutôt « Ouvrir séparément ».",
    "note": "Les stations et les analyses utilisent des instantanés fixes du projet. Les cartes de fond en ligne nécessitent une connexion ; la carte peut revenir à un contour de pays hors ligne. L'étiquette de la classe de puissance la plus élevée est corrigée en >50 kW.",
    "tablistAria": "Vues du réseau de recharge",
    "views": [
      {
        "id": "map",
        "label": "Carte interactive",
        "hint": "Filtrez par pays, puissance et opérateur. Cliquez sur les clusters ou les stations pour plus de détails ; les chiffres récapitulatifs et les graphiques se mettent à jour selon vos filtres.",
        "title": "Bornes de recharge européennes : carte interactive et filtres"
      },
      {
        "id": "report",
        "label": "Analyse spatiale & rapport",
        "hint": "Changez les métriques des hexagones, faites glisser le curseur des années pour l'Allemagne, ou explorez la galerie détaillée de preuves du rapport avec 23 graphiques.",
        "title": "Réseau de recharge européen : analyse spatiale et rapport interactif"
      }
    ]
  },
  "elNino": {
    loadingKicker: "Chargement des données climatiques",
    loadingTitle: "Alignement de soixante-dix-sept années de saisons pacifiques…",
    loadingNote: "NOAA ONI, SOI, GISTEMP et ERSSTv5, pré-agrégés en un seul paquet de données.",
    errorTitle: "Les données ENSO interactives n'ont pas pu être chargées.",
    errorHint: "Vérifie ta connexion et recharge la page.",
    kicker: "Interactif · 1950–2026",
    heading: "Le rythme lent du Pacifique",
    intro:
      "L'Oceanic Niño Index suit la température de surface de la mer dans une petite zone du Pacifique équatorial — et cette zone pousse la température mondiale quelques mois plus tard. Explore plus de neuf cents saisons de trois mois qui se chevauchent, les événements les plus forts jamais enregistrés, le profil de température équatorial, et la proximité avec laquelle l'atmosphère suit l'océan.",
    statLatest: "ONI, {season} — {phase}",
    statElNinoMonths: "mois El Niño sur {episodes} épisodes",
    statLaNinaMonths: "mois La Niña sur {episodes} épisodes",
    statSoi: "corrélation entre l'OSI et l'ONI (atmosphère vs océan)",
    phaseElNino: "El Niño",
    phaseLaNina: "La Niña",
    phaseNeutral: "neutre",
    legendElNino: "El Niño (ONI ≥ +0,5 °C)",
    legendLaNina: "La Niña (ONI ≤ −0,5 °C)",
    legendNeutral: "neutre",
    timelineTitle: "Plus de neuf cents saisons qui se chevauchent",
    timelineSubtitle: "Chaque barre est une saison de trois mois centrée sur un mois, 1950–2026. Survole pour la valeur ; clique sur un événement ci-dessous pour l'isoler.",
    timelineAria: "Oceanic Niño Index de 1950 à 2026, une barre par saison",
    timelineNote: "Les lignes pointillées marquent les seuils de ±0,5 °C du NOAA qui séparent El Niño, neutre et La Niña.",
    timelineSelectedNote: "L'événement choisi est mis en évidence ; tout ce qui est hors de sa série de saisons El Niño est estompé. Reclique pour annuler.",
    eventsTitle: "Les événements les plus forts jamais enregistrés",
    eventsSubtitle: "Épisodes atteignant au moins +1,5 °C à leur pic. La température mondiale vient de GISTEMP, dé-traitée ; la dernière colonne est douze mois après le pic.",
    eventsHeadEvent: "Événement",
    eventsHeadPeak: "Pic ONI",
    eventsHeadTempAtPeak: "T au pic",
    eventsHeadTempAfter: "T +12 mois",
    eventsNote: "Les anomalies de température sont relatives à la période 1951–1980. Remarque comment un même pic ONI réchauffe davantage la planète au fil des décennies.",
    sstTitle: "Le long de l'équateur, mois par mois",
    sstSubtitle: "Anomalie de température de surface de la mer de 120°E à 280°E dans 5° de part et d'autre de l'équateur (ERSSTv5, base 1991–2020). Fais glisser le curseur.",
    sstAria: "Anomalie de température de surface le long de l'équateur pour le mois choisi",
    sstSliderAria: "Choisir le mois du profil équatorial",
    sstNote: "El Niño est un réarrangement à l'échelle du bassin, pas une simple tache chaude : l'eau chaude s'étend vers l'est sur tout le Pacifique équatorial.",
    lagTitle: "La température mondiale suit l'océan",
    lagSubtitle: "Corrélation de Pearson entre l'ONI dé-traité et la température mondiale dé-traitée, pour des décalages de 0 à 12 mois.",
    lagAria: "Corrélation entre l'ONI et la température mondiale selon le décalage en mois",
    lagNote: "Le lien culmine environ deux mois après l'ONI et s'estompe sur l'année qui suit. Corrélation n'est pas causalité — mais le mécanisme est bien compris.",
    sourceBefore: "Données : ",
    sourceBuilt: "Construit le",
    sourceDefinition:
      "L'ONI est la moyenne mobile sur trois mois de l'anomalie de température de surface dans la région Niño 3.4 (5°N–5°S, 120°O–170°O), base 1991–2020.",
  },
  "elNinoExplainer": {
    "profilesTitle": "Un océan, deux tempéraments",
    "profilesSubtitle": "Anomalie de température de surface le long de l'équateur, de l'Indonésie à l'Amérique du Sud. À gauche : juillet 2025, le Pacifique était neutre. À droite : octobre 2026, en plein événement. Le renflement rouge foncé à droite, c'est El Niño lui-même – le Pacifique est, normalement la zone océanique ouverte la plus froide du globe, se retrouve 3 à 4 °C au-dessus de la normale.",
    "profilesNormalLabel": "Pacifique neutre",
    "profilesNinoLabel": "El Niño",
    "profilesNote": "Les deux courbes proviennent d'observations réelles de NOAA ERSSTv5, lissées sur cinq mois. En situation neutre, la piscine d'eau chaude est à l'ouest ; pendant El Niño, elle a migré vers l'est, jusqu'à la côte sud-américaine.",
    "axisLongitude": "Le long de l'équateur",
    "travelTitle": "Regarder l'eau chaude voyager",
    "travelSubtitle": "Faites glisser le curseur pour parcourir chaque mois depuis janvier 1950. Chaque barre est une tranche de longitude du Pacifique équatorial ; rouge signifie plus chaud que la normale, bleu plus froid. La tache chaude qui glisse vers l'est à travers tout le bassin est le moteur de chaque El Niño.",
    "travelAria": "Anomalie de température de surface équatoriale pour le mois sélectionné",
    "travelSliderAria": "Choisir le mois",
    "travelWarm": "plus chaud que la normale",
    "travelCool": "plus froid que la normale",
    "travelNote": "Essayez novembre 1997, janvier 1983 ou octobre 2026 pour voir les trois événements les plus forts. Lors des grands El Niños, l'est vire au rouge profond tandis que l'ouest devient légèrement bleu – la piscine chaude a réellement déménagé.",
    "scatterTitle": "Même océan, planète plus chaude",
    "scatterSubtitle": "Chaque point est un fort événement El Niño : en abscisse son pic d'ONI, en ordonnée l'anomalie de température mondiale au même moment (NASA GISTEMP). Survolez ou touchez un point pour les détails ; la taille du point reflète la durée de l'événement.",
    "scatterAria": "Pic d'ONI comparé à l'anomalie de température mondiale pour huit forts événements El Niño",
    "scatterXAxis": "Pic d'ONI (°C)",
    "scatterYAxis": "Anomalie de température mondiale (°C)",
    "scatterNote": "Lisez la dérive de gauche à droite : des événements de force presque identique tombent aujourd'hui sur une planète 1 °C plus chaude que dans les années 1970. El Niño n'est pas devenu plus fort – c'est le socle sous lui qui s'est élevé.",
    "sourceNote": "Données : indice océanique Niño et indice d'oscillation australe de la NOAA CPC, températures de surface NOAA ERSSTv5, anomalies de température mondiale NASA GISTEMP v4. Toutes les valeurs sont des observations directes ; les notes de traitement sont dans le dépôt.",
  },
  "elNino2026": {
    "recordStrongest": "ONI, SON 2026 — la mesure la plus forte en 77 ans",
    "recordFastest": "plus raide montée sur 6 mois vers un événement fort",
    "recordTemp": "anomalie de température mondiale, août 2026 — le mois le plus chaud jamais mesuré à l'époque",
    "recordTempSub": " août",
    "trajectoryTitle": "Trois géants, une courbe",
    "trajectorySubtitle": "L'événement 2026 (rouge) aux côtés des trois El Niños précédents les plus forts, chacun aligné sur son premier mois au-dessus de +0,5 °C (mois 0). Survolez les points rouges pour les valeurs exactes.",
    "trajectoryAria": "Trajectoires de l'ONI des événements 2026, 2015-16, 1997-98 et 1982-83, alignées par début",
    "trajectoryMonthLabel": "mois {n}",
    "trajectoryLatest": "dernier",
    "trajectoryNote": "La courbe rouge s'arrête en octobre 2026 — dernière observation publiée ; le talon pointillé marque un événement encore en cours. Les événements précédents culminaient en hiver ; 2026 a atteint le territoire record deux mois avant ce calendrier.",
    "riseTitle": "Les montées les plus raides",
    "riseSubtitle": "Plus forte hausse de l'ONI sur six mois dans la fenêtre de chaque événement fort. 2026 a grimpé plus d'un demi-degré plus vite que l'ancien record de 1997.",
    "riseNote": "Une montée rapide signifie que le couplage océan-atmosphère s'est verrouillé inhabituellement tôt — exactement ce que l'événement 2026 a fait entre février et août.",
    "sourceNote": "Données : indice océanique Niño de la NOAA CPC (jusqu'à SON 2026) et NASA GISTEMP v4 (jusqu'à septembre 2026). L'événement est en cours ; chaque « record » ici l'est pour l'instant, les mois suivants peuvent l'étendre. Récupéré en décembre 2026.",
  },
} satisfies Dictionary

export default dict
