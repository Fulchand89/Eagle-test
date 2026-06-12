import React, { useState, useEffect } from 'react'
import './Navbar.css'

const EagleIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 4C18 4 8 10 6 18C8 16 12 15 14 17C12 13 16 8 18 4Z" fill="#f4622a"/>
    <path d="M18 4C18 4 28 10 30 18C28 16 24 15 22 17C24 13 20 8 18 4Z" fill="#f4622a"/>
    <path d="M18 4C18 4 18 14 18 20C16 18 13 18 12 20C14 17 17 14 18 4Z" fill="#ffffff" opacity="0.8"/>
    <path d="M18 4C18 4 18 14 18 20C20 18 23 18 24 20C22 17 19 14 18 4Z" fill="#ffffff" opacity="0.8"/>
    <circle cx="18" cy="22" r="3" fill="#f4622a"/>
    <path d="M15 25L12 32L18 29L24 32L21 25" fill="#1a3a6b"/>
  </svg>
)

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services', active: true },
  { label: 'Case studies', href: '#case-studies' },
  { label: 'About us', href: '#about' },
  { label: 'Contact us', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__logo">
          <EagleIcon />
          <span className="navbar__logo-text">
            <span className="navbar__logo-eagle">EAGLEEYE</span>
            <span className="navbar__logo-digital"> DIGITAL</span>
          </span>
        </a>

        <button
          className="navbar__hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={menuOpen ? 'bar bar--open' : 'bar'}></span>
          <span className={menuOpen ? 'bar bar--open' : 'bar'}></span>
          <span className={menuOpen ? 'bar bar--open' : 'bar'}></span>
        </button>

        <ul className={`navbar__links${menuOpen ? ' navbar__links--open' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={`navbar__link${link.active ? ' navbar__link--active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="navbar__cta btn-orange">
          Get In Touch
        </a>
      </div>
    </nav>
  )
}
