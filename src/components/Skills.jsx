import { skills } from '../data.jsx'
import Card from './Card'
import Section from './Section'

export default function Skills() {
  return (
    <Section id="skills" title="Skills and education" sub={'\u00a0'}>
      <div className="skills">
        {skills.map(([title, text], i) => (
          <Card key={title} index={i}>
            <h3>{title}</h3>
            <p>{text}</p>
          </Card>
        ))}
      </div>
    </Section>
  )
}
