// About: scroll-scrubbed manifesto + portrait, then the numbers.
import { useRef } from 'react'
import { gsap, SplitText, useGSAP } from '../lib/motion'
import { PROFILE } from '../data/profile'

export const SectionHead = ({ index, label, title }) => (
  <div className="section-head">
    <span className="mono eyebrow">({index}) {label}</span>
    {title && <h2 className="section-title split-reveal">{title}</h2>}
  </div>
)

export const Marquee = () => {
  const items = [...PROFILE.marquee, ...PROFILE.marquee]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((t, i) => (
          <span key={i} className="marquee-item">{t}<i>✦</i></span>
        ))}
      </div>
    </div>
  )
}

export const Manifesto = () => {
  const root = useRef(null)

  useGSAP(() => {
    const split = new SplitText('.manifesto-text', { type: 'words' })
    gsap.set(split.words, { opacity: 0.14 })
    gsap.to(split.words, {
      opacity: 1,
      stagger: 0.1,
      ease: 'none',
      scrollTrigger: { trigger: '.manifesto', start: 'top 75%', end: 'bottom 55%', scrub: true },
    })

    gsap.fromTo('.portrait-frame',
      { clipPath: 'inset(100% 0% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', ease: 'expo.inOut', duration: 1.6, scrollTrigger: { trigger: '.portrait', start: 'top 80%' } })
    gsap.fromTo('.portrait-frame img', { scale: 1.35 }, {
      scale: 1, ease: 'none',
      scrollTrigger: { trigger: '.portrait', start: 'top bottom', end: 'bottom top', scrub: true },
    })
  }, { scope: root })

  return (
    <section className="section about" id="about" ref={root}>
      <div className="wrap">
        <SectionHead index="01" label="The person behind the stack" />
        <div className="about-grid">
          <figure className="portrait" data-cursor="Hi!">
            <div className="portrait-frame">
              <img src={PROFILE.photo} alt={`Portrait of ${PROFILE.fullName}`} loading="lazy" width="720" height="920" />
            </div>
            <figcaption className="mono">
              <span>{PROFILE.fullName}</span>
              <span>{PROFILE.location}</span>
            </figcaption>
          </figure>
          <div className="manifesto">
            <p className="manifesto-text">{PROFILE.manifesto}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export const Stats = () => {
  const root = useRef(null)

  useGSAP(() => {
    gsap.utils.toArray('.stat').forEach((el) => {
      const num = el.querySelector('.stat-num b')
      const target = Number(num.dataset.value)
      const obj = { v: 0 }
      gsap.from(el, { y: 60, autoAlpha: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } })
      gsap.to(obj, {
        v: target,
        duration: 2,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' },
        onUpdate: () => { num.textContent = Math.round(obj.v) },
      })
    })
  }, { scope: root })

  return (
    <section className="section stats" ref={root} aria-label="Impact in numbers">
      <div className="wrap stats-grid">
        {PROFILE.stats.map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat-num">
              <b data-value={s.value}>{s.value}</b><span className="ember">{s.suffix}</span>
            </div>
            <p className="mono">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
