import type { Metadata } from "next"
import { siteConfig, pageMetadata } from "@/lib/site"
import { getDictionary, languageAlternates } from "@/lib/i18n"
import PrivacyContent from "@/components/pages/PrivacyContent"

export const metadata: Metadata = pageMetadata({
  title: "Politique de confidentialité",
  description: `Comment le site de ${siteConfig.name} traite les données : journaux serveur, Google Analytics et cookies Google AdSense. Aucun compte, aucune donnée personnelle stockée.`,
  path: "/privacy/",
  languages: languageAlternates("/privacy/"),
})

export default function PrivacyPage() {
  return <PrivacyContent locale="fr" />
}
