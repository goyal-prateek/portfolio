import { Header } from './components/portfolio/Header'
import { Hero } from './components/portfolio/Hero'
import { SelectedWork } from './components/portfolio/SelectedWork'
import { About } from './components/portfolio/About'
import { Footer } from './components/portfolio/Footer'

export default function App() {
  return (
    <div className="portfolio" id="top">
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <SelectedWork />
        <About />
      </main>
      <Footer />
    </div>
  )
}
