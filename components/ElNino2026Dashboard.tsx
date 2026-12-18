"use client"

import { useMemo, useState } from "react"
import styles from "./ElNino2026Dashboard.module.css"
import bundleJson from "@/public/interactive/el-nino/data/bundle.json"
import { getDictionary, type Locale } from "@/lib/i18n"

type Bundle = {
  meta: { generatedAt: string; latest: { month: string; season: string; oni: number } }
  oni: { months: string[]; values: number[] }
  temperature: { months: string[]; values: number[] }
}

const bundle = bundleJson as unknown as Bundle

const EVENTS: { label: string; start: string; color: string }[] = [
  { label: "2026", start: "2026-04", color: "var(--el-red)" },
  { label: "2015-16", start: "2015-06", color: "var(--el-muted)" },
  { label: "1997-98", start: "1997-05", color: "var(--el-blue)" },
  { label: "1982-83", start: "1982-07", color: "var(--el-neutral)" },
]

const RISE_WINDOW = 6

function trajectories() {
  return EVENTS.map((event) => {
    const start = bundle.oni.months.indexOf(event.start)
    const values: number[] = []
    const months: string[] = []
    for (let index = start; index < bundle.oni.months.length && values.length < 16; index++) {
      values.push(bundle.oni.values[index])
      months.push(bundle.oni.months[index])
    }
    return { ...event, values, months }
  })
}

function maxRise(label: string, start: string, end: string) {
  const startIdx = bundle.oni.months.indexOf(start)
  const endIdx = bundle.oni.months.indexOf(end)
  let best = -Infinity
  for (let index = Math.max(0, startIdx - 3); index + RISE_WINDOW <= endIdx + 6; index++) {
    const last = index + RISE_WINDOW
    if (last >= bundle.oni.months.length) break
    best = Math.max(best, bundle.oni.values[last] - bundle.oni.values[index])
  }
  return { label, rise: best }
}

function formatAnomaly(value: number) {
  return (value > 0 ? "+" : "") + value.toFixed(2)
}

const STRONG_EVENTS: [string, string, string][] = [
  ["1957-58", "1957-12", "1958-02"],
  ["1965", "1965-09", "1965-12"],
  ["1972-73", "1972-10", "1973-01"],
  ["1982-83", "1982-10", "1983-03"],
  ["1997-98", "1997-08", "1998-02"],
  ["2015-16", "2015-08", "2016-03"],
  ["2023-24", "2023-09", "2024-02"],
  ["2026", "2026-07", "2026-10"],
]

