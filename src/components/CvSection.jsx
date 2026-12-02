import { cvs, profile } from '../data.jsx'
import Card from './Card'
import Section from './Section'

export default function CvSection() {
  const base = import.meta.env.BASE_URL
  return (
    <Section id="cv" title="Download my CV" sub="Two versions, depending on the role.">
      <div className="cvgrid">
        {cvs.map((cv, i) => (
          <Card as="article" key={cv.file} className="cvc" index={i}>
            <h3>{cv.title}</h3>
            <p>{cv.desc}</p>
            <div className="cta">
              <a className="btn primary" href={`${base}cv/${cv.file}`} download={cv.file}>Download PDF</a>
            </div>
          </Card>
        ))}
      </div>
      <p id="cvmsg">
        Can’t download? Email <a href={`mailto:${profile.email}`}>{profile.email}</a> and I will send my CV.
      </p>
    </Section>
  )
}
