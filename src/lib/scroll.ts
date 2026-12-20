import Lenis from 'lenis'

let lenisInstance: Lenis | null = null

export function setLenisInstance(lenis: Lenis | null) {
  lenisInstance = lenis
}

function getHeaderOffset() {
  const nav = document.querySelector<HTMLElement>('.nav')
  const height = nav ? nav.getBoundingClientRect().height : 76
  return -(Math.round(height) + 8)
}

export function scrollToTarget(target: string, offset?: number) {
  if (target === '#top' || target === 'top') {
    if (lenisInstance) {
      lenisInstance.scrollTo(0, { duration: 1.3 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    return
  }

  const element = document.querySelector<HTMLElement>(target)
  if (!element) return

  const resolvedOffset = offset ?? getHeaderOffset()

  if (lenisInstance) {
    lenisInstance.scrollTo(element, { offset: resolvedOffset, duration: 1.35 })
  } else {
    const top = element.getBoundingClientRect().top + window.scrollY + resolvedOffset
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
  }
}

export function setScrollLocked(locked: boolean) {
  if (!lenisInstance) {
    document.documentElement.style.overflow = locked ? 'hidden' : ''
    return
  }
  if (locked) {
    lenisInstance.stop()
  } else {
    lenisInstance.start()
  }
}
