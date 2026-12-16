import { getDictionary, localizedPath, type Locale } from "@/lib/i18n"
import Link from "next/link"
import { siteConfig, absUrl } from "@/lib/site"

type Section = { heading: string; paragraphs: string[] }
type Policy = {
  title: string
  updated: string
  intro: string[]
  sections: Section[]
}

const EFFECTIVE = "2026-12-16"

const ADSENSE_CLIENT = "ca-pub-6875972076536189"

const CONTENT: Record<Locale, Policy> = {
  en: {
    title: "Privacy Policy",
    updated: EFFECTIVE,
    intro: [
      `This policy explains what data ${siteConfig.name}'s website (${siteConfig.url.replace("https://", "")}) collects when you visit, and how third-party services used on this site handle it. The short version: this site runs no databases and no accounts. The only data collection happens through a small number of well-known third-party services described below.`,
    ],
    sections: [
      {
        heading: "Information collected automatically",
        paragraphs: [
          "Like most websites, requests to this site generate standard server logs maintained by the hosting providers (GitHub Pages and the CDN edge). These logs contain your IP address, the requested URL, timestamps, and your browser's user-agent string. They are used only for security, abuse prevention, and aggregate traffic statistics, and are retained by the providers under their own policies.",
        ],
      },
      {
        heading: "Analytics",
        paragraphs: [
          `This site uses Google Analytics (${"G-Z8XEE5MVPC"}) to understand aggregate visitor behaviour — page views, referrers, countries, and device types. Google Analytics sets cookies and may associate your visit with your Google account if you are signed in to Google services while browsing. You can opt out with Google's official browser add-on: tools.google.com/dlpage/gaoptout.`,
        ],
      },
      {
        heading: "Advertising and Google AdSense",
        paragraphs: [
          `This site uses Google AdSense (${ADSENSE_CLIENT}) to display advertisements. Google and its partners use cookies — including the DoubleClick cookie — to serve ads based on your prior visits to this or other websites.`,
          "You may opt out of personalised advertising by visiting Google's Ads Settings (adssettings.google.com). Visitors in the European Economic Area, the United Kingdom, and Switzerland are shown a consent message powered by Google's certified Consent Management Platform before personalised ads may be served; until you consent, only non-personalised ads may be shown.",
          "Third-party vendors and ad networks may also serve ads on this site. You can visit aboutads.info to opt out of many third-party vendors' use of cookies for personalised advertising.",
        ],
      },
      {
        heading: "Data I collect directly",
        paragraphs: [
          "Nothing. There are no accounts, no comment forms that store data on this site, no newsletters, and no contact forms. If you contact me voluntarily through GitHub or social media, that conversation stays on that platform.",
        ],
      },
      {
        heading: "Third-party links and embedded content",
        paragraphs: [
          "Articles link to external websites and occasionally embed interactive data visualisations hosted on this same domain. External sites have their own privacy policies, which this site does not control.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "Under the GDPR and similar laws you may have the right to access, correct, or delete personal data held about you, and to object to or restrict certain processing. Because this site itself stores no personal data, such requests in practice concern the third-party services listed above; you can exercise them directly in those services' settings. Residents of California may opt out of the 'sale' of personal information — this site does not sell personal information.",
        ],
      },
      {
        heading: "Changes to this policy",
        paragraphs: [
          `This policy may be updated as the site's services change. The effective date at the top reflects the latest revision. Questions? Reach me on GitHub (${siteConfig.links.github}).`,
        ],
      },
    ],
  },
  "zh-TW": {
    title: "隱私權政策",
    updated: EFFECTIVE,
    intro: [
      `本政策說明您造訪 ${siteConfig.name} 的網站（${siteConfig.url.replace("https://", "")}）時會收集哪些資料，以及本站使用的第三方服務如何處理這些資料。簡單來說：本站沒有資料庫、沒有會員系統，所有資料收集都只透過下方列出的少數知名第三方服務進行。`,
    ],
    sections: [
      {
        heading: "自動收集的資訊",
        paragraphs: [
          "和大多數網站一樣，存取本站會產生標準伺服器日誌，由託管服務商（GitHub Pages 及 CDN 邊緣節點）維護。日誌包含您的 IP 位址、請求的網址、時間戳記與瀏覽器 User-Agent。這些資訊僅用於安全防護、防止濫用與整體流量統計，保留期限依各服務商自身政策。",
        ],
      },
      {
        heading: "流量分析",
        paragraphs: [
          `本站使用 Google Analytics（${"G-Z8XEE5MVPC"}）了解整體訪客行為——瀏覽量、來源、國家與裝置類型。Google Analytics 會設定 Cookie；如果您瀏覽時登入了 Google 服務，可能會與您的 Google 帳戶關聯。您可使用 Google 官方瀏覽器外掛退出：tools.google.com/dlpage/gaoptout。`,
        ],
      },
      {
        heading: "廣告與 Google AdSense",
        paragraphs: [
          `本站使用 Google AdSense（${ADSENSE_CLIENT}）展示廣告。Google 及其合作夥伴會使用 Cookie（包括 DoubleClick Cookie），根據您先前對本站或其他網站的造訪記錄投放廣告。`,
          "您可以前往 Google 廣告設定（adssettings.google.com）停用個人化廣告。來自歐洲經濟區、英國及瑞士的訪客，會先看到由 Google 認證的同意管理平台顯示的同意訊息；在您同意之前，只會顯示非個人化廣告。",
          "第三方供應商和廣告聯盟也可能在本站投放廣告。您可以造訪 aboutads.info 停用眾多第三方供應商用於個人化廣告的 Cookie。",
        ],
      },
      {
        heading: "我直接收集的資料",
        paragraphs: [
          "沒有。本站沒有會員系統、沒有會儲存資料的留言表單、沒有電子報，也沒有聯絡表單。如果您透過 GitHub 或社群媒體主動聯繫我，對話內容保留在該平台上。",
        ],
      },
      {
        heading: "第三方連結與嵌入式內容",
        paragraphs: [
          "文章會連結至外部網站，偶爾嵌入由本網域託管的互動式資料視覺化內容。外部網站有自己的隱私權政策，本站無法控制。",
        ],
      },
      {
        heading: "您的權利",
        paragraphs: [
          "依據 GDPR 及類似法律，您可能有權查閱、更正或刪除與您相關的個人資料，並反對或限制某些處理行為。由於本站本身不儲存個人資料，此類請求實際上應向上述第三方服務提出，您可以直接在那些服務的設定中操作。加州居民可選擇退出「出售」個人資訊——本站不出售個人資訊。",
        ],
      },
      {
        heading: "政策更新",
        paragraphs: [
          `隨著本站服務變更，本政策可能會更新。頂部的生效日期即為最新修訂時間。有疑問？透過 GitHub 聯繫我（${siteConfig.links.github}）。`,
        ],
      },
    ],
  },
  de: {
    title: "Datenschutzerklärung",
    updated: EFFECTIVE,
    intro: [
      `Diese Richtlinie erklärt, welche Daten beim Besuch der Website von ${siteConfig.name} (${siteConfig.url.replace("https://", "")}) erhoben werden und wie die auf dieser Seite eingesetzten Drittanbieter-Dienste damit umgehen. Kurz gesagt: Diese Website hat keine Datenbank und keine Konten. Die einzige Datenerhebung läuft über einige wenige bekannte Drittanbieter-Dienste, die unten beschrieben werden.`,
    ],
    sections: [
      {
        heading: "Automatisch erhobene Informationen",
        paragraphs: [
          "Wie bei den meisten Websites entstehen beim Aufruf Standard-Serverprotokolle, die von den Hosting-Anbietern (GitHub Pages und CDN-Kante) geführt werden. Sie enthalten IP-Adresse, angeforderte URL, Zeitstempel und den User-Agent Ihres Browsers. Sie dienen ausschließlich Sicherheit, Missbrauchsprävention und aggregierter Verkehrsanalyse; Aufbewahrung nach den Richtlinien der Anbieter.",
        ],
      },
      {
        heading: "Analyse",
        paragraphs: [
          `Diese Website nutzt Google Analytics (${"G-Z8XEE5MVPC"}), um aggregiertes Besucherverhalten zu verstehen – Seitenaufrufe, Referrer, Länder und Gerätetypen. Google Analytics setzt Cookies und kann Ihren Besuch mit Ihrem Google-Konto verknüpfen, wenn Sie bei Google-Diensten angemeldet sind. Opt-out über das offizielle Browser-Add-on: tools.google.com/dlpage/gaoptout.`,
        ],
      },
      {
        heading: "Werbung und Google AdSense",
        paragraphs: [
          `Diese Website nutzt Google AdSense (${ADSENSE_CLIENT}), um Werbung anzuzeigen. Google und seine Partner verwenden Cookies – einschließlich des DoubleClick-Cookies – um Anzeigen auf Grundlage Ihrer früheren Besuche dieser oder anderer Websites auszuliefern.`,
          "Sie können personalisierte Werbung in den Google-Anzeigeneinstellungen (adssettings.google.com) deaktivieren. Besucher aus dem Europäischen Wirtschaftsraum, dem Vereinigten Königreich und der Schweiz sehen vor personalisierter Werbung einen Hinweis der von Google zertifizierten Einwilligungsverwaltungsplattform; ohne Ihre Einwilligung erscheinen nur nicht personalisierte Anzeigen.",
          "Auch Drittanbieter und Werbenetzwerke können auf dieser Website Werbung schalten. Auf aboutads.info können Sie die Verwendung von Cookies durch viele Drittanbieter für personalisierte Werbung deaktivieren.",
        ],
      },
      {
        heading: "Daten, die ich selbst erhebe",
        paragraphs: [
          "Keine. Es gibt keine Konten, keine kommentarformulare mit Datenspeicherung, keine Newsletter und kein Kontaktformular. Wenn Sie mich freiwillig über GitHub oder soziale Medien kontaktieren, bleibt das Gespräch auf dieser Plattform.",
        ],
      },
      {
        heading: "Links und eingebettete Inhalte Dritter",
        paragraphs: [
          "Artikel verweisen auf externe Websites und betten gelegentlich interaktive Datenvisualisierungen ein, die auf derselben Domain gehostet werden. Externe Seiten haben eigene Datenschutzrichtlinien, die diese Website nicht kontrolliert.",
        ],
      },
      {
        heading: "Ihre Rechte",
        paragraphs: [
          "Nach DSGVO und ähnlichen Gesetzen haben Sie möglicherweise das Recht auf Auskunft, Berichtigung oder Löschung Ihrer personenbezogenen Daten sowie Widerspruch oder Einschränkung bestimmter Verarbeitungen. Da diese Website selbst keine personenbezogenen Daten speichert, richten sich solche Anfragen in der Praxis an die oben genannten Drittanbieter; Sie können sie direkt in deren Einstellungen ausüben. Kalifornische Bewohner können dem „Verkauf“ personenbezogener Informationen widersprechen – diese Website verkauft keine personenbezogenen Informationen.",
        ],
      },
      {
        heading: "Änderungen dieser Richtlinie",
        paragraphs: [
          `Diese Richtlinie kann aktualisiert werden, wenn sich die Dienste der Website ändern. Das Datum oben zeigt die letzte Fassung. Fragen? Erreichen Sie mich auf GitHub (${siteConfig.links.github}).`,
        ],
      },
    ],
  },
  fr: {
    title: "Politique de confidentialité",
    updated: EFFECTIVE,
    intro: [
      `Cette politique explique quelles données sont collectées lorsque vous visitez le site de ${siteConfig.name} (${siteConfig.url.replace("https://", "")}) et comment les services tiers utilisés sur ce site les traitent. En résumé : ce site n'a ni base de données ni comptes. La seule collecte de données passe par un petit nombre de services tiers bien connus, décrits ci-dessous.`,
    ],
    sections: [
      {
        heading: "Informations collectées automatiquement",
        paragraphs: [
          "Comme sur la plupart des sites, les requêtes génèrent des journaux serveur standard tenus par les hébergeurs (GitHub Pages et le CDN). Ils contiennent votre adresse IP, l'URL demandée, l'horodatage et le user-agent de votre navigateur. Ils servent uniquement à la sécurité, à la prévention des abus et aux statistiques de trafic agrégées ; leur conservation relève des politiques des fournisseurs.",
        ],
      },
      {
        heading: "Analyse d'audience",
        paragraphs: [
          `Ce site utilise Google Analytics (${"G-Z8XEE5MVPC"}) pour comprendre le comportement agrégé des visiteurs — pages vues, provenances, pays et types d'appareils. Google Analytics dépose des cookies et peut associer votre visite à votre compte Google si vous êtes connecté aux services Google. Vous pouvez refuser via l'extension officielle : tools.google.com/dlpage/gaoptout.`,
        ],
      },
      {
        heading: "Publicité et Google AdSense",
        paragraphs: [
          `Ce site utilise Google AdSense (${ADSENSE_CLIENT}) pour afficher des annonces. Google et ses partenaires utilisent des cookies — y compris le cookie DoubleClick — pour diffuser des annonces en fonction de vos visites antérieures sur ce site ou d'autres.`,
          "Vous pouvez désactiver la publicité personnalisée dans les paramètres des annonces Google (adssettings.google.com). Les visiteurs de l'Espace économique européen, du Royaume-Uni et de la Suisse voient un message de consentement fourni par la plateforme de gestion du consentement certifiée de Google ; sans votre accord, seules des annonces non personnalisées peuvent être affichées.",
          "Des tiers et des réseaux publicitaires peuvent également diffuser des annonces sur ce site. Vous pouvez visiter aboutads.info pour refuser l'utilisation de cookies personnalisés par de nombreux tiers.",
        ],
      },
      {
        heading: "Données que je collecte moi-même",
        paragraphs: [
          "Aucune. Pas de comptes, pas de formulaire de commentaires stockant des données sur ce site, pas de newsletter ni de formulaire de contact. Si vous me contactez volontairement via GitHub ou les réseaux sociaux, la conversation reste sur cette plateforme.",
        ],
      },
      {
        heading: "Liens et contenus intégrés de tiers",
        paragraphs: [
          "Les articles renvoient vers des sites externes et intègrent parfois des visualisations de données interactives hébergées sur ce même domaine. Les sites externes ont leurs propres politiques de confidentialité, que ce site ne contrôle pas.",
        ],
      },
      {
        heading: "Vos droits",
        paragraphs: [
          "Conformément au RGPD et à des lois similaires, vous pouvez demander l'accès, la rectification ou la suppression des données personnelles vous concernant, et vous opposer à ou limiter certains traitements. Comme ce site ne stocke aucune donnée personnelle, ces demandes concernent en pratique les services tiers listés ci-dessus ; vous pouvez les exercer directement dans leurs paramètres. Les résidents californiens peuvent refuser la « vente » de leurs données personnelles — ce site n'en vend pas.",
        ],
      },
      {
        heading: "Modification de cette politique",
        paragraphs: [
          `Cette politique peut être mise à jour à mesure que les services du site évoluent. La date en haut reflète la dernière révision. Des questions ? Contactez-moi sur GitHub (${siteConfig.links.github}).`,
        ],
      },
    ],
  },
}

export default function PrivacyContent({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const policy = CONTENT[locale]
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 sm:py-20">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
        {policy.title}
      </h1>
      <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
        {t.privacy.effective}: {policy.updated}
      </p>

      <div className="prose prose-zinc mt-8 dark:prose-invert prose-headings:tracking-tight prose-a:font-medium prose-a:text-accent">
        {policy.intro.map((paragraph) => (
          <p key={paragraph.slice(0, 16)}>{paragraph}</p>
        ))}

        {policy.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 16)}>{paragraph}</p>
            ))}
          </section>
        ))}

        <p>
          <Link href={localizedPath(locale, "/")}>{t.privacy.backHome}</Link>
        </p>
      </div>
    </div>
  )
}

