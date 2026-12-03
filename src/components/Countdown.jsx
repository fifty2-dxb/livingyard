import { useCountdown, pad } from './useCountdown'
import { site } from '../config'
import { useT } from '../i18n'
export default function Countdown({ className = '' }) {
  const t = useCountdown(site.launchDate)
  const s = useT()
  const units = ['d', 'h', 'm', 's'].map((k, i) => [k, s.units[i]])
  return (
    <div className={`countdown ${className}`} aria-label={s.countdownLabel}>
      {units.map(([k, l]) => (
        <div className="cd-unit" key={k}>
          <span className="cd-num" key={t[k]}>{pad(t[k])}</span>
          <span className="cd-label">{l}</span>
        </div>
      ))}
    </div>
  )
}
