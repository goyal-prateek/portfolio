import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { site } from '../../site/content'

export function Footer() {
  return (
    <footer id="contact">
      <div className="split">
        <h2>Let’s talk</h2>
        <div>
          <p>I’m open to project work and full-time remote roles. Tell me what you’re building or where you’re stuck.</p>
          <a className="email" href={'mailto:' + site.email}>{site.email} <ArrowUpRight /></a>
        </div>
      </div>
      <div className="end">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <a href="#top">Back to top <ArrowUp /></a>
      </div>
    </footer>
  )
}
