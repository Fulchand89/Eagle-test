import React from 'react'
import './WhatIsSEO.css'

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#f9c74f" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
)

export default function WhatIsSEO() {
  return (
    <section id="why-eed" className="what-seo">
      <div className="container what-seo__inner">
        {/* Left */}
        <div className="what-seo__left">
          <span className="section-badge">What is SEO?</span>
          <h2 className="what-seo__heading">
            What is SEO –<br />
            <span className="what-seo__heading-orange">Organic Search?</span>
          </h2>
          <p className="what-seo__desc">
            Search Engine Optimisation (SEO) is the practice of growing your website's visibility in organic (non-paid) search results. Modern SEO now extends beyond Google to AI-driven platforms like ChatGPT, Perplexity, and Google SGE — making it a true <strong>"Search Everywhere Optimisation"</strong> strategy.
          </p>
          <ul className="what-seo__bullets">
            <li className="what-seo__bullet">
              <span className="what-seo__bullet-icon">✓</span>
              Increase qualified traffic without paying per click
            </li>
            <li className="what-seo__bullet">
              <span className="what-seo__bullet-icon">✓</span>
              Build lasting authority that compounds over time
            </li>
          </ul>

          <a href="#contact" className="btn-orange what-seo__cta">
            Get Free SEO Audit →
          </a>

          <div className="what-seo__rating">
            <div className="what-seo__stars">
              {[1,2,3,4,5].map(i => <StarIcon key={i} />)}
            </div>
            <div className="what-seo__rating-info">
              <span className="what-seo__rating-score">4.8/5</span>
              <span className="what-seo__rating-label">100+ REVIEWS</span>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="what-seo__right">
          <div className="what-seo__graphic">
            <div className="what-seo__graphic-header">
              <div className="what-seo__graphic-dot what-seo__graphic-dot--r"></div>
              <div className="what-seo__graphic-dot what-seo__graphic-dot--y"></div>
              <div className="what-seo__graphic-dot what-seo__graphic-dot--g"></div>
              <span className="what-seo__graphic-url">www.eagleeyedigital.in</span>
            </div>

            <div className="what-seo__graphic-body">
              <div className="what-seo__serp-label">Google Search Results</div>
              <div className="what-seo__serp-item what-seo__serp-item--top">
                <div className="what-seo__serp-rank">🥇 #1</div>
                <div>
                  <div className="what-seo__serp-title">EagleEye Digital – Expert SEO Agency</div>
                  <div className="what-seo__serp-url">www.eagleeyedigital.in</div>
                </div>
              </div>
              <div className="what-seo__serp-item">
                <div className="what-seo__serp-rank">#2</div>
                <div>
                  <div className="what-seo__serp-title">Best SEO Services India | Organic Growth</div>
                  <div className="what-seo__serp-url">competitor-seo.com</div>
                </div>
              </div>
              <div className="what-seo__serp-item">
                <div className="what-seo__serp-rank">#3</div>
                <div>
                  <div className="what-seo__serp-title">Top SEO Agency – Results Driven</div>
                  <div className="what-seo__serp-url">otherseoagency.in</div>
                </div>
              </div>

              <div className="what-seo__metrics">
                <div className="what-seo__metric">
                  <span className="what-seo__metric-val">+287%</span>
                  <span className="what-seo__metric-lbl">Traffic</span>
                </div>
                <div className="what-seo__metric">
                  <span className="what-seo__metric-val">12K+</span>
                  <span className="what-seo__metric-lbl">Keywords</span>
                </div>
                <div className="what-seo__metric">
                  <span className="what-seo__metric-val">98%</span>
                  <span className="what-seo__metric-lbl">Retention</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
