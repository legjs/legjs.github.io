/**
 * Post-build fixes for the static export (runs after `next build`).
 *
 * 1. OG images: Next's static export writes `opengraph-image-<hash>` files
 *    (no extension) while the metadata references the un-hashed route path
 *    (`/opengraph-image`, `/blog/<slug>/opengraph-image`, …). On static hosts
 *    the un-hashed path 404s, so every page's og:image / twitter:image is
 *    broken. We copy each hashed image to:
 *      - a stable, extension-correct path under /og/ (referenced by metadata)
 *      - the un-hashed sibling path (covers any Next-generated reference)
 *
 * 2. Redirects: EdgeOne Pages reads the repo-level `edgeone.json`, which
 *    already 301s every page route to its trailing-slash form. We deliberately
 *    do not emit `_redirects`: EdgeOne applied those slashless rules to
 *    query-string URLs, turning `/blog/?utm=...` into `/blog/?utm=.../`.
 */
import { mkdir, copyFile, writeFile, readFile, rm, readdir } from "node:fs/promises"
import { existsSync, readdirSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { join } from "node:path"

const out = fileURLToPath(new URL("../out/", import.meta.url))

/** Find the single `opengraph-image-<hash>` file inside a directory. */
function hashedOgImage(dir) {
  if (!existsSync(dir)) return undefined
  const names = readdirSyncSafe(dir)
  return names.find((n) => /^opengraph-image-[0-9a-z]+$/i.test(n))
}

function readdirSyncSafe(dir) {
  try {
    return readdirSync(dir)
  } catch {
    return []
  }
}

// ── 1. OG images ────────────────────────────────────────────────────────────

const ogDir = join(out, "og")
await mkdir(join(ogDir, "blog"), { recursive: true })
await mkdir(join(ogDir, "projects"), { recursive: true })

const rootImage = hashedOgImage(out)
if (rootImage) {
  await copyFile(join(out, rootImage), join(ogDir, "home.png"))
  await copyFile(join(out, rootImage), join(ogDir, "default.png"))
  // Un-hashed sibling for any Next-generated metadata reference.
  await copyFile(join(out, rootImage), join(out, "opengraph-image"))
}

for (const section of ["blog", "projects"]) {
  const sectionDir = join(out, section)
  if (!existsSync(sectionDir)) continue
  for (const slug of readdirSync(sectionDir)) {
    const dir = join(sectionDir, slug)
    const image = hashedOgImage(dir)
    if (!image) continue
    await copyFile(join(dir, image), join(ogDir, section, `${slug}.png`))
    await copyFile(join(dir, image), join(dir, "opengraph-image"))
  }
}
console.log("OG images stabilized under /og/ (+ un-hashed siblings).")

// ── 2. Redirect shims ───────────────────────────────────────────────────────
//
// Old CDN-config redirects are now real pages (app/(en)/data, /lib/libredwg).
// GitHub Pages writes them as `<dir>/index.html`, so a slashless URL gets one
// 301 to the slashed form before the shim forwards on. That extra hop is
// accepted: a file and a directory cannot share a name on a static host, so
// the slashless form cannot serve the shim directly.

// A stale copy from an older build must not survive and shadow the new rules.
await rm(join(out, "_redirects"), { force: true })
console.log("Redirect shims emitted as static pages; no _redirects file.")

// ── 2b. Lowercase hrefLang → hreflang ──────────────────────────────────────
//
// React 19 emits the camelCase `hrefLang` attribute verbatim, which is not
// valid HTML — Google reads `hreflang`. Rewrite it in every exported HTML
// file so alternate-language links are understood by crawlers.
let hreflangFiles = 0
async function fixHreflang(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      await fixHreflang(full)
    } else if (entry.name.endsWith(".html")) {
      const html = await readFile(full, "utf8")
      if (html.includes("hrefLang=")) {
        await writeFile(full, html.replaceAll("hrefLang=", "hreflang="))
        hreflangFiles += 1
      }
    }
  }
}
await fixHreflang(out)
console.log(`hreflang attribute lowercased in ${hreflangFiles} files.`)

// ── 3. EV report bundle fixes ───────────────────────────────────────────────
//
// The supplied report links to site-root-relative /data/… paths that don't
// exist (the data lives under /interactive/ev-charging-europe/data/) and to
// "/" for "return to interactive map". Crawlers don't run the iframe wrapper's
// click-rewrite script, so those raw hrefs produce the 404s Search Console
// flags. Rewrite them to the real deployed paths in the exported copies.
//
// Also: the raw authoring bundle (dist/index.html) ships with the ask/publish
// UI and no robots meta — it must never be indexed (only the cleaned reader
// is, via the iframe wrapper).

const reportDir = join(out, "interactive/ev-charging-europe/en/analysis-report/dist")
const dataRootPath = "/interactive/ev-charging-europe"
const reportFixes = [
  [/\(\/data\/stations\.csv\)/g, `(${dataRootPath}/data/stations.csv.gz)`],
  [/\(\/data\/summary\.json\)/g, `(${dataRootPath}/data/summary.json)`],
  [/\(\/\)/g, `(${dataRootPath}/en/)`],
]

for (const name of ["index.html", "reader.html"]) {
  const file = join(reportDir, name)
  if (!existsSync(file)) continue
  let html = await readFile(file, "utf8")
  for (const [pattern, replacement] of reportFixes) html = html.replace(pattern, replacement)
  if (name === "index.html" && !/name="robots"/i.test(html)) {
    html = html.replace(/<head([^>]*)>/i, '<head$1><meta name="robots" content="noindex,nofollow">')
  }
  await writeFile(file, html)
}
console.log("EV report bundle: data links fixed, raw bundle noindexed.")
