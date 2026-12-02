import { projects } from '../data.jsx'
import Card from './Card'
import Section from './Section'

function ProjectLink({ link }) {
  return (
    <a
      className="pl"
      href={link.href}
      rel="noopener"
      {...(link.external ? { target: '_blank' } : {})}
    >
      {link.label}
    </a>
  )
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects, and what each one does" sub="Every project from the three products, in plain words.">
      <div className="pjgrid">
        {projects.map((p, i) => (
          <Card as="article" key={p.name} className="pj" index={i} tilt>
            <p className="pt">{p.product}</p>
            <h3>{p.name}</h3>
            <p className="wd">{p.desc}</p>
            <ul className="tags">
              {p.tags.map((t) => <li key={t}>{t}</li>)}
            </ul>
            {p.links.length > 1 ? (
              <div className="pls">{p.links.map((l) => <ProjectLink key={l.href} link={l} />)}</div>
            ) : (
              <ProjectLink link={p.links[0]} />
            )}
          </Card>
        ))}
      </div>
    </Section>
  )
}
