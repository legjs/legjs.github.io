import { siteConfig } from "@/lib/site"

export default function A7sScript() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: "window.a7s=window.a7s||function(){(window.a7s.q=window.a7s.q||[]).push(arguments)};",
        }}
      />
      <script
        defer
        data-site={siteConfig.analytics.a7sSite}
        data-scroll-depth
        data-outbound-links
        data-url-privacy="standard"
        referrerPolicy="no-referrer"
        src="https://a7s.ai/js/a7s-privacy.js"
      />
    </>
  )
}
