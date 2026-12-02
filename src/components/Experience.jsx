import { jobs } from '../data.jsx'
import Reveal from './Reveal'
import Section from './Section'

export default function Experience() {
  return (
    <Section id="experience" title="Experience" sub="Newest first.">
      <div className="timeline">
        {jobs.map((j, i) => (
          <Reveal key={j.title} className="job" index={i}>
            <p className="when">{j.when}</p>
            <h3>{j.title}</h3>
            <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
