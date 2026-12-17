// Selected work: a pinned horizontal film strip on desktop, stacked cards on mobile.
import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion'
import { PROFILE } from '../data/profile'
import { VISUALS } from './Visuals'
import { ArrowUpRight } from './icons'

export default function Work() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px)', () => {
      const track = root.current.querySelector('.work-track')
      const distance = () => track.scrollWidth - window.innerWidth
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: '.work-pin',
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })
      gsap.to('.work-progress i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.work-pin', start: 'top top', end: () => `+=${distance()}`, scrub: true } })
      gsap.utils.toArray('.panel[data-cursor]').forEach((panel) => {
        gsap.from(panel.querySelectorAll('.panel-visual, .panel-copy > *'), {
          y: 60, autoAlpha: 0, stagger: 0.06, ease: 'power3.out',
          scrollTrigger: { trigger: panel, containerAnimation: tween, start: 'left 85%', end: 'left 35%', scrub: true },
        })
        gsap.fromTo(panel.querySelector('.panel-index'), { xPercent: 30 }, {
          xPercent: -30, ease: 'none',
          scrollTrigger: { trigger: panel, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
        })
      })
    })
    mm.add('(max-width: 899px)', () => {
      gsap.utils.toArray('.panel').forEach((panel) => {
        gsap.from(panel, { y: 80, autoAlpha: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: panel, start: 'top 85%' } })
      })
    })
  }, { scope: root })

  return (
    <section className="work" id="work" ref={root}>
      <div className="work-pin">
        <div className="work-top wrap">
          <span className="mono eyebrow">(03) Selected work</span>
          <div className="work-progress"><i /></div>
          <span className="mono mute">Drag the scroll →</span>
        </div>
        <div className="work-track">
          <div className="panel panel-intro">
            <h2 className="work-title">
              Things I've <em className="serif ember">shipped</em><br />to real people.
            </h2>
            <p className="mono mute">Marketplaces, AI assistants, live dashboards, cloud pipelines — four builds, every layer.</p>
          </div>

          {PROFILE.projects.map((p) => {
            const Visual = VISUALS[p.visual]
            return (
              <article className={`panel panel-${p.id}`} key={p.id} data-cursor="Explore">
                <span className="panel-index" aria-hidden="true">{p.index}</span>
                <div className="panel-visual">{Visual && <Visual />}</div>
                <div className="panel-copy">
                  <span className="mono ember">{p.kind}</span>
                  <h3>{p.name}</h3>
                  <p className="panel-headline serif">{p.headline}</p>
                  <p className="panel-desc">{p.desc}</p>
                  <ul>{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                  <div className="chips">{p.tech.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
                </div>
              </article>
            )
          })}

          <div className="panel panel-outro">
            <span className="mono eyebrow">Earlier builds — live</span>
            {PROFILE.earlier.map((e) => (
              <a key={e.name} href={e.url} target="_blank" rel="noopener" className="earlier-link" data-cursor="Open">
                <span>{e.name}</span>
                <span className="mono mute">{e.tech}</span>
                <ArrowUpRight width={28} height={28} />
              </a>
            ))}
            <a href={PROFILE.github} target="_blank" rel="noopener" className="btn btn-line magnetic" data-cursor="Code">
              <span>More on GitHub</span><ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
