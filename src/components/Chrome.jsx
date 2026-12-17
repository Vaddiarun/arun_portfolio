// Site-wide chrome: navigation, custom cursor, magnetic buttons, film grain, scroll progress.
import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP, isTouch, scrollToTarget } from '../lib/motion'
import { PROFILE } from '../data/profile'

const LINKS = [
  ['Work', '#work'],
  ['Stack', '#stack'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
]

export const Nav = () => {
  const root = useRef(null)
  const [open, setOpen] = useState(false)

  useGSAP(() => {
    ScrollTrigger.create({
      start: 'top -120',
      end: 'max',
      onUpdate: (self) => {
        root.current.classList.toggle('nav-hidden', self.direction === 1 && self.scroll() > 400 && !open)
        root.current.classList.toggle('nav-solid', self.scroll() > 80)
      },
    })
    gsap.to('.progress-bar', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    })
  }, { dependencies: [open] })

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    scrollToTarget(href)
  }

  return (
    <>
      <div className="progress"><div className="progress-bar" /></div>
      <header className={`nav ${open ? 'nav-open' : ''}`} ref={root}>
        <div className="nav-inner wrap">
          <a href="#top" className="logo magnetic" onClick={(e) => go(e, '#top')} aria-label="Back to top">
            <span className="logo-mark">AK</span>
            <span className="logo-text mono">Arun Kumar<br /><span className="mute">Full-Stack Engineer</span></span>
          </a>
          <nav className="nav-links" aria-label="Primary">
            {LINKS.map(([label, href], i) => (
              <a key={href} href={href} onClick={(e) => go(e, href)} className="nav-link">
                <span className="mono">0{i + 1}</span>
                <span className="roll" data-text={label}><span>{label}</span></span>
              </a>
            ))}
          </nav>
          <a href={PROFILE.resume} target="_blank" rel="noopener" className="btn btn-line btn-sm nav-cta magnetic" data-cursor="PDF">
            Résumé
          </a>
          <button className="burger" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label="Menu">
            <span /><span />
          </button>
        </div>
      </header>
    </>
  )
}

export const Cursor = () => {
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)

  useEffect(() => {
    if (isTouch()) return undefined
    document.documentElement.classList.add('has-cursor')
    const xDot = gsap.quickTo(dot.current, 'x', { duration: 0.08 })
    const yDot = gsap.quickTo(dot.current, 'y', { duration: 0.08 })
    const xRing = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' })
    const yRing = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' })

    const move = (e) => { xDot(e.clientX); yDot(e.clientY); xRing(e.clientX); yRing(e.clientY) }
    const over = (e) => {
      const t = e.target.closest('a, button, [data-cursor]')
      ring.current.classList.toggle('is-hover', Boolean(t))
      const text = t?.dataset.cursor || ''
      label.current.textContent = text
      ring.current.classList.toggle('has-label', Boolean(text))
    }
    const down = () => ring.current.classList.add('is-down')
    const up = () => ring.current.classList.remove('is-down')
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
    }
  }, [])

  return (
    <>
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
      <div className="cursor-ring" ref={ring} aria-hidden="true"><span ref={label} className="mono" /></div>
    </>
  )
}

export const useMagnetic = () => {
  useEffect(() => {
    if (isTouch()) return undefined
    const cleanups = []
    document.querySelectorAll('.magnetic').forEach((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })
      const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' })
      const move = (e) => {
        const r = el.getBoundingClientRect()
        xTo((e.clientX - (r.left + r.width / 2)) * 0.3)
        yTo((e.clientY - (r.top + r.height / 2)) * 0.3)
      }
      const leave = () => { xTo(0); yTo(0) }
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      cleanups.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) })
    })
    return () => cleanups.forEach((fn) => fn())
  }, [])
}

export const Grain = () => <div className="grain" aria-hidden="true" />
