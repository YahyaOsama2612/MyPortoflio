import { useEffect } from 'react'
import { prefersReducedMotion, useReveal } from '../hooks'

/* Card with a pointer-following glow, scroll reveal and optional 3D tilt */
export default function Card({ as: Tag = 'div', className = '', index = 0, tilt = false, children, ...rest }) {
  const r = useReveal(index)

  useEffect(() => {
    const el = r.ref.current
    if (!el) return
    const move = (e) => {
      const b = el.getBoundingClientRect()
      el.style.setProperty('--x', e.clientX - b.left + 'px')
      el.style.setProperty('--y', e.clientY - b.top + 'px')
      if (tilt && !prefersReducedMotion()) {
        const x = (e.clientX - b.left) / b.width - 0.5
        const y = (e.clientY - b.top) / b.height - 0.5
        el.style.transform = `perspective(800px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg) translateY(-3px)`
      }
    }
    const leave = () => { el.style.transform = '' }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [r.ref, tilt])

  return (
    <Tag ref={r.ref} className={['card', className, r.className].filter(Boolean).join(' ')} style={r.style} {...rest}>
      {children}
    </Tag>
  )
}
