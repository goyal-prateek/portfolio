import { ArrowUpRight } from 'lucide-react'
import { site } from '../../site/content'

export function Header() {
  return (
    <header>
      <a className="identity" href="#top" aria-label={site.name + ' home'}>
        <img src="/favicon.svg" width="32" height="32" alt="" />
        <span>{site.name}</span>
      </a>
      <nav aria-label="Main">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href={site.resumeHref}>Résumé <ArrowUpRight /></a>
        <a className="button" href="#contact">Get in touch</a>
      </nav>
    </header>
  )
}
