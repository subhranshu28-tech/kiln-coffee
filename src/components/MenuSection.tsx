import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import gsap from 'gsap'
import { MENU, MENU_TABS, asset, type MenuItem, type MenuKey } from '../data/content'

const BREW_RECIPES = [
  { name: 'V60 pour-over', ratio: '18g : 300g', detail: '94°C · 3:00 · medium-fine' },
  { name: 'Espresso', ratio: '18g : 36g', detail: '93°C · 28 sec · 1:2' },
  { name: 'Cold brew', ratio: '100g : 1L', detail: '18 hrs · coarse · fridge' },
]

export function MenuSection() {
  const [activeTab, setActiveTab] = useState<MenuKey>('espresso')
  const [preview, setPreview] = useState<MenuItem | null>(null)
  const previewRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const moveX = useRef<((value: number) => void) | null>(null)
  const moveY = useRef<((value: number) => void) | null>(null)
  const rotate = useRef<((value: number) => void) | null>(null)
  const lastX = useRef(0)

  useEffect(() => {
    if (!previewRef.current) return
    moveX.current = gsap.quickTo(previewRef.current, 'x', { duration: 0.5, ease: 'power3' })
    moveY.current = gsap.quickTo(previewRef.current, 'y', { duration: 0.5, ease: 'power3' })
    rotate.current = gsap.quickTo(previewRef.current, 'rotation', { duration: 0.6, ease: 'power3' })
  }, [])

  useEffect(() => {
    if (!listRef.current) return
    const context = gsap.context(() => {
      gsap.fromTo(
        '.menu-row',
        { y: 18, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.045, ease: 'power3.out', overwrite: true },
      )
    }, listRef)
    return () => context.revert()
  }, [activeTab])

  useEffect(() => {
    const previewNode = previewRef.current
    if (!previewNode) return
    if (preview) {
      gsap.to(previewNode, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.5)', overwrite: 'auto' })
    } else {
      gsap.to(previewNode, { autoAlpha: 0, scale: 0.72, duration: 0.25, ease: 'power2.in', overwrite: 'auto' })
    }
  }, [preview])

  const handleListMove = (event: ReactPointerEvent<HTMLUListElement>) => {
    const pointerFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!pointerFine || event.pointerType === 'touch') return
    moveX.current?.(Math.min(event.clientX + 28, window.innerWidth - 280))
    moveY.current?.(Math.max(16, Math.min(event.clientY - 150, window.innerHeight - 320)))
    const delta = event.clientX - lastX.current
    lastX.current = event.clientX
    rotate.current?.(gsap.utils.clamp(-7, 7, delta * 0.35))
  }

  return (
    <section className="menu" id="menu">
      <div className="container">
        <div className="menu__head">
          <div>
            <p className="kicker">
              <span>02</span> The menu
            </p>
            <h2 className="section-title">
              Poured, pulled <em>&amp; baked</em> daily.
            </h2>
          </div>
          <p className="menu__note">
            Everything is made to order. Oat, almond and whole milk are always free — decaf is Swiss-water
            processed and never an afterthought.
          </p>
        </div>

        <div className="menu__tabs" role="tablist" aria-label="Menu categories">
          {MENU_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              id={`menu-tab-${tab.key}`}
              aria-selected={activeTab === tab.key}
              aria-controls="menu-panel"
              className={activeTab === tab.key ? 'is-active' : ''}
              onClick={() => {
                setActiveTab(tab.key)
                setPreview(null)
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <ul
          className="menu__list"
          id="menu-panel"
          role="tabpanel"
          aria-labelledby={`menu-tab-${activeTab}`}
          ref={listRef}
          onPointerMove={handleListMove}
          onPointerLeave={() => setPreview(null)}
        >
          {MENU[activeTab].map((item, index) => (
            <li
              className="menu-row"
              key={`${activeTab}-${item.name}`}
              onPointerEnter={(event) => {
                if (event.pointerType !== 'touch') setPreview(item)
              }}
            >
              <span className="menu-row__index">{String(index + 1).padStart(2, '0')}</span>
              <div className="menu-row__info">
                <h3>
                  {item.name}
                  {item.tag ? <span className="menu-row__tag">{item.tag}</span> : null}
                </h3>
                <p>{item.description}</p>
              </div>
              <span className="menu-row__price">${item.price}</span>
            </li>
          ))}
        </ul>

        <div className="brew-guide">
          <div className="brew-guide__intro">
            <p className="kicker kicker--light">
              <span>At home</span> Brew notes
            </p>
            <h3>Three little recipes taped to our bar.</h3>
          </div>
          <div className="brew-guide__cards">
            {BREW_RECIPES.map((recipe) => (
              <div className="brew-card" key={recipe.name}>
                <span>{recipe.name}</span>
                <strong>{recipe.ratio}</strong>
                <small>{recipe.detail}</small>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`menu-preview ${preview ? 'has-preview' : ''}`}
        ref={previewRef}
        aria-hidden="true"
      >
        <div className="menu-preview__img">
          {preview ? <img src={asset(preview.image)} alt="" /> : null}
        </div>
        <div className="menu-preview__label">
          <span>{preview?.name ?? ''}</span>
          <strong>${preview?.price ?? ''}</strong>
        </div>
      </div>
    </section>
  )
}
