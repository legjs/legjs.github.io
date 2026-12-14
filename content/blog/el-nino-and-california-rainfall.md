---
title: "El Niño and California: What 76 Winters of Rain Actually Show"
description: "Across 76 winters of statewide data, El Niño winters average 110% of normal rain — yet the strongest event delivered 103%, the wettest winter belonged to a weak event, and a neutral year hit 186%. The full record, event by event."
date: "2026-12-14"
tags: ["climate", "enso", "data-visualization"]
faq:
  - q: "Does El Niño mean a wet winter in California?"
    a: "On average, yes, but only as a tilt in the odds. In the 76 winters from 1951 to 2026, El Niño winters averaged 110% of the 1991–2020 normal statewide precipitation, and 15 of 25 were at or above normal. The other 10 were not."
  - q: "What was the wettest El Niño winter in California?"
    a: "1997–98, at 21.43 inches statewide, or 179% of the 1991–2020 average. The wettest winter in the entire record, 1968–69 at 23.26 inches, was only a weak El Niño."
  - q: "Was the 2015–16 El Niño a bust for California?"
    a: "By statewide precipitation, largely yes. It was the strongest event in the record at the time, but California received 12.29 inches — 103% of normal, which is an ordinary winter in a state where one winter in four is much wetter."
  - q: "Will the 2026–27 El Niño winter be wet in California?"
    a: "This dataset cannot answer that. The record shows a probabilistic tilt, not a forecast, and even the strongest events produced both very wet and near-average winters. The winter of 2026–27 has not happened yet, so it is not part of these 76 seasons."
---

**TL;DR:** California's rain is decided by a handful of winter storms, and El Niño nudges the odds of those storms toward the state. In 76 winters of statewide records, El Niño winters averaged 110% of normal rain and 60% of them came in at or above normal. That is a real signal — but a weak one. The strongest El Niño in the record produced a 103% winter, the wettest winter ever measured belonged to one of the weakest events, and a neutral year produced 186%.

If you want the mechanism — why warm water in the equatorial Pacific reshuffles weather half a planet away — [the plain-language explainer](/blog/el-nino-explained/) covers it, and [the 77-year index history](/blog/el-nino-history-in-data/) shows the ocean side of the story. This article asks a narrower question: does that mechanism actually deliver rain to California?

## The claim, and how to test it

Every time an El Niño forms, a version of the same sentence appears in California: a wet winter is coming. The reasoning is sound. A warm tropical Pacific shifts the subtropical jet stream and tilts the storm track toward the eastern North Pacific, which is where California's winter storms come from.

But "tilts the storm track" is not the same as "it will rain." California receives almost all of its precipitation between November and March, and most of that total arrives in a small number of atmospheric river events. A season can be decided by three or four landfalls. So the honest test is not whether El Niño *can* make it wet, but how often it actually does.

The test is easy to run because both halves of it have been measured continuously. Sea-surface temperature anomalies in the Niño 3.4 region are published monthly as the Oceanic Niño Index (ONI); California's statewide precipitation is published monthly back to 1950. Join the two and you get one number per winter.

## What 76 winters say

I took every December–February season from 1951 to 2026 — 76 in total — summed the three monthly statewide precipitation values, and paired each winter with its DJF ONI. The 1991–2020 average for these winters is **11.99 inches**, with a standard deviation of **4.94 inches**. That spread is the first thing worth noticing: a "normal" California winter is not a fixed quantity, it is a distribution about 40% as wide as its own mean.

| Winter phase | Winters | Mean DJF precipitation | Share of normal | Winters at or above normal |
| --- | ---: | ---: | ---: | ---: |
| El Niño (ONI ≥ +0.5) | 25 | 13.15 in | 110% | 15 of 25 (60%) |
| Neutral | 25 | 11.27 in | 94% | 10 of 25 (40%) |
| La Niña (ONI ≤ −0.5) | 26 | 10.30 in | 86% | 8 of 26 (31%) |

The direction is exactly what the physics predicts. El Niño winters run about 1.2 inches above normal; La Niña winters run about 1.7 inches below. The correlation between the winter ONI and winter precipitation is **r = 0.27**, which means the index accounts for roughly **7%** of the variation in California rain.

Seven percent is not nothing — it is a real tilt, consistent across three phases and 76 years. But it also means that of the 25 El Niño winters on record, **10 were drier than normal**. If you were told "El Niño, expect a wet winter" in any given year, you would have been wrong four times out of ten.

## The strongest events, one by one

Averages blur the interesting part. Sorting the record by ONI magnitude shows what the strongest events actually delivered.

| Winter | DJF ONI | Statewide precipitation | Share of normal |
| --- | ---: | ---: | ---: |
| 2015–16 | +2.50 | 12.29 in | 103% |
| 1997–98 | +2.22 | 21.43 in | 179% |
| 1982–83 | +2.14 | 17.65 in | 147% |
| 2023–24 | +1.84 | 14.54 in | 121% |
| 1957–58 | +1.69 | 16.57 in | 138% |
| 1972–73 | +1.55 | 14.37 in | 120% |
| 1991–92 | +1.54 | 10.42 in | 87% |

