import { ArrowUpRight, BadgeCheck, ChevronRight, Gauge, Menu, ShoppingBag, Timer } from 'lucide-react'
import { Button } from './components/ui/button'
import { Card, CardContent } from './components/ui/card'
import { models, newsItems, specs } from './data/bugatti'

function App() {
  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <nav
        aria-label="Primary navigation"
        className="fixed inset-x-0 top-0 z-50 grid h-16 grid-cols-3 items-center px-4 text-[var(--ink)] mix-blend-difference sm:px-8"
      >
        <Button variant="ghost" size="icon" aria-label="Open menu" title="Open menu" className="justify-self-start">
          <Menu className="size-5" aria-hidden="true" />
        </Button>
        <a href="#top" className="wordmark justify-self-center" aria-label="Bugatti home">
          BUGATTI
        </a>
        <Button variant="ghost" size="icon" aria-label="Open store" title="Open store" className="justify-self-end">
          <ShoppingBag className="size-5" aria-hidden="true" />
        </Button>
      </nav>

      <section id="top" className="hero-band">
        <img
          src="/assets/tourbillon-hero.jpg"
          alt="Bugatti Tourbillon in a dark studio"
          className="hero-image"
        />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="hero-copy">
          <p className="caption">POUR L'ETERNITE</p>
          <h1>TOURBILLON</h1>
          <p className="hero-lede">
            A naturally aspirated V16, three electric motors, and an analogue instrument cluster shaped for the next century.
          </p>
          <Button asChild>
            <a href="#gallery">
              Explore the Tourbillon
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </section>

      <section className="section intro-grid" aria-labelledby="philosophy-heading">
        <div>
          <p className="caption">MARKETING SURFACE</p>
          <h2 id="philosophy-heading">NOTHING IS TOO BEAUTIFUL</h2>
        </div>
        <div className="intro-copy">
          <p>
            Bugatti's interface is deliberately austere: pure black canvas, white type, and full-bleed photography. Depth comes from the car and the lens, not from ornament.
          </p>
          <p>
            The page keeps the system strict: display type for the wordmark and headlines, serif body copy for editorial pace, and monospace labels for precision.
          </p>
        </div>
      </section>

      <section className="section spec-grid" aria-label="Tourbillon performance specifications">
        {specs.map((spec) => (
          <div className="spec-cell" key={spec.label}>
            <span>{spec.value}</span>
            <p>{spec.label}</p>
          </div>
        ))}
      </section>

      <section id="gallery" className="section" aria-label="Model gallery">
        <div className="section-heading">
          <p className="caption">MODEL GALLERY</p>
          <h2 id="gallery-heading">A NEW ERA IN THREE ANGLES</h2>
        </div>
        <div className="model-grid">
          {models.map((model) => (
            <Card key={model.name} className="model-card">
              <img src={model.image} alt={model.alt} />
              <CardContent>
                <p className="caption">{model.meta}</p>
                <h3>{model.name}</h3>
                <p>{model.description}</p>
                <a href={model.href} className="text-link">
                  Discover
                  <ChevronRight className="size-4" aria-hidden="true" />
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="photo-text-band" aria-label="Atelier">
        <img src="/assets/atelier-materials.jpg" alt="Bugatti Solitaire Brouillard photographed in a dark atelier" />
        <div className="photo-panel">
          <p className="caption">SUR MESURE</p>
          <h2 id="atelier-heading">THE OWNER'S SIGNATURE BECOMES MATERIAL</h2>
          <p>
            Paint, carbon, leather, carpets, belts, wheels, and mechanical details are treated as a single composition. The experience is quiet, meticulous, and personal.
          </p>
          <Button asChild>
            <a href="https://newsroom.bugatti.com/press-releases/the-bugatti-tourbillon-configuration" target="_blank" rel="noreferrer">
              Configuration story
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </section>

      <section className="section newsroom" aria-label="Newsroom">
        <div className="section-heading">
          <p className="caption">NEWSROOM</p>
          <h2 id="newsroom-heading">RECENT BUGATTI SIGNALS</h2>
        </div>
        <div className="news-grid">
          {newsItems.map((item) => (
            <article key={item.title} className="news-card">
              <img src={item.image} alt={item.alt} />
              <div>
                <p className="caption">{item.date}</p>
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-band" aria-labelledby="careers-heading">
        <div>
          <p className="caption">CAREERS AT MOLSHEIM</p>
          <h2 id="careers-heading">READY FOR A NEW ADVENTURE?</h2>
        </div>
        <Button asChild>
          <a href="https://www.bugatti.com/careers/" target="_blank" rel="noreferrer">
            Explore opportunities
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </Button>
      </section>

      <footer className="footer">
        <div className="footer-grid">
          <div>
            <p className="wordmark">BUGATTI</p>
            <p>Photography, typography, and silence. No chrome beyond the cars themselves.</p>
          </div>
          <a href="#top">Models</a>
          <a href="#atelier-heading">Atelier</a>
          <a href="#newsroom-heading">Newsroom</a>
        </div>
        <div className="footer-bottom">
          <span>Unofficial editorial concept built from public Bugatti Newsroom assets.</span>
          <span className="footer-icons" aria-hidden="true">
            <Gauge className="size-4" />
            <Timer className="size-4" />
            <BadgeCheck className="size-4" />
          </span>
        </div>
      </footer>
    </main>
  )
}

export default App
