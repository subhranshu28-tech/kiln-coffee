import { useEffect, useState } from 'react'
import { scrollToTarget } from '../lib/scroll'
import { BagIcon, BeanMark, CloseIcon } from './Icons'

const NAV_LINKS = [
  { label: 'Our craft', target: '#craft' },
  { label: 'Menu', target: '#menu' },
  { label: 'Roasts', target: '#roasts' },
  { label: 'Coffee club', target: '#club' },
  { label: 'Visit', target: '#visit' },
]

type HeaderProps = {
  cartCount: number
  onOpenCart: () => void
}

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [solid, setSolid] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const go = (target: string) => {
    setMenuOpen(false)
    window.setTimeout(() => scrollToTarget(target), menuOpen ? 120 : 0)
  }

  return (
    <>
      <header className={`nav ${solid ? 'is-solid' : ''}`}>
        <a
          className="logo"
          href="#top"
          aria-label="Morrow Coffee Roasters — back to top"
          onClick={(event) => {
            event.preventDefault()
            go('#top')
          }}
        >
          <BeanMark className="logo__mark" />
          <span className="logo__type">
            Morrow<span>coffee roasters</span>
          </span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.target}
              href={link.target}
              onClick={(event) => {
                event.preventDefault()
                go(link.target)
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <button type="button" className="bag-btn" onClick={onOpenCart} aria-label={`Open bag, ${cartCount} items`}>
            <BagIcon />
            <span className="bag-btn__label">Bag</span>
            <span className={`bag-btn__count ${cartCount > 0 ? 'is-filled' : ''}`}>{cartCount}</span>
          </button>
          <button
            type="button"
            className="burger"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-sheet"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon /> : <span className="burger__lines"><i /><i /><i /></span>}
          </button>
        </div>
      </header>

      <div className={`sheet ${menuOpen ? 'is-open' : ''}`} id="mobile-sheet" aria-hidden={!menuOpen}>
        <p className="eyebrow">Where to next?</p>
        <nav className="sheet__links" aria-label="Mobile">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.target}
              href={link.target}
              tabIndex={menuOpen ? 0 : -1}
              style={{ transitionDelay: menuOpen ? `${0.08 + i * 0.04}s` : '0s' }}
              onClick={(event) => {
                event.preventDefault()
                go(link.target)
              }}
            >
              <span>0{i + 1}</span>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="sheet__foot">
          <p>48 Alder Lane, Asheville NC</p>
          <p>Open daily from 7am (8am on weekends)</p>
        </div>
      </div>
    </>
  )
}
