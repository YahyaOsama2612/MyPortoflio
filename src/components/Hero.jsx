import { useEffect, useState } from 'react'
import { prefersReducedMotion, useRotatingWord } from '../hooks'
import { profile, rotatingWords, stats } from '../data.jsx'
import Reveal from './Reveal'

function CountUp({ to }) {
  const [v, setV] = useState(() => (prefersReducedMotion() ? to : 0))
  useEffect(() => {
    if (prefersReducedMotion()) return
    let raf, t0
    const frame = (t) => {
      if (!t0) t0 = t
      const p = Math.min((t - t0) / 1200, 1)
      setV(Math.round(to * p))
      if (p < 1) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [to])
  return v
}

const codeLines = [
  <><i className="k">const</i> yahya = {'{'}</>,
  <>{'  '}role: <i className="s">"Front-end developer"</i>,</>,
  <>{'  '}stack: [<i className="s">"React"</i>, <i className="s">"Next.js"</i>, <i className="s">"TypeScript"</i>, <i className="s">".NET"</i>],</>,
  <>{'  '}location: <i className="s">"Alexandria, Egypt"</i>,</>,
  <>{'  '}openToWork: <i className="k">true</i>,</>,
  <>{'};'}</>,
]

export default function Hero() {
  const word = useRotatingWord(rotatingWords)

  return (
    <main id="top">
      <div className="hero">
        <div>
          <span className="hello rise"><i className="dot" />Available for front-end roles and freelance work</span>
          <h1 className="rise">Yahya Osama</h1>
          <p className="role rise">Front-end developer who builds <b>{word}</b></p>
          <p className="lead rise">
            React, Next.js and TypeScript on the front end, with C# and ASP.NET Web API behind it. From Super Admin
            portals to real-time maps and landing pages, based in Alexandria, Egypt.
          </p>
          <div className="cta rise">
            <a className="btn primary" href="#live">Try the live sites</a>
            <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
            <a className="btn" href={profile.github} rel="noopener">View GitHub</a>
          </div>
        </div>

        <div className="side">
          <figure className="stage">
            <svg viewBox="0 0 320 220" role="img" aria-label="Sketch of a courier moving along a route on a map">
              <g className="road" fill="none" strokeWidth="10" strokeLinecap="round">
                <path d="M20 200 L120 200 L120 140 L300 140" />
                <path d="M60 30 L60 200" />
                <path d="M200 20 L200 200" />
              </g>
              <path className="route" d="M30 190 C 90 190, 80 110, 150 110 S 230 60, 290 50" fill="none" strokeWidth="4" strokeDasharray="2 8" strokeLinecap="round" />
              <circle className="pin" cx="290" cy="50" r="9" />
              <circle className="courier" r="8" />
            </svg>
            <p>Sketch of a live courier tracking view, like the one in my delivery dashboard repository.</p>
          </figure>
          <pre className="code" aria-hidden="true">
            {codeLines.map((line, i) => (
              <span key={i} style={{ '--i': i }}>{line}</span>
            ))}
          </pre>
        </div>
      </div>

      <div className="stats">
        {stats.map((s, i) => (
          <Reveal key={i} className="stat" index={i}>
            <b>{s.n !== undefined ? <CountUp to={s.n} /> : s.label}</b>
            <span>{s.text}</span>
          </Reveal>
        ))}
      </div>
    </main>
  )
}
