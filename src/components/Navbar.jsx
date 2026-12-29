import { useEffect, useRef, useState } from 'react'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'
import Brand from './Brand'

const links = { home: 'Home', services: 'Imports', about: 'About us', leadership: 'Leadership', contact: 'Contact' }

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const toggle = useRef(null)

  useEffect(() => {
    const sections = Object.keys(links).map(id => document.getElementById(id))
    function track() {
      const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 2
      setActive(end ? 'contact' : sections.filter(s => s.getBoundingClientRect().top <= 130).at(-1)?.id || 'home')
    }
    track()
    window.addEventListener('scroll', track, { passive: true })
    return () => window.removeEventListener('scroll', track)
  }, [])

  return <header onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }} onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      toggle.current.focus()
    }
  }}>
    <div className="wrap bar" onClick={event => {
      if (event.target.closest('a')) setOpen(false)
    }}>
      <Brand />
      <button ref={toggle} className="menu" type="button" aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
        {open ? <FiX /> : <FiMenu />}
      </button>
      <nav id="navigation" aria-label="Main" className={open ? 'open' : ''}>
        {Object.entries(links).map(([id, title]) =>
          <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>{title}</a>)}
      </nav>
      <a className="btn dark" href="#contact">Get a quote <FiArrowUpRight aria-hidden="true" /></a>
    </div>
  </header>
}
