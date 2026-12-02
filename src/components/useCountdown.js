import { useEffect, useState } from 'react'
export function useCountdown(target) {
  const calc = () => {
    const ms = Math.max(0, new Date(target) - Date.now())
    return { d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60, s: Math.floor(ms / 1e3) % 60 }
  }
  const [t, setT] = useState(calc)
  useEffect(() => { const id = setInterval(() => setT(calc()), 1000); return () => clearInterval(id) }, [target])
  return t
}
export const pad = n => String(n).padStart(2, '0')
