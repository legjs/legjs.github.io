---
title: "2026's heat and cold, compared: which season actually broke records"
description: "Across 961 long-record weather stations in 99 countries, 5.3% of them set an all-time summer high in 2026 while just 0.8% set an all-time winter low. Summer broke its record more than six times as often — and mostly in the tropics and subtropics."
date: "2026-12-18"
updated: "2026-12-18"
tags: ["climate", "enso", "data-visualization"]
featured: false
interactive: "el-nino-2026-summer-heat-winter-cold-extremes"
faq:
  - q: "Was 2026's summer hotter or its winter colder than the record?"
    a: "Hotter summer, by a wide margin. Of 961 long-record stations, 5.3% set an all-time June–August high in 2026, versus 0.8% setting an all-time November–December low. Summer records outnumbered winter records 51 to 8."
  - q: "Which country broke the most heat records in summer 2026?"
    a: "Mexico (12 stations), followed by the United Kingdom, France, Japan and Australia. The records lean toward the tropics and subtropics, where mean latitude was 36.6° versus 43.7° for all stations."
  - q: "Why compare summer and winter instead of just one season?"
    a: "El Niño's fingerprint is asymmetric: the extra ocean heat raises summer extremes more than it lowers winter ones, and the regional pattern differs. Putting the two seasons side by side is the cleanest way to show that asymmetry in station data."
  - q: "Are these the world's final 2026 numbers?"
    a: "No. Winter here is 1 November to 13 December 2026, the latest daily observation available when the data was retrieved. The rest of December, and any late-December cold snap, is not yet counted."
---

**TL;DR:** Using 961 weather stations in 99 countries that each have at least 25 seasons of daily records, 2026 broke an all-time summer heat record at **5.3%** of them and an all-time winter cold record at just **0.8%**. Summer highs outnumber winter lows 51 to 8. And the heat records sit further south than the stations themselves — a mean of 36.6° versus 43.7° for the whole network — the signature of a tropical-Pacific El Niño stacked on a warming background, not a cold-season story.

## The question, and why it is hard

Every strong El Niño raises the same question: does the extra heat of the Pacific show up in the coldest days of winter, or the hottest days of summer? The answer is not obvious. Warm oceans add moisture and storm energy, which can cut either way. The cleanest test is to look at the extremes directly: for each station, find its hottest summer day and its coldest winter day in 2026, and ask whether either beat that station's own record.

The hard part is data. Station records are messy: they start at different years, have gaps, and a station that began in 2005 cannot beat a record that began in 1950. This analysis uses only stations whose record reaches back to at least 1991 and that have at least 25 seasons of history, then compares 2026 against each station's own past — never across stations, never against a global average that would hide the local story.

<!-- interactive:el-nino-2026-summer-heat-winter-cold-extremes -->

## What the charts show

The top panel is the headline: 51 of 961 stations set a summer record high, 8 set a winter record low. The ratio is about six to one, and the red bars in the comparison chart make it visible at a glance.

The latitude panel is the more interesting one. Summer records lean south of the station average: the mean latitude of a record-setting station is 36.6°, versus 43.7° for all stations, and the 30–70°N band carries 32 of the 51 records despite holding 727 of the 961 stations. Winter records are spread more evenly, with no strong latitude pattern.

The map shows the same thing geographically. Every station is a grey dot; the 51 that set a summer record are large red dots, and they lean toward the warmer latitudes, with a few notable outliers that are worth a closer look in the data.

## Why summer beat winter this time

El Niño shifts the odds toward hot, not toward cold. The warm pool of the tropical Pacific adds heat and moisture to the atmosphere for a year or more; that energy can raise the ceiling on summer extremes much more than it can lower the floor on winter ones. A cold record needs a sustained, deep cold-air outbreak, and those are driven more by high-latitude circulation patterns than by the tropics. The asymmetry in this dataset — summer records more than six times as common as winter records — is exactly what that mechanism predicts.

It is also worth saying what this is not. These are station records, not a gridded global field; the network is denser in some regions than others, and a station that set a record is a station that set a record, not a claim that the whole region did. The map's gaps are gaps in the observing network, not gaps in the weather.

## The limits, stated plainly

The winter window here ends on 13 December 2026, the latest daily observation available at the time the data was retrieved. A late-December cold snap is not yet counted, and could still change the winter number. The summer window is complete.

The station set is deliberately restricted: long records only, physically implausible values removed, and US cooperative stations excluded so that the very dense US network does not dominate a country-by-country count. That makes the comparison fair across countries, but it also means the absolute counts are smaller than a full global dataset would give.

And the comparison is about extremes, not averages. A season can have more record-hot days and still be close to normal on average; the two questions are different, and both are worth asking. The full record, the event trajectory, and the plain-language explanation of the mechanism are in [the data piece](/blog/el-nino-history-in-data/), [the record-event piece](/blog/el-nino-2026-the-strongest-on-record/), and [the explainer](/blog/el-nino-explained/).

## Sources

- [NOAA GHCN-Daily — station inventory, station metadata and daily observations](https://www.ncei.noaa.gov/pub/data/ghcn/daily/) (through 13 December 2026)
- [NOAA CPC — Oceanic Niño Index](https://www.cpc.ncep.noaa.gov/data/indices/oni.ascii.txt)
