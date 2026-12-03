import { useEffect, useRef, useState } from 'react'
import './landing.css'
import { site } from '../config'
import Countdown from '../components/Countdown'
import NotifyForm from '../components/NotifyForm'
import WhatsApp from '../components/WhatsApp'
import Intro from '../components/Intro'
import { useReveal } from '../components/useReveal'
import wordmark from '../assets/wordmark-white.png'
import deck from '../assets/deck.jpg'
import cabana from '../assets/cabana.jpg'
import slats from '../assets/slats.jpg'
import hammock from '../assets/hammock.jpg'
import night from '../assets/night.jpg'

const heroSlides = [deck, cabana, hammock, night]

const gallery = [
  { img: cabana, t: 'Swimming Pools', d: 'Pool design and construction, with deck and cabana as one piece.', alt: 'Swimming pool with deck and cabana by Living Yard in Dubai' },
  { img: hammock, t: 'Pergolas', d: 'Aluminium, bioclimatic and timber pergolas that frame the view.', alt: 'Pergola with hanging chair by Living Yard in Dubai' },
  { img: night, t: 'Glass Rooms', d: 'Glass rooms and garden rooms, comfortable all year in the UAE.', alt: 'Glass room garden at night by Living Yard' },
  { img: slats, t: 'Landscape Design', d: 'Villa landscaping, planting, timber screens and lighting.', alt: 'Villa landscaping with timber screens in Dubai' },
  { img: deck, t: 'Outdoor Kitchens', d: 'Outdoor kitchens and dining, built for hosting.', alt: 'Outdoor kitchen and timber deck by Living Yard' },
]

// Line-art pergola with palms, drawn on as it enters view.
function Sketch() {
  const slatsX = Array.from({ length: 22 }, (_, k) => 190 + k * 20)
  const frond = (cx, cy, s) => [-150, -115, -80, -45, -10, 25].map((a, k) => {
    const r = (a * Math.PI) / 180, L = 95 * s
    const ex = cx + Math.cos(r) * L, ey = cy + Math.sin(r) * L * 0.75 + 30 * s
    const mx = cx + Math.cos(r) * L * 0.55, my = cy + Math.sin(r) * L * 0.55 - 18 * s
    return <path key={k} d={`M${cx} ${cy} Q${mx} ${my} ${ex} ${ey}`} />
  })
  return (
    <svg className="cc-sketch" viewBox="0 0 800 460" preserveAspectRatio="xMidYMid meet" aria-label="Line drawing of a pergola with a daybed between two palms">
      <g className="draw">
        <path d="M20 420 H780" />
        <path d="M110 420 C 105 330 120 230 150 150" /><path d="M122 420 C 118 330 132 232 160 152" />
        {frond(155, 150, 1)}
        <path d="M700 420 C 705 340 690 250 655 175" /><path d="M688 420 C 692 340 678 252 645 177" />
        {frond(650, 175, 0.9)}
        <path d="M200 420 V190 M214 420 V190 M600 420 V190 M586 420 V190" />
        <path d="M180 190 H620 M180 178 H620 M180 178 V190 M620 178 V190" />
        {slatsX.map(x => <path key={x} d={`M${x} 178 L${x - 8} 166`} />)}
        <path d="M170 166 H632" />
        <path d="M250 360 H550 V392 H250 Z M250 360 C 250 345 550 345 550 360" />
        <path d="M270 392 V420 M530 392 V420" />
        <path d="M285 352 c 0 -26 50 -26 50 0 M345 352 c 0 -26 50 -26 50 0 M405 352 c 0 -26 50 -26 50 0 M465 352 c 0 -26 50 -26 50 0" />
        <path d="M228 210 C 240 260 236 320 226 380 M572 210 C 560 260 564 320 574 380" />
      </g>
    </svg>
  )
}

