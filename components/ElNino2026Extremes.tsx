"use client"

import styles from "./ElNino2026Extremes.module.css"
import bundleJson from "@/public/interactive/el-nino-2026-extremes/data/bundle.json"
import { getDictionary, type Locale } from "@/lib/i18n"

type Point = {
  id: string; cc: string; lat: number; lon: number
  summerDelta: number; winterDelta: number
  summerRec: boolean; winterRec: boolean; years: number
}

type Bundle = {
  meta: { generatedAt: string }
  totals: { stations: number; countries: number }
  summer: { records: number; total: number; share: number; recordLatMean: number; allLatMean: number; byCountry: Record<string, number> }
  winter: { records: number; total: number; share: number; recordLatMean: number; allLatMean: number; byCountry: Record<string, number> }
  points: Point[]
}

const bundle = bundleJson as unknown as Bundle
const points = bundle.points

const BANDS: { key: "tropical" | "north-mid" | "south" | "south-mid"; label: string }[] = [
  { key: "tropical", label: "0–30°N" },
  { key: "north-mid", label: "30–70°N" },
  { key: "south", label: "0–30°S" },
  { key: "south-mid", label: "30–70°S" },
]

function bandOf(point: Point) {
  const abs = Math.abs(point.lat)
  if (abs < 30) return point.lat >= 0 ? "tropical" : "south"
  return point.lat >= 0 ? "north-mid" : "south-mid"
}

const PROJECT = { w: 900, h: 450 }
const project = (lat: number, lon: number) => ({
  x: ((lon + 180) / 360) * PROJECT.w,
  y: ((90 - lat) / 180) * PROJECT.h,
})

