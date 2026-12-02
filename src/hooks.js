import { useEffect, useRef, useState } from 'react'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Light / dark theme, persisted in localStorage */
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const s = localStorage.getItem('theme')
      return s === 'light' || s === 'dark' ? s : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    const root = document.documentElement
    if (theme) root.setAttribute('data-theme', theme)
    else root.removeAttribute('data-theme')
  }, [theme])

  const toggle = () => {
    const dark = theme
      ? theme === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches
    const next = dark ? 'light' : 'dark'
    setTheme(next)
    try { localStorage.setItem('theme', next) } catch { /* ignore */ }
  }

  return [theme, toggle]
}

/* Cycles through a list of words on an interval */
export function useRotatingWord(words, ms = 2200) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (prefersReducedMotion()) return
    const id = setInterval(() => setI((n) => (n + 1) % words.length), ms)
    return () => clearInterval(id)
  }, [words, ms])
  return words[i]
}

/* Width of the top scroll-progress bar, written straight to the DOM */
export function useScrollProgress(ref) {
  useEffect(() => {
    const update = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      if (ref.current) ref.current.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%'
    }
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [ref])
}

/* Which section id is currently in view (for the nav highlight) */
export function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [ids])
  return active
}

/* Fade/slide in once when scrolled into view */
export function useReveal(index = 0) {
  const ref = useRef(null)
  const [phase, setPhase] = useState(() =>
    prefersReducedMotion() || !('IntersectionObserver' in window) ? 'done' : 'hidden',
  )

  useEffect(() => {
    if (phase !== 'hidden') return
    let timer
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setPhase('in')
          io.disconnect()
          timer = setTimeout(() => setPhase('done'), 1000)
        }
      },
      { threshold: 0.12 },
    )
    if (ref.current) io.observe(ref.current)
    return () => { io.disconnect(); clearTimeout(timer) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return {
    ref,
    className: phase === 'done' ? '' : phase === 'in' ? 'rv in' : 'rv',
    style: phase === 'done' ? undefined : { transitionDelay: `${(index % 4) * 70}ms` },
  }
}
