import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import './index.css'
import { findRoute } from './site/routes'

// Subpages are prerendered to HTML at build time; this makes them interactive.
const r = findRoute(location.pathname)
if (r) hydrateRoot(document.getElementById('root'), <StrictMode>{r.element}</StrictMode>)
