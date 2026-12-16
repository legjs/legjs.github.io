import type { Metadata } from "next"
import { siteConfig, pageMetadata } from "@/lib/site"
import { getDictionary, languageAlternates } from "@/lib/i18n"
import PrivacyContent from "@/components/pages/PrivacyContent"

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${siteConfig.name}'s website handles data: server logs, Google Analytics, and Google AdSense cookies. No accounts, no stored personal data.`,
  path: "/privacy/",
  languages: languageAlternates("/privacy/"),
})

export default function PrivacyPage() {
  return <PrivacyContent locale="en" />
}
