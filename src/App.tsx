import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Ticker } from './components/Ticker'
import { Craft } from './components/Craft'
import { MenuSection } from './components/MenuSection'
import { Roasts } from './components/Roasts'
import { Club } from './components/Club'
import { Gallery } from './components/Gallery'
import { Visit } from './components/Visit'
import { Footer } from './components/Footer'
import { CartDrawer } from './components/CartDrawer'
import { useSmoothScroll } from './lib/useSmoothScroll'
import { scrollToTarget, setScrollLocked } from './lib/scroll'
import type { CartItem, NewCartItem } from './types'

gsap.registerPlugin(ScrollTrigger)

function getInitialReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(getInitialReducedMotion)
  const [curtainGone, setCurtainGone] = useState(reducedMotion)
  const [introDone, setIntroDone] = useState(reducedMotion)
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState({ message: '', visible: false })
  const toastTimer = useRef<number | null>(null)

  useSmoothScroll(reducedMotion || !introDone)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReducedMotion(query.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (reducedMotion) {
      setCurtainGone(true)
      setIntroDone(true)
      document.documentElement.classList.remove('intro-lock')
      return
    }

    document.documentElement.classList.add('intro-lock')
    const timeline = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => {
        document.documentElement.classList.remove('intro-lock')
        setIntroDone(true)
        setCurtainGone(true)
      },
    })

    timeline
      .to('.curtain__word', { yPercent: -118, autoAlpha: 0, duration: 0.68, ease: 'power3.in' }, 0.58)
      .to('.curtain__eyebrow, .curtain__sub', { autoAlpha: 0, y: -10, duration: 0.35 }, 0.42)
      .to(
        '.intro-curtain',
        { clipPath: 'circle(0% at 50% 46%)', duration: 1.02, ease: 'expo.inOut' },
        0.94,
      )
      .from('.hero__title .line > span', { yPercent: 116, duration: 0.95, stagger: 0.085, ease: 'power4.out' }, 1.18)
      .from('.hero__intro', { y: 18, autoAlpha: 0, duration: 0.65, stagger: 0.07 }, 1.42)
      .from('.hero__seal, .hero__status, .hero__scroll-cue', { autoAlpha: 0, duration: 0.6, stagger: 0.06 }, 1.5)

    const failsafe = window.setTimeout(() => {
      document.documentElement.classList.remove('intro-lock')
      setIntroDone(true)
      setCurtainGone(true)
    }, 4200)

    return () => {
      window.clearTimeout(failsafe)
      timeline.kill()
      document.documentElement.classList.remove('intro-lock')
    }
  }, [reducedMotion])

  useEffect(() => {
    if (!introDone) return
    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh())
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 700)
    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [introDone])

  useEffect(() => {
    setScrollLocked(cartOpen)
    return () => setScrollLocked(false)
  }, [cartOpen])

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current)
    }
  }, [])

  const showToast = useCallback((message: string) => {
    setToast({ message, visible: true })
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => {
      setToast((current) => ({ ...current, visible: false }))
    }, 3600)
  }, [])

  const addToCart = useCallback(
    (item: NewCartItem) => {
      setCart((current) => {
        const existing = current.find((entry) => entry.id === item.id)
        if (existing) {
          return current.map((entry) =>
            entry.id === item.id ? { ...entry, qty: entry.qty + 1 } : entry,
          )
        }
        return [...current, { ...item, qty: 1 }]
      })
      showToast(`${item.name} — added to your bag.`)
    },
    [showToast],
  )

  const updateQty = useCallback((id: string, delta: number) => {
    setCart((current) =>
      current
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    )
  }, [])

  const removeItem = useCallback((id: string) => {
    setCart((current) => current.filter((item) => item.id !== id))
  }, [])

  const closeCart = useCallback(() => setCartOpen(false), [])

  const openCart = useCallback(() => {
    setCartOpen(true)
    setToast((current) => ({ ...current, visible: false }))
  }, [])

  const handleCheckout = useCallback(() => {
    setCartOpen(false)
    window.setTimeout(() => {
      showToast('This is a portfolio demo — checkout isn’t connected yet.')
    }, 220)
  }, [showToast])

  const cartCount = cart.reduce((total, item) => total + item.qty, 0)

  return (
    <div className="site">
      {!curtainGone ? (
        <div className="intro-curtain" aria-hidden="true">
          <div className="intro-curtain__glow" />
          <div className="intro-curtain__inner">
            <span className="curtain__eyebrow">Asheville · North Carolina</span>
            <span className="curtain__word">Morrow</span>
            <span className="curtain__sub">Small-batch coffee roasters</span>
          </div>
        </div>
      ) : null}

      <a
        className="skip-link"
        href="#craft"
        onClick={(event) => {
          event.preventDefault()
          scrollToTarget('#craft')
        }}
      >
        Skip to content
      </a>

      <Header cartCount={cartCount} onOpenCart={openCart} />

      <main>
        <Hero reducedMotion={reducedMotion} />
        <Ticker />
        <Craft reducedMotion={reducedMotion} />
        <MenuSection />
        <Roasts reducedMotion={reducedMotion} onAdd={addToCart} />
        <Club reducedMotion={reducedMotion} onAdd={addToCart} />
        <Gallery reducedMotion={reducedMotion} />
        <Visit reducedMotion={reducedMotion} />
      </main>

      <Footer reducedMotion={reducedMotion} onSubscribe={showToast} />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={closeCart}
        onQty={updateQty}
        onRemove={removeItem}
        onCheckout={handleCheckout}
      />

      <div className={`toast ${toast.visible ? 'is-on' : ''}`} role="status" aria-live="polite">
        {toast.message}
      </div>
    </div>
  )
}
