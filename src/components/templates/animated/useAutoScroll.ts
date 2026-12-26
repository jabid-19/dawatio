import { useEffect, type RefObject } from 'react'

const WAIT = 5000 // lets the opening finish first
const SPEED = 60 // pixels a second
const STOP_EVENTS = ['pointerdown', 'wheel', 'keydown', 'focusin'] as const

// Slowly moves an opened invitation to its end. It stops for good once the guest takes over.
export function useAutoScroll(root: RefObject<HTMLElement | null>, active: boolean) {
  useEffect(() => {
    if (!active || !root.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Previews scroll inside a phone frame, the real invitation scrolls the page
    let box: Element = root.current
    while (box !== document.body && !/auto|scroll/.test(getComputedStyle(box).overflowY)) box = box.parentElement!
    const isPage = box === document.body
    if (isPage) box = document.scrollingElement!
    const target: EventTarget = isPage ? window : box

    let y = box.scrollTop
    let last = 0
    let frame = 0

    function stop() {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      STOP_EVENTS.forEach((name) => target.removeEventListener(name, stop))
    }

    function step(now: number) {
      // Dragging the scrollbar sends no event, but the page is no longer where we left it
      if (Math.abs(box.scrollTop - y) > 3) return stop()
      const end = box.scrollHeight - box.clientHeight
      y = Math.min(end, y + (SPEED * Math.min(now - last, 50)) / 1000)
      last = now
      box.scrollTo({ top: y, behavior: 'instant' })
      if (y >= end) stop()
      else frame = requestAnimationFrame(step)
    }

    const timer = window.setTimeout(() => {
      STOP_EVENTS.forEach((name) => target.addEventListener(name, stop, { passive: true }))
      last = performance.now()
      frame = requestAnimationFrame(step)
    }, WAIT)

    return stop
  }, [root, active])
}
