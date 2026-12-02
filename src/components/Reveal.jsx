import { useReveal } from '../hooks'

/* Generic element that fades in on scroll */
export default function Reveal({ as: Tag = 'div', index = 0, className = '', children, ...rest }) {
  const r = useReveal(index)
  return (
    <Tag ref={r.ref} className={[className, r.className].filter(Boolean).join(' ')} style={r.style} {...rest}>
      {children}
    </Tag>
  )
}
