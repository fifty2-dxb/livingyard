import { useEffect, useState } from 'react'
import './intro.css'
import wordmark from '../assets/wordmark-white.png'

// Opening animation from mockup 1: the wordmark sharpens on black, then timber
// slats lift away one by one like louvres opening onto the page.
const SLATS = 12
export const INTRO_MS = 3000

export default function Intro() {
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const [done, setDone] = useState(reduce)
  useEffect(() => {
    if (done) return
    document.documentElement.style.overflow = 'hidden'
    const id = setTimeout(() => { setDone(true); document.documentElement.style.overflow = '' }, INTRO_MS)
    return () => { clearTimeout(id); document.documentElement.style.overflow = '' }
  }, [done])
  if (done) return null
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-slats">
        {Array.from({ length: SLATS }, (_, k) => <span key={k} style={{ animationDelay: `${1.55 + k * 0.07}s` }} />)}
      </div>
      <img className="intro-logo" src={wordmark} alt="" />
    </div>
  )
}
