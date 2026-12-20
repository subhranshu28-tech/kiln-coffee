import { lazy, Suspense, useEffect, useMemo, useRef, type PointerEvent as ReactPointerEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { CupInteraction } from './CoffeeCupScene'
import { CupFallback } from './CupFallback'
import { SceneBoundary } from './SceneBoundary'
import { getOpenStatus } from '../data/content'
import { scrollToTarget } from '../lib/scroll'
import { ArrowDown, ArrowUpRight, BeanMark, SparkIcon } from './Icons'

const CoffeeCupScene = lazy(() => import('./CoffeeCupScene'))

gsap.registerPlugin(ScrollTrigger)

type HeroProps = {
  reducedMotion: boolean
}

export function Hero({ reducedMotion }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null)
  const progressRef = useRef(0)
  const movedRef = useRef(0)
  const status = useMemo(() => getOpenStatus(), [])
  const interaction = useRef<CupInteraction>({
    spin: -0.35,
    velocity: 0,
    dragging: false,
    pulse: 0,
    lastX: 0,
    px: 0,
    py: 0,
  })

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    const context = gsap.context(() => {
      const media = gsap.matchMedia()

      media.add('(min-width: 920px)', () => {
        if (reducedMotion) {
          const trigger = ScrollTrigger.create({
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            onUpdate: (self) => {
              progressRef.current = self.progress
            },
          })
          return () => trigger.kill()
        }

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: '+=155%',
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              progressRef.current = self.progress
            },
          },
        })

        timeline
          .to('.hero__copy', { x: -70, autoAlpha: 0, duration: 0.28, ease: 'power2.in' }, 0.03)
          .fromTo(
            '.hero__caption',
            { autoAlpha: 0, x: 52, y: 10 },
            { autoAlpha: 1, x: 0, y: 0, duration: 0.2, ease: 'power3.out' },
            0.33,
          )
          .to('.hero__caption', { autoAlpha: 0, x: -36, duration: 0.14, ease: 'power2.in' }, 0.78)
          .to('.hero__scroll-cue', { autoAlpha: 0, duration: 0.1 }, 0.02)
          .to('.hero__seal', { autoAlpha: 0, scale: 0.85, duration: 0.16 }, 0.04)

        return () => {
          progressRef.current = 0
        }
      })

      media.add('(max-width: 919px)', () => {
        const trigger = ScrollTrigger.create({
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          onUpdate: (self) => {
            progressRef.current = self.progress
          },
        })
        return () => trigger.kill()
      })

      return () => media.revert()
    }, hero)

    return () => {
      context.revert()
      progressRef.current = 0
    }
  }, [reducedMotion])

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const it = interaction.current
    const bounds = event.currentTarget.getBoundingClientRect()
    it.px = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2
    it.py = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2

    if (!it.dragging) return
    const dx = event.clientX - it.lastX
    it.lastX = event.clientX
    it.spin += dx * 0.0065
    it.velocity = dx * 0.0045
    movedRef.current += Math.abs(dx)
  }

  const handlePointerLeave = () => {
    const it = interaction.current
    it.px = 0
    it.py = 0
    it.dragging = false
    it.velocity = 0
  }

  const handleCupDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    const it = interaction.current
    it.dragging = true
    it.lastX = event.clientX
    it.velocity = 0
    it.pulse = 1
    movedRef.current = 0
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      /* pointer capture is a nice-to-have */
    }
  }

  const handleCupUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const it = interaction.current
    if (!it.dragging) return
    it.dragging = false
    if (movedRef.current < 5) it.pulse = 1
    try {
      event.currentTarget.releasePointerCapture(event.pointerId)
    } catch {
      /* ignore */
    }
  }

  return (
    <section
      className="hero"
      id="top"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Morrow Coffee Roasters"
    >
      <div
        className="hero__canvas-wrap"
        onPointerDown={handleCupDown}
        onPointerUp={handleCupUp}
        onPointerCancel={handleCupUp}
        role="img"
        aria-label="Interactive 3D cup of coffee on a saucer, surrounded by floating coffee beans. Drag to spin."
      >
        <SceneBoundary fallback={<CupFallback />}>
          <Suspense
            fallback={
              <div className="hero__loader" aria-hidden="true">
                <span className="hero__loader-ring" />
                <span>Warming the cup…</span>
              </div>
            }
          >
            <CoffeeCupScene interaction={interaction} progress={progressRef} reduced={reducedMotion} />
          </Suspense>
        </SceneBoundary>
      </div>

      <div className="hero__grain" aria-hidden="true" />

      <div className="hero__copy">
        <p className="eyebrow hero__intro">Small-batch roastery · Asheville, NC · est. 2016</p>
        <h1 className="hero__title">
          <span className="line">
            <span>Good coffee</span>
          </span>
          <span className="line">
            <span>takes its</span>
          </span>
          <span className="line">
            <span>
              <em>sweet</em> time.
            </span>
          </span>
        </h1>
        <p className="hero__lede hero__intro">
          Single-origin beans, roasted in tiny batches every Tuesday and poured with unreasonable care at
          48 Alder Lane.
        </p>
        <div className="hero__actions hero__intro">
          <a
            className="btn btn--dark"
            href="#menu"
            onClick={(event) => {
              event.preventDefault()
              scrollToTarget('#menu')
            }}
          >
            Explore the menu
            <ArrowDown className="btn__icon" />
          </a>
          <a
            className="text-link"
            href="#visit"
            onClick={(event) => {
              event.preventDefault()
              scrollToTarget('#visit')
            }}
          >
            Find the roastery
            <ArrowUpRight className="text-link__icon" />
          </a>
        </div>
        <p className="hero__mobile-note">Drag the cup to spin it ↻</p>
      </div>

      <div className="hero__caption" aria-live="polite">
        <span className="hero__caption-tag">
          <SparkIcon />
          Pouring today
        </span>
        <h2>Guji flat white</h2>
        <p>Ethiopia Hambela · oat or whole milk · 6oz</p>
        <div className="hero__caption-foot">
          <span>Drag to spin</span>
          <strong>$4.50</strong>
        </div>
      </div>

      <div className="hero__seal" aria-hidden="true">
        <svg viewBox="0 0 130 130" className="seal__ring">
          <defs>
            <path id="seal-circle" d="M65,65 m-49,0 a49,49 0 1,1 98,0 a49,49 0 1,1 -98,0" />
          </defs>
          <text>
            <textPath href="#seal-circle" startOffset="0">
              SMALL BATCH · ROASTED SLOWLY · SINCE 2016 ·
            </textPath>
          </text>
        </svg>
        <div className="seal__center">
          <BeanMark />
        </div>
      </div>

      <div className="hero__status">
        <span className={`status-dot ${status.open ? 'is-open' : ''}`} />
        <span>{status.label}</span>
      </div>

      <div className="hero__scroll-cue" aria-hidden="true">
        <span>Scroll to slow down</span>
        <i />
      </div>
    </section>
  )
}
