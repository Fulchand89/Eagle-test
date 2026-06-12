import React, { useState } from 'react'
import './Projects.css'

const projects = [
  {
    id: 1,
    name: 'E-Commerce Fashion Platform',
    url: 'www.fashionstore.in',
    desc: 'Scaled organic traffic by 340% through technical SEO, product schema, and category page optimisation for a mid-size fashion retailer.',
    color: '#3b82f6',
    accent: '#60a5fa',
    results: ['+340% Traffic', '#1 Rankings', '18K Keywords'],
  },
  {
    id: 2,
    name: 'B2B SaaS Company',
    url: 'www.saasplatform.io',
    desc: 'Drove 5x growth in demo bookings through intent-based keyword strategy, thought leadership content, and link acquisition campaigns.',
    color: '#8b5cf6',
    accent: '#a78bfa',
    results: ['5x Demo Bookings', '200+ Backlinks', 'DA 52'],
  },
  {
    id: 3,
    name: 'Local Services Network',
    url: 'www.localservices.co.in',
    desc: 'Achieved Map-Pack domination across 12 cities with GBP optimisation, geo-landing pages, and local citation building.',
    color: '#10b981',
    accent: '#34d399',
    results: ['12 Cities', 'Map-Pack #1', '+220% Calls'],
  },
]

export default function Projects() {
  const [active, setActive] = useState(0)
  const project = projects[active]

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="projects__header">
          <span className="section-badge">Portfolio</span>
          <h2 className="projects__heading">Projects We Worked On</h2>
          <p className="projects__sub">
            We're more than an agency — we're your holistic growth partner, turning organic search into a scalable revenue channel.
          </p>
        </div>

        {/* Tabs */}
        <div className="projects__tabs">
          {projects.map((p, i) => (
            <button
              key={p.id}
              className={`projects__tab${active === i ? ' projects__tab--active' : ''}`}
              onClick={() => setActive(i)}
              style={active === i ? { borderColor: p.color, color: p.color } : {}}
            >
              {p.name}
            </button>
          ))}
        </div>

        {/* Mockup frame */}
        <div className="projects__display">
          <div className="projects__laptop">
            {/* Screen top bar */}
            <div className="projects__screen-bar">
              <div className="projects__dots">
                <div className="projects__dot projects__dot--r"></div>
                <div className="projects__dot projects__dot--y"></div>
                <div className="projects__dot projects__dot--g"></div>
              </div>
              <div className="projects__addr-bar">{project.url}</div>
            </div>
            {/* Screen content */}
            <div className="projects__screen" style={{ background: `linear-gradient(135deg, ${project.color}22, ${project.accent}11)` }}>
              <div className="projects__screen-nav" style={{ borderBottomColor: `${project.color}33` }}>
                <div className="projects__screen-logo" style={{ color: project.color }}>{project.name}</div>
                <div className="projects__screen-links">
                  <span>Home</span>
                  <span>Products</span>
                  <span>About</span>
                  <span style={{ color: project.color }}>Contact</span>
                </div>
              </div>
              <div className="projects__screen-hero">
                <div className="projects__screen-h" style={{ color: project.accent }}>
                  Organic Growth,<br />Delivered.
                </div>
                <div className="projects__screen-bars">
                  {[40, 65, 50, 80, 70, 90, 100].map((h, i) => (
                    <div
                      key={i}
                      className="projects__screen-bar"
                      style={{ height: `${h}%`, background: i >= 5 ? project.color : `${project.color}44` }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Info panel */}
          <div className="projects__info">
            <h3 className="projects__info-name" style={{ color: project.color }}>{project.name}</h3>
            <p className="projects__info-desc">{project.desc}</p>
            <div className="projects__results">
              {project.results.map((r) => (
                <div key={r} className="projects__result" style={{ borderColor: `${project.color}44`, color: project.color }}>
                  {r}
                </div>
              ))}
            </div>
            <a href="#case-studies" className="btn-orange" style={{ marginTop: '20px', display: 'inline-block' }}>
              View Case Study →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
