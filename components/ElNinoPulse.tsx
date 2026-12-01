"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { elNinoCopy, elNinoLocaleTag } from "./elNino/copy"
import styles from "./elNino/ElNinoPulse.module.css"
import type { Locale } from "@/lib/i18n/config"

type EnsoEvent = {
  label: string
  start: string
  end: string
  peak: number
  peakMonth: string
  peakSeason: string
  temperatureAtPeak: number | null
  temperatureAfter12Months: number | null
  seasons: number
}

type Bundle = {
  meta: {
    generatedAt: string
    definition: string
    sources: { id: string; name: string; url: string }[]
    latest: { month: string; season: string; oni: number; phase: string }
    strongest: EnsoEvent[]
  }
  oni: { months: string[]; seasons: string[]; values: number[]; phases: string[] }
  soi: { months: string[]; values: number[]; correlation: number }
  temperature: {
    months: string[]
    values: number[]
    baseline: string
    lag: { lags: number[]; correlations: number[]; bestLag: number; note: string }
  }
  sst: {
    months: string[]
    lonStart: number
    lonStep: number
    lonCount: number
    latRange: number[]
    climatology: string
    values: number[][]
  }
  events: EnsoEvent[]
}

type Props = {
  basePath: string
  locale?: Locale
}

const PHASE_COLORS: Record<string, string> = {
  "el-nino": "var(--el-red)",
  "la-nina": "var(--el-blue)",
  neutral: "var(--el-neutral)",
}

const W = 960
const H = 240
const PLOT = { x0: 44, x1: 952, y0: 18, y1: 196 }
const MID = (PLOT.y0 + PLOT.y1) / 2
const SCALE = (PLOT.y1 - PLOT.y0) / 2 / 3

function yFor(value: number) {
  return MID - value * SCALE
}

function monthIndex(months: string[], month: string) {
  return months.indexOf(month)
}

function yearOf(month: string) {
  return Number(month.slice(0, 4))
}

function formatAnomaly(value: number, digits = 2) {
  const fixed = value.toFixed(digits)
  return value > 0 ? `+${fixed}` : fixed
}

