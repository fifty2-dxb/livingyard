import { ServicePage, ServicesIndex, BlogIndex, PostPage } from './pages'
import { images } from './images'
import { services } from '../content/services'
import { posts } from '../content/posts'

export const ORIGIN = 'https://livingyard.ae'
const business = { '@id': `${ORIGIN}/#business` }
const crumbs = items => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], k) => ({ '@type': 'ListItem', position: k + 1, name, item: `${ORIGIN}${path}` })),
})
const abs = src => (src.startsWith('http') ? src : `${ORIGIN}${src}`)

// Every prerendered page: path, <head> data and the React element to render.
export const routes = [
  {
    path: '/services/',
    title: 'Landscaping & Outdoor Living Services in Dubai and Abu Dhabi | Living Yard',
    description: 'Villa landscaping, pergolas, glass rooms, swimming pools, outdoor kitchens, lighting and garden maintenance in Dubai and Abu Dhabi, by one design and build team.',
    image: images.deck,
    jsonld: [
      { '@type': 'CollectionPage', name: 'Living Yard services', url: `${ORIGIN}/services/`, isPartOf: { '@id': `${ORIGIN}/#website` } },
      crumbs([['Home', '/'], ['Services', '/services/']]),
    ],
    element: <ServicesIndex />,
  },
  ...services.map(s => ({
    path: `/${s.slug}/`,
    title: s.title,
    description: s.description,
    image: images[s.img],
    jsonld: [
      { '@type': 'Service', name: s.name, serviceType: s.name, description: s.description, url: `${ORIGIN}/${s.slug}/`, provider: business, areaServed: s.slug.includes('abu-dhabi') ? [{ '@type': 'City', name: 'Abu Dhabi' }] : [{ '@type': 'City', name: 'Dubai' }, { '@type': 'City', name: 'Abu Dhabi' }] },
      { '@type': 'FAQPage', mainEntity: s.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      crumbs([['Home', '/'], ['Services', '/services/'], [s.name, `/${s.slug}/`]]),
    ],
    element: <ServicePage s={s} />,
  })),
  {
    path: '/blog/',
    title: 'Journal: Landscaping & Outdoor Living Advice for the UAE | Living Yard',
    description: 'Guides on villa landscaping, pergolas, swimming pools, glass rooms and plants for gardens in Dubai and Abu Dhabi, from the Living Yard team.',
    image: images.hammock,
    jsonld: [
      { '@type': 'Blog', name: 'The Living Yard journal', url: `${ORIGIN}/blog/`, publisher: business, blogPost: posts.map(p => ({ '@type': 'BlogPosting', headline: p.title, url: `${ORIGIN}/blog/${p.slug}/`, datePublished: p.date })) },
      crumbs([['Home', '/'], ['Journal', '/blog/']]),
    ],
    element: <BlogIndex />,
  },
  ...posts.map(p => ({
    path: `/blog/${p.slug}/`,
    title: p.metaTitle,
    description: p.description,
    image: images[p.img],
    type: 'article',
    date: p.date,
    jsonld: [
      { '@type': 'BlogPosting', headline: p.title, description: p.description, image: abs(images[p.img]), datePublished: p.date, dateModified: p.date, inLanguage: 'en-AE', mainEntityOfPage: `${ORIGIN}/blog/${p.slug}/`, author: { '@type': 'Organization', name: 'Living Yard', url: `${ORIGIN}/` }, publisher: business },
      crumbs([['Home', '/'], ['Journal', '/blog/'], [p.title, `/blog/${p.slug}/`]]),
    ],
    element: <PostPage p={p} />,
  })),
]

const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// <head> tags for a route (inserted by scripts/prerender.mjs).
export function headTags(r) {
  const url = `${ORIGIN}${r.path}`
  const img = abs(r.image)
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': r.jsonld }).replace(/</g, '\\u003c')
  return [
    `<title>${esc(r.title)}</title>`,
    `<meta name="description" content="${esc(r.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${r.type || 'website'}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(r.title)}" />`,
    `<meta property="og:description" content="${esc(r.description)}" />`,
    `<meta property="og:image" content="${img}" />`,
    r.date ? `<meta property="article:published_time" content="${r.date}" />` : '',
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(r.title)}" />`,
    `<meta name="twitter:description" content="${esc(r.description)}" />`,
    `<meta name="twitter:image" content="${img}" />`,
    `<script type="application/ld+json">${ld}</script>`,
  ].filter(Boolean).join('\n    ')
}

export const findRoute = path => routes.find(r => r.path === (path.endsWith('/') ? path : path + '/'))
