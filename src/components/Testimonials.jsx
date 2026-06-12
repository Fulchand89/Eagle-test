import React from 'react'
import './Testimonials.css'

const testimonials = [
  { name: 'James R.', role: 'CEO, TechStart', initials: 'JR', color: '#2563eb' },
  { name: 'Marco L.', role: 'Founder, EcomBrand', initials: 'ML', color: '#7c3aed' },
  { name: 'Sofia M.', role: 'Marketing Head', initials: 'SM', color: '#db2777' },
  { name: 'David K.', role: 'Director, FinCorp', initials: 'DK', color: '#059669' },
  { name: 'Priya N.', role: 'CMO, RetailCo', initials: 'PN', color: '#d97706' },
]

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="testimonials__header">
          <h2 className="testimonials__title">What Our Clients Says</h2>
          <p className="testimonials__sub">
            Your holistic partner for accelerating growth, driven by deep expertise and clear results.
            From SEO mastery to transformative solutions, unlock your digital potential with us at Eagle Eye.
          </p>
        </div>

        <div className="testimonials__row">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card">
              <div className="testimonial-card__avatar" style={{ background: t.color }}>
                <span>{t.initials}</span>
              </div>
              <div className="testimonial-card__play">▶</div>
              <div className="testimonial-card__info">
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
