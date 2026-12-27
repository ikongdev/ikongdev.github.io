import { useEffect, useState } from 'react'
import '../styles/navbar.css'

const sections = ['Home', 'Projects', 'About', 'Skills', 'Contact']

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [floating, setFloating] = useState(false)

  useEffect(() => {
    const targets = sections.slice(1).map(name => document.getElementById(name.toLowerCase()))
    const about = document.getElementById('about')
    let frame = 0

    function update() {
      frame = 0
      setFloating(window.scrollY > 0)
      // Keep the marker inside even the shorter stacked sections on tall tablets.
      const marker = Math.min(window.innerHeight * 0.35, 240)
      let current = 'home'
      for (const target of targets) {
        if (target.getBoundingClientRect().top > marker) break
        // About and Skills have the same top edge in the desktop grid.
        if (target.id === 'skills' && target.offsetTop === about.offsetTop
          && window.location.hash !== '#skills') continue
        current = target.id
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
        current = 'contact'
      }
      setActive(current)
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    window.addEventListener('hashchange', scheduleUpdate)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.removeEventListener('hashchange', scheduleUpdate)
    }
  }, [])

  return (
    <header className={floating ? 'masthead is-floating' : 'masthead'}>
      <p className="identity">
        <strong>IT STUDENT</strong>
        PUP MANILA
      </p>
      <nav aria-label="Main navigation">
        {sections.map(name => {
          const id = name.toLowerCase()
          return (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
              {name}
            </a>
          )
        })}
      </nav>
    </header>
  )
}