export default function ElNino2026Extremes({ locale = "en" }: { locale?: Locale }) {
  const c = getDictionary(locale).elNino2026Extremes
  const { summer, winter } = bundle
  const maxShare = Math.max(summer.share, winter.share)

  const bandRows = BANDS.map((band) => {
    const sub = points.filter((point) => bandOf(point) === band.key)
    return {
      ...band,
      n: sub.length,
      summer: sub.filter((point) => point.summerRec).length,
      winter: sub.filter((point) => point.winterRec).length,
    }
  })

  const topSummer = Object.entries(summer.byCountry).slice(0, 5)
  const topWinter = Object.entries(winter.byCountry).slice(0, 5)

  return (
    <div className={styles.root} id="explore-el-nino-2026-extremes">
      <div className={styles.panel}>
        <div className={styles.split}>
          <div className={styles.side}>
            <p className={styles.sideTitle}>{c.summerTitle}</p>
            <p className={`${styles.sideValue} ${styles.warm}`}>{summer.records}<span className={styles.sideUnit}>{c.stations}</span></p>
            <p className={styles.sideSub}>{c.shareOf.replace("{share}", summer.share.toFixed(1)).replace("{total}", String(summer.total))}</p>
          </div>
          <div className={styles.side}>
            <p className={styles.sideTitle}>{c.winterTitle}</p>
            <p className={`${styles.sideValue} ${styles.cold}`}>{winter.records}<span className={styles.sideUnit}>{c.stations}</span></p>
            <p className={styles.sideSub}>{c.shareOf.replace("{share}", winter.share.toFixed(1)).replace("{total}", String(winter.total))}</p>
          </div>
        </div>
        <p className={styles.note}>{c.headlineNote.replace("{ratio}", (summer.share / winter.share).toFixed(1))}</p>
      </div>

      <div className={styles.panel}>
        <h3 className={styles.blockTitle}>{c.compareTitle}</h3>
        <p className={styles.blockSubtitle}>{c.compareSubtitle}</p>
        {[{ key: "summer", label: c.summerBar, value: summer, cls: styles.warm }, { key: "winter", label: c.winterBar, value: winter, cls: styles.cold }].map((row) => (
          <div key={row.key} style={{ marginBottom: "0.7rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8125rem", marginBottom: "0.25rem" }}>
              <span>{row.label}</span>
              <span style={{ fontFamily: "ui-monospace, Menlo, monospace" }}>{row.value.share.toFixed(1)}%</span>
            </div>
            <div style={{ height: "1.1rem", borderRadius: "0.25rem", background: "color-mix(in oklch, var(--el-neutral) 20%, transparent)", overflow: "hidden" }}>
              <div style={{ width: `${(row.value.share / maxShare) * 100}%`, height: "100%", background: row.key === "summer" ? "var(--el-red)" : "var(--el-blue)", opacity: 0.85 }} />
            </div>
          </div>
        ))}
        <div className={styles.legend}>
          {topSummer.map(([cc, n]) => (<span key={"s" + cc} className={styles.legendItem}><span className={`${styles.dot}`} style={{ background: "var(--el-red)" }} />{c.topSummer.replace("{cc}", cc).replace("{n}", String(n))}</span>))}
        </div>
        <div className={styles.legend}>
          {topWinter.map(([cc, n]) => (<span key={"w" + cc} className={styles.legendItem}><span className={`${styles.dot}`} style={{ background: "var(--el-blue)" }} />{c.topWinter.replace("{cc}", cc).replace("{n}", String(n))}</span>))}
        </div>
        <p className={styles.note}>{c.compareNote}</p>
      </div>

      <div className={styles.panel}>
        <h3 className={styles.blockTitle}>{c.bandTitle}</h3>
        <p className={styles.blockSubtitle}>{c.bandSubtitle}</p>
        <div className={styles.chartWrap}>
          <svg viewBox="0 0 640 220" role="img" aria-label={c.bandAria}>
            {[0, 50, 100, 150, 200].map((y) => (<line key={y} x1={90} x2={620} y1={30 + y * 0.8} y2={30 + y * 0.8} stroke="var(--el-border)" strokeWidth={1} />))}
            {bandRows.map((row, index) => {
              const y = 30 + index * 45
              const max = Math.max(1, ...bandRows.map((item) => item.n))
              const wSummer = (row.summer / max) * 220
              const wWinter = (row.winter / max) * 220
              return (
                <g key={row.key}>
                  <text x={84} y={y + 14} textAnchor="end" fontSize={11} fill="var(--el-muted)" style={{ fontFamily: "ui-monospace, Menlo, monospace" }}>{row.label}</text>
                  <rect x={96} y={y} width={Math.max(2, wSummer)} height={14} fill="var(--el-red)" opacity={0.85} rx={2} />
                  <rect x={96} y={y + 18} width={Math.max(2, wWinter)} height={14} fill="var(--el-blue)" opacity={0.85} rx={2} />
                  <text x={96 + Math.max(2, wSummer) + 6} y={y + 11} fontSize={10} fill="var(--el-red)" style={{ fontFamily: "ui-monospace, Menlo, monospace" }}>{row.summer}</text>
                  <text x={96 + Math.max(2, wWinter) + 6} y={y + 29} fontSize={10} fill="var(--el-blue)" style={{ fontFamily: "ui-monospace, Menlo, monospace" }}>{row.winter}</text>
                  <text x={620} y={y + 11} textAnchor="end" fontSize={10} fill="var(--el-faint)">{c.bandOf.replace("{n}", String(row.n))}</text>
                </g>
              )
            })}
          </svg>
        </div>
        <p className={styles.note}>{c.bandNote.replace("{lat}", summer.recordLatMean.toFixed(0)).replace("{all}", summer.allLatMean.toFixed(0))}</p>
      </div>

      <div className={styles.panel}>
        <h3 className={styles.blockTitle}>{c.mapTitle}</h3>
        <p className={styles.blockSubtitle}>{c.mapSubtitle}</p>
        <div className={styles.chartWrap}>
          <svg viewBox={`0 0 ${PROJECT.w} ${PROJECT.h}`} role="img" aria-label={c.mapAria}>
            <rect x={0} y={0} width={PROJECT.w} height={PROJECT.h} fill="var(--el-surface-2)" />
            {[-60, -30, 0, 30, 60].map((lat) => (<line key={lat} x1={0} x2={PROJECT.w} y1={project(lat, 0).y} y2={project(lat, 0).y} stroke="var(--el-border)" strokeWidth={1} strokeDasharray={lat === 0 ? "" : "4 4"} />))}
            {points.map((point) => {
              const { x, y } = project(point.lat, point.lon)
              const isRecord = point.summerRec
              return <circle key={point.id} cx={x} cy={y} r={isRecord ? 5 : 2.2} fill={isRecord ? "var(--el-red)" : "var(--el-neutral)"} opacity={isRecord ? 0.95 : 0.55}>
                {isRecord ? <title>{`${point.cc} · ${point.lat}°, ${point.lon}° · +${point.summerDelta}°C`}</title> : null}
              </circle>
            })}
          </svg>
        </div>
        <div className={styles.legend}>
          <span className={styles.legendItem}><span className={styles.dot} style={{ background: "var(--el-red)" }} />{c.legendRecord}</span>
          <span className={styles.legendItem}><span className={styles.dot} style={{ background: "var(--el-neutral)" }} />{c.legendStation}</span>
        </div>
        <p className={styles.note}>{c.mapNote}</p>
      </div>

      <p className={styles.sourceNote}>{c.sourceNote.replace("{stations}", String(bundle.totals.stations)).replace("{countries}", String(bundle.totals.countries))}</p>
    </div>
  )
}
