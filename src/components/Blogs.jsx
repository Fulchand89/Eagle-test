import React from 'react'
import './Blogs.css'

const blogs = [
  {
    tag: 'AI SEO Service',
    title: 'Is Your Strategy Ready for AEO? Optimizing for the AI Era.',
    desc: 'Move beyond traditional keywords — learn how to rank in ChatGPT, Gemini, and the new world of Generative Engine Optimization (GEO).',
    color: '#1a1a2e',
    label: 'AI: THE FUTURE OF SEO',
  },
  {
    tag: 'E-commerce SEO',
    title: 'Technical Audits That Drive Real Revenue.',
    desc: "Why standard blogs aren't enough for Shopify stores — and how product schema and technical structure can double your conversion rates.",
    color: '#fff8f0',
    label: 'E-COMMERCE Solutions',
  },
  {
    tag: 'Resource',
    title: 'Voice Search & The "Near Me" Revolution.',
    desc: 'How to align your Local SEO (GMB) profile with the way customers actually speak to Siri, Alexa, and Google Assistant today.',
    color: '#e8f4ff',
    label: '01 Voice Search–Ready',
  },
]

export default function Blogs() {
  return (
    <section className="blogs" id="blogs">
      <div className="container">
        <div className="blogs__header">
          <span className="section-badge">Our Blogs</span>
          <h2 className="blogs__title">Stay Ahead of the Algorithm.</h2>
        </div>

        <div className="blogs__grid">
          {blogs.map((blog, i) => (
            <article key={i} className="blog-card">
              <div className="blog-card__img" style={{ background: blog.color }}>
                <span className="blog-card__img-label">{blog.label}</span>
              </div>
              <div className="blog-card__body">
                <span className="blog-card__tag">{blog.tag}</span>
                <h3 className="blog-card__title">{blog.title}</h3>
                <p className="blog-card__desc">{blog.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
