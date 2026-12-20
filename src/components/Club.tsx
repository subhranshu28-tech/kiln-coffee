import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FREQUENCIES, PLANS, type FrequencyKey } from '../data/content'
import type { NewCartItem } from '../types'

gsap.registerPlugin(ScrollTrigger)

type ClubProps = {
  reducedMotion: boolean
  onAdd: (item: NewCartItem) => void
}

export function Club({ reducedMotion, onAdd }: ClubProps) {
  const [frequency, setFrequency] = useState<FrequencyKey>('fortnightly')
  const sectionRef = useRef<HTMLElement>(null)

  const frequencyData = FREQUENCIES.find((entry) => entry.key === frequency) ?? FREQUENCIES[1]

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return
    const context = gsap.context(() => {
      gsap.from('.club-head > *', {
        y: 30,
        autoAlpha: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.club-head', start: 'top 82%' },
      })
      gsap.from('.plan-card', {
        y: 54,
        autoAlpha: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.plans', start: 'top 84%' },
      })
    }, sectionRef)
    return () => context.revert()
  }, [reducedMotion])

  return (
    <section className="club" id="club" ref={sectionRef}>
      <div className="container">
        <div className="club-head">
          <p className="kicker">
            <span>04</span> The Morrow club
          </p>
          <h2 className="section-title">
            Never run out of <em>the good stuff.</em>
          </h2>
          <p className="section-lede section-lede--center">
            Freshly roasted beans, delivered on your schedule. Skip a delivery, change your grind, or cancel
            anytime — no phone calls required.
          </p>

          <div className="freq" role="group" aria-label="Delivery frequency">
            {FREQUENCIES.map((entry) => {
              const discount = Math.round((1 - entry.multiplier) * 100)
              return (
                <button
                  key={entry.key}
                  type="button"
                  className={frequency === entry.key ? 'is-active' : ''}
                  aria-pressed={frequency === entry.key}
                  onClick={() => setFrequency(entry.key)}
                >
                  {entry.label}
                  {discount > 0 ? <span>−{discount}%</span> : null}
                </button>
              )
            })}
          </div>
        </div>

        <div className="plans">
          {PLANS.map((plan) => {
            const price = Math.round(plan.price * frequencyData.multiplier)
            return (
              <article className={`plan-card ${plan.featured ? 'is-featured' : ''}`} key={plan.name}>
                {plan.featured ? <span className="plan-card__ribbon">Most popular</span> : null}
                <div className="plan-card__top">
                  <h3>{plan.name}</h3>
                  <span className="plan-card__bags">{plan.bags}</span>
                </div>
                <p className="plan-card__desc">{plan.description}</p>
                <div className="plan-card__price">
                  <span className="plan-card__currency">$</span>
                  <span className="plan-card__amount" key={`${plan.name}-${frequency}`}>
                    {price}
                  </span>
                  <span className="plan-card__per">
                    / delivery
                    <small>{frequencyData.label.toLowerCase()}</small>
                  </span>
                </div>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <svg className="plan-card__tick" viewBox="0 0 20 20" aria-hidden="true">
                        <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.18" />
                        <path
                          d="m6.2 10.3 2.4 2.4 5.2-5.3"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={`btn ${plan.featured ? 'btn--cream' : 'btn--dark'} plan-card__btn`}
                  onClick={() =>
                    onAdd({
                      id: `club-${plan.name}-${frequency}`,
                      name: `${plan.name} coffee club`,
                      detail: `${plan.bags} · ${frequencyData.label}`,
                      price,
                      image: 'beans',
                    })
                  }
                >
                  Start {plan.name}
                </button>
              </article>
            )
          })}
        </div>

        <div className="club-perks">
          <span>Roasted the day before dispatch</span>
          <span>Free carbon-neutral delivery over $45</span>
          <span>Pause or swap beans anytime</span>
        </div>
      </div>
    </section>
  )
}
