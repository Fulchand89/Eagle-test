import React, { useState, useEffect } from 'react'
import './PageTabs.css'

const tabs = [
  { label: 'Why choose EED?', href: '#why-eed' },
  { label: 'Marketing Activation', href: '#services' },
  { label: 'Our Projects', href: '#projects' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
]

export default function PageTabs() {
  const [active, setActive] = useState(0)

  return (
    <nav className="page-tabs" aria-label="Page sections">
      <div className="container page-tabs__inner">
        {tabs.map((tab, i) => (
          <a
            key={tab.label}
            href={tab.href}
            className={`page-tabs__tab${active === i ? ' page-tabs__tab--active' : ''}`}
            onClick={() => setActive(i)}
          >
            {tab.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
