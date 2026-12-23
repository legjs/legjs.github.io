"use client"

import styles from "./ElNinoPeakMeters.module.css"
import bundleJson from "@/public/interactive/el-nino/data/bundle.json"
import { getDictionary, type Locale } from "@/lib/i18n"

type Bundle = {
  oni: { months: string[]; values: number[]; seasons: string[] }
}

const bundle = bundleJson as unknown as Bundle

/** Peak values published for this one event under different indices. */
const METERS = [
  { key: "nino34", value: 3.34, scale: 3.8, color: "var(--el-red)" },
  { key: "nino3", value: 4.6, scale: 5.2, color: "var(--el-amber)" },
  { key: "oni", value: 2.73, scale: 3.8, color: "var(--el-blue)" },
]

const W = 760
const H = 300
const PLOT = { x0: 52, x1: 736, y0: 20, y1: 240 }

function yFor(value: number) {
  return PLOT.y1 - (value / 3) * (PLOT.y1 - PLOT.y0)
}

export default function ElNinoPeakMeters({ locale = "en" }: { locale?: Locale }) {
  const c = getDictionary(locale).elNinoPeak

  const months = bundle.oni.months
  const values = bundle.oni.values
  const startIndex = Math.max(0, months.indexOf("2026-01"))
  const points = months.slice(startIndex).map((month, offset) => ({ month, value: values[startIndex + offset] }))
  const xFor = (index: number) => PLOT.x0 + (index / Math.max(1, points.length - 1)) * (PLOT.x1 - PLOT.x0)
  const latest = points[points.length - 1]

  return (
    <div className={styles.root} id="explore-el-nino-peak">
      <div className={styles.panel}>
        <h3 className={styles.blockTitle}>{c.metersTitle}</h3>
        <p className={styles.blockSubtitle}>{c.metersSubtitle}</p>
        {METERS.map((meter) => {
          const width = Math.min(100, (meter.value / meter.scale) * 100)
          const threshold = meter.key === "oni" ? (2.5 / meter.scale) * 100 : null
          return (
            <div key={meter.key} className={styles.meter}>
              <span className={styles.meterLabel}>
                {c[`${meter.key}Label` as keyof typeof c]}
                <span className={styles.meterAgency}>{c[`${meter.key}Agency` as keyof typeof c]}</span>
              </span>
              <span className={styles.track}>
                <span className={styles.fill} style={{ width: `${width}%`, background: meter.color }} />
                {threshold !== null ? <span className={styles.threshold} style={{ left: `${threshold}%` }} /> : null}
              </span>
              <span className={styles.meterValue}>+{meter.value.toFixed(2)}°C</span>
            </div>
          )
        })}
        <p className={styles.note}>{c.metersNote}</p>
      </div>

      <div className={styles.panel}>
        <h3 className={styles.blockTitle}>{c.climbTitle}</h3>
        <p className={styles.blockSubtitle}>{c.climbSubtitle}</p>
        <div className={styles.chartWrap}>
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={c.climbAria}>
            {[3, 2.5, 2, 1.5, 1, 0.5, 0].map((value) => (
              <g key={value}>
                <line
                  x1={PLOT.x0}
                  x2={PLOT.x1}
                  y1={yFor(value)}
                  y2={yFor(value)}
                  stroke={value === 0 ? "var(--el-muted)" : "var(--el-border)"}
                  strokeWidth={1}
                  strokeDasharray={value === 0.5 || value === 2.5 ? "4 3" : undefined}
                />
                <text x={PLOT.x0 - 8} y={yFor(value) + 3} textAnchor="end" fontSize={9} fill="var(--el-faint)"
                  style={{ fontFamily: "ui-monospace, Menlo, monospace" }}>
                  {value > 0 ? `+${value}` : value}
                </text>
              </g>
            ))}
            <text x={PLOT.x0 - 8} y={PLOT.y0 - 6} textAnchor="start" fontSize={9} fill="var(--el-faint)">
              {c.climbAxis}
            </text>
            <polyline
              points={points.map((point, index) => `${xFor(index)},${yFor(point.value)}`).join(" ")}
              fill="none"
              stroke="var(--el-red)"
              strokeWidth={2.6}
              strokeLinejoin="round"
            />
            {points.map((point, index) => (
              <circle key={point.month} cx={xFor(index)} cy={yFor(point.value)} r={3.2} fill="var(--el-red)" />
            ))}
            {points.map((point, index) => (
              index % 2 === 0 || index === points.length - 1 ? (
                <text key={`${point.month}-x`} x={xFor(index)} y={PLOT.y1 + 18} textAnchor="middle" fontSize={9}
                  fill="var(--el-faint)" style={{ fontFamily: "ui-monospace, Menlo, monospace" }}>
                  {point.month.slice(2)}
                </text>
              ) : null
            ))}
            <text x={xFor(points.length - 1)} y={yFor(latest.value) - 12} textAnchor="end" fontSize={11}
              fill="var(--el-text)" style={{ fontFamily: "ui-monospace, Menlo, monospace", fontWeight: 600 }}>
              {latest.month} +{latest.value.toFixed(2)}
            </text>
          </svg>
        </div>
        <p className={styles.note}>{c.climbNote}</p>
      </div>

      <p className={styles.sourceNote}>{c.sourceNote}</p>
    </div>
  )
}
