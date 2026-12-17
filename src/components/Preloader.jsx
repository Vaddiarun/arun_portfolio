import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'
import { PROFILE } from '../data/profile'

const MIN_DURATION = 2.1

export default function Preloader({ onDone }) {
  const root = useRef(null)

  useGSAP(() => {
    const counter = { v: 0 }
    const num = root.current.querySelector('.pl-count')
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve()

    if (prefersReducedMotion()) {
      fontsReady.then(() => {
        gsap.to(root.current, { autoAlpha: 0, duration: 0.4, onComplete: onDone })
      })
      return
    }

    const tl = gsap.timeline({ paused: true })
    tl.from('.pl-line > span', { yPercent: 110, duration: 0.9, stagger: 0.08, ease: 'expo.out' })
      .to(counter, {
        v: 100,
        duration: MIN_DURATION,
        ease: 'power2.inOut',
        onUpdate: () => { num.textContent = String(Math.round(counter.v)).padStart(3, '0') },
      }, 0.1)
      .to('.pl-bar-fill', { scaleX: 1, duration: MIN_DURATION, ease: 'power2.inOut' }, 0.1)
      .to('.pl-line > span', { yPercent: -110, duration: 0.6, stagger: 0.04, ease: 'power3.in' })
      .to('.pl-meta, .pl-bar', { autoAlpha: 0, duration: 0.3 }, '<')
      .to('.pl-shutter.top', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, '-=0.1')
      .to('.pl-shutter.bottom', { yPercent: 100, duration: 1.1, ease: 'expo.inOut' }, '<')
      .add(() => onDone(), '-=0.75')
      .set(root.current, { display: 'none' })

    fontsReady.then(() => tl.play())
  }, { scope: root })

  return (
    <div className="preloader" ref={root} aria-hidden="true">
      <div className="pl-shutter top" />
      <div className="pl-shutter bottom" />
      <div className="pl-center">
        <div className="pl-line mono"><span>Reel 01 — {PROFILE.fullName}</span></div>
        <div className="pl-line pl-title"><span>A full-stack <em>story</em></span></div>
        <div className="pl-bar"><div className="pl-bar-fill" /></div>
      </div>
      <div className="pl-meta mono">
        <span>{PROFILE.location}</span>
        <span className="pl-count">000</span>
        <span>{PROFILE.coords}</span>
      </div>
    </div>
  )
}
