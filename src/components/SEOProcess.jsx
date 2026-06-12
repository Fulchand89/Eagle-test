import React from 'react'
import './SEOProcess.css'

const steps = [
  {
    icon: '🔍',
    title: 'Audit',
    subtitle: 'Full technical & content audit',
  },
  {
    icon: '🎯',
    title: 'Strategy',
    subtitle: 'Custom roadmap for your goals',
  },
  {
    icon: '🔑',
    title: 'Keyword Research',
    subtitle: 'Intent-driven keyword clusters',
  },
  {
    icon: '📝',
    title: 'On-Page',
    subtitle: 'Optimise content & structure',
  },
  {
    icon: '🔗',
    title: 'Link Building',
    subtitle: 'Authority backlink acquisition',
  },
  {
    icon: '📊',
    title: 'Report & Scale',
    subtitle: 'Data insights & growth loops',
  },
]

export default function SEOProcess() {
  return (
    <section className="seo-process">
      <div className="container">
        <div className="seo-process__header">
          <span className="section-badge">How We Work</span>
          <h2 className="seo-process__heading">
            Our <span className="seo-process__heading-orange">SEO Process</span>
          </h2>
          <p className="seo-process__sub">
            A data-driven, six-step methodology that delivers transparent, measurable results — from first crawl to sustained ranking dominance.
          </p>
        </div>

        <div className="seo-process__flow">
          {steps.map((step, i) => (
            <React.Fragment key={step.title}>
              <div className="seo-process__step">
                <div className="seo-process__step-num">{String(i + 1).padStart(2, '0')}</div>
                <div className="seo-process__step-icon">{step.icon}</div>
                <div className="seo-process__step-title">{step.title}</div>
                <div className="seo-process__step-sub">{step.subtitle}</div>
              </div>
              {i < steps.length - 1 && (
                <div className="seo-process__arrow" aria-hidden="true">→</div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
