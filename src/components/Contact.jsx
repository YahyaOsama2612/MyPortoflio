import { profile } from '../data.jsx'
import Reveal from './Reveal'

export default function Contact() {
  return (
    <Reveal as="section" id="contact" className="contact">
      <h2>Let’s build something</h2>
      <p>I’m open to front-end roles and freelance projects. Email is the quickest way to reach me.</p>
      <div className="cta">
        <a className="btn" href={`mailto:${profile.email}`}>{profile.email}</a>
        <a className="btn alt" href={profile.linkedin} rel="noopener" target="_blank">LinkedIn</a>
        <a className="btn alt" href={profile.github} rel="noopener">GitHub</a>
      </div>
    </Reveal>
  )
}
