---
title: "Soixante-dix-sept années d'El Niño, lues dans les données"
description: "922 saisons de trois mois qui se chevauchent de l'Oceanic Niño Index, de DJF 1950 à SON 2026 : chaque bascule de phase, les dix événements les plus forts, le profil de température équatorial, et comment la température mondiale suit le Pacifique avec environ deux mois de retard."
date: "2026-11-30"
tags: ["climate", "data-visualization", "enso", "projects"]
featured: true
interactive: "el-nino-history-in-data"
translationOf: "el-nino-history-in-data"
---

Demandez à une douzaine de personnes ce qu'est El Niño et vous obtiendrez une douzaine de réponses météorologiques : inondations ici, sécheresses là, un hiver doux ou une mauvaise saison de pêche. Ce sont toutes des effets en aval. La chose elle-même est petite et précise — une zone d'océan de quelques degrés de latitude de large au milieu du Pacifique équatorial, plus chaude ou plus froide que d'habitude.

Cette zone est mesurée en continu depuis 1950. Cet article réunit la série complète : 922 saisons de trois mois qui se chevauchent de l'Oceanic Niño Index (ONI), l'Oscillation australe que l'atmosphère enregistre en parallèle, la température mondiale, et le profil de température de surface le long de l'équateur. Tout ce qui suit est généré à partir de fichiers publics de la NOAA et de la NASA — aucune réanalyse, aucune sortie de modèle, seulement des observations.

<!-- interactive:el-nino-history-in-data -->

## Un seuil de 0,5 °C, appliqué à une petite zone d'océan

La définition est directe. Prenez la température de surface de la mer dans la région Niño 3.4 — 5°N à 5°S, 120°O à 170°O — calculez l'anomalie par rapport à la base 1991–2020, faites-en une moyenne glissante sur trois mois qui se chevauchent, et appelez cela El Niño quand le résultat reste à +0,5 °C ou au-dessus, La Niña quand il reste à −0,5 °C ou en dessous. Tout ce qui se trouve entre les deux est neutre.

Appliquée à la série complète, cette définition directe produit un tableau net. Des 922 saisons depuis DJF 1950, 236 sont El Niño, 238 sont La Niña, et 448 sont neutres. La quasi-symétrie n'est pas un accident : El Niño et La Niña sont deux états d'une même oscillation, pas deux phénomènes séparés. Chacun est survenu en 28 épisodes distincts, et aucun ne quitte la scène rapidement — la plus longue série El Niño a duré 20 saisons consécutives, la plus longue La Niña 24.

La saison en cours n'est pas une note de bas de page. SON 2026, la valeur la plus récente de la série, lit **+2,73 °C**. Cela fait de l'événement en cours le plus fort en soixante-dix-sept années de données, devant 2015–16.

## Les dix événements qui ont défini la série

Dix épisodes depuis 1950 ont culminé à +1,5 °C ou plus. Triés par pic d'ONI, l'événement de 2026 arrive premier à +2,73, 2015–16 deuxième à +2,59, puis 1997–98 à +2,37 et 1982–83 à +2,14. Cliquez sur l'un d'eux dans l'explorateur pour voir son étendue exacte sur la chronologie.

Les valeurs de pic sont comparables entre décennies ; leurs conséquences ne le sont pas. Le tableau de l'explorateur associe chaque pic à l'anomalie de température mondiale au même moment, et c'est là que la série raconte une seconde histoire. L'événement de 1972–73 culminait à +1,84 °C tandis que la planète se situait près de 0 °C par rapport à la base 1951–1980. 2015–16 culminait un peu plus haut à +2,59 — mais face à une anomalie mondiale de +1,17 °C, et +0,86 °C douze mois plus tard. L'événement de 2023–24 était encore plus faible à +1,99, pourtant le monde a franchi +1,35 °C à son pic et y est resté un an après qu'il s'est estompé.

