import type { Metadata } from "next"
import RedirectPage from "@/components/RedirectPage"

export const metadata: Metadata = {
  title: "Data moved",
  robots: { index: false, follow: true },
}

export default function StationsCsvPage() {
  return (
    <RedirectPage
      to="/interactive/ev-charging-europe/data/stations.csv.gz"
      title="The station list is served gzipped."
    />
  )
}