export default function ElNino2026Dashboard({ locale = "en" }: { locale?: Locale }) {
  const c = getDictionary(locale).elNino2026
  const [hoverMonth, setHoverMonth] = useState<number | null>(null)

  const series = useMemo(trajectories, [])
  const rises = useMemo(
    () => STRONG_EVENTS.map(([label, start, end]) => maxRise(label, start, end)).sort((a, b) => a.rise - b.rise),
    [],
  )
  const maxRiseValue = Math.max(...rises.map((item) => item.rise))

  const latest = bundle.meta.latest
  const latestOni = latest.oni
  const fastest = rises.find((item) => item.label === "2026")?.rise ?? 0

  const recentTemps = useMemo(() => {
    const target = ["2026-05", "2026-06", "2026-07", "2026-08", "2026-09"]
    return target.map((month) => {
      const index = bundle.temperature.months.indexOf(month)
      return { month, value: index < 0 ? null : bundle.temperature.values[index] }
    })
  }, [])
  const maxTemp = Math.max(...recentTemps.map((item) => item.value ?? 0))

  const W = 880
  const H = 320
  const PLOT = { x0: 48, x1: 848, y0: 16, y1: 260 }
  const monthsShown = 16
  const xFor = (index: number) => PLOT.x0 + (index / (monthsShown - 1)) * (PLOT.x1 - PLOT.x0)
  const yFor = (value: number) => PLOT.y1 - ((value + 0.5) / 3.5) * (PLOT.y1 - PLOT.y0)

  const seasonTicks = [0, 3, 6, 9, 12, 15]

  return (
    <div className={styles.root} id="explore-el-nino-2026">
      <div className={styles.recordGrid}>
        <div className={styles.recordCell}>
          <span className={styles.recordValue}>{formatAnomaly(latestOni)}°C</span>
          <span className={styles.recordLabel}>{c.recordStrongest}</span>
        </div>
        <div className={styles.recordCell}>
          <span className={styles.recordValue}>+{fastest.toFixed(2)}°C</span>
          <span className={styles.recordLabel}>{c.recordFastest}</span>
        </div>
        <div className={styles.recordCell}>
          <span className={styles.recordValue}>
            {formatAnomaly(maxTemp)}°C
            <span className={styles.recordValueSub}>{c.recordTempSub}</span>
          </span>
          <span className={styles.recordLabel}>{c.recordTemp}</span>
          <div className={styles.tempSpark} aria-hidden="true">
            {recentTemps.map((item) => (
              <div
                key={item.month}
                className={item.value === maxTemp ? styles.tempBarHot : styles.tempBar}
                style={{ height: Math.max(6, ((item.value ?? 0) / 1.6) * 100) + "%" }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className={styles.panel}>
        <h3 className={styles.blockTitle}>{c.trajectoryTitle}</h3>
        <p className={styles.blockSubtitle}>{c.trajectorySubtitle}</p>
        <div className={styles.chartWrap}>
          <svg viewBox={"0 0 " + W + " " + H} role="img" aria-label={c.trajectoryAria}>
            {[3, 2.5, 2, 1.5, 1, 0.5, 0, -0.5].map((value) => (
              <g key={value}>
                <line
                  x1={PLOT.x0}
                  x2={PLOT.x1}
                  y1={yFor(value)}
                  y2={yFor(value)}
                  stroke={value === 0 ? "var(--el-muted)" : "var(--el-border)"}
                  strokeWidth={1}
                />
                <text x={PLOT.x0 - 6} y={yFor(value) + 3} textAnchor="end" fontSize={9} fill="var(--el-faint)"
                  style={{ fontFamily: "ui-monospace, Menlo, monospace" }}>
                  {value > 0 ? "+" + value : value}
                </text>
              </g>
            ))}
            {[2.5, 0.5].map((value) => (
              <line key={value} x1={PLOT.x0} x2={PLOT.x1} y1={yFor(value)} y2={yFor(value)}
                stroke="var(--el-red)" strokeWidth={0.8} strokeDasharray="4 3" opacity={0.55} />
            ))}
            {seasonTicks.map((index) => (
              <text key={index} x={xFor(index)} y={PLOT.y1 + 16} textAnchor="middle" fontSize={9} fill="var(--el-faint)"
                style={{ fontFamily: "ui-monospace, Menlo, monospace" }}>
                {c.trajectoryMonthLabel.replace("{n}", String(index))}
              </text>
            ))}
            {series.map((event) => {
              const isCurrent = event.label === "2026"
              const points = event.values.map((value, index) => xFor(index) + "," + yFor(value)).join(" ")
              const lastValue = event.values[event.values.length - 1]
              return (
                <g key={event.label}>
                  <polyline
                    points={points}
                    fill="none"
                    stroke={event.color}
                    strokeWidth={isCurrent ? 2.6 : 1.5}
                    strokeLinejoin="round"
                    opacity={isCurrent ? 1 : 0.8}
                  />
                  {isCurrent && event.values.length < monthsShown ? (
                    <polyline
                      points={xFor(event.values.length - 1) + "," + yFor(lastValue) + " " + (xFor(event.values.length - 1) + 10) + "," + yFor(lastValue)}
                      fill="none"
                      stroke={event.color}
                      strokeWidth={2.6}
                      strokeDasharray="3 3"
                    />
                  ) : null}
                  {isCurrent ? (
                    event.values.map((value, index) => (
                      <circle
                        key={index}
                        cx={xFor(index)}
                        cy={yFor(value)}
                        r={hoverMonth === index ? 5 : 3.2}
                        fill="var(--el-red)"
                        onPointerEnter={() => setHoverMonth(index)}
                        onPointerLeave={() => setHoverMonth(null)}
                      />
                    ))
                  ) : (
                    <text x={xFor(event.values.length - 1) + 4} y={yFor(lastValue) + 3}
                      fontSize={10} fill={event.color} style={{ fontFamily: "ui-monospace, Menlo, monospace" }}>
                      {event.label}
                    </text>
                  )}
                </g>
              )
            })}
            {hoverMonth !== null && series[0].values[hoverMonth] !== undefined ? (
              <text
                x={Math.min(xFor(hoverMonth), PLOT.x1 - 110)}
                y={yFor(series[0].values[hoverMonth]) - 10}
                fontSize={11}
                fill="var(--el-text)"
                style={{ fontFamily: "ui-monospace, Menlo, monospace" }}
              >
                {series[0].months[hoverMonth]} {formatAnomaly(series[0].values[hoverMonth])}°C
              </text>
            ) : null}
          </svg>
        </div>
        <div className={styles.legend}>
          {series.map((event) => (
            <span key={event.label} className={styles.legendItem}>
              <span className={styles.swatchLine} style={{ borderTopColor: event.color }} />
              {event.label}
            </span>
          ))}
          <span style={{ marginLeft: "auto" }}>{c.trajectoryLatest}: {latest.season} {formatAnomaly(latestOni)}°C</span>
        </div>
        <p className={styles.note}>{c.trajectoryNote}</p>
      </div>

      <div className={styles.panel}>
        <h3 className={styles.blockTitle}>{c.riseTitle}</h3>
        <p className={styles.blockSubtitle}>{c.riseSubtitle}</p>
        {rises.map((item) => (
          <div key={item.label} className={item.label === "2026" ? styles.barRowActive : styles.barRow}>
            <span className={styles.barLabel}>{item.label}</span>
            <span className={styles.barTrack}>
              <span
                className={item.label === "2026" ? styles.barFillHot : styles.barFill}
                style={{ width: (item.rise / maxRiseValue) * 100 + "%" }}
              />
            </span>
            <span className={styles.barValue}>+{item.rise.toFixed(2)}</span>
          </div>
        ))}
        <p className={styles.note}>{c.riseNote}</p>
      </div>

      <p className={styles.sourceNote}>{c.sourceNote}</p>
    </div>
  )
}
