import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { routes, headTags, ORIGIN } from './site/routes'

export { routes, ORIGIN }
export function render(r) {
  return { head: headTags(r), html: renderToString(<StrictMode>{r.element}</StrictMode>) }
}
