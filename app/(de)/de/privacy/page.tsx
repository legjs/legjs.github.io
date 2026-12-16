import type { Metadata } from "next"
import { siteConfig, pageMetadata } from "@/lib/site"
import { getDictionary, languageAlternates } from "@/lib/i18n"
import PrivacyContent from "@/components/pages/PrivacyContent"

export const metadata: Metadata = pageMetadata({
  title: "Datenschutzerklärung",
  description: `Wie die Website von ${siteConfig.name} mit Daten umgeht: Serverprotokolle, Google Analytics und Google-AdSense-Cookies. Keine Konten, keine gespeicherten personenbezogenen Daten.`,
  path: "/privacy/",
  languages: languageAlternates("/privacy/"),
})

export default function PrivacyPage() {
  return <PrivacyContent locale="de" />
}
