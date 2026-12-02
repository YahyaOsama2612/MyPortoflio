import { liveSites } from '../data.jsx'
import Card from './Card'
import Section from './Section'

export default function LiveDemos() {
  return (
    <Section
      id="live"
      title="Try them live"
      sub="Three of my projects are public, so you can open and test them now. The other projects are dashboards for organizations, behind private logins, so they can’t be opened without an account."
    >
      <div className="live">
        {liveSites.map((s, i) => (
          <Card as="article" key={s.domain} className="lv" index={i}>
            <div className="chrome"><i /><i /><i /><code>{s.domain}</code></div>
            <div className="lvb">
              <p className="pt">{s.kind}</p>
              <h3>{s.title}</h3>
              <p className="wd">{s.desc}</p>
              <div className="cta">
                <a className="btn primary" href={s.href} rel="noopener" target="_blank">Open live site</a>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}
