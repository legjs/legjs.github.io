import type { Metadata } from "next"
import RedirectPage from "@/components/RedirectPage"

export const metadata: Metadata = {
  title: "Moved to the tutorial",
  robots: { index: false, follow: true },
}

export default function LibreDwgPage() {
  return <RedirectPage to="/blog/dwg-to-kml-in-the-browser/" title="libredwg is explained in the tutorial." />
}
