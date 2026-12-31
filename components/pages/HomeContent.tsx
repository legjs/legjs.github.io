import Link from "next/link"
import { siteConfig, absUrl } from "@/lib/site"
import { getDictionary, fmt, formatDate, localizedPath, type Locale } from "@/lib/i18n"
import { getAllPosts } from "@/lib/posts"
import { getAllProjects } from "@/lib/projects"
import ProjectCard from "@/components/ProjectCard"
import JsonLd from "@/components/JsonLd"
import { ArrowIcon, GitHubIcon, MailIcon, RssIcon, XIcon } from "@/components/Icons"
import TagList from "@/components/TagList"

export default async function HomeContent({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const link = (path: string) => localizedPath(locale, path)
  const posts = getAllPosts({ locale })
  const lead = posts[0]
  const rest = posts.slice(1, 5)
  const projects = getAllProjects()
    .filter((p) => p.featured)
    .slice(0, 3)

  const socials = [
    siteConfig.links.github ? { href: siteConfig.links.github, label: "GitHub", Icon: GitHubIcon } : null,
    siteConfig.links.twitter ? { href: siteConfig.links.twitter, label: "X", Icon: XIcon } : null,
    siteConfig.links.email ? { href: siteConfig.links.email, label: "Email", Icon: MailIcon } : null,
  ].filter(Boolean) as { href: string; label: string; Icon: typeof GitHubIcon }[]

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: siteConfig.title,
          description: siteConfig.description,
          url: absUrl(localizedPath(locale, "/")),
          isPartOf: { "@type": "WebSite", name: siteConfig.name, url: absUrl("/") },
        }}
      />

      <div className="mx-auto max-w-5xl px-6">
        {/* Opening: name, tagline, actions */}
        <section className="pb-16 pt-20 sm:pb-20 sm:pt-28">
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl dark:text-zinc-50">
            {siteConfig.name}
            <span className="text-accent">.</span>
          </h1>
          <p className="mt-5 max-w-xl text-xl leading-relaxed text-zinc-600 dark:text-zinc-400">
            {siteConfig.tagline}
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-500 dark:text-zinc-500">
            {t.home.heroNote}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={link("/projects")}
              className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
            >
              {t.home.viewWork} <ArrowIcon />
            </Link>
            <Link
              href={link("/blog")}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-medium text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-500 dark:hover:text-zinc-100"
            >
              {t.home.readBlog}
            </Link>
            <span className="ml-1 flex items-center gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label={label}
                  className="text-zinc-400 transition hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-100"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
              <Link
                href="/rss.xml"
                aria-label="RSS feed"
                className="text-zinc-400 transition hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-100"
              >
                <RssIcon className="h-5 w-5" />
              </Link>
            </span>
          </div>
        </section>

        {/* Lead story + side list */}
        {lead ? (
          <section
            className="border-t border-zinc-200/70 py-14 dark:border-zinc-800/70"
            aria-labelledby="lead-heading"
          >
            <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
              <article>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500 dark:text-zinc-500">
                  <time dateTime={lead.date}>{formatDate(locale, lead.date)}</time>
                  <span aria-hidden="true">·</span>
                  <span>{fmt(t.post.minRead, { count: lead.readingTime })}</span>
                </div>
                <h2 id="lead-heading" className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                  <Link
                    href={localizedPath(locale, `/blog/${lead.slug}`)}
                    className="text-zinc-900 transition hover:text-accent dark:text-zinc-50"
                  >
                    {lead.title}
                  </Link>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {lead.description}
                </p>
                <div className="mt-4">
                  <TagList tags={lead.tags} locale={locale} ariaLabel={t.tags.aria} />
                </div>
              </article>

              <div>
                <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                  {t.home.latestWriting}
                </h2>
                <ul className="mt-4 divide-y divide-zinc-200/70 dark:divide-zinc-800/70">
                  {rest.map((post) => (
                    <li key={post.slug} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-500">
                        <time dateTime={post.date}>{formatDate(locale, post.date)}</time>
                      </div>
                      <h3 className="mt-1 text-base font-semibold leading-snug">
                        <Link
                          href={localizedPath(locale, `/blog/${post.slug}`)}
                          className="text-zinc-900 transition hover:text-accent dark:text-zinc-100"
                        >
                          {post.title}
                        </Link>
                      </h3>
                    </li>
                  ))}
                </ul>
                <Link
                  href={link("/blog")}
                  className="mt-4 inline-block text-sm font-medium text-accent transition hover:underline"
                >
                  {t.home.allPosts}
                </Link>
              </div>
            </div>
          </section>
        ) : null}

        {/* Featured projects */}
        <section className="border-t border-zinc-200/70 py-14 dark:border-zinc-800/70" aria-labelledby="projects-heading">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 id="projects-heading" className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                {t.home.featuredProjects}
              </h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-500">
                {t.home.featuredProjectsNote}
              </p>
            </div>
            <Link
              href={link("/projects")}
              className="hidden text-sm font-medium text-accent transition hover:underline sm:block"
            >
              {t.home.allProjects}
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} locale={locale} />
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
