import type { Metadata } from "next"
import RedirectPage from "@/components/RedirectPage"

export const metadata: Metadata = {
  title: "Data moved",
  robots: { index: false, follow: true },
}

export default function SummaryJsonPage() {
  return (
    <RedirectPage
      to="/interactive/ev-charging-europe/data/summary.json"
      title="The summary now lives with the explorer."
    />
  )
}
