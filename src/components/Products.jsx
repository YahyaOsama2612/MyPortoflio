import { products, profile } from '../data.jsx'
import Card from './Card'
import Section from './Section'

export default function Products() {
  return (
    <Section
      id="work"
      title="Three products, every surface"
      sub="Each product is a set of apps: dashboards for admins, apps for users, and marketing pages. Every link opens the matching GitHub repository."
    >
      <div className="projects">
        {products.map(({ title, Mock, surface, desc, surfaces, highlights }, i) => (
          <Card as="article" key={title} className="product" index={i}>
            <div className="mock"><Mock /></div>
            <div>
              <h3>{title}</h3>
              <p className="surf">{surface}</p>
              <p>{desc}</p>
              <ul className="surfs">
                {surfaces.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} rel="noopener"><b>{s.name}</b><span>{s.stack}</span></a>
                  </li>
                ))}
              </ul>
              <details className="hl">
                <summary>Technical highlights</summary>
                <ul>
                  {highlights.map((h, k) => <li key={k}>{h}</li>)}
                </ul>
              </details>
            </div>
          </Card>
        ))}
      </div>
      <div className="cta more">
        <a className="btn primary" href={profile.github} rel="noopener">See everything on GitHub</a>
      </div>
    </Section>
  )
}
