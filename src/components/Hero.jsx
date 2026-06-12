import React from 'react'
import './Hero.css'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__watermarks" aria-hidden="true">
        <span className="hero__wm hero__wm--ranking">RANKING</span>
        <span className="hero__wm hero__wm--analysis">ANALYSIS</span>
        <span className="hero__wm hero__wm--seo">SEO</span>
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot"></span>
            #1 SEO Agency for Organic Growth
          </div>

          <h1 className="hero__heading">
            DRIVE ORGANIC GROWTH<br />
            WITH <span className="hero__heading--orange">EXPERT SEO</span>
          </h1>

          <p className="hero__sub">
            SEO is now not a search engine optimisation — it is now a <strong>search everywhere optimisation</strong> where we rank on ChatGPT, Perplexity, Google SGE, and beyond.
          </p>

          <div className="hero__actions">
            <a href="#contact" className="btn-orange hero__btn">Get a Free SEO Audit</a>
            <a href="#contact" className="btn-outline hero__btn">Book a Free Consult</a>
          </div>

          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-icon">🏆</span>
              <span className="hero__stat-value">1K+</span>
              <span className="hero__stat-label">Happy Clients</span>
            </div>
            <div className="hero__stat-divider"></div>
            <div className="hero__stat">
              <span className="hero__stat-icon">⚡</span>
              <span className="hero__stat-value">8+</span>
              <span className="hero__stat-label">Years Expertise</span>
            </div>
            <div className="hero__stat-divider"></div>
            <div className="hero__stat">
              <span className="hero__stat-icon">🚀</span>
              <span className="hero__stat-value">2K+</span>
              <span className="hero__stat-label">Projects</span>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__graphic">
            <div className="hero__graph-card">
              <div className="hero__graph-label">Organic Traffic</div>
              <div className="hero__graph-bars">
                <div className="hero__bar" style={{height:'30%'}}></div>
                <div className="hero__bar" style={{height:'50%'}}></div>
                <div className="hero__bar" style={{height:'40%'}}></div>
                <div className="hero__bar" style={{height:'70%'}}></div>
                <div className="hero__bar" style={{height:'60%'}}></div>
                <div className="hero__bar hero__bar--active" style={{height:'90%'}}></div>
                <div className="hero__bar hero__bar--active" style={{height:'100%'}}></div>
              </div>
              <div className="hero__graph-growth">+287% Growth</div>
            </div>

            <div className="hero__rank-card">
              <div className="hero__rank-icon">📈</div>
              <div>
                <div className="hero__rank-title">Rank #1</div>
                <div className="hero__rank-sub">on Google SERP</div>
              </div>
            </div>

            <div className="hero__keyword-card">
              <div className="hero__keyword-title">Keywords Ranked</div>
              <div className="hero__keywords">
                <span className="hero__kw">technical seo</span>
                <span className="hero__kw">local seo</span>
                <span className="hero__kw hero__kw--orange">ai seo</span>
                <span className="hero__kw">enterprise seo</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__scroll-hint" aria-label="Scroll down">
        <span className="hero__scroll-arrow">↓</span>
      </div>
    </section>
  )
}
