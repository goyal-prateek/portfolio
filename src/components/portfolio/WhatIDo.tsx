import { ArrowRight } from 'lucide-react'
import { site } from '../../site/content'
import { Reveal } from './Reveal'

export function WhatIDo() {
  return (
    <section
      id="what-i-do"
      className="scroll-mt-24 border-b border-(--border) section-x py-12 sm:py-16"
    >
      <div className="mx-auto max-w-3xl lg:max-w-4xl">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-(--foreground) sm:text-3xl">
            What I do
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:gap-5 lg:grid-cols-3">
          {site.whatIDo.map((block, i) => (
            <Reveal key={block.title} delayMs={i * 64}>
              <article className="flex h-full flex-col rounded-2xl border border-(--border) bg-(--card) p-4 shadow-(--shadow-card) transition-shadow duration-200 ease-out hover:shadow-(--shadow-card-hover) sm:p-5">
                <h3 className="font-display text-lg font-semibold tracking-tight text-(--foreground)">
                  {block.title}
                </h3>
                <p className="mt-2 flex-1 text-pretty text-sm leading-relaxed text-(--muted-foreground)">
                  {block.body}
                </p>
                <a
                  href={block.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-(--accent) underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ring)"
                >
                  {block.proof}
                  <ArrowRight className="size-3.5 shrink-0" strokeWidth={2} aria-hidden />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
