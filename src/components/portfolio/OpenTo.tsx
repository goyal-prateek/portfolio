import { site } from '../../site/content'
import { Reveal } from './Reveal'

export function OpenTo() {
  return (
    <section
      id="open-to"
      className="scroll-mt-24 border-b border-(--border) section-x py-12 sm:py-16"
    >
      <div className="mx-auto max-w-3xl lg:max-w-4xl">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-(--foreground) sm:text-3xl">
            Open to
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:gap-5 sm:grid-cols-2">
          {site.openTo.map((item, i) => (
            <Reveal key={item.title} delayMs={i * 64}>
              <article className="flex h-full flex-col rounded-2xl border border-(--border) bg-(--card) p-4 shadow-(--shadow-card) transition-shadow duration-200 ease-out hover:shadow-(--shadow-card-hover) sm:p-5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-(--accent)">
                  {item.title}
                </h3>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-(--muted-foreground) sm:text-base">
                  {item.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-sm text-(--muted-foreground)">
          Either way, email is the fastest route:{' '}
          <a
            href={`mailto:${site.email}`}
            className="font-medium text-(--accent) underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ring)"
          >
            {site.email}
          </a>
        </p>
      </div>
    </section>
  )
}
