import React from 'react'
import './SixCapabilities.css'

const services = [
  {
    id: 'ai-seo',
    number: '01',
    title: 'AI SEO SERVICE',
    subtitle: 'Predictive Analytics & Algorithmic Optimization',
    desc: 'Harness machine learning to stay ahead of algorithmic shifts and own the AI-generated answer landscape — from Google SGE to ChatGPT citations.',
    features: [
      'Predictive Modeling',
      'Semantic Cluster Automation',
      'Algorithmic Shift Tracking',
      'LLM Training Data Alignment',
      'Automated Schema Mapping',
      'Real-Time Intent Analysis',
    ],
    icon: '🤖',
    color: '#3b82f6',
  },
  {
    id: 'enterprise-seo',
    number: '02',
    title: 'ENTERPRISE SEO',
    subtitle: 'Scalable Architecture for Complex Organisations',
    desc: 'Built for brands with thousands of pages — we optimise crawl efficiency, international reach, and Core Web Vitals at scale.',
    features: [
      'Crawl Budget Maximisation',
      'International SEO & hreflang',
      'Core Web Vitals at Scale',
      'Programmatic Architecture',
      'Log File Analysis',
      'JS Rendering Audit',
    ],
    icon: '🏢',
    color: '#8b5cf6',
  },
  {
    id: 'ecommerce-seo',
    number: '03',
    title: 'E-COMMERCE SEO',
    subtitle: 'Product Schema, Category Domination & Conversion Paths',
    desc: 'Optimise every layer of your product catalogue — from Merchant Center feeds to faceted navigation — turning browsers into buyers.',
    features: [
      'Product Schema',
      'Category Hierarchy',
      'Store Revenue',
      'Merchant Center Feeds',
      'Conversion Paths',
      'Faceted Nav Audit',
    ],
    icon: '🛒',
    color: '#10b981',
  },
  {
    id: 'local-seo',
    number: '04',
    title: 'LOCAL SEO',
    subtitle: 'Proximity Signals & Google Business Profile Architecture',
    desc: 'Capture hyper-local demand with Map-Pack domination, GBP optimisation, and geo-targeted landing pages that convert nearby searches.',
    features: [
      'Map-Pack Rank',
      'GBP Management',
      'Geo-Landing Pages',
      'Local Citations',
      'Review Velocity',
      'NAP Consistency',
    ],
    icon: '📍',
    color: '#f59e0b',
  },
  {
    id: 'voice-seo',
    number: '05',
    title: 'VOICE SEO',
    subtitle: 'AEO, GEO, and AI Search Visibility',
    desc: 'Optimise for conversational queries, voice assistants, and AI-driven answer engines — the next frontier of organic discovery.',
    features: [
      'Voice Intent Mapping',
      'Speakable Schema',
      'Natural Language Snippets',
      'Conversational Long-Tail',
      'FAQ Accordion Architecture',
      'Answer Engine Optimisation',
    ],
    icon: '🎤',
    color: '#ec4899',
  },
]

export default function SixCapabilities() {
  return (
    <section id="services" className="capabilities">
      <div className="container">
        <div className="capabilities__header">
          <span className="section-badge">What our SEO Services Cover</span>
          <h2 className="capabilities__heading">
            Six Connected Capabilities That Make<br />
            <span className="capabilities__heading-orange">Organic Growth Compound.</span>
          </h2>
          <p className="capabilities__sub">
            Modern SEO isn't a single tactic — it's an interlocked system. Each capability feeds the next, building compounding authority that your competitors can't easily replicate.
          </p>
        </div>

        <div className="capabilities__list">
          {services.map((svc, i) => (
            <div key={svc.id} className={`cap-card${i % 2 === 1 ? ' cap-card--alt' : ''}`}>
              <div className="cap-card__left">
                <div className="cap-card__num">{svc.number}</div>
                <div className="cap-card__icon-wrap" style={{ background: `${svc.color}18`, border: `1px solid ${svc.color}33` }}>
                  <span className="cap-card__icon">{svc.icon}</span>
                </div>
                <h3 className="cap-card__title">{svc.title}</h3>
                <p className="cap-card__subtitle" style={{ color: svc.color }}>{svc.subtitle}</p>
                <p className="cap-card__desc">{svc.desc}</p>
                <a href="#contact" className="cap-card__btn">Learn More →</a>
              </div>

              <div className="cap-card__right">
                <div className="cap-card__features-label">Key Features</div>
                <div className="cap-card__features">
                  {svc.features.map((f) => (
                    <div key={f} className="cap-card__feature" style={{ borderColor: `${svc.color}33` }}>
                      <span className="cap-card__feature-dot" style={{ background: svc.color }}></span>
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
