"use client"

import dynamic from "next/dynamic"
import type { Locale } from "@/lib/i18n"

const ChargingEurope = dynamic(() => import("@/components/ChargingEurope"), { ssr: false })
const EarthquakePulse = dynamic(() => import("@/components/EarthquakePulse"), { ssr: false })
const HkEvCharging = dynamic(() => import("@/components/HkEvCharging"), { ssr: false })
const ElNinoPulse = dynamic(() => import("@/components/ElNinoPulse"), { ssr: false })
const ElNinoExplainer = dynamic(() => import("@/components/ElNinoExplainer"), { ssr: false })
const ElNino2026Dashboard = dynamic(() => import("@/components/ElNino2026Dashboard"), { ssr: false })
const ElNino2026Extremes = dynamic(() => import("@/components/ElNino2026Extremes"), { ssr: false })
const ElNinoPeakMeters = dynamic(() => import("@/components/ElNinoPeakMeters"), { ssr: false })

type Props = {
  slug: NonNullable<import("@/lib/posts").Post["interactive"]>
  basePath: string
  locale: Locale
}

export default function InteractiveEmbed({ slug, basePath, locale }: Props) {
  switch (slug) {
    case "ev-charging-europe":
      return <ChargingEurope basePath={basePath} language={locale} />
    case "europe-earthquakes-ten-years":
      return <EarthquakePulse basePath={basePath} locale={locale} />
    case "hk-ev-charging":
      return <HkEvCharging basePath={basePath} locale={locale} />
    case "el-nino-history-in-data":
      return <ElNinoPulse basePath={basePath} locale={locale} />
    case "el-nino-explained":
      return <ElNinoExplainer locale={locale} />
    case "el-nino-2026-the-strongest-on-record":
      return <ElNino2026Dashboard locale={locale} />
    case "el-nino-2026-summer-heat-winter-cold-extremes":
      return <ElNino2026Extremes locale={locale} />
    case "el-nino-peak-three-numbers":
      return <ElNinoPeakMeters locale={locale} />
    default:
      return null
  }
}
