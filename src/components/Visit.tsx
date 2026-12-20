import { useEffect, useMemo, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HOURS, asset, formatHour, getOpenStatus } from '../data/content'
import { ArrowUpRight, SunIcon } from './Icons'

gsap.registerPlugin(ScrollTrigger)

const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0]

export function Visit({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null)
  const status = useMemo(() => getOpenStatus(), [])

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return
    const section = sectionRef.current

    const context = gsap.context(() => {
      gsap.from('.visit__info > *', {
        y: 28,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.visit__info', start: 'top 82%' },
      })

      gsap.from('.visit__media', {
        scale: 0.94,
        autoAlpha: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.visit__media', start: 'top 84%' },
      })

      gsap.fromTo(
        '.visit__img img',
        { yPercent: -9 },
        {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    }, section)

    return () => context.revert()
  }, [reducedMotion])

  return (
    <section className="visit" id="visit" ref={sectionRef}>
      <div className="container visit__grid">
        <div className="visit__media">
          <div className="visit__img">
            <img
              src={asset('shop')}
              alt="The counter at Morrow Coffee Roasters, with hanging bulbs, shelves of beans and an espresso grinder"
              loading="lazy"
            />
          </div>
          <div className="visit__badge">
            <span className={`status-dot ${status.open ? 'is-open' : ''}`} />
            <div>
              <strong>{status.open ? 'Come on in' : 'See you soon'}</strong>
              <span>{status.label}</span>
            </div>
          </div>
          <div className="visit__stamp" aria-hidden="true">
            <SunIcon />
            <span>
              48 Alder Lane
              <small>Asheville, NC</small>
            </span>
          </div>
        </div>

        <div className="visit__info">
          <p className="kicker">
            <span>06</span> Visit the café
          </p>
          <h2 className="section-title">
            Come sit <em>a while.</em>
          </h2>
          <p className="visit__lede">
            Tucked just off the greenway, with a warm yellow door and slightly too many plants. We are a walk-in
            café only — no bookings, no rush. Bring a book, a friend, or your laptop and stay for a second cup.
          </p>

          <div className="hours-wrap">
            <div className="hours__head">
              <span>Opening hours</span>
              <em>Local time · Asheville</em>
            </div>
            <table className="hours">
              <tbody>
                {WEEK_ORDER.map((dayIndex) => {
                  const day = HOURS[dayIndex]
                  const isToday = dayIndex === status.todayIndex
                  return (
                    <tr key={day.day} className={isToday ? 'is-today' : ''}>
                      <td>
                        {day.day}
                        {isToday ? <span className="hours__today">Today</span> : null}
                      </td>
                      <td>
                        {formatHour(day.open)} – {formatHour(day.close)}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <div className="visit__actions">
            <a
              className="btn btn--dark"
              href="https://www.google.com/maps/search/?api=1&query=48+Alder+Lane+Asheville+NC"
              target="_blank"
              rel="noreferrer"
            >
              Get directions
              <ArrowUpRight className="btn__icon" />
            </a>
            <a className="text-link" href="mailto:hello@morrow.coffee">
              hello@morrow.coffee
            </a>
          </div>

          <address className="visit__address">
            <span>48 Alder Lane, Asheville, NC 28801</span>
            <span>(828) 555-0148</span>
            <span>Dogs and laptops both welcome.</span>
          </address>
        </div>
      </div>
    </section>
  )
}
