"use client"

import { useMemo, useState } from "react"
import styles from "./ElNinoExplainer.module.css"
import bundleJson from "@/public/interactive/el-nino/data/bundle.json"
import { getDictionary, type Locale } from "@/lib/i18n"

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
  meta: { sources: { id: string; name: string; url: string }[]; latest: { month: string; oni: number } }
  oni: { months: string[]; values: number[] }
  sst: { months: string[]; lonStart: number; lonStep: number; lonCount: number; scale: number; values: number[][] }
  temperature: { values: number[]; months: string[] }
  events: EnsoEvent[]
}

const bundle = bundleJson as unknown as Bundle

const RED = "var(--el-red)"
const BLUE = "var(--el-blue)"

const W = 440
const H = 190
const PLOT = { x0: 36, x1: 432, y0: 14, y1: 150 }
const SCALE = (PLOT.y1 - PLOT.y0) / 2 / 4.5
const MID = (PLOT.y0 + PLOT.y1) / 2

function smooth(row: number[], span = 5): number[] {
  return row.map((_, i) => {
    let sum = 0
    let count = 0
    for (let j = i - span; j <= i + span; j++) {
      if (row[j] !== undefined) {
        sum += row[j]
        count += 1
      }
    }
    return sum / count
  })
}

function anomalyColor(value: number): string {
  const clamped = Math.max(-3, Math.min(3, value))
  if (clamped >= 0) {
    const t = clamped / 3
    return `color-mix(in oklch, ${RED} ${Math.round(15 + 85 * t)}%, transparent)`
  }
  const t = -clamped / 3
  return `color-mix(in oklch, ${BLUE} ${Math.round(15 + 85 * t)}%, transparent)`
}

function formatAnomaly(value: number, digits = 2): string {
  return (value > 0 ? "+" : "") + value.toFixed(digits)
}

type Props = { locale?: Locale }

