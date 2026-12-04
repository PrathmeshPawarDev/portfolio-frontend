import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'
import './Navbar.css'

const links = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Education', '#education'],
  ['Contact', '#contact'],
]

const navHrefs = links.map(([, href]) => href)

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState(() => (
    navHrefs.includes(window.location.hash) ? window.location.hash : '#home'
  ))

  useEffect(() => {
    function syncActiveLink() {
      const currentHash = window.location.hash
      setActiveHref(navHrefs.includes(currentHash) ? currentHash : '#home')
    }

    const observer = new IntersectionObserver((entries) => {
      const visibleSection = entries
        .filter((entry) => entry.isIntersecting)
        .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top)[0]

      if (visibleSection) {
        setActiveHref(`#${visibleSection.target.id}`)
      }
    }, { rootMargin: '-24% 0px -65% 0px' })

    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section))
    window.addEventListener('hashchange', syncActiveLink)

    return () => {
      observer.disconnect()
      window.removeEventListener('hashchange', syncActiveLink)
    }
  }, [])

  function navigateTo(href) {
    setActiveHref(href)
    setMenuOpen(false)
  }

  return (
    <header className="navbar">
      <div className="navbar-inner site-container">
        <a
          aria-label="Prathmesh Pawar home"
          className="brand"
          href="#home"
          onClick={() => navigateTo('#home')}
        >
          <span aria-hidden="true" className="brand-monogram">P</span>
          <span className="brand-name">Prathmesh <span>Pawar</span></span>
        </a>

        <button
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={21} />
        </button>

        <nav
          aria-label="Main navigation"
          className={`nav-links${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
        >
          {links.map(([label, href]) => (
            <a
              aria-current={activeHref === href ? 'location' : undefined}
              className={activeHref === href ? 'is-active' : ''}
              href={href}
              key={href}
              onClick={() => navigateTo(href)}
            >
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => navigateTo('#contact')}>
            Hire Me
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
