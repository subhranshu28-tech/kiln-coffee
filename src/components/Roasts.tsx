import { useEffect, useRef, type CSSProperties } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ORIGINS } from '../data/content'
import type { NewCartItem } from '../types'
import { PlusIcon, SparkIcon } from './Icons'

gsap.registerPlugin(ScrollTrigger)

type RoastsProps = {
  reducedMotion: boolean
  onAdd: (item: NewCartItem) => void
}

export function Roasts({ reducedMotion, onAdd }: RoastsProps) {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return

    const context = gsap.context(() => {
      gsap.from('.roasts-head > *', {
        y: 30,
        autoAlpha: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.roasts-head', start: 'top 82%' },
      })

      gsap.from('.origin-card', {
        y: 52,
        autoAlpha: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.origin-grid', start: 'top 84%' },
      })

      gsap.utils.toArray<HTMLElement>('.meter__fill').forEach((fill) => {
        const value = Number(fill.dataset.value ?? 0)
        gsap.fromTo(
          fill,
          { scaleX: 0 },
          {
            scaleX: value,
            duration: 1.25,
            ease: 'power3.out',
            scrollTrigger: { trigger: fill, start: 'top 94%' },
          },
        )
      })
    }, sectionRef)

    return () => context.revert()
  }, [reducedMotion])

  return (
    <section className="roasts" id="roasts" ref={sectionRef}>
      <div className="container">
        <div className="roasts-head">
          <div>
            <p className="kicker kicker--light">
              <span>03</span> On the shelf
            </p>
            <h2 className="section-title section-title--light">
              Four origins, <em>four moods.</em>
            </h2>
          </div>
          <p className="roasts-head__lede">
            Every bag is roasted to order and leaves the roastery within 48 hours. Flavour notes are our best
            guess — your palate may disagree, and that is half the fun.
          </p>
        </div>

        <div className="origin-grid">
          {ORIGINS.map((origin) => (
            <article
              className="origin-card"
              key={origin.code}
              style={{ '--origin-hue': origin.hue } as CSSProperties}
            >
              <div className="origin-card__top">
                <span className="origin-card__country">{origin.country}</span>
                <span className="origin-card__code">{origin.code}</span>
              </div>

              <div className="origin-card__orb" aria-hidden="true">
                <span className="origin-card__orb-shine" />
                <SparkIcon className="origin-card__spark" />
                <svg viewBox="0 0 64 64" className="origin-card__bean">
                  <ellipse cx="32" cy="32" rx="14" ry="22" fill="currentColor" transform="rotate(28 32 32)" />
                  <path
                    d="M24 12c10 9 5 25 16 39"
                    fill="none"
                    stroke="var(--espresso)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <h3>{origin.region}</h3>
              <p className="origin-card__notes">{origin.notes}</p>

              <div className="origin-card__meters">
                {(
                  [
                    ['Brightness', origin.brightness],
                    ['Body', origin.body],
                    ['Sweetness', origin.sweetness],
                  ] as const
                ).map(([label, value]) => (
                  <div className="meter" key={label}>
                    <div className="meter__label">
                      <span>{label}</span>
                      <em>{Math.round(value * 10)}/10</em>
                    </div>
                    <div className="meter__track">
                      <i className="meter__fill" data-value={value} style={{ transform: `scaleX(${value})` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="origin-card__foot">
                <div className="origin-card__price">
                  <strong>${origin.price}</strong>
                  <span>/ 250g whole bean</span>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={`Add ${origin.country} ${origin.region} to bag`}
                  onClick={() =>
                    onAdd({
                      id: `origin-${origin.code}`,
                      name: `${origin.country} · ${origin.region}`,
                      detail: '250g · whole bean',
                      price: origin.price,
                      image: 'beans',
                    })
                  }
                >
                  <PlusIcon />
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="roasts-footnote">
          <span className="status-dot is-open" /> Roasting weekly on Tuesdays · Ground to order for any brewer
        </p>
      </div>
    </section>
  )
}
