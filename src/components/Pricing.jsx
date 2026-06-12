import React from 'react'
import './Pricing.css'

const plans = [
  {
    name: 'Lite',
    price: '₹1,950',
    period: '/year',
    note: 'Annual Subscription',
    highlighted: false,
    features: [
      'Data Migration',
      'Simple Tax Preparation',
      'Fund Administration',
      'Fund Manager',
      'Fund Manager',
      'Investor Records',
    ],
  },
  {
    name: 'Standard',
    price: '₹9,950',
    period: '',
    note: 'Setup Cost',
    highlighted: true,
    features: [
      'Series of Entity Included',
      'Bank Account',
      'Investor Onboarding',
      'Fund Manager',
      'Regulatory Filings',
      'Simple Tax Preparation',
    ],
  },
  {
    name: 'Pro',
    price: '₹19,500',
    period: '/year',
    note: 'Annual Subscription',
    highlighted: false,
    features: [
      '30 Investments Included',
      '18 Month Raising Period',
      '36 Month Investing Period',
      'Annual Financial Statements',
      'Multiple Closes Supported',
    ],
  },
  {
    name: 'Enterprise',
    price: '₹49,500',
    period: '/year',
    note: 'Annual Subscription',
    highlighted: false,
    features: [
      'Custom Investments',
      'Custom Raising Period',
      'Custom Investment Period',
      'Custom Financial Statements',
      'Custom Financial Statements',
      'Custom Classes',
    ],
  },
]

export default function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <div className="pricing__header">
          <h2 className="pricing__title">Pricing Table Lists</h2>
          <p className="pricing__sub">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>

        <div className="pricing__grid">
          {plans.map((plan, i) => (
            <div key={i} className={`pricing-card${plan.highlighted ? ' pricing-card--highlighted' : ''}`}>
              <div className="pricing-card__top">
                <h3 className="pricing-card__name">{plan.name}</h3>
                <span className="pricing-card__note">Starting at</span>
                <div className="pricing-card__price">
                  {plan.price}
                  <span className="pricing-card__period">{plan.period}</span>
                </div>
                <div className="pricing-card__billing">{plan.note}</div>
              </div>

              <button className={`pricing-card__btn${plan.highlighted ? ' pricing-card__btn--orange' : ''}`}>
                Get Price Estimate
              </button>

              <ul className="pricing-card__features">
                {plan.features.map((f, j) => (
                  <li key={j} className="pricing-card__feature">
                    <span className="pricing-card__check">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
