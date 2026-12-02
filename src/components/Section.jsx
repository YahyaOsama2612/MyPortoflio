import Reveal from './Reveal'

export default function Section({ id, title, sub, children }) {
  return (
    <section id={id}>
      <Reveal as="h2">{title}</Reveal>
      {sub !== undefined && <p className="sub">{sub}</p>}
      {children}
    </section>
  )
}
