import Layout, { Hero, Crumbs } from './Layout'
import Rich from './Rich'
import { images, imageAlt } from './images'
import { services, serviceBySlug } from '../content/services'
import { posts } from '../content/posts'

const fmtDate = d => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

function ServiceCards({ slugs }) {
  return (
    <div className="sp-cards">
      {slugs.map(slug => {
        const s = serviceBySlug[slug]
        return (
          <a key={slug} href={`/${slug}/`} className="sp-card">
            <div className="cc-img"><img src={images[s.img]} alt={imageAlt[s.img]} loading="lazy" /></div>
            <h3>{s.name}</h3>
            <span>{s.description.split('. ')[0]}.</span>
          </a>
        )
      })}
    </div>
  )
}

function PostCards({ list }) {
  return (
    <div className="sp-cards">
      {list.map(p => (
        <a key={p.slug} href={`/blog/${p.slug}/`} className="sp-card">
          <div className="cc-img sp-img-wide"><img src={images[p.img]} alt={imageAlt[p.img]} loading="lazy" /></div>
          <time dateTime={p.date}>{fmtDate(p.date)}</time>
          <h3>{p.title}</h3>
          <span>{p.excerpt}</span>
        </a>
      ))}
    </div>
  )
}

const steps = [
  ['Visit', 'We see the space, listen to how you want to use it and take measurements.'],
  ['Design', 'Concept, 3D views, materials and an itemised quote you can adjust.'],
  ['Approve', 'We prepare drawings and handle your community NOC with you.'],
  ['Build', 'Our own crews build it, with one project lead from start to handover.'],
  ['Care', 'Planting care, irrigation checks and maintenance after handover.'],
]

export function ServicePage({ s }) {
  const related = posts.filter(p => p.service === s.slug).concat(posts.filter(p => p.service !== s.slug)).slice(0, 3)
  return (
    <Layout>
      <Hero img={images[s.img]} kicker={s.kicker} title={s.h1}>
        <a href="#contact" className="cc-btn sp-btn">Talk to us about your project</a>
      </Hero>
      <Crumbs items={[['Home', '/'], ['Services', '/services/'], [s.name]]} />
      <section className="sp-intro">
        <h2>{s.name}</h2>
        <div>{s.intro.map(p => <p key={p}>{p}</p>)}</div>
      </section>
      <section className="sp-section">
        <h2>What we design and build</h2>
        <ul className="sp-grid">{s.includes.map(([t, d], k) => <li key={t}><span className="cc-n">{String(k + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></li>)}</ul>
      </section>
      <section className="sp-section sp-steps-wrap">
        <h2>How we work</h2>
        <ol className="sp-steps">{steps.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ol>
      </section>
      <section className="sp-section sp-faq">
        <h2>Questions we often hear</h2>
        {s.faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>
      <section className="sp-section">
        <h2>Related services</h2>
        <ServiceCards slugs={s.related} />
      </section>
      <section className="sp-section">
        <h2>From the journal</h2>
        <PostCards list={related} />
      </section>
    </Layout>
  )
}

export function ServicesIndex() {
  return (
    <Layout>
      <Hero img={images.deck} kicker="Dubai · Abu Dhabi" title="Landscaping and outdoor living services" small>
        <p className="sp-hero-lead">One team for the whole outdoor space: garden design, pergolas, glass rooms, pools, outdoor kitchens, lighting and care.</p>
      </Hero>
      <Crumbs items={[['Home', '/'], ['Services']]} />
      <section className="sp-section">
        <ServiceCards slugs={services.map(s => s.slug)} />
      </section>
    </Layout>
  )
}

export function BlogIndex() {
  return (
    <Layout>
      <Hero img={images.hammock} kicker="The Living Yard journal" title="Ideas and advice for outdoor living in the UAE" small>
        <p className="sp-hero-lead">Practical guides on landscaping, pergolas, pools, glass rooms and plants for gardens in Dubai and Abu Dhabi.</p>
      </Hero>
      <Crumbs items={[['Home', '/'], ['Journal']]} />
      <section className="sp-section">
        <PostCards list={posts} />
      </section>
    </Layout>
  )
}

export function PostPage({ p }) {
  const svc = serviceBySlug[p.service]
  const more = posts.filter(x => x.slug !== p.slug).slice(0, 3)
  return (
    <Layout>
      <Hero img={images[p.img]} kicker="Journal" title={p.title} small>
        <p className="sp-meta"><time dateTime={p.date}>{fmtDate(p.date)}</time> · Living Yard</p>
      </Hero>
      <Crumbs items={[['Home', '/'], ['Journal', '/blog/'], [p.title]]} />
      <article className="sp-article">
        {p.body.map(([type, v], k) => {
          if (type === 'h2') return <h2 key={k}>{v}</h2>
          if (type === 'ul') return <ul key={k}>{v.map((li, j) => <li key={j}><Rich text={li} /></li>)}</ul>
          return <p key={k}><Rich text={v} /></p>
        })}
        <aside className="sp-aside">
          <span>Related service</span>
          <a href={`/${svc.slug}/`}>{svc.name} →</a>
        </aside>
      </article>
      <section className="sp-section">
        <h2>More from the journal</h2>
        <PostCards list={more} />
      </section>
    </Layout>
  )
}
