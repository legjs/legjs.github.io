import Link from "next/link"

/**
 * Static stand-in for a server-side 301.
 *
 * The site used to run behind a CDN whose config did these redirects at the
 * edge. GitHub Pages serves static files only, so each old URL becomes a tiny
 * HTML page that forwards on. `meta refresh` runs without JavaScript and is
 * followed by browsers, while the canonical link and noindex keep the shim out
 * of search results in favour of the real destination.
 */
export default function RedirectPage({ to, title }: { to: string; title: string }) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <div className="mx-auto max-w-2xl px-6 py-20">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{title}</p>
        <p className="mt-3 text-lg">
          <Link href={to} className="text-accent underline">
            Continue to {to}
          </Link>
        </p>
      </div>
    </>
  )
}