export default function Landing() {
  const hero = useRef(null)
  const [slide, setSlide] = useState(0)
  useEffect(() => { const id = setInterval(() => setSlide(v => (v + 1) % heroSlides.length), 6500); return () => clearInterval(id) }, [])
  const strip = useRef(null)
  useReveal()
  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const h = hero.current; if (!h) return
        const p = Math.min(1, Math.max(0, window.scrollY / h.offsetHeight))
        h.style.setProperty('--p', p.toFixed(3))
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])
  const nudge = dir => { const s = strip.current; if (s) s.scrollBy({ left: dir * s.clientWidth * 0.8, behavior: 'smooth' }) }

  return (
    <div className="concept">
      <Intro />
      <section className="cc-hero" ref={hero}>
        <div className="cc-bg">
          {heroSlides.map((img, k) => <div key={k} className={`cc-slide ${k === slide ? 'on' : ''}`} style={{ backgroundImage: `url(${img})` }} />)}
        </div>
        <div className="cc-veil" />
        <header className="cc-nav">
          <img src={wordmark} alt="Living Yard" />
          <span>{site.locations.join(' · ')}</span>
        </header>
        <div className="cc-hero-copy">
          <h1 className="cc-kicker">Landscaping, pergolas &amp; glass rooms in Dubai and Abu Dhabi</h1>
          <p className="cc-headline"><span className="ln"><span>A new</span></span><span className="ln"><span>outdoor living</span></span><span className="ln"><span>experience is coming.</span></span></p>
          <a href="#cc-join" className="cc-btn">Join the launch list</a>
        </div>
        <div className="cc-scroll" aria-hidden="true"><span /></div>
      </section>

      <section className="cc-story">
        <div className="cc-story-copy" data-reveal>
          <h2>From the first line to the last stone</h2>
          <p>Living Yard is a landscaping company in Dubai and Abu Dhabi for villas and private homes. Every garden begins as a sketch: where the shade falls, where the water sits, where you will sit in the evening. Then our own team builds it.</p>
          <p>We design and build villa landscapes, aluminium and bioclimatic pergolas, glass rooms, swimming pools and outdoor kitchens. One team handles the whole outdoor space, from the first drawing to planting and upkeep.</p>
          <ul className="cc-facts">
            <li><b>Design</b><span>Concepts, 3D and materials</span></li>
            <li><b>Build</b><span>Our own crews, start to finish</span></li>
            <li><b>Care</b><span>Planting and upkeep after handover</span></li>
          </ul>
        </div>
        <div className="cc-story-art" data-reveal><Sketch /></div>
      </section>

      <section className="cc-gallery">
        <div className="cc-gal-head">
          <h2 data-reveal>What we build</h2>
          <div className="cc-arrows">
            <button onClick={() => nudge(-1)} aria-label="Previous">←</button>
            <button onClick={() => nudge(1)} aria-label="Next">→</button>
          </div>
        </div>
        <div className="cc-strip" ref={strip} tabIndex={0} onKeyDown={e => { if (e.key === 'ArrowRight') nudge(1); if (e.key === 'ArrowLeft') nudge(-1) }}>
          {gallery.map((g, k) => (
            <figure key={g.t} className="cc-card">
              <div className="cc-img"><img src={g.img} alt={g.alt} loading="lazy" /></div>
              <figcaption><span className="cc-n">{String(k + 1).padStart(2, '0')}</span><h3>{g.t}</h3><span>{g.d}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="cc-join" id="cc-join" style={{ backgroundImage: `url(${slats})` }}>
        <div className="cc-join-inner" data-reveal>
          <h2>Launching soon</h2>
          <Countdown />
          <NotifyForm id="concept-email" button="Notify me" />
          <p className="cc-contact">Planning a project now? Email <a href={`mailto:${site.email}`}>{site.email}</a> or WhatsApp {site.whatsappLabel}.</p>
        </div>
      </section>
      <footer className="cc-foot">
        <span>Living Yard · Landscaping, pergolas, glass rooms and swimming pools</span>
        <span>© {new Date().getFullYear()} · Dubai & Abu Dhabi</span>
      </footer>
      <WhatsApp />
    </div>
  )
}
