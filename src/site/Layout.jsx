import './site.css'
import { site } from '../config'
import { services } from '../content/services'
import NotifyForm from '../components/NotifyForm'
import WhatsApp from '../components/WhatsApp'
import wordmark from '../assets/wordmark-white.png'
import slats from '../assets/slats.jpg'

const navMain = ['landscaping-dubai', 'pergolas-dubai', 'glass-rooms-dubai', 'swimming-pools-dubai']

function Nav() {
  const links = (
    <>
      {services.filter(s => navMain.includes(s.slug)).map(s => <a key={s.slug} href={`/${s.slug}/`}>{s.nav}</a>)}
      <a href="/services/">All services</a>
      <a href="/blog/">Journal</a>
    </>
  )
  return (
    <header className="sp-nav">
      <a href="/" className="sp-logo" aria-label="Living Yard home"><img src={wordmark} alt="Living Yard" width="160" height="20" /></a>
      <nav className="sp-links" aria-label="Main">{links}</nav>
      <span className="sp-nav-end">
        <a href="/ar/" hrefLang="ar" lang="ar" className="cc-lang">العربية</a>
        <details className="sp-menu">
          <summary>Menu</summary>
          <nav aria-label="Mobile">{links}<a href="#contact">Contact</a></nav>
        </details>
      </span>
    </header>
  )
}

export function Hero({ img, kicker, title, children, small }) {
  return (
    <section className={`sp-hero${small ? ' sp-hero-sm' : ''}`} style={{ backgroundImage: `url(${img})` }}>
      <div className="sp-veil" />
      <Nav />
      <div className="sp-hero-copy">
        {kicker && <p className="sp-kicker">{kicker}</p>}
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  )
}

export function Crumbs({ items }) {
  return (
    <nav className="sp-crumbs" aria-label="Breadcrumb">
      <ol>{items.map(([label, href], k) => <li key={k}>{href ? <a href={href}>{label}</a> : <span aria-current="page">{label}</span>}</li>)}</ol>
    </nav>
  )
}

function Contact() {
  return (
    <section className="cc-join sp-contact" id="contact" style={{ backgroundImage: `url(${slats})` }}>
      <div className="cc-join-inner">
        <h2>Planning a garden, pool or pergola?</h2>
        <p className="sp-contact-lead">We are opening soon in Dubai and Abu Dhabi. Leave your email to hear first, or talk to us about your project now.</p>
        <NotifyForm id="contact-email" button="Keep me posted" />
        <p className="cc-contact">Email <a href={`mailto:${site.email}`}>{site.email}</a> or WhatsApp <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">{site.whatsappLabel}</a>.</p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="sp-foot">
      <div className="sp-foot-cols">
        <div>
          <a href="/" className="sp-foot-brand">Living Yard</a>
          <p>Landscaping, pergolas, glass rooms and swimming pools in Dubai and Abu Dhabi.</p>
          <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
        <nav aria-label="Services">
          <h2>Services</h2>
          <ul>{services.map(s => <li key={s.slug}><a href={`/${s.slug}/`}>{s.name}</a></li>)}</ul>
        </nav>
        <nav aria-label="More">
          <h2>More</h2>
          <ul>
            <li><a href="/blog/">Journal</a></li>
            <li><a href="/services/">All services</a></li>
            <li><a href="/ar/" hrefLang="ar" lang="ar">العربية</a></li>
          </ul>
        </nav>
      </div>
      <p className="sp-foot-base">© {new Date().getFullYear()} Living Yard · Dubai &amp; Abu Dhabi</p>
    </footer>
  )
}

export default function Layout({ children }) {
  return (
    <div className="concept sp">
      {children}
      <Contact />
      <Footer />
      <WhatsApp />
    </div>
  )
}
