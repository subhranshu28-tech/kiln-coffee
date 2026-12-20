import { useEffect, useRef } from 'react'
import { asset } from '../data/content'
import { scrollToTarget } from '../lib/scroll'
import type { CartItem } from '../types'
import { ArrowUpRight, BeanMark, CloseIcon } from './Icons'

type CartDrawerProps = {
  open: boolean
  items: CartItem[]
  onClose: () => void
  onQty: (id: string, delta: number) => void
  onRemove: (id: string) => void
  onCheckout: () => void
}

const FREE_DELIVERY_AT = 45

export function CartDrawer({ open, items, onClose, onQty, onRemove, onCheckout }: CartDrawerProps) {
  const dialogRef = useRef<HTMLElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      previous?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null

  const count = items.reduce((total, item) => total + item.qty, 0)
  const subtotal = items.reduce((total, item) => total + item.price * item.qty, 0)
  const progress = Math.min(1, subtotal / FREE_DELIVERY_AT)
  const remaining = Math.max(0, FREE_DELIVERY_AT - subtotal)

  return (
    <div className="cart-layer">
      <button type="button" className="cart-backdrop" aria-label="Close bag" onClick={onClose} />
      <aside className="cart" role="dialog" aria-modal="true" aria-label="Your bag" ref={dialogRef}>
        <header className="cart__head">
          <div>
            <p className="kicker">
              <span>{String(count).padStart(2, '0')}</span> Your bag
            </p>
            <h2>Good things inside.</h2>
          </div>
          <button type="button" className="icon-btn icon-btn--light" onClick={onClose} ref={closeRef} aria-label="Close bag">
            <CloseIcon />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="cart__empty">
            <BeanMark className="cart__empty-mark" />
            <h3>Your bag is still empty.</h3>
            <p>Let’s fix that. There is fresh coffee on the shelf and something warm in the pastry case.</p>
            <button
              type="button"
              className="btn btn--dark"
              onClick={() => {
                onClose()
                window.setTimeout(() => scrollToTarget('#menu'), 180)
              }}
            >
              Explore the menu
              <ArrowUpRight className="btn__icon" />
            </button>
          </div>
        ) : (
          <>
            <div className="cart__ship">
              <p>
                {remaining > 0 ? (
                  <>
                    You’re <strong>${remaining.toFixed(0)}</strong> away from free delivery.
                  </>
                ) : (
                  <>
                    Lovely — <strong>free delivery</strong> is unlocked.
                  </>
                )}
              </p>
              <div className="cart__ship-track" aria-hidden="true">
                <i style={{ transform: `scaleX(${progress})` }} />
              </div>
            </div>

            <ul className="cart__items">
              {items.map((item) => (
                <li className="cart-item" key={item.id}>
                  <div className="cart-item__img">
                    <img src={asset(item.image)} alt="" />
                  </div>
                  <div className="cart-item__body">
                    <div className="cart-item__top">
                      <h3>{item.name}</h3>
                      <strong>${(item.price * item.qty).toFixed(2)}</strong>
                    </div>
                    <p>{item.detail}</p>
                    <div className="cart-item__controls">
                      <div className="qty" role="group" aria-label={`Quantity for ${item.name}`}>
                        <button
                          type="button"
                          onClick={() => onQty(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          −
                        </button>
                        <span aria-live="polite">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => onQty(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          +
                        </button>
                      </div>
                      <button type="button" className="cart-item__remove" onClick={() => onRemove(item.id)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="cart__foot">
              <div className="cart__total">
                <span>Subtotal</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>
              <p>Taxes and delivery are calculated at checkout. This is a portfolio demo, so no payment is taken.</p>
              <button type="button" className="btn btn--clay cart__checkout" onClick={onCheckout}>
                Continue to checkout
                <ArrowUpRight className="btn__icon" />
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}
