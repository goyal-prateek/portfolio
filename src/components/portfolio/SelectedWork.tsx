import { ArrowUpRight, SquareTerminal } from 'lucide-react'
import { site } from '../../site/content'

export function SelectedWork() {
  return (
    <section id="work">
      <h2>Selected work</h2>
      <div className="projects">
        <article id="debrix">
          <a href={site.links.debrix} className="project">
            <div className="cover debrix" aria-hidden="true">
              <div className="brand"><img src="/projects/debrix-logo.svg" alt="" />Debrix</div>
              <img className="preview" src="/projects/debrix.png" alt="" />
            </div>
            <h3>Debrix <ArrowUpRight /></h3>
          </a>
          <p>I built a debugger that lets developers replay an AI agent’s failed run and check whether their fix works.</p>
          <a className="detail" href={site.links.sdk}>View source <ArrowUpRight /></a>
        </article>
        <article id="metaforms">
          <a href={site.links.metaforms} className="project">
            <div className="cover metaforms" aria-hidden="true">
              <div className="brand"><img src="/projects/metaforms.svg" alt="" /></div>
              <img className="preview" src="/projects/metaforms.webp" alt="" />
            </div>
            <h3>Metaforms AI <ArrowUpRight /></h3>
          </a>
          <p>I helped launch our survey programming copilot and worked directly with research teams to bring it into their daily workflow.</p>
        </article>
      </div>
      <a className="side-project" href={site.links.burrow}>
        <SquareTerminal aria-hidden="true" className="terminal-icon" />
        <div>
          <h3>Burrow <ArrowUpRight /></h3>
          <p>A terminal tool that lets you publish apps running on your Mac to your own domain over HTTPS.</p>
        </div>
      </a>
    </section>
  )
}
