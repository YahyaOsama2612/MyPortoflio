import { technologies } from '../data.jsx'

export default function Marquee() {
  return (
    <div className="marquee" aria-label="Technologies I use">
      <div className="track">
        {technologies.map((t) => <span key={t}>{t}</span>)}
        {technologies.map((t) => <span key={`${t}-copy`} aria-hidden="true">{t}</span>)}
      </div>
    </div>
  )
}
