import { site } from '../../site/content'
import { Reveal } from './Reveal'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer
      id="contact"
      className="scroll-mt-24 section-x pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-10 sm:pb-[max(3rem,env(safe-area-inset-bottom))] sm:pt-12"
    >
      <Reveal className="mx-auto max-w-3xl lg:max-w-4xl">
        <div className="flex flex-col gap-6 border-b border-(--border) pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-lg font-semibold text-(--foreground)">
              Let&apos;s talk
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-2 inline-flex min-h-11 items-center break-all text-base font-medium text-(--accent) underline-offset-4 transition-colors duration-150 hover:underline sm:break-normal"
            >
              {site.email}
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            {site.profiles.map((profile) => (
              <a
                key={profile.name}
                href={profile.href}
                target="_blank"
                rel="noreferrer noopener"
                className="text-(--muted-foreground) underline-offset-4 transition-colors hover:text-(--foreground) hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ring)"
              >
                {profile.name} <span>{profile.note}</span>
              </a>
            ))}
            {site.resumeHref ? (
              <a
                href={site.resumeHref}
                className="font-medium text-(--foreground) underline-offset-4 transition-colors hover:text-(--accent) hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ring)"
              >
                Resume
              </a>
            ) : null}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs text-(--muted-foreground) sm:flex-row sm:items-center sm:justify-between">
          <p className="text-pretty">{site.footerNote}</p>
          <p>
            © {year} {site.name} · Last updated {site.updated}
          </p>
        </div>
      </Reveal>
    </footer>
  )
}
