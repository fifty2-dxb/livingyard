import { useState } from 'react'
import { site } from '../config'
export default function NotifyForm({ className = '', button = 'Notify me', id = 'email' }) {
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('') // honeypot
  const [state, setState] = useState('idle') // idle | sending | done | error
  async function submit(e) {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) { setState('error'); return }
    setState('sending')
    try {
      if (site.signupEndpoint) {
        const r = await fetch(site.signupEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ email, company }) })
        if (!r.ok) throw new Error()
      } else {
        await new Promise(r => setTimeout(r, 600))
      }
      setState('done')
    } catch { setState('error') }
  }
  if (state === 'done') return <p className={`notify-done ${className}`}>Thank you. We'll let you know the moment we open.</p>
  return (
    <form className={`notify ${className}`} onSubmit={submit} noValidate>
      <label htmlFor={id} className="sr-only">Email address</label>
      <input id={id} type="email" placeholder="Your email address" value={email} onChange={e => { setEmail(e.target.value); setState('idle') }} autoComplete="email" />
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={company} onChange={e => setCompany(e.target.value)} name="company" />
      <button type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : button}</button>
      {state === 'error' && <span className="notify-err">Please enter a valid email address.</span>}
    </form>
  )
}
