import { useEffect, useRef, useState } from 'react'
import './landing.css'
import { site } from '../config'
import Countdown from '../components/Countdown'
import NotifyForm from '../components/NotifyForm'
import WhatsApp from '../components/WhatsApp'
import Intro from '../components/Intro'
import { useReveal } from '../components/useReveal'
import { useT } from '../i18n'
import wordmark from '../assets/wordmark-white.png'
import deck from '../assets/deck.jpg'
import cabana from '../assets/cabana.jpg'
import slats from '../assets/slats.jpg'
import hammock from '../assets/hammock.jpg'
import night from '../assets/night.jpg'

const heroSlides = [deck, cabana, hammock, night]

const galleryImgs = [cabana, hammock, night, slats, deck]
const galleryLinks = ['/swimming-pools-dubai/', '/pergolas-dubai/', '/glass-rooms-dubai/', '/landscaping-dubai/', '/outdoor-kitchens-dubai/']

// Line-art pergola with palms, drawn on as it enters view.
function Sketch({ label }) {
  const slatsX = Array.from({ length: 22 }, (_, k) => 190 + k * 20)
  const frond = (cx, cy, s) => [-150, -115, -80, -45, -10, 25].map((a, k) => {
    const r = (a * Math.PI) / 180, L = 95 * s
    const ex = cx + Math.cos(r) * L, ey = cy + Math.sin(r) * L * 0.75 + 30 * s
    const mx = cx + Math.cos(r) * L * 0.55, my = cy + Math.sin(r) * L * 0.55 - 18 * s
    return <path key={k} d={`M${cx} ${cy} Q${mx} ${my} ${ex} ${ey}`} />
  })
  return (
    <svg className="cc-sketch" viewBox="0 0 800 460" preserveAspectRatio="xMidYMid meet" role="img" aria-label={label}>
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
  const t = useT()
  const rtl = t.dir === 'rtl'
  const gallery = t.gallery.map(([title, d, alt], k) => ({ img: galleryImgs[k], t: title, d, alt }))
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
  const nudge = dir => { const s = strip.current; if (s) s.scrollBy({ left: (rtl ? -dir : dir) * s.clientWidth * 0.8, behavior: 'smooth' }) }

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
          <span className="cc-nav-right"><span>{t.locations}</span>{!rtl && <><a href="/services/" className="cc-nav-link">Services</a><a href="/blog/" className="cc-nav-link">Journal</a></>}<a href={t.otherLang.href} hrefLang={t.otherLang.lang} lang={t.otherLang.lang} className="cc-lang">{t.otherLang.label}</a></span>
        </header>
        <div className="cc-hero-copy">
          <h1 className="cc-kicker">{t.kicker}</h1>
          <p className="cc-headline">{t.headline.map(l => <span className="ln" key={l}><span>{l}</span></span>)}</p>
          <a href="#cc-join" className="cc-btn">{t.join}</a>
        </div>
        <div className="cc-scroll" aria-hidden="true"><span /></div>
      </section>

      <section className="cc-story">
        <div className="cc-story-copy" data-reveal>
          <h2>{t.storyTitle}</h2>
          {t.story.map(p => <p key={p}>{p}</p>)}
          <ul className="cc-facts">
            {t.facts.map(([b, d]) => <li key={b}><b>{b}</b><span>{d}</span></li>)}
          </ul>
        </div>
        <div className="cc-story-art" data-reveal><Sketch label={t.sketchLabel} /></div>
      </section>

      <section className="cc-gallery">
        <div className="cc-gal-head">
          <h2 data-reveal>{t.galleryTitle}</h2>
          <div className="cc-arrows">
            <button onClick={() => nudge(-1)} aria-label={t.prev}>{rtl ? '→' : '←'}</button>
            <button onClick={() => nudge(1)} aria-label={t.next}>{rtl ? '←' : '→'}</button>
          </div>
        </div>
        <div className="cc-strip" ref={strip} tabIndex={0} onKeyDown={e => { if (e.key === 'ArrowRight') nudge(rtl ? -1 : 1); if (e.key === 'ArrowLeft') nudge(rtl ? 1 : -1) }}>
          {gallery.map((g, k) => (
            <figure key={g.t} className="cc-card">
              <div className="cc-img"><img src={g.img} alt={g.alt} loading="lazy" /></div>
              <figcaption><span className="cc-n">{String(k + 1).padStart(2, '0')}</span><h3>{rtl ? g.t : <a href={galleryLinks[k]} className="cc-card-link">{g.t}</a>}</h3><span>{g.d}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="cc-join" id="cc-join" style={{ backgroundImage: `url(${slats})` }}>
        <div className="cc-join-inner" data-reveal>
          <h2>{t.launching}</h2>
          <Countdown />
          <NotifyForm id="concept-email" />
          <p className="cc-contact">{t.contactPre}<a href={`mailto:${site.email}`} dir="ltr">{site.email}</a>{t.contactMid}<bdi dir="ltr">{site.whatsappLabel}</bdi>{t.contactPost}</p>
        </div>
      </section>
      {!rtl && (
        <nav className="cc-links" aria-label="Services and journal">
          <a href="/services/">All services</a>
          <a href="/landscaping-dubai/">Landscaping Dubai</a>
          <a href="/landscaping-abu-dhabi/">Landscaping Abu Dhabi</a>
          <a href="/pergolas-dubai/">Pergolas</a>
          <a href="/glass-rooms-dubai/">Glass rooms</a>
          <a href="/swimming-pools-dubai/">Swimming pools</a>
          <a href="/outdoor-kitchens-dubai/">Outdoor kitchens</a>
          <a href="/outdoor-lighting-dubai/">Outdoor lighting</a>
          <a href="/garden-maintenance-dubai/">Garden maintenance</a>
          <a href="/blog/">Journal</a>
        </nav>
      )}
      <footer className="cc-foot">
        <span>{t.footLeft}</span>
        <span>© {new Date().getFullYear()} · {t.footRight}</span>
      </footer>
      <WhatsApp />
    </div>
  )
}
