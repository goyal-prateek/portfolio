import { ArrowUpRight, Check, Github, Mail, MapPin } from 'lucide-react'
import { site } from '../../site/content'
import { Avatar } from './Avatar'

export function Hero() {
  return (
    <section
      id="top"
      className="scroll-mt-24 border-b border-(--border) section-x py-10 sm:py-14 lg:py-20"
    >
      <div className="mx-auto w-full max-w-3xl lg:max-w-4xl">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start lg:gap-12">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-(--accent) sm:text-sm">
              <span className="accent-line inline-block">{site.name}</span>
              <span className="mx-1.5 text-(--muted-foreground)">·</span>
              <span>{site.role}, {site.company}</span>
            </p>
            <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-(--muted-foreground)">
              <MapPin className="size-4 shrink-0" strokeWidth={1.75} aria-hidden />
              <span>{site.title}</span>
              <span aria-hidden>·</span>
              <span>{site.location}</span>
              <span aria-hidden>·</span>
              <span>{site.availability}</span>
            </p>

            <h1 className="mt-4 font-display text-balance text-[clamp(1.9rem,1.1rem+3.4vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-(--foreground)">
              {site.headline}
            </h1>

            <p className="mt-4 max-w-[min(100%,62ch)] text-pretty text-base leading-relaxed text-(--muted-foreground) sm:text-lg">
              {site.subhead}
            </p>
          </div>

          <div className="hidden lg:block">
            <Avatar className="size-36" />
          </div>
        </div>

        <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-(--border) bg-(--border) sm:grid-cols-3">
          {site.proof.map((item) => (
            <li key={item.label} className="bg-(--card) p-4">
              <p className="flex items-start gap-2 text-sm font-semibold leading-snug text-(--foreground)">
                <Check
                  className="mt-0.5 size-4 shrink-0 text-(--accent)"
                  strokeWidth={2.5}
                  aria-hidden
                />
                <span className="text-pretty">{item.label}</span>
              </p>
              <p className="mt-1.5 text-pretty text-sm leading-relaxed text-(--muted-foreground)">
                {item.detail}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-(--accent) px-5 py-2.5 text-sm font-semibold text-(--accent-foreground) shadow-(--shadow-card) transition-shadow duration-200 ease-out hover:shadow-(--shadow-card-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ring)"
          >
            <Mail className="size-4 shrink-0" strokeWidth={2} aria-hidden />
            Email me
          </a>
          {site.resumeHref ? (
            <a
              href={site.resumeHref}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-(--border) bg-(--card) px-5 py-2.5 text-sm font-semibold text-(--foreground) transition-[background-color,border-color] duration-200 ease-out hover:border-(--accent)/40 hover:bg-(--muted) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ring)"
            >
              Resume
              <ArrowUpRight className="size-4 shrink-0" strokeWidth={2} aria-hidden />
            </a>
          ) : null}
          <a
            href={site.links.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-2 py-2.5 text-sm font-semibold text-(--muted-foreground) underline-offset-4 transition-colors duration-200 hover:text-(--foreground) hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ring)"
          >
            <Github className="size-4 shrink-0" strokeWidth={2} aria-hidden />
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
