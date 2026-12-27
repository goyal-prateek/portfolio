import { ArrowUpRight, Github } from 'lucide-react'
import { site } from '../../site/content'
import { Reveal } from './Reveal'

type ExperimentLink = { label: string; href: string; primary?: boolean }

export function Experiments() {
  return (
    <section
      id="experiments"
      className="scroll-mt-24 border-b border-(--border) section-x py-12 sm:py-16"
    >
      <div className="mx-auto max-w-3xl lg:max-w-4xl">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-(--foreground) sm:text-3xl">
            Experiments
          </h2>
          <p className="mt-3 max-w-[min(100%,65ch)] text-pretty text-base leading-relaxed text-(--muted-foreground)">
            Tools I build because I want them to exist. One is open source, one is a
            write-up in progress.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:gap-5 lg:grid-cols-2">
          {site.experiments.map((experiment, i) => {
            const links = experiment.links as readonly ExperimentLink[]
            return (
              <Reveal key={experiment.slug} delayMs={i * 72}>
                <article className="flex h-full flex-col rounded-2xl border border-(--border) bg-(--card) p-4 shadow-(--shadow-card) transition-shadow duration-200 ease-out hover:shadow-(--shadow-card-hover) sm:p-6">
                  <div className="flex items-start gap-3">
                    {experiment.logoSrc ? (
                      <img
                        src={experiment.logoSrc}
                        alt=""
                        width="56"
                        height="56"
                        className="size-12 shrink-0 rounded-xl border border-(--border)"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : null}
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-(--foreground)">
                        {experiment.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.08em] text-(--muted-foreground)">
                        {experiment.status}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-pretty text-base font-medium text-(--accent)">
                    {experiment.tagline}
                  </p>
                  <p className="mt-2 flex-1 text-pretty text-sm leading-relaxed text-(--muted-foreground)">
                    {experiment.body}
                  </p>

                  {links.length > 0 ? (
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {links.map((link) =>
                        link.href ? (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer noopener"
                            className={
                              link.primary
                                ? 'inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-(--accent) px-3.5 py-2 text-sm font-semibold text-(--accent-foreground) transition-shadow duration-200 hover:shadow-(--shadow-card-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ring)'
                                : 'inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-(--border) bg-(--background) px-3 py-2 text-sm font-semibold text-(--foreground) transition-colors duration-150 hover:border-(--accent)/40 hover:bg-(--muted) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ring)'
                            }
                          >
                            {link.label === 'GitHub' ? (
                              <Github className="size-3.5 shrink-0" strokeWidth={2} aria-hidden />
                            ) : null}
                            {link.label}
                            {link.primary ? (
                              <ArrowUpRight className="size-3.5 shrink-0" strokeWidth={2} aria-hidden />
                            ) : null}
                          </a>
                        ) : null,
                      )}
                    </div>
                  ) : null}

                  <p className="mt-4 text-pretty text-xs leading-relaxed text-(--muted-foreground)">
                    {experiment.note}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
