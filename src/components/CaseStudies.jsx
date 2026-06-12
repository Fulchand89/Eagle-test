import React from 'react'
import './CaseStudies.css'

const cases = [
  {
    category: 'E-commerce',
    title: 'Scaling conversions through intuitive checkout flows',
    color: '#1a3a6b',
    icon: '🛒',
  },
  {
    category: 'Shopify',
    title: 'Building Brand Reach & Engagement at Scale',
    color: '#2d5a27',
    icon: '🛍️',
  },
  {
    category: 'UI/UX',
    title: 'Scaling Digital Presence with Data-Led Strategy',
    color: '#1a1a2e',
    icon: '📊',
  },
  {
    category: 'Performance Marketing',
    title: 'Performance Marketing Success Story',
    color: '#3a1a6b',
    icon: '🎯',
  },
]

export default function CaseStudies() {
  return (
    <section className="case-studies" id="case-studies">
      <div className="container">
        <div className="case-studies__header">
          <h2 className="case-studies__title">Our Case Studies</h2>
          <p className="case-studies__sub">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>

        <div className="case-studies__grid">
          {cases.map((c, i) => (
            <article key={i} className="case-card">
              <div className="case-card__img" style={{ background: c.color }}>
                <span className="case-card__icon">{c.icon}</span>
                <span className="case-card__category-top">{c.category}</span>
              </div>
              <div className="case-card__body">
                <span className="case-card__category">{c.category}</span>
                <h3 className="case-card__title">{c.title}</h3>
                <a href="#" className="case-card__link">Read More →</a>
              </div>
            </article>
          ))}
        </div>

        <div className="case-studies__cta">
          <a href="#" className="btn-orange">Explore All Case Studies →</a>
        </div>
      </div>
    </section>
  )
}