Six of the seven strongest events were wet, and the group averaged 128% of normal. The exception is easy to miss if you only read the average: **2015–16**, the most powerful El Niño ever measured at the time, produced a winter of 103% — an ordinary year. **1991–92** was drier than normal.

That is the shape of the signal. Magnitude helps, but it is a weak guide to any single winter: the two strongest events in the table differ by 76 percentage points.

## Four winters that break the rule

The average hides its most useful lessons in the outliers.

**1976–77 — the driest winter in the record, during a weak El Niño.** ONI +0.71, precipitation 3.69 inches, 31% of normal. This is the winter of California's severe mid-1970s drought, and it arrived in a year when the Pacific was, by the index, mildly warm.

**1968–69 — the wettest winter in the record, also a weak El Niño.** ONI +0.98, 23.26 inches, 194% of normal. Same phase label, opposite outcome, and a larger anomaly than any of the super events.

**2016–17 — 186% in a neutral winter.** ONI −0.08, 22.35 inches. This is the winter of the Oroville Dam spillway crisis, and it happened with no El Niño at all.

**1955–56 — 174% during La Niña.** ONI −1.17, 20.81 inches. The phase that is supposed to be dry produced one of the ten wettest winters on record.

None of these are data errors. They are what a 7% signal looks like in a system where the seasonal total is set by a few storm tracks and a ridge of high pressure that can sit offshore for weeks. El Niño changes the odds that the storm door opens; it does not decide how wide, or for how long.

## Why the signal is this weak

Three reasons, in order of how much they matter.

**The sample is small.** Twenty-five El Niño winters is not many. A difference of one exceptionally wet or dry year moves the group mean by several percentage points.

**One index is a crude summary of a basin.** The ONI reduces an ocean-wide pattern to a single number from one box. Events differ in where along the equator the warm anomaly peaks — eastern-Pacific events and central-Pacific events have different downstream effects, and they share the same index. That distinction is well documented in the literature and is not captured here.

**Internal variability dominates.** California's winter is sensitive to the position and persistence of the North Pacific high, the phase of the Madden–Julian Oscillation, and the timing of individual atmospheric rivers. These vary for reasons largely independent of the tropical Pacific, and together they account for most of that 4.94-inch standard deviation.

## Where the current event fits

The most recent ONI value in the record, **SON 2026, is +2.73 °C** — higher than the +2.59 °C peak of 2015–16, which makes the event in progress the strongest in the 76-year index. It is still running, and provisional values are revised, so treat the ranking as current rather than final.

The relevant California window is December 2026 through February 2027. That winter has not happened yet, so it is not in any table above. What the record can offer is the base rate: 60% of El Niño winters at or above normal, six of the seven strongest events wet, and a clear failure mode in the single most similar analogue — a record-strength event that delivered an average winter.

Anyone quoting a single number for this winter is quoting a guess. The distribution is the honest answer.

## What this is good for — and what it is not

As a base rate, this is useful. Water managers, farmers, and anyone deciding how much to spend on a wet-year contingency should know that an El Niño winter is more likely wet than dry — 15 to 10 across all 25 events, and 6 to 1 among the seven strongest. That is a real edge in planning.

As a forecast, it is not useful, and the record says so in its own data. For an actual seasonal outlook, the CPC's monthly ENSO diagnostic discussion and seasonal precipitation outlook are the right sources; they incorporate the ocean state, the atmosphere, and model guidance, which a 1951–2026 scatterplot does not.

One more caution: a 100% winter is not a safe winter. California's floods come from the concentration of rain into a few storms, not from the seasonal total. A season that ends at normal can still produce a damaging week.

## Data and methods

Precipitation is the NOAA NCEI Climate at a Glance statewide time series for California, monthly values in inches, retrieved on 14 December 2026. I summed December + January + February, labeling each winter by the calendar year of its January and February, and used December of the preceding year.

The ONI is the DJF three-month anomaly from NOAA CPC's Oceanic Niño Index file, using the same year convention. El Niño winters are DJF ONI ≥ +0.5 °C, La Niña ≤ −0.5 °C, everything else neutral.

The baseline is the 1991–2020 mean of these 76 DJF totals, 11.99 inches. The standard deviation reported is the population standard deviation of the same set.

Four limits are worth stating. Statewide values are area averages, so a wet Sierra and a dry coast can cancel out. Winter here means December–February only, excluding the wet autumn and spring months that sometimes matter. Phase is assigned once per winter, which mislabels events that peak in November or January. And no detrending is applied — a least-squares fit to these 76 winters gives −0.06 inches per decade, indistinguishable from zero (t = −0.3), so the series is used as is.

## Sources

- [NOAA NCEI — Climate at a Glance, statewide time series](https://www.ncei.noaa.gov/access/monitoring/climate-at-a-glance/statewide/)
- [NOAA CPC — Oceanic Niño Index](https://www.cpc.ncep.noaa.gov/data/indices/oni.ascii.txt)
- [NOAA CPC — El Niño/Southern Oscillation diagnostic discussion](https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_advisory/)
- [NOAA Climate.gov — ENSO blog](https://www.climate.gov/news-features/blogs/enso)
