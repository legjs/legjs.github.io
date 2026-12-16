import { siteConfig } from "@/lib/site"

export default function AdSenseScript() {
  return (
    <script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${siteConfig.adsense.client}`}
      crossOrigin="anonymous"
    />
  )
}
