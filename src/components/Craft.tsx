import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CRAFT_STEPS, asset } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

export function Craft({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (reducedMotion) return
    const section = sectionRef.current
    if (!section) return

    const context = gsap.context(() => {
      gsap.from('.craft-head > *', {
        y: 34,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.craft-head', start: 'top 82%' },
      })

      const media = gsap.matchMedia()
      media.add('(min-width: 920px)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('.craft-card')

        cards.forEach((card, index) => {
          if (index === cards.length - 1) return
          gsap.to(card, {
            scale: 0.93 + index * 0.025,
            filter: 'brightness(0.78)',
            ease: 'none',
            scrollTrigger: {
              trigger: cards[index + 1],
              start: 'top bottom',
              end: 'top 22%',
              scrub: true,
            },
          })
        })
      })
    }, section)

    return () => context.revert()
  }, [reducedMotion])

  return (
    <section className="craft" id="craft" ref={sectionRef}>
      <div className="container">
        <div className="section-head craft-head">
          <div>
            <p className="kicker">
              <span>01</span> Our craft
            </p>
            <h2 className="section-title">
              From cherry to cup, <em>slowly.</em>
            </h2>
          </div>
          <p className="section-lede">
            Good coffee is mostly patience. We spend a little more time at every step — picking, roasting,
            resting, brewing — because you can taste the difference.
          </p>
        </div>

        <div className="craft-stack">
          {CRAFT_STEPS.map((step) => (
            <article className="craft-card" key={step.number}>
              <div className="craft-card__body">
                <span className="craft-card__num">{step.number}</span>
                <h3>
                  {step.title} <em>{step.italic}</em>
                </h3>
                <p>{step.body}</p>
                <div className="craft-card__facts">
                  {step.facts.map(([value, label]) => (
                    <div key={label}>
                      <strong>{value}</strong>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="craft-card__media">
                <img src={asset(step.image)} alt={step.alt} loading="lazy" />
                <span className="craft-card__chip">
                  {step.number} / 0{CRAFT_STEPS.length}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
