import { useRef } from 'react'
import { useActiveSection, useScrollProgress, useTheme } from './hooks'
import { navLinks } from './data.jsx'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import LiveDemos from './components/LiveDemos'
import Products from './components/Products'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import CvSection from './components/CvSection'
import Contact from './components/Contact'
import Footer from './components/Footer'

const sectionIds = navLinks.map(([id]) => id)

export default function App() {
  const progressRef = useRef(null)
  const [, toggleTheme] = useTheme()
  const active = useActiveSection(sectionIds)
  useScrollProgress(progressRef)

  return (
    <>
      <div id="progress" ref={progressRef} aria-hidden="true" />
      <Header active={active} onToggleTheme={toggleTheme} />

      <div className="hero-bg">
        <div className="wrap">
          <Hero />
          <Marquee />
        </div>
      </div>

      <div className="wrap">
        <LiveDemos />
        <Products />
        <Projects />
        <Experience />
        <Skills />
        <CvSection />
        <Contact />
        <Footer />
      </div>
    </>
  )
}
