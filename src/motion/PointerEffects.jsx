import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useSpring } from 'motion/react'
import { styleEffect } from 'motion'

const follow = { stiffness: 680, damping: 38, mass: 0.5 }
const magnetic = '.actions a, .project-links a, .footer-row a, .contact-form button:enabled'

export default function PointerEffects() {
  const dot = useRef(null)
  const x = useSpring(0, follow)
  const y = useSpring(0, follow)

  useEffect(() => {
    if (navigator.maxTouchPoints > 0) return
    const enabled = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const cursor = dot.current
    const unbind = styleEffect(cursor, { x, y })
    let button = null
    let frame = 0

    function release() {
      cancelAnimationFrame(frame)
      button?.style.removeProperty('--pull')
      button = null
    }

    function hide() {
      release()
      cursor.classList.remove('visible')
    }

    function move(event) {
      if (event.pointerType !== 'mouse' || event.buttons) return hide()
      const { clientX, clientY, target } = event
      if (!cursor.classList.contains('visible')) {
        x.jump(clientX)
        y.jump(clientY)
        cursor.classList.add('visible')
      }
      x.set(clientX)
      y.set(clientY)
      cursor.classList.toggle('expanded', Boolean(target.closest('a, button:enabled, input, textarea')))

      const next = target.closest(magnetic)
      if (next !== button) release()
      button = next
      if (!button) return

      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = button.getBoundingClientRect()
        const dx = clientX - rect.left - rect.width / 2
        const dy = clientY - rect.top - rect.height / 2
        // Limit the total displacement, including diagonals, to four pixels.
        const pull = Math.min(0.075, 4 / Math.hypot(dx, dy))
        button.style.setProperty('--pull', `${dx * pull}px ${dy * pull}px`)
      })
    }

    function detach() {
      hide()
      document.documentElement.removeAttribute('data-pointer-effects')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', release)
      window.removeEventListener('blur', hide)
      window.removeEventListener('scroll', release)
      document.removeEventListener('pointerleave', hide)
    }

    function sync() {
      if (!enabled.matches) return detach()
      document.documentElement.setAttribute('data-pointer-effects', '')
      window.addEventListener('pointermove', move, { passive: true })
      window.addEventListener('pointerdown', release, { passive: true })
      window.addEventListener('blur', hide)
      window.addEventListener('scroll', release, { passive: true })
      document.addEventListener('pointerleave', hide)
    }

    sync()
    enabled.addEventListener('change', sync)
    return () => {
      enabled.removeEventListener('change', sync)
      detach()
      unbind()
    }
  }, [x, y])

  return createPortal(
    <span ref={dot} className="cursor-dot" aria-hidden="true" />,
    document.body,
  )
}