export default function ElNinoExplainer({ locale = "en" }: Props) {
  const t = getDictionary(locale)
  const c = t.elNinoExplainer

  const { sst, oni } = bundle
  const lonOf = (index: number) => sst.lonStart + index * sst.lonStep

  const normalIndex = sst.months.indexOf("2025-07")
  const ninoIndex = sst.months.length - 1
  const normalProfile = useMemo(() => smooth(sst.values[normalIndex]), [normalIndex])
  const ninoProfile = useMemo(() => smooth(sst.values[ninoIndex]), [ninoIndex])

  const sliderMonths = useMemo(
    () => sst.months.map((month, i) => ({ month, i, oni: oni.values[oni.months.indexOf(month)] ?? null })),
    [sst.months, oni],
  )
  const [sliderIndex, setSliderIndex] = useState(sliderMonths.length - 1)
  const sliderProfile = useMemo(() => smooth(sst.values[sliderIndex]), [sliderIndex])
  const sliderOni = sliderMonths[sliderIndex].oni

  const [hoverEvent, setHoverEvent] = useState<EnsoEvent | null>(null)

  const eventsWithTemp = bundle.events.filter((event) => event.temperatureAtPeak !== null)
  const tempMin = Math.min(...eventsWithTemp.map((event) => event.temperatureAtPeak as number))
  const tempMax = Math.max(...eventsWithTemp.map((event) => event.temperatureAtPeak as number))
  const oniMax = Math.max(...eventsWithTemp.map((event) => event.peak))

  const scatter = {
    w: 640,
    h: 300,
    x0: 58,
    x1: 580,
    y0: 20,
    y1: 236,
  }
  const sx = (peak: number) => scatter.x0 + ((peak - 1.5) / (oniMax - 1.5 + 0.15)) * (scatter.x1 - scatter.x0)
  const sy = (temp: number) =>
    scatter.y1 - ((temp - tempMin + 0.1) / (tempMax - tempMin + 0.2)) * (scatter.y1 - scatter.y0)

  const renderProfile = (profile: number[], accentLabel: string, value: number) => {
    const points = profile
      .map((v, i) => `${PLOT.x0 + (i / (profile.length - 1)) * (PLOT.x1 - PLOT.x0)},${MID - v * SCALE}`)
      .join(" ")
    const peak = Math.max(...profile)
    return (
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={accentLabel}>
        {[-3, -2, -1, 0, 1, 2, 3].map((v) => (
          <g key={v}>
            <line
              x1={PLOT.x0}
              x2={PLOT.x1}
              y1={MID - v * SCALE}
              y2={MID - v * SCALE}
              stroke={v === 0 ? "var(--el-muted)" : "var(--el-border)"}
              strokeWidth={1}
            />
            <text x={PLOT.x0 - 5} y={MID - v * SCALE + 3} textAnchor="end" fontSize={9} fill="var(--el-faint)"
              style={{ fontFamily: "ui-monospace, Menlo, monospace" }}>
              {v > 0 ? `+${v}` : v}
            </text>
          </g>
        ))}
        {[120, 160, 200, 240, 280].map((lon) => (
          <text key={lon} x={PLOT.x0 + ((lon - sst.lonStart) / 160) * (PLOT.x1 - PLOT.x0)} y={PLOT.y1 + 16}
            textAnchor="middle" fontSize={9} fill="var(--el-faint)"
            style={{ fontFamily: "ui-monospace, Menlo, monospace" }}>
            {lon >= 180 ? `${360 - lon}°W` : `${lon}°E`}
          </text>
        ))}
        <text x={(PLOT.x0 + PLOT.x1) / 2} y={PLOT.y1 + 30} textAnchor="middle" fontSize={9} fill="var(--el-faint)">
          {c.axisLongitude}
        </text>
        <polyline points={points} fill="none" stroke={value > 1 ? RED : value < -0.5 ? BLUE : "var(--el-neutral)"}
          strokeWidth={1.8} strokeLinejoin="round" />
      </svg>
    )
  }

  const sliderPoints = sliderProfile
    .map((v, i) => `${PLOT.x0 + (i / (sliderProfile.length - 1)) * (PLOT.x1 - PLOT.x0)},${MID - v * SCALE}`)
    .join(" ")

  return (
    <div className={styles.root} id="explore-el-nino-explainer">
      <div className={styles.panel}>
        <h3 className={styles.blockTitle}>{c.profilesTitle}</h3>
        <p className={styles.blockSubtitle}>{c.profilesSubtitle}</p>
        <div className={styles.profileGrid}>
          <div className={styles.profileCard}>
            <div className={styles.profileLabel}>
              <span>{c.profilesNormalLabel}</span>
              <span className={styles.profileValue}>{sliderMonths[normalIndex].month.slice(0, 7)}</span>
            </div>
            {renderProfile(normalProfile, c.profilesNormalLabel, 0)}
          </div>
          <div className={styles.profileCard}>
            <div className={styles.profileLabel}>
              <span>{c.profilesNinoLabel}</span>
              <span className={styles.profileValue} style={{ color: RED }}>
                {sst.months[ninoIndex].slice(0, 7)} · {formatAnomaly(bundle.meta.latest.oni, 2)}°C
              </span>
            </div>
            {renderProfile(ninoProfile, c.profilesNinoLabel, 3)}
          </div>
        </div>
        <p className={styles.note}>{c.profilesNote}</p>
      </div>

      <div className={styles.panel}>
        <h3 className={styles.blockTitle}>{c.travelTitle}</h3>
        <p className={styles.blockSubtitle}>{c.travelSubtitle}</p>
        <div className={styles.chartWrap}>
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={c.travelAria}>
            {[-3, -2, -1, 0, 1, 2, 3].map((v) => (
              <g key={v}>
                <line x1={PLOT.x0} x2={PLOT.x1} y1={MID - v * SCALE} y2={MID - v * SCALE}
                  stroke={v === 0 ? "var(--el-muted)" : "var(--el-border)"} strokeWidth={1} />
                <text x={PLOT.x0 - 5} y={MID - v * SCALE + 3} textAnchor="end" fontSize={9} fill="var(--el-faint)"
                  style={{ fontFamily: "ui-monospace, Menlo, monospace" }}>
                  {v > 0 ? `+${v}` : v}
                </text>
              </g>
            ))}
            {sliderProfile.map((v, i) => {
              const barW = (PLOT.x1 - PLOT.x0) / sliderProfile.length
              const x = PLOT.x0 + i * barW
              const top = v >= 0 ? MID - v * SCALE : MID
              const height = Math.abs(v * SCALE)
              return <rect key={i} x={x} y={top} width={barW + 0.5} height={height} fill={anomalyColor(v)} />
            })}
            <polyline points={sliderPoints} fill="none" stroke="var(--el-text)" strokeWidth={1} opacity={0.55} />
            {[120, 160, 200, 240, 280].map((lon) => (
              <text key={lon} x={PLOT.x0 + ((lon - sst.lonStart) / 160) * (PLOT.x1 - PLOT.x0)} y={PLOT.y1 + 16}
                textAnchor="middle" fontSize={9} fill="var(--el-faint)"
                style={{ fontFamily: "ui-monospace, Menlo, monospace" }}>
                {lon >= 180 ? `${360 - lon}°W` : `${lon}°E`}
              </text>
            ))}
          </svg>
        </div>
        <div className={styles.sliderRow}>
          <span className={styles.sliderMonth}>{sst.months[0]}</span>
          <input
            type="range"
            className={styles.slider}
            min={0}
            max={sliderMonths.length - 1}
            value={sliderIndex}
            onChange={(event) => setSliderIndex(Number(event.target.value))}
            aria-label={c.travelSliderAria}
          />
          <span className={styles.sliderMonth}>{sst.months[sliderIndex]}</span>
        </div>
        <div className={styles.legend}>
          <span className={styles.legendItem}>
            <span className={styles.swatch} style={{ background: anomalyColor(1.5) }} />{c.travelWarm}</span>
          <span className={styles.legendItem}>
            <span className={styles.swatch} style={{ background: anomalyColor(-1.5) }} />{c.travelCool}</span>
          <span style={{ marginLeft: "auto", fontFamily: "ui-monospace, Menlo, monospace" }}>
            ONI: {sliderOni === null ? "—" : formatAnomaly(sliderOni)}°C
          </span>
        </div>
        <p className={styles.note}>{c.travelNote}</p>
      </div>

      <div className={styles.panel}>
        <h3 className={styles.blockTitle}>{c.scatterTitle}</h3>
        <p className={styles.blockSubtitle}>{c.scatterSubtitle}</p>
        <div className={styles.chartWrap}>
          <svg viewBox={`0 0 ${scatter.w} ${scatter.h}`} role="img" aria-label={c.scatterAria}>
            <line x1={scatter.x0} x2={scatter.x0} y1={scatter.y0} y2={scatter.y1} stroke="var(--el-border)" />
            <line x1={scatter.x0} x2={scatter.x1} y1={scatter.y1} y2={scatter.y1} stroke="var(--el-border)" />
            <text x={(scatter.x0 + scatter.x1) / 2} y={scatter.h - 10} textAnchor="middle" fontSize={10} fill="var(--el-muted)">
              {c.scatterXAxis}
            </text>
            <text x={14} y={(scatter.y0 + scatter.y1) / 2} textAnchor="middle" fontSize={10} fill="var(--el-muted)"
              transform={`rotate(-90 14 ${(scatter.y0 + scatter.y1) / 2})`}>
              {c.scatterYAxis}
            </text>
            {[1.5, 2.0, 2.5].map((peak) => (
              <g key={peak}>
                <line x1={sx(peak)} x2={sx(peak)} y1={scatter.y0} y2={scatter.y1} stroke="var(--el-border)" strokeDasharray="3 3" />
                <text x={sx(peak)} y={scatter.y1 + 14} textAnchor="middle" fontSize={9} fill="var(--el-faint)"
                  style={{ fontFamily: "ui-monospace, Menlo, monospace" }}>+{peak.toFixed(1)}</text>
              </g>
            ))}
            {[tempMin, 0, 0.5, 1, 1.5].filter((v) => v >= tempMin && v <= tempMax).map((temp) => (
              <text key={temp} x={scatter.x0 - 8} y={sy(temp) + 3} textAnchor="end" fontSize={9} fill="var(--el-faint)"
                style={{ fontFamily: "ui-monospace, Menlo, monospace" }}>{temp.toFixed(1)}</text>
            ))}
            {eventsWithTemp.map((event) => {
              const cx = sx(event.peak)
              const cy = sy(event.temperatureAtPeak as number)
              const active = hoverEvent?.label === event.label
              const r = 5 + event.seasons * 0.9
              return (
                <g key={event.label}
                  className={styles.scatterDot}
                  onMouseEnter={() => setHoverEvent(event)}
                  onMouseLeave={() => setHoverEvent(null)}
                  onFocus={() => setHoverEvent(event)}
                  onBlur={() => setHoverEvent(null)}
                  tabIndex={0}
                >
                  <circle cx={cx} cy={cy} r={r} fill={active ? RED : "color-mix(in oklch, " + RED + " 55%, transparent)"}
                    stroke={RED} strokeWidth={active ? 2 : 1} />
                  <text x={cx + r + 4} y={cy + 3} className={`${styles.scatterLabel} ${active ? styles.scatterLabelActive : ""}`}>
                    {event.label}
                  </text>
                </g>
              )
            })}
          </svg>
          {hoverEvent ? (
            <div className={styles.tooltip} style={{ left: "50%", top: "40%" }}>
              <div>{hoverEvent.label} · {hoverEvent.peakSeason}</div>
              <div className={styles.tooltipValue} style={{ color: RED }}>
                ONI {formatAnomaly(hoverEvent.peak)}°C · T {formatAnomaly(hoverEvent.temperatureAtPeak as number)}°C
              </div>
            </div>
          ) : null}
        </div>
        <p className={styles.note}>{c.scatterNote}</p>
      </div>

      <p className={styles.sourceNote}>{c.sourceNote}</p>
    </div>
  )
}
