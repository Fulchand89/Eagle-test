import React, { useState } from 'react'
import './Footer.css'

const EagleIcon = () => (
  <svg width="28" height="28" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 4C18 4 8 10 6 18C8 16 12 15 14 17C12 13 16 8 18 4Z" fill="#f4622a"/>
    <path d="M18 4C18 4 28 10 30 18C28 16 24 15 22 17C24 13 20 8 18 4Z" fill="#f4622a"/>
    <path d="M18 4C18 4 18 14 18 20C16 18 13 18 12 20C14 17 17 14 18 4Z" fill="#ffffff" opacity="0.8"/>
    <path d="M18 4C18 4 18 14 18 20C20 18 23 18 24 20C22 17 19 14 18 4Z" fill="#ffffff" opacity="0.8"/>
    <circle cx="18" cy="22" r="3" fill="#f4622a"/>
    <path d="M15 25L12 32L18 29L24 32L21 25" fill="#1a3a6b"/>
  </svg>
)

export default function Footer() {
  const [email, setEmail] = useState('')

  return (
    <footer className="footer">
      <div className="container footer__inner">

        {/* Subscribe + Social */}
        <div className="footer__col footer__col--subscribe">
          <h4 className="footer__heading">Subscribe Now</h4>
          <p className="footer__sub">Get updates on promotions and offers coupons.</p>
          <form className="footer__form" onSubmit={e => { e.preventDefault(); setEmail('') }}>
            <input
              type="email"
              placeholder="Enter Your Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="footer__input"
              required
            />
            <button type="submit" className="footer__subscribe-btn">Subscribe</button>
          </form>
          <div className="footer__social">
            <span className="footer__social-label">Follow Us</span>
            <div className="footer__social-icons">
              <a href="#" aria-label="Instagram" className="footer__social-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              </a>
              <a href="#" aria-label="Facebook" className="footer__social-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a4 4 0 0 0-4 4v3H8v4h3v8h4v-8h3l1-4h-4V6a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="footer__social-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Our Services */}
        <div className="footer__col">
          <h4 className="footer__heading">Our Services</h4>
          <ul className="footer__links">
            <li><a href="#">Transformation &amp; Consultancy</a></li>
            <li><a href="#">Development &amp; IT</a></li>
            <li><a href="#">Marketing Activation</a></li>
            <li><a href="#">Marketing Automation &amp; Integration</a></li>
          </ul>
        </div>

        {/* About Us */}
        <div className="footer__col">
          <h4 className="footer__heading">About Us</h4>
          <ul className="footer__links">
            <li><a href="#">Our Vision</a></li>
            <li><a href="#">Our Mission</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Our Products</a></li>
            <li><a href="#">Career</a></li>
            <li><a href="#">Terms &amp; Conditions</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer__col">
          <h4 className="footer__heading">Contact Us</h4>
          <ul className="footer__contact-list">
            <li>
              <span className="footer__contact-icon">📞</span>
              <a href="tel:+917769040183">+91-7769040183</a>
            </li>
            <li>
              <span className="footer__contact-icon">✉️</span>
              <a href="mailto:info@shaivaa.com">info@shaivaa.com</a>
            </li>
            <li>
              <span className="footer__contact-icon">📍</span>
              <span>Eagleeye Digital, World cup square, Indore (M.P.), 455769</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <div className="footer__logo">
            <EagleIcon />
            <span className="footer__logo-text">
              <span className="footer__logo-eagle">EAGLEEYE</span>
              <span className="footer__logo-digital"> DIGITAL</span>
            </span>
          </div>
          <p className="footer__tagline">Elevate Your Brand With EagleEye Digital</p>
        </div>
      </div>
    </footer>
  )
}
