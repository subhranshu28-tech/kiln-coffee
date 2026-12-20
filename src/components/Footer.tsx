import { useEffect, useRef, useState, type FormEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollToTarget } from '../lib/scroll'
import { ArrowDown, ArrowUpRight, BeanMark } from './Icons'

gsap.registerPlugin(ScrollTrigger)

const EXPLORE_LINKS = [
  { label: 'Our craft', target: '#craft' },
  { label: 'Menu', target: '#menu' },
  { label: 'Roasts', target: '#roasts' },
  { label: 'Coffee club', target: '#club' },
  { label: 'Visit', target: '#visit' },
]

type FooterProps = {
  reducedMotion: boolean
  onSubscribe: (message: string) => void
}

export function Footer({ reducedMotion, onSubscribe }: FooterProps) {
  const [email, setEmail] = useState('')
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (reducedMotion || !footerRef.current) return
    const context = gsap.context(() => {
      gsap.from('.footer__big', {
        yPercent: 28,
        autoAlpha: 0,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.footer__big', start: 'top 88%' },
      })
      gsap.from('.newsletter, .footer__col, .footer__bottom > *', {
        y: 24,
        autoAlpha: 0,
        duration: 0.75,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.footer__grid', start: 'top 88%' },
      })
    }, footerRef)
    return () => context.revert()
  }, [reducedMotion])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.trim()) return
    onSubscribe(`You’re on the list — the next Sunday Pour is heading to ${email.trim()}.`)
    setEmail('')
  }

  return (
    <footer className="footer" ref={footerRef}>
      <div className="container">
        <div className="footer__top">
          <a
            className="footer__brand"
            href="#top"
            onClick={(event) => {
              event.preventDefault()
              scrollToTarget('#top')
            }}
            aria-label="Morrow Coffee Roasters — back to top"
          >
            <BeanMark />
            <span>Morrow</span>
          </a>
          <button
            type="button"
            className="to-top"
            onClick={() => scrollToTarget('#top')}
            aria-label="Back to top"
          >
            <ArrowDown />
          </button>
        </div>

        <div className="footer__big" aria-hidden="true">
          Sip <em>slow.</em>
        </div>

        <div className="footer__grid">
          <form className="newsletter" onSubmit={handleSubmit}>
            <p className="kicker kicker--light">
              <span>Sunday</span> The Sunday Pour
            </p>
            <h3>New origins, brew notes and the occasional playlist.</h3>
            <label htmlFor="news-email">One email a month. No spam, ever.</label>
            <div className="newsletter__row">
              <input
                id="news-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                autoComplete="email"
              />
              <button className="btn btn--cream" type="submit">
                Join the list
              </button>
            </div>
          </form>

          <div className="footer__cols">
            <div className="footer__col">
              <h4>Explore</h4>
              {EXPLORE_LINKS.map((link) => (
                <a
                  key={link.target}
                  href={link.target}
                  onClick={(event) => {
                    event.preventDefault()
                    scrollToTarget(link.target)
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="footer__col">
              <h4>Elsewhere</h4>
              <a href="https://github.com/subhranshu28-tech" target="_blank" rel="noreferrer">
                GitHub <ArrowUpRight className="inline-icon" />
              </a>
              <a href="mailto:hello@morrow.coffee?subject=Wholesale">Wholesale</a>
              <a href="mailto:hello@morrow.coffee?subject=Gift%20cards">Gift cards</a>
              <a href="mailto:hello@morrow.coffee">Say hello</a>
            </div>
            <div className="footer__col footer__col--visit">
              <h4>Find us</h4>
              <p>
                48 Alder Lane
                <br />
                Asheville, NC 28801
              </p>
              <p>
                Mon–Fri · 7am–6pm
                <br />
                Sat 8am–5pm · Sun 8am–4pm
              </p>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <small>© {new Date().getFullYear()} Morrow Coffee Roasters — a portfolio concept. Not a real café (yet).</small>
          <small>Photos via Unsplash · Live 3D cup in Three.js</small>
          <small>
            Designed &amp; built by{' '}
            <a href="https://github.com/subhranshu28-tech" target="_blank" rel="noreferrer">
              Subhranshu
            </a>
          </small>
        </div>
      </div>
    </footer>
  )
}
