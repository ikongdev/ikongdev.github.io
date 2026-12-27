import { useEffect, useLayoutEffect, useRef } from 'react'
import { useAnimate } from 'motion/react-mini'
import { inView } from 'motion'
import { letterMask } from './letterMask'

const ease = [0.22, 1, 0.36, 1]

export default function useReveals() {
  const [scope, animate] = useAnimate()
  const preview = useRef(null)

  // Prevent a flash before React finishes mounting. This guard expires even
  // if the animation setup never runs.
  useLayoutEffect(() => {
    if (!Element.prototype.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const hero = scope.current.querySelector('.hero')
    preview.current = hero.animate({ opacity: [0, 0] }, 200)
    return () => preview.current?.cancel()
  }, [scope])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches || !Element.prototype.animate) return

    // Start only after mount, skipping the discarded Strict Mode effect.
    let disposed = false
    let stop
    queueMicrotask(() => {
      if (disposed) return
      preview.current?.cancel()
      stop = startReveals(scope.current, animate, reduced)
    })
    return () => {
      disposed = true
      stop?.()
    }
  }, [scope, animate])

  return scope
}

function startReveals(page, animate, reduced) {
  const running = new Map()
  const observers = []
  let stopped = false

  // Only hide content as part of a running animation. Always return control to CSS.
  function play(element, keyframes, options) {
    if (stopped || element.matches(':focus-within')) return
    const controls = animate(element, keyframes, options)
    function finish() {
      controls.cancel()
      for (const property of Object.keys(keyframes)) element.style[property] = ''
      running.delete(element)
    }
    running.set(element, finish)
    controls.finished.then(finish)
  }

  function rise(element, delay = 0, distance = 18, duration = 0.6) {
    play(element, { opacity: [0, 1], translate: [`0 ${distance}px`, '0 0'] },
      { duration, delay, ease })
  }

  function revealWord(word) {
    if (stopped || !CSS.supports('clip-path', 'polygon(0 0, 100% 0, 0 100%)')) return
    const { frames, duration } = letterMask(word)
    play(word, { clipPath: frames }, { duration, ease: 'linear' })
  }

  const backdrop = page.querySelector('.backdrop')
  // Give the local display font a short window to load before measuring letters.
  // This temporary mask expires on its own even if the font never arrives.
  const hold = backdrop.animate({ opacity: [0, 0] }, 350)
  document.fonts.load('1em "Six Caps"').then(() => {
    if (stopped || hold.playState === 'finished') return
    hold.cancel()
    revealWord(backdrop)
  }, () => hold.cancel())

  rise(page.querySelector('.portrait'), 0.18, 26, 0.92)
  const intro = page.querySelectorAll('.intro > *, .year, .socials li')
  intro.forEach((item, index) => rise(item, 0.28 + index * 0.08, 14, 0.54))

  if ('IntersectionObserver' in window) {
    function onEnter(selector, callback) {
      const targets = page.querySelectorAll(selector)
      observers.push(inView(targets, callback))
    }

    onEnter('.project-card', card => {
      rise(card, card.previousElementSibling ? 0.12 : 0, 24, 0.72)
    })
    onEnter('.about > *, .skills h2, .technology-icons, .learning > *', item => {
      rise(item, item.previousElementSibling ? 0.08 : 0)
    })
    onEnter('.skill-list', list => {
      Array.from(list.children).forEach((row, index) => rise(row, index * 0.065, 10))
    })
    onEnter('.contact-info, .contact-form', item => {
      rise(item, item.matches('form') ? 0.1 : 0)
    })
    onEnter('.footer-name', revealWord)
    onEnter('.learning-topic img', logo => {
      logo.classList.add('rotating')
      return () => logo.classList.remove('rotating')
    })
  }

  function showFocused(event) {
    for (const [element, finish] of running) {
      if (element.contains(event.target)) finish()
    }
  }

  function stop() {
    stopped = true
    hold.cancel()
    observers.forEach(disconnect => disconnect())
    running.forEach(finish => finish())
    page.querySelector('.rotating')?.classList.remove('rotating')
    page.removeEventListener('focusin', showFocused)
    reduced.removeEventListener('change', stop)
  }

  page.addEventListener('focusin', showFocused)
  reduced.addEventListener('change', stop)
  return stop
}
