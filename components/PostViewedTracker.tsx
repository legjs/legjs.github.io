"use client"

import { useEffect } from "react"
import { track } from "@/lib/a7s"

/** Fires once per post view — the A7s script counts page views itself. */
export default function PostViewedTracker({
  slug,
  locale,
  interactive,
}: {
  slug: string
  locale: string
  interactive: boolean
}) {
  useEffect(() => {
    track("post_viewed", { slug, locale, interactive })
  }, [slug, locale, interactive])

  return null
}
