import React from 'react'
import './WhyEagleEye.css'

const reasons = [
  {
    icon: '📊',
    title: 'Data-Driven SEO Strategy',
    desc: 'Every decision we make is backed by data — from keyword opportunity analysis to competitor gap identification and algorithm-behaviour modelling.',
    color: '#3b82f6',
  },
  {
    icon: '🔭',
    title: 'Full Transparency & Reporting',
    desc: 'You see everything — live dashboards, monthly reports with plain-language insights, and a dedicated Slack channel for real-time updates.',
    color: '#8b5cf6',
  },
  {
    icon: '🏆',
    title: 'Proven, Measurable Results',
    desc: 'We tie every deliverable to business KPIs — not vanity metrics. Our clients average 3x organic traffic growth within 6 months.',
    color: '#f4622a',
  },
  {
    icon: '👤',
    title: 'Dedicated SEO Manager',
    desc: "One expert owns your account from day one — no hand-offs, no confusion. You'll have a single point of contact who knows your business inside out.",
    color: '#10b981',
  },
]

export default function WhyEagleEye() {
  return (
    <section className="why-eagle">
      <div className="container">
        <div className="why-eagle__header">
          <span className="section-badge" style={{ background: 'rgba(244,98,42,0.08)', color: '#0a1628', border: '1px solid rgba(244,98,42,0.2)' }}>
            Why Choose Us
          </span>
          <h2 className="why-eagle__heading">
            Why EagleEye Leads in<br />
            <span className="why-eagle__heading-orange">SEO Ranking?</span>
          </h2>
          <p className="why-eagle__sub">
            Sustainable organic growth requires a partner who combines technical excellence with strategic vision and genuine accountability. That's EagleEye Digital.
          </p>
        </div>

        <div className="why-eagle__grid">
          {reasons.map((r) => (
            <div key={r.title} className="why-card">
              <div className="why-card__icon" style={{ background: `${r.color}15`, border: `1px solid ${r.color}33` }}>
                <span>{r.icon}</span>
              </div>
              <h3 className="why-card__title">{r.title}</h3>
              <p className="why-card__desc">{r.desc}</p>
              <div className="why-card__accent" style={{ background: r.color }}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
