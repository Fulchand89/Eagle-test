import React from 'react'
import './OtherServices.css'

const services = [
  {
    icon: '🔍',
    title: 'SEO Optimization',
    desc: 'Comprehensive on-page, off-page, and technical SEO strategies that drive sustainable organic growth and lasting SERP authority.',
    color: '#3b82f6',
  },
  {
    icon: '💻',
    title: 'Web Development',
    desc: 'High-performance, SEO-first websites built with clean code, fast load times, and exceptional user experience at the core.',
    color: '#8b5cf6',
  },
  {
    icon: '📱',
    title: 'Social Media Marketing',
    desc: 'Strategic social campaigns that amplify brand reach, build community, and convert followers into loyal customers.',
    color: '#ec4899',
  },
  {
    icon: '✉️',
    title: 'Email Marketing',
    desc: 'Lifecycle email sequences and newsletter campaigns that nurture leads, recover abandoned carts, and drive repeat revenue.',
    color: '#10b981',
  },
  {
    icon: '📢',
    title: 'PPC Advertising',
    desc: 'Data-led Google Ads and Meta campaigns optimised for maximum ROAS — every rupee tracked, measured, and maximised.',
    color: '#f59e0b',
  },
  {
    icon: '📲',
    title: 'App Development',
    desc: 'Cross-platform mobile apps with intuitive UX, solid architecture, and seamless integration with your existing digital ecosystem.',
    color: '#f4622a',
  },
]

export default function OtherServices() {
  return (
    <section className="other-services">
      <div className="container">
        <div className="other-services__header">
          <span className="section-badge">Our Other Services</span>
          <h2 className="other-services__heading">
            What Solutions We Provide.
          </h2>
          <p className="other-services__sub">
            Beyond SEO, we offer a full suite of digital marketing and development services to help your brand grow across every channel.
          </p>
        </div>

        <div className="other-services__grid">
          {services.map((s) => (
            <div key={s.title} className="service-card">
              <div className="service-card__illustration" style={{ background: `linear-gradient(135deg, ${s.color}22, ${s.color}08)` }}>
                <span className="service-card__icon">{s.icon}</span>
              </div>
              <div className="service-card__body">
                <h3 className="service-card__title">{s.title}</h3>
                <p className="service-card__desc">{s.desc}</p>
                <a href="#contact" className="service-card__btn" style={{ color: s.color, borderColor: s.color }}>
                  Explore Now →
                </a>
              </div>
              <div className="service-card__line" style={{ background: s.color }}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