La même oscillation océanique, sur une planète plus chaude à chaque fois. El Niño ne crée pas la tendance au réchauffement ; il empile quelques dixièmes de degré sur le socle sur lequel il arrive, et ce socle monte depuis le début de la série.

## L'océan mène, l'atmosphère répond

El Niño est souvent décrit comme un couplage océan–atmosphère. Les données permettent d'observer séparément les deux moitiés de cette phrase.

L'Oscillation australe mesure la bascule de pression entre Tahiti et Darwin — le côté atmosphérique du marché. Sa corrélation avec l'ONI sur la série complète est de **−0,73** : forte, négative, immédiate. Quand l'océan se réchauffe, la pression de surface se réorganise dans la même saison.

La température mondiale est plus lente. En corrélant la série GISTEMP dé-traitée contre l'ONI dé-traité à des décalages successifs, on obtient un pic d'environ 0,42 à un décalage de deux mois, s'estompant régulièrement vers zéro un an plus tard. Deux mois, c'est le temps de réponse moyen de la température de la planète entière à une petite zone du Pacifique — un chiffre qui mérite qu'on s'y attarde.

Aucune de ces corrélations ne prouve à elle seule la causalité. Mais le mécanisme ici est de la physique de manuel : l'eau chaude libère plus de chaleur vers l'atmosphère, la chaleur libérée se diffuse dans la circulation, et la température moyenne de la planète répond. La structure des décalages dans les données correspond à ce que le mécanisme prédit.

## Regardez l'anomalie voyager le long de l'équateur

Le profil équatorial de l'explorateur montre pourquoi l'indice Niño 3.4 fonctionne. Faites glisser le curseur des mois et l'anomalie de température de surface s'étire et se contracte le long de 160 degrés de longitude, de la côte indonésienne à l'Amérique du Sud.

Dans un mois neutre, le Pacifique équatorial est frais à l'est, chaud à l'ouest. Quand un El Niño se construit, ce gradient s'effondre depuis l'ouest : semaine après semaine, l'eau chaude glisse vers l'est jusqu'à ce que l'anomalie soit positive presque partout, et le Pacifique oriental — normalement l'océan ouvert le plus froid de la Terre — devient la partie la plus chaude des tropiques. La Niña fait l'inverse, aiguise le gradient. Le phénomène entier est un réarrangement à l'échelle du bassin, et c'est pourquoi un seul indice calculé depuis une seule boîte peut le décrire.

## Ce que la série peut dire et ne peut pas dire

Les données proviennent de quatre sources : l'ONI du NOAA Climate Prediction Center, l'Oscillation australe du même bureau, la température mondiale de NASA GISTEMP v4, et les champs équatoriaux d'ERSSTv5 de la NOAA. Tout a été récupéré en décembre 2026 ; la dernière saison de l'ONI est SON 2026 (juillet à septembre), et les champs équatoriaux vont jusqu'à octobre 2026.

Trois limites méritent de rester en vue. La période de base de l'ONI bouge elle-même — la base 1991–2020 contient déjà des décennies de réchauffement, donc l'indice mesure l'écart du Pacifique par rapport à une normale récente, pas par rapport à un état intact. ERSSTv5 avant l'ère satellitaire des années 1950 repose sur des observations de navires épars. Et l'événement en cours n'est pas terminé : son pic final, sa durée et ses conséquences sur la température mondiale ne font pas encore partie de la série.

L'explorateur ci-dessus est généré entièrement à partir du paquet de données traitées. Le script de génération, les URL des sources et les choix de traitement sont dans le dépôt.

## Sources

- [NOAA CPC — Oceanic Niño Index](https://www.cpc.ncep.noaa.gov/data/indices/oni.ascii.txt)
- [NOAA CPC — Southern Oscillation Index](https://www.cpc.ncep.noaa.gov/data/indices/soi)
- [NASA GISTEMP v4, température mondiale](https://data.giss.nasa.gov/gistemp/)
- [NOAA PSL — ERSSTv5](https://psl.noaa.gov/data/gridded/data.noaa.ersst.v5.html)
