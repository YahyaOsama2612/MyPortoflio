import { navLinks } from '../data.jsx'

export default function Header({ active, onToggleTheme }) {
  return (
    <header className="bar">
      <div className="wrap bar-in">
        <a className="brand" href="#top">Yahya Osama</a>
        <nav aria-label="Sections">
          {navLinks.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'on' : undefined}>{label}</a>
          ))}
          <button className="theme-btn" type="button" aria-label="Switch between light and dark theme" onClick={onToggleTheme}>
            Theme
          </button>
        </nav>
      </div>
    </header>
  )
}
