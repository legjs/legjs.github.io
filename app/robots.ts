import type { MetadataRoute } from "next"
import { absUrl } from "@/lib/site"

export const dynamic = "force-static"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Paths that must never be crawled: /lib/ is a WASM-directory example
        // mentioned in a tutorial code block (Google extracts it as a URL and
        // hits a 404); /cdn-cgi/ is Cloudflare's own edge namespace (its email
        // protection rewrite produces crawlable 404 links).
        disallow: ["/lib/", "/cdn-cgi/"],
      },
      // AI search and answer engines: explicitly allowed. These fetch pages to
      // ground live answers with citations, which is the traffic this site
      // wants. Listed by name so a CDN template change cannot silently block
      // them, and because crawlers pick the most specific matching group.
      {
        userAgent: ["OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Perplexity-User"],
        allow: "/",
        disallow: ["/lib/", "/cdn-cgi/"],
      },
      // Model-training crawlers: not allowed. Training is a one-time copy with
      // no traffic returned to the site, unlike the answer engines above.
      {
        userAgent: [
          "GPTBot",
          "ClaudeBot",
          "Claude-Web",
          "anthropic-ai",
          "CCBot",
          "Google-Extended",
          "GoogleOther",
          "Applebot-Extended",
          "Bytespider",
          "Amazonbot",
          "meta-externalagent",
          "cohere-ai",
          "Diffbot",
          "omgili",
        ],
        disallow: "/",
      },
    ],
    sitemap: absUrl("/sitemap.xml"),
    // No `host:` directive: it is a Yandex-only extension that Googlebot
    // ignores, and Search Console reports it as a warning
    // ("Googlebot 忽略的规则 (line N)").
  }
}
