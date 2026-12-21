import type { Metadata } from "next"
import RedirectPage from "@/components/RedirectPage"

export const metadata: Metadata = {
  title: "Data moved",
  robots: { index: false, follow: true },
}

export default function DataPage() {
  return <RedirectPage to="/interactive/ev-charging-europe/" title="The data now lives with the explorer." />
}