export default function ElNinoPulse({ basePath, locale = "en" }: Props) {
  const copy = elNinoCopy(locale)
  const localeTag = elNinoLocaleTag(locale)
  const formatCount = (value: number) => value.toLocaleString(localeTag)

  const [bundle, setBundle] = useState<Bundle | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [hover, setHover] = useState<{ index: number; x: number; y: number } | null>(null)
  const [selected, setSelected] = useState<EnsoEvent | null>(null)
  const [sstMonth, setSstMonth] = useState<number | null>(null)
  const timelineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let active = true
    fetch(`${basePath}/interactive/el-nino/data/bundle.json`)
      .then(response => {
        if (!response.ok) throw new Error(`${response.status} ${response.statusText}`)
        return response.json() as Promise<Bundle>
      })
      .then(data => {
        if (!active) return
        setBundle(data)
        setSstMonth(data.sst.months.length - 1)
      })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : "data unavailable")
      })
    return () => {
      active = false
    }
  }, [basePath])

  const stats = useMemo(() => {
    if (!bundle) return null
    const counts = { "el-nino": 0, "la-nina": 0, neutral: 0 }
    for (const phase of bundle.oni.phases) counts[phase as keyof typeof counts] += 1
    const episodes = { "el-nino": 0, "la-nina": 0 }
    let current = ""
    for (const phase of bundle.oni.phases) {
      if (phase !== current) {
        if (phase in episodes) episodes[phase as keyof typeof episodes] += 1
        current = phase
      }
    }
    return { counts, episodes, total: bundle.oni.phases.length }
  }, [bundle])

  const timelineBars = useMemo(() => {
    if (!bundle) return []
    const { months, values, phases } = bundle.oni
    const n = values.length
    const plotW = PLOT.x1 - PLOT.x0
    const barW = plotW / n
    const sel = selected
      ? { a: monthIndex(months, selected.start), b: monthIndex(months, selected.end) }
      : null
    return values.map((value, i) => {
      const dim = sel ? i < sel.a || i > sel.b : false
      const y0 = value >= 0 ? yFor(value) : MID
      const height = Math.max(0.5, Math.abs(value) * SCALE)
      return {
        x: PLOT.x0 + i * barW,
        y: y0,
        w: Math.max(0.6, barW - 0.15),
        h: height,
        fill: dim ? "var(--el-faint)" : (PHASE_COLORS[phases[i]] ?? "var(--el-neutral)"),
        opacity: dim ? 0.35 : 1,
      }
    })
  }, [bundle, selected])

  const decadeTicks = useMemo(() => {
    if (!bundle) return []
    const ticks: { x: number; year: number }[] = []
    for (let year = 1950; year <= 2026; year += 10) {
      const index = monthIndex(bundle.oni.months, `${year}-01`)
      if (index >= 0) ticks.push({ x: PLOT.x0 + (index / bundle.oni.values.length) * (PLOT.x1 - PLOT.x0), year })
    }
    return ticks
  }, [bundle])

  const sstSeries = useMemo(() => {
    if (!bundle || sstMonth === null) return null
    const { lonStart, lonStep, lonCount, values } = bundle.sst
    const row = values[sstMonth]
    if (!row) return null
    const w = 460
    const h = 150
    const pad = { l: 30, r: 8, t: 10, b: 22 }
    const lo = Math.min(-2, ...row)
    const hi = Math.max(1, ...row)
    const xFor = (i: number) => pad.l + (i / (lonCount - 1)) * (w - pad.l - pad.r)
    const yForSst = (v: number) => pad.t + ((hi - v) / (hi - lo)) * (h - pad.t - pad.b)
    const path = row.map((v, i) => `${i === 0 ? "M" : "L"}${xFor(i).toFixed(1)},${yForSst(v).toFixed(1)}`).join(" ")
    const lonTicks = [140, 180, 220, 260].map(lon => ({ lon, x: xFor((lon - lonStart) / lonStep) }))
    return { w, h, pad, row, xFor, yForSst, path, lonTicks, lo, hi }
  }, [bundle, sstMonth])

  const lagSeries = useMemo(() => {
    if (!bundle) return null
    const { lags, correlations, bestLag } = bundle.temperature.lag
    const w = 460
    const h = 150
    const pad = { l: 30, r: 8, t: 10, b: 22 }
    const max = Math.max(...correlations)
    const bandW = (w - pad.l - pad.r) / lags.length
    return { lags, correlations, bestLag, w, h, pad, max, bandW }
  }, [bundle])

  if (error) {
    return (
      <section id="explore-el-nino" className={`${styles.root} not-prose`} lang={locale}>
        <div className={styles.error}>
          <p>{copy.errorTitle}</p>
          <p className={styles.errorHint}>{error} — {copy.errorHint}</p>
        </div>
      </section>
    )
  }

  if (!bundle || !stats || sstMonth === null) {
    return (
      <section id="explore-el-nino" className={`${styles.root} not-prose`} lang={locale}>
        <div className={styles.loading} aria-live="polite">
          <div className={styles.loadingKicker}>{copy.loadingKicker}</div>
          <div className={styles.loadingTitle}>{copy.loadingTitle}</div>
          <p className={styles.loadingNote}>{copy.loadingNote}</p>
        </div>
      </section>
    )
  }

  const { oni, soi, temperature, sst, events, meta } = bundle
  const latest = meta.latest
  const latestPhase = latest.phase === "el-nino" ? copy.phaseElNino : latest.phase === "la-nina" ? copy.phaseLaNina : copy.phaseNeutral
  const latestValue = formatAnomaly(latest.oni)
  const eventRows = [...events].sort((a, b) => b.peak - a.peak)
  const monthLabel = (month: string) => {
    const [year, m] = month.split("-").map(Number)
    return new Intl.DateTimeFormat(localeTag, { month: "short", year: "numeric", timeZone: "UTC" }).format(
      new Date(Date.UTC(year, m - 1, 15)),
    )
  }

  const handlePointerMove = (event: React.PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const ratio = (event.clientX - rect.left) / rect.width
    const svgX = ratio * W
    const index = Math.round(((svgX - PLOT.x0) / (PLOT.x1 - PLOT.x0)) * oni.values.length - 0.5)
    if (index < 0 || index >= oni.values.length) {
      setHover(null)
      return
    }
    const wrap = timelineRef.current
    if (!wrap) return
    const wrapRect = wrap.getBoundingClientRect()
    setHover({
      index,
      x: ((PLOT.x0 + (index + 0.5) * ((PLOT.x1 - PLOT.x0) / oni.values.length)) / W) * wrapRect.width,
      y: ((yFor(oni.values[index])) / H) * (wrapRect.width * (H / W)),
    })
  }

  return (
    <section id="explore-el-nino" className={`${styles.root} not-prose`} lang={locale}>
      <div className={styles.header}>
        <div className={styles.kicker}>{copy.kicker}</div>
        <h2 className={styles.heading}>{copy.heading}</h2>
        <p className={styles.intro}>{copy.intro}</p>
      </div>

      <div className={styles.stats}>
        <div className={`${styles.stat} ${styles.statAccent}`}>
          <span className={styles.statValue}>
            {latestValue}
            <span className={styles.statUnit}>°C</span>
          </span>
          <span className={styles.statLabel}>
            {fmtLatest(copy.statLatest, { season: latest.season, phase: latestPhase })}
          </span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>{formatCount(stats.counts["el-nino"])}</span>
          <span className={styles.statLabel}>
            {fmtLatest(copy.statElNinoMonths, { episodes: formatCount(stats.episodes["el-nino"]) })}
          </span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>{formatCount(stats.counts["la-nina"])}</span>
          <span className={styles.statLabel}>
            {fmtLatest(copy.statLaNinaMonths, { episodes: formatCount(stats.episodes["la-nina"]) })}
          </span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>{formatAnomaly(soi.correlation)}</span>
          <span className={styles.statLabel}>{copy.statSoi}</span>
        </div>
      </div>

      <div className={styles.panel}>
        <h3 className={styles.blockTitle}>{copy.timelineTitle}</h3>
        <p className={styles.blockSubtitle}>{copy.timelineSubtitle}</p>
        <div className={styles.chartWrap} ref={timelineRef}>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={copy.timelineAria}
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setHover(null)}
          >
            {[3, 2, 1, 0, -1, -2, -3].map(value => (
              <g key={value}>
                <line
                  x1={PLOT.x0}
                  x2={PLOT.x1}
                  y1={yFor(value)}
                  y2={yFor(value)}
                  stroke={value === 0 ? "var(--el-muted)" : "var(--el-border)"}
                  strokeWidth={1}
                />
                <text
                  x={PLOT.x0 - 6}
                  y={yFor(value) + 3}
                  textAnchor="end"
                  fontSize={9}
                  fill="var(--el-faint)"
                  style={{ fontFamily: "ui-monospace, Menlo, monospace" }}
                >
                  {value > 0 ? `+${value}` : value}
                </text>
              </g>
            ))}
            {[0.5, -0.5].map(value => (
              <line
                key={value}
                x1={PLOT.x0}
                x2={PLOT.x1}
                y1={yFor(value)}
                y2={yFor(value)}
                stroke={value > 0 ? "var(--el-red)" : "var(--el-blue)"}
                strokeWidth={0.8}
                strokeDasharray="4 3"
                opacity={0.7}
              />
            ))}
            {timelineBars.map((bar, i) => (
              <rect key={i} x={bar.x} y={bar.y} width={bar.w} height={bar.h} fill={bar.fill} opacity={bar.opacity} />
            ))}
            {decadeTicks.map(tick => (
              <text
                key={tick.year}
                x={tick.x}
                y={PLOT.y1 + 14}
                textAnchor="middle"
                fontSize={9}
                fill="var(--el-faint)"
                style={{ fontFamily: "ui-monospace, Menlo, monospace" }}
              >
                {tick.year}
              </text>
            ))}
            {hover ? (
              <line
                x1={PLOT.x0 + ((hover.index + 0.5) * (PLOT.x1 - PLOT.x0)) / oni.values.length}
                x2={PLOT.x0 + ((hover.index + 0.5) * (PLOT.x1 - PLOT.x0)) / oni.values.length}
                y1={PLOT.y0}
                y2={PLOT.y1}
                stroke="var(--el-text)"
                strokeWidth={0.8}
                opacity={0.6}
              />
            ) : null}
          </svg>
          {hover ? (
            <div className={styles.tooltip} style={{ left: hover.x, top: hover.y }}>
              <div>{oni.seasons[hover.index]}</div>
              <div className={styles.tooltipValue} style={{ color: PHASE_COLORS[oni.phases[hover.index]] }}>
                {formatAnomaly(oni.values[hover.index])}°C ·{" "}
                {oni.phases[hover.index] === "el-nino"
                  ? copy.phaseElNino
                  : oni.phases[hover.index] === "la-nina"
                    ? copy.phaseLaNina
                    : copy.phaseNeutral}
              </div>
            </div>
          ) : null}
        </div>
        <div className={styles.legend}>
          <span className={styles.legendItem}><span className={styles.swatch} style={{ background: PHASE_COLORS["el-nino"] }} />{copy.legendElNino}</span>
          <span className={styles.legendItem}><span className={styles.swatch} style={{ background: PHASE_COLORS["la-nina"] }} />{copy.legendLaNina}</span>
          <span className={styles.legendItem}><span className={styles.swatch} style={{ background: PHASE_COLORS.neutral }} />{copy.legendNeutral}</span>
        </div>
        <p className={styles.note}>{selected ? copy.timelineSelectedNote : copy.timelineNote}</p>
      </div>

      <div className={styles.panel}>
        <h3 className={styles.blockTitle}>{copy.eventsTitle}</h3>
        <p className={styles.blockSubtitle}>{copy.eventsSubtitle}</p>
        <div className={styles.eventHead}>
          <span>{copy.eventsHeadEvent}</span>
          <span className={styles.eventHeadRight}>{copy.eventsHeadPeak}</span>
          <span />
          <span className={styles.eventHeadRight}>{copy.eventsHeadTempAtPeak}</span>
          <span className={styles.eventHeadRight}>{copy.eventsHeadTempAfter}</span>
        </div>
        <div className={styles.eventList}>
          {eventRows.map(event => (
            <button
              key={event.label}
              type="button"
              className={`${styles.eventRow} ${selected?.label === event.label ? styles.eventRowActive : ""}`}
              aria-pressed={selected?.label === event.label}
              onClick={() => setSelected(selected?.label === event.label ? null : event)}
            >
              <span className={styles.eventLabel}>{event.label}</span>
              <span className={styles.eventPeak}>{formatAnomaly(event.peak)}</span>
              <span className={styles.eventBar}>
                <span className={styles.eventFill} style={{ width: `${(event.peak / 2.6) * 100}%` }} />
              </span>
              <span className={styles.eventTemp}>{event.temperatureAtPeak == null ? "—" : formatAnomaly(event.temperatureAtPeak)}</span>
              <span className={styles.eventTemp}>{event.temperatureAfter12Months == null ? "—" : formatAnomaly(event.temperatureAfter12Months)}</span>
            </button>
          ))}
        </div>
        <p className={styles.note}>{copy.eventsNote}</p>
      </div>

      <div className={styles.grid}>
        <div className={styles.panel}>
          <h3 className={styles.blockTitle}>{copy.sstTitle}</h3>
          <p className={styles.blockSubtitle}>{copy.sstSubtitle}</p>
          {sstSeries ? (
            <>
              <div className={styles.chartWrap}>
                <svg viewBox={`0 0 ${sstSeries.w} ${sstSeries.h}`} role="img" aria-label={copy.sstAria}>
                  <line x1={sstSeries.pad.l} x2={sstSeries.w - sstSeries.pad.r} y1={sstSeries.yForSst(0)} y2={sstSeries.yForSst(0)} stroke="var(--el-muted)" strokeWidth={1} />
                  {sstSeries.lonTicks.map(tick => (
                    <g key={tick.lon}>
                      <line x1={tick.x} x2={tick.x} y1={sstSeries.pad.t} y2={sstSeries.h - sstSeries.pad.b} stroke="var(--el-border)" strokeWidth={1} />
                      <text x={tick.x} y={sstSeries.h - 8} textAnchor="middle" fontSize={9} fill="var(--el-faint)" style={{ fontFamily: "ui-monospace, Menlo, monospace" }}>
                        {tick.lon}°E
                      </text>
                    </g>
                  ))}
                  <path d={sstSeries.path} fill="none" stroke="var(--el-red)" strokeWidth={1.6} strokeLinejoin="round" />
                </svg>
              </div>
              <div className={styles.sliderRow}>
                <input
                  type="range"
                  className={styles.slider}
                  min={0}
                  max={sst.months.length - 1}
                  value={sstMonth}
                  onChange={event => setSstMonth(Number(event.target.value))}
                  aria-label={copy.sstSliderAria}
                />
                <span className={styles.sliderMonth}>{monthLabel(sst.months[sstMonth])}</span>
              </div>
              <p className={styles.note}>{copy.sstNote}</p>
            </>
          ) : null}
        </div>

        <div className={styles.panel}>
          <h3 className={styles.blockTitle}>{copy.lagTitle}</h3>
          <p className={styles.blockSubtitle}>{copy.lagSubtitle}</p>
          {lagSeries ? (
            <>
              <div className={styles.chartWrap}>
                <svg viewBox={`0 0 ${lagSeries.w} ${lagSeries.h}`} role="img" aria-label={copy.lagAria}>
                  <line
                    x1={lagSeries.pad.l}
                    x2={lagSeries.w - lagSeries.pad.r}
                    y1={lagSeries.pad.t + (lagSeries.h - lagSeries.pad.t - lagSeries.pad.b) * 0.15}
                    y2={lagSeries.pad.t + (lagSeries.h - lagSeries.pad.t - lagSeries.pad.b) * 0.15}
                    stroke="var(--el-border)"
                    strokeWidth={1}
                  />
                  <text
                    x={lagSeries.pad.l - 5}
                    y={lagSeries.pad.t + (lagSeries.h - lagSeries.pad.t - lagSeries.pad.b) * 0.15 + 3}
                    textAnchor="end"
                    fontSize={9}
                    fill="var(--el-faint)"
                    style={{ fontFamily: "ui-monospace, Menlo, monospace" }}
                  >
                    {lagSeries.max.toFixed(2)}
                  </text>
                  {lagSeries.correlations.map((value, i) => {
                    const barH = (value / lagSeries.max) * (lagSeries.h - lagSeries.pad.t - lagSeries.pad.b) * 0.85
                    const x = lagSeries.pad.l + i * lagSeries.bandW + lagSeries.bandW * 0.15
                    const top = lagSeries.pad.t + (lagSeries.h - lagSeries.pad.t - lagSeries.pad.b) * 0.95 - barH
                    return (
                      <g key={i}>
                        <rect
                          x={x}
                          y={top}
                          width={lagSeries.bandW * 0.7}
                          height={barH}
                          rx={2}
                          fill={i === lagSeries.bestLag ? "var(--el-red)" : "color-mix(in oklch, var(--el-red) 35%, transparent)"}
                        />
                        {i % 2 === 0 ? (
                          <text
                            x={x + lagSeries.bandW * 0.35}
                            y={lagSeries.h - 8}
                            textAnchor="middle"
                            fontSize={9}
                            fill="var(--el-faint)"
                            style={{ fontFamily: "ui-monospace, Menlo, monospace" }}
                          >
                            {lagSeries.lags[i]}
                          </text>
                        ) : null}
                      </g>
                    )
                  })}
                </svg>
              </div>
              <p className={styles.note}>{copy.lagNote}</p>
            </>
          ) : null}
        </div>
      </div>

      <p className={styles.source}>
        {copy.sourceBefore}{" "}
        {meta.sources.map((source, index) => (
          <span key={source.id}>
            {index > 0 ? " · " : null}
            <a href={source.url} target="_blank" rel="noopener noreferrer">
              {source.name}
            </a>
          </span>
        ))}
        {`. ${copy.sourceBuilt} ${meta.generatedAt}. ${copy.sourceDefinition}`}
      </p>
    </section>
  )
}

function fmtLatest(template: string, vars: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? `{${key}}`)
}
