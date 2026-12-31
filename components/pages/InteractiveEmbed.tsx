"use client"

import dynamic from "next/dynamic"
import type { Locale } from "@/lib/i18n"
import { useEffect, useRef } from "react"
import { track } from "@/lib/a7s"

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
  const ref = useRef<HTMLDivElement>(null)
  const sent = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onInteract = () => {
      if (sent.current) return
      sent.current = true
      track("interactive_engaged", { slug, widget: slug })
    }
    el.addEventListener("click", onInteract, true)
    el.addEventListener("input", onInteract, true)
    el.addEventListener("change", onInteract, true)
    return () => {
      el.removeEventListener("click", onInteract, true)
      el.removeEventListener("input", onInteract, true)
      el.removeEventListener("change", onInteract, true)
    }
  }, [slug])

  switch (slug) {
    case "ev-charging-europe":
      return <div ref={ref}><ChargingEurope basePath={basePath} language={locale} /></div>
    case "europe-earthquakes-ten-years":
      return <div ref={ref}><EarthquakePulse basePath={basePath} locale={locale} /></div>
    case "hk-ev-charging":
      return <div ref={ref}><HkEvCharging basePath={basePath} locale={locale} /></div>
    case "el-nino-history-in-data":
      return <div ref={ref}><ElNinoPulse basePath={basePath} locale={locale} /></div>
    case "el-nino-explained":
      return <div ref={ref}><ElNinoExplainer locale={locale} /></div>
    case "el-nino-2026-the-strongest-on-record":
      return <div ref={ref}><ElNino2026Dashboard locale={locale} /></div>
    case "el-nino-2026-summer-heat-winter-cold-extremes":
      return <div ref={ref}><ElNino2026Extremes locale={locale} /></div>
    case "el-nino-peak-three-numbers":
      return <div ref={ref}><ElNinoPeakMeters locale={locale} /></div>
    default:
      return null
  }
}
