import type { Metadata } from "next"
import { siteConfig, pageMetadata } from "@/lib/site"
import { getDictionary, languageAlternates } from "@/lib/i18n"
import PrivacyContent from "@/components/pages/PrivacyContent"

export const metadata: Metadata = pageMetadata({
  title: "隱私權政策",
  description: `${siteConfig.name} 的網站如何處理資料：伺服器日誌、Google Analytics 與 Google AdSense Cookie。沒有會員系統，不儲存個人資料。`,
  path: "/privacy/",
  languages: languageAlternates("/privacy/"),
})

export default function PrivacyPage() {
  return <PrivacyContent locale="zh-TW" />
}
