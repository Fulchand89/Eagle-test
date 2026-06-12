import React from 'react'
import './TrustedClients.css'

const clients = [
  { name: 'Givaudan', color: '#e8f0fe' },
  { name: 'CERTINA', color: '#fde8e8' },
  { name: 'drom FRAGRANCES', color: '#e8fde8' },
  { name: 'Google', color: '#e8f0fe' },
  { name: 'amazon', color: '#fff3e0' },
  { name: 'GoDaddy', color: '#f3e5f5' },
]

export default function TrustedClients() {
  return (
    <section className="trusted">
      <div className="container">
        <p className="trusted__headline">
          More than <span className="trusted__count">100+</span> clients worked with{' '}
          <span className="trusted__brand">EAGLEEYE DIGITAL.</span>
        </p>

        <div className="trusted__logos">
          {clients.map((c) => (
            <div key={c.name} className="trusted__logo-item">
              <div className="trusted__logo-placeholder" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <span className="trusted__logo-name">{c.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
