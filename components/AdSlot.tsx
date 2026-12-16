"use client"

import { useEffect } from "react"
import { siteConfig } from "@/lib/site"

declare global {
  interface Window {
    adsbygoogle?: unknown[]
  }
}

type Props = {
  slot: string
  /** "auto" = responsive display unit; "fluid" = native in-article unit */
  layout?: "auto" | "fluid"
  className?: string
  label?: string
}

export default function AdSlot({ slot, layout = "auto", className, label }: Props) {
  const enabled = Boolean(slot)

  useEffect(() => {
    if (!enabled) return
    try {
      window.adsbygoogle = window.adsbygoogle || []
      window.adsbygoogle.push({})
    } catch {
      // AdSense script not ready yet — it retries on load
    }
  }, [enabled, slot])

  if (!enabled) return null

  return (
    <aside
      className={className ?? "my-10 not-prose"}
      aria-label={label ?? "Advertisement"}
    >
      <p className="mb-1 text-[10px] uppercase tracking-wider text-zinc-400 dark:text-zinc-600">
        Advertisement
      </p>
      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={siteConfig.adsense.client}
        data-ad-slot={slot}
        {...(layout === "fluid"
          ? { "data-ad-layout": "in-article", "data-ad-format": "fluid" }
          : { "data-ad-format": "auto", "data-full-width-responsive": "true" })}
      />
    </aside>
  )
}
