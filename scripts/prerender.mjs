// After `vite build` (client) and `vite build --ssr` (server), write one static
// HTML file per subpage into dist/, plus a sitemap covering every page.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = 'dist'
const { routes, render, ORIGIN } = await import(pathToFileURL(join('dist-ssr', 'entry-server.js')).href)
const template = readFileSync(join(dist, 'page.html'), 'utf8')

for (const r of routes) {
  const { head, html } = render(r)
  const file = join(dist, r.path, 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, template.replace('<!--head-->', head).replace('<!--app-->', html))
}
rmSync(join(dist, 'page.html'))
rmSync('dist-ssr', { recursive: true, force: true })

const today = new Date().toISOString().slice(0, 10)
const alt = `
    <xhtml:link rel="alternate" hreflang="en-ae" href="${ORIGIN}/"/>
    <xhtml:link rel="alternate" hreflang="ar-ae" href="${ORIGIN}/ar/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}/"/>`
const urls = [
  `  <url>\n    <loc>${ORIGIN}/</loc>\n    <lastmod>${today}</lastmod>${alt}\n  </url>`,
  `  <url>\n    <loc>${ORIGIN}/ar/</loc>\n    <lastmod>${today}</lastmod>${alt}\n  </url>`,
  ...routes.map(r => `  <url>\n    <loc>${ORIGIN}${r.path}</loc>\n    <lastmod>${r.date || today}</lastmod>\n  </url>`),
]
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`)
console.log(`prerendered ${routes.length} pages + sitemap`)
