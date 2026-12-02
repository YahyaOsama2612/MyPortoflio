import { profile } from '../data.jsx'

export default function Footer() {
  return (
    <footer>
      © 2026 Yahya Osama · Alexandria, Egypt ·{' '}
      <a href={profile.linkedin} rel="noopener">LinkedIn</a> ·{' '}
      <a href={profile.github} rel="noopener">GitHub</a>
    </footer>
  )
}
