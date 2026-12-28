import { ArrowUpRight, MapPin } from 'lucide-react'
import { site } from '../../site/content'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="intro">
      <div>
        <h1 id="intro">Hi, I’m <em>Prateek.</em></h1>
        <p>
          I’m a product engineer. I take ideas from prototype to launch and help teams make AI agents reliable in production.
        </p>
        <p>
          Currently a founding engineer at <a href={site.links.metaforms}>Metaforms AI</a>.
          On my own time, I build <a href={site.links.debrix}>Debrix</a>, an open-source debugger for AI agents.
        </p>
        <div className="socials">
          <a href={site.links.github}>GitHub <ArrowUpRight /></a>
          <a href={site.links.linkedin}>LinkedIn <ArrowUpRight /></a>
          <a href={'mailto:' + site.email}>Email <ArrowUpRight /></a>
        </div>
      </div>
      <figure>
        <div className="portrait">
          <img src="/prateek.jpg" alt="Prateek Goyal" width="768" height="1024" fetchPriority="high" />
        </div>
        <figcaption><MapPin /> Bengaluru, India</figcaption>
      </figure>
    </section>
  )
}
