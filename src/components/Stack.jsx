// "The whole stack": a pinned, scroll-driven walk through one request, layer by layer.
import { useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/motion'
import { PROFILE } from '../data/profile'
import { SectionHead } from './Story'

const LOG = {
  client: [['→', 'POST /api/chat', 'next.js · app router'], ['', '{ "q": "Which regions grew in Q3?" }', '']],
  api: [['✓', 'FastAPI · ChatRequest validated', 'pydantic'], ['✓', 'ws://stream opened', 'websocket']],
  ai: [['⟳', 'embed query → vector search k=5', 'rag'], ['⟳', 'prompt orchestration → LLM', 'streaming tokens…']],
  cloud: [['▲', 'cloud-run · container healthy', 'docker'], ['✓', '200 OK · response streamed', 'ci/cd shipped']],
}

export default function Stack() {
  const root = useRef(null)
  const [active, setActive] = useState(0)
  const layers = PROFILE.stack

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px)', () => {
      ScrollTrigger.create({
        trigger: '.stack-stage',
        start: 'top top',
        end: `+=${layers.length * 70}%`,
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          const i = Math.min(layers.length - 1, Math.floor(self.progress * layers.length))
          setActive(i)
          gsap.set('.wire-fill', { scaleX: self.progress })
        },
      })
    })
    mm.add('(max-width: 899px)', () => {
      gsap.utils.toArray('.layer').forEach((el, i) => {
        ScrollTrigger.create({ trigger: el, start: 'top 60%', onEnter: () => setActive(i), onEnterBack: () => setActive(i) })
      })
    })
  }, { scope: root })

  const shownLog = layers.slice(0, active + 1).flatMap((l) => LOG[l.id].map((row) => ({ id: l.id, row })))

  return (
    <section className="section stack" id="stack" ref={root}>
      <div className="stack-stage">
        <div className="wrap">
          <SectionHead index="02" label="The whole stack" title={<>One request, <em className="serif ember">every layer</em> — I own all of them.</>} />

          <div className="stack-layout">
            <div className="layers">
              <div className="wire" aria-hidden="true"><div className="wire-fill" /><i className="packet" /></div>
              {layers.map((l, i) => (
                <article key={l.id} className={`layer ${i <= active ? 'is-on' : ''} ${i === active ? 'is-active' : ''}`}>
                  <header>
                    <span className="mono layer-num">L{i + 1}</span>
                    <h3>{l.label}</h3>
                    <span className="mono mute">{l.kicker}</span>
                  </header>
                  <ul>
                    {l.items.map((it) => <li key={it}>{it}</li>)}
                  </ul>
                  <p className="mono layer-note">{l.note}</p>
                </article>
              ))}
            </div>

            <div className="terminal" aria-label="Illustrative request flowing through the stack">
              <div className="term-bar">
                <span /><span /><span />
                <p className="mono">request.log — illustrative</p>
              </div>
              <div className="term-body mono">
                {shownLog.map(({ id, row }, i) => (
                  <div className={`term-row t-${id}`} key={`${id}-${i}`}>
                    <span className="t-sym">{row[0]}</span>
                    <span className="t-msg">{row[1]}</span>
                    <span className="t-tag">{row[2]}</span>
                  </div>
                ))}
                <div className="term-row"><span className="t-sym ember">❯</span><span className="caret" /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
