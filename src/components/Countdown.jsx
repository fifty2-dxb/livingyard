import { useCountdown, pad } from './useCountdown'
import { site } from '../config'
export default function Countdown({ className = '' }) {
  const t = useCountdown(site.launchDate)
  const units = [['d', 'Days'], ['h', 'Hours'], ['m', 'Minutes'], ['s', 'Seconds']]
  return (
    <div className={`countdown ${className}`} aria-label="Time until launch">
      {units.map(([k, l]) => (
        <div className="cd-unit" key={k}>
          <span className="cd-num" key={t[k]}>{pad(t[k])}</span>
          <span className="cd-label">{l}</span>
        </div>
      ))}
    </div>
  )
}
