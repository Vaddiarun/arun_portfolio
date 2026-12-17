import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion'
import { PROFILE } from '../data/profile'
import { SectionHead } from './Story'

export default function Experience() {
  const root = useRef(null)

  useGSAP(() => {
    gsap.fromTo('.xp-rail-fill', { scaleY: 0 }, {
      scaleY: 1, ease: 'none',
      scrollTrigger: { trigger: '.xp-list', start: 'top 70%', end: 'bottom 70%', scrub: true },
    })
    gsap.utils.toArray('.xp').forEach((el) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 78%' } })
      tl.from(el.querySelector('.xp-company'), { yPercent: 100, duration: 1.3, ease: 'expo.out' })
        .from(el.querySelectorAll('.xp-side > *'), { autoAlpha: 0, y: 20, stagger: 0.08, duration: 0.9, ease: 'power3.out' }, 0.15)
        .from(el.querySelectorAll('.xp-points li'), { autoAlpha: 0, y: 24, stagger: 0.07, duration: 0.9, ease: 'power3.out' }, 0.3)
        .from(el.querySelector('.xp-node'), { scale: 0, duration: 0.6, ease: 'back.out(3)' }, 0)
    })
  }, { scope: root })

  return (
    <section className="section experience" id="experience" ref={root}>
      <div className="wrap">
        <SectionHead index="04" label="Chapters" title={<>3.8 years, <em className="serif ember">three teams</em>, one direction: deeper into the stack.</>} />
        <div className="xp-list">
          <div className="xp-rail" aria-hidden="true"><div className="xp-rail-fill" /></div>
          {PROFILE.experience.map((x, i) => (
            <article className="xp" key={x.company}>
              <i className="xp-node" aria-hidden="true" />
              <div className="xp-side">
                <span className="mono ember">Chapter 0{PROFILE.experience.length - i}</span>
                <span className="mono">{x.period}</span>
                <span className="chip">{x.tag}</span>
              </div>
              <div className="xp-main">
                <div className="mask"><h3 className="xp-company">{x.company}</h3></div>
                <p className="xp-role">{x.role}</p>
                <ul className="xp-points">
                  {x.points.map(([k, v]) => (
                    <li key={k}><b>{k}</b><span>{v}</span></li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
