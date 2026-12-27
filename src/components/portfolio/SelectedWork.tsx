import { site } from '../../site/content'
import { Reveal } from './Reveal'

const fields = [
  { key: 'problem', label: 'The problem' },
  { key: 'built', label: 'What I built' },
  { key: 'changed', label: 'What changed' },
] as const

export function SelectedWork() {
  return (
    <section
      id="work"
      className="scroll-mt-24 border-b border-(--border) section-x py-12 sm:py-16"
    >
      <div className="mx-auto max-w-3xl lg:max-w-4xl">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-(--foreground) sm:text-3xl">
            Selected work
          </h2>
          <p className="mt-3 max-w-[min(100%,65ch)] text-pretty text-base leading-relaxed text-(--muted-foreground)">
            Two things I built at Metaforms AI that are still running in front of paying
            customers.
          </p>
        </Reveal>

        <div className="mt-8 space-y-5">
          {site.work.map((project, i) => (
            <Reveal key={project.title} delayMs={i * 72}>
              <article className="rounded-2xl border border-(--border) bg-(--card) p-4 shadow-(--shadow-card) transition-shadow duration-200 ease-out hover:shadow-(--shadow-card-hover) sm:p-6 lg:p-7">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-(--foreground) sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="shrink-0 text-xs font-medium uppercase tracking-[0.08em] text-(--muted-foreground)">
                    {project.context}
                  </p>
                </div>
                <dl className="mt-5 grid gap-4 sm:gap-5">
                  {fields.map((field) => (
                    <div key={field.key} className="grid gap-1 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4">
                      <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-(--accent)">
                        {field.label}
                      </dt>
                      <dd className="text-pretty text-sm leading-relaxed text-(--muted-foreground) sm:text-base">
                        {project[field.key]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
