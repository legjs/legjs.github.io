---
title: "Seventy-seven years of El Niño, read from the data"
description: "922 overlapping three-month seasons of the Oceanic Niño Index, from DJF 1950 to SON 2026: every phase flip, the ten strongest events, the equatorial temperature profile, and how global temperature follows the Pacific by about two months."
date: "2026-11-30"
updated: "2026-12-14"
tags: ["climate", "data-visualization", "enso", "projects"]
featured: true
interactive: "el-nino-history-in-data"
---

Ask a dozen people what El Niño is and you will get a dozen answers about weather: floods here, droughts there, a warm winter or a bad fishing season. All of them are downstream effects. The thing itself is small and specific — a patch of ocean a few degrees of latitude wide in the middle of the equatorial Pacific, running warmer or cooler than usual.

That patch has been measured continuously since 1950. This article puts the whole record in one place: 922 overlapping three-month seasons of the Oceanic Niño Index (ONI), the Southern Oscillation Index that the atmosphere keeps in parallel, the global temperature record, and the sea-surface temperature profile along the equator. Everything below is generated from public NOAA and NASA files — no reanalysis, no model output, just the observations.

<!-- interactive:el-nino-history-in-data -->

## A 0.5 °C threshold, applied to one patch of ocean

The definition is blunt. Take sea-surface temperature in the Niño 3.4 region — 5°N to 5°S, 120°W to 170°W — compute the anomaly against a 1991–2020 baseline, average it over three overlapping months, and call it El Niño when the result stays at or above +0.5 °C, La Niña when it stays at or below −0.5 °C. Everything in between is neutral.

Applied to the full record, the blunt definition produces a sharp picture. Of the 922 seasons since DJF 1950, 236 are El Niño, 238 are La Niña, and 448 are neutral. The near symmetry is not an accident: El Niño and La Niña are two states of the same oscillation, not separate phenomena. Each has occurred in 28 distinct episodes, and neither likes to leave quickly — the longest El Niño run lasted 20 consecutive seasons, the longest La Niña 24.

The current season is no footnote. SON 2026, the most recent value in the record, reads **+2.73 °C**. That makes the ongoing event the strongest in seventy-seven years of data, ahead of 2015–16.

## The ten events that defined the record

Ten episodes since 1950 have peaked at or above +1.5 °C. Sorting them by peak ONI puts the 2026 event first at +2.73, 2015–16 second at +2.59, then 1997–98 at +2.37 and 1982–83 at +2.14. Click any of them in the explorer to see its exact span on the timeline.

The peak values are comparable across decades; their consequences are not. The table in the explorer pairs each peak with the global temperature anomaly at the same moment, and this is where the record tells a second story. The 1972–73 event peaked at +1.84 °C while the planet sat near 0 °C relative to the 1951–1980 baseline. 2015–16 peaked slightly higher at +2.59 — but against a global anomaly of +1.17 °C, and +0.86 °C twelve months later. The 2023–24 event was weaker still at +1.99, yet the world passed +1.35 °C at its peak and stayed there a year after it faded.

Same ocean oscillation, warmer planet each time. El Niño does not create the warming trend; it stacks a few tenths of a degree on top of whatever baseline it lands on, and that baseline has been climbing for the entire length of the record.

## The ocean leads, the atmosphere answers

El Niño is often described as an ocean–atmosphere coupling. The data lets you watch the two halves of that sentence separately.

The Southern Oscillation Index measures the pressure seesaw between Tahiti and Darwin — the atmosphere's side of the bargain. Its correlation with the ONI over the full record is **−0.73**: strong, negative, and immediate. When the ocean warms, surface pressure reorganizes within the same season.

Global temperature is slower. Correlating the detrended GISTEMP record against the detrended ONI at successive lags gives a peak of about 0.42 at a lag of two months, fading steadily to near zero a year later. Two months is the mean response time of the whole planet's temperature to one patch of the Pacific — a number worth sitting with for a moment.

Neither correlation proves causation by itself. But the mechanism here is textbook physics: warm water releases more heat to the atmosphere, the released heat spreads through the circulation, and the planet's average temperature responds. The lag structure in the data matches what the mechanism predicts.

## Watch the anomaly travel along the equator

The equatorial profile in the explorer shows why the Niño 3.4 index works at all. Drag the month slider and the sea-surface anomaly stretches and contracts along 160 degrees of longitude, from the Indonesian coast to South America.

In a neutral month the equatorial Pacific is cool in the east, warm in the west. As an El Niño builds, that gradient collapses from the west: warm water slides east week by week until the anomaly is positive nearly everywhere, and the eastern Pacific — normally the coldest open ocean on Earth — becomes the warmest part of the tropics. La Niña does the opposite, sharpening the gradient. The whole phenomenon is a basin-scale rearrangement, which is why a single index computed from one box can describe it.

## What the record can and cannot say

The data comes from four sources: the ONI from NOAA's Climate Prediction Center, the SOI from the same office, global temperature from NASA GISTEMP v4, and the equatorial fields from NOAA's ERSSTv5. All were retrieved in December 2026; the ONI's latest season is SON 2026, spanning July to September, and the equatorial fields extend to October 2026.

Three limits are worth keeping in view. The ONI's base period is itself moving — a 1991–2020 baseline already contains decades of warming, so the index measures the Pacific's deviation from a recent normal, not from an untouched state. ERSSTv5 before the 1950s satellite era depends on sparse ship observations. And the event currently in progress is still running: its final peak, duration, and global-temperature aftermath are not yet part of the record.

The explorer above is generated entirely from the processed data bundle. The build script, source URLs, and processing choices are in the repository.

## Sources

- [NOAA CPC — Oceanic Niño Index](https://www.cpc.ncep.noaa.gov/data/indices/oni.ascii.txt)
- [NOAA CPC — Southern Oscillation Index](https://www.cpc.ncep.noaa.gov/data/indices/soi)
- [NASA GISTEMP v4 global temperature](https://data.giss.nasa.gov/gistemp/)
- [NOAA PSL — ERSSTv5](https://psl.noaa.gov/data/gridded/data.noaa.ersst.v5.html)
