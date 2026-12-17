import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, SplitText, useGSAP, scrollToTarget } from '../lib/motion'
import { PROFILE } from '../data/profile'
import HeroOrb from './HeroOrb'
import { ArrowDown, ArrowUpRight } from './icons'

const useLocalTime = () => {
  const fmt = () =>
    new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

const RoleTicker = () => {
  const [i, setI] = useState(0)
  const word = useRef(null)
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % PROFILE.roles.length), 2400)
    return () => clearInterval(id)
  }, [])
  useEffect(() => {
    if (i === 0) return
    gsap.fromTo(word.current, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, ease: 'expo.out' })
  }, [i])
  return (
    <span className="role-ticker" aria-live="polite">
      <span ref={word} className="role-word">{PROFILE.roles[i]}</span>
    </span>
  )
}

export default function Hero({ ready }) {
  const root = useRef(null)
  const progressRef = useRef(0)
  const intro = useRef(null)
  const time = useLocalTime()

  useGSAP(() => {
    const splits = gsap.utils.toArray('.hero-name .line').map((el) => new SplitText(el, { type: 'chars', mask: 'chars' }))
    const chars = splits.flatMap((s) => s.chars)

    intro.current = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } })
      .from(chars, { yPercent: 115, rotate: 6, duration: 1.5, stagger: 0.045 })
      .from('.hero-orb', { autoAlpha: 0, scale: 0.85, duration: 2.2, ease: 'power2.out' }, 0)
      .from('.hero-meta > *', { autoAlpha: 0, y: 14, duration: 1, stagger: 0.08 }, 0.5)
      .from('.hero-lede', { autoAlpha: 0, y: 30, duration: 1.2 }, 0.7)
      .from('.hero-cta > *', { autoAlpha: 0, y: 20, duration: 1, stagger: 0.1 }, 0.85)
      .from('.hero-foot > *', { autoAlpha: 0, y: 16, duration: 1, stagger: 0.06 }, 1)

    ScrollTrigger.create({
      trigger: root.current,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => { progressRef.current = self.progress },
    })

    gsap.to('.hero-name', {
      yPercent: -18,
      opacity: 0.15,
      ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
    })
    gsap.to('.hero-copy', {
      y: -80,
      autoAlpha: 0,
      ease: 'none',
      scrollTrigger: { trigger: root.current, start: '20% top', end: '70% top', scrub: true },
    })
  }, { scope: root })

  useEffect(() => {
    if (ready && intro.current) intro.current.play()
  }, [ready])

  return (
    <section className="hero" id="top" ref={root}>
      <HeroOrb progressRef={progressRef} />
      <div className="hero-vignette" />

      <div className="hero-inner wrap">
        <div className="hero-meta mono">
          <span>(Portfolio — 2027)</span>
          <span className="dot-live"><i /> Open to full-stack roles</span>
        </div>

        <h1 className="hero-name" aria-label={`${PROFILE.firstName} ${PROFILE.lastName}`}>
          <span className="line" aria-hidden="true">{PROFILE.firstName}</span>
          <span className="line line-2" aria-hidden="true">{PROFILE.lastName}</span>
        </h1>

        <div className="hero-copy">
          <p className="hero-lede">
            <span className="serif">Full-stack engineer</span> building products that <em className="ember">think</em> — from the
            pixel to the API to the model. Right now: <RoleTicker />
          </p>
          <div className="hero-cta">
            <a href="#work" className="btn btn-solid magnetic" data-cursor="Watch" onClick={(e) => { e.preventDefault(); scrollToTarget('#work') }}>
              <span>See the work</span><ArrowDown />
            </a>
            <a href={PROFILE.resume} className="btn btn-line magnetic" target="_blank" rel="noopener" data-cursor="PDF">
              <span>Résumé</span><ArrowUpRight />
            </a>
          </div>
        </div>
      </div>

      <div className="hero-foot wrap mono">
        <span>{PROFILE.location}</span>
        <span>{PROFILE.years}+ yrs shipping</span>
        <span className="scroll-cue"><i /> Scroll</span>
        <span>IST {time}</span>
      </div>
    </section>
  )
}
