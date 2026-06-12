import React, { useState } from 'react'
import './FAQ.css'

const faqs = [
  {
    q: 'How long does it take to see results from SEO?',
    a: 'SEO is a long-term investment. Most clients begin seeing measurable improvements in organic traffic and keyword rankings within 3–6 months. However, competitive industries may take longer. We focus on sustainable growth rather than quick wins that disappear.',
  },
  {
    q: 'What makes EagleEye Digital different from other SEO agencies?',
    a: 'We combine deep technical expertise with next-generation AI-driven strategies. Every decision is backed by data, and you get full transparency with monthly reports in plain language — no vanity metrics, no smoke and mirrors.',
  },
  {
    q: 'Do you offer customised SEO packages?',
    a: 'Yes. Every business is unique, and we tailor our strategies to your specific goals, industry, and budget. Book a free consultation to discuss your requirements.',
  },
  {
    q: 'What industries do you specialise in?',
    a: 'We work across e-commerce, healthcare, finance, SaaS, local businesses, and more. Our team has the expertise to craft industry-specific SEO strategies that drive relevant, high-intent traffic.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="faq__header">
          <h2 className="faq__title">Frequently asked questions</h2>
          <p className="faq__sub">
            Your holistic partner for accelerating growth, driven by deep expertise and clear results.
            From SEO mastery to transformative solutions, unlock your digital potential with us at Eagle Eye.
          </p>
        </div>

        <div className="faq__list">
          {faqs.map((item, i) => (
            <div key={i} className={`faq-item${open === i ? ' faq-item--open' : ''}`}>
              <button
                className="faq-item__question"
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
              >
                <span>{item.q}</span>
                <span className="faq-item__icon">{open === i ? '−' : '+'}</span>
              </button>
              {open === i && (
                <div className="faq-item__answer">
                  <p>{item.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
