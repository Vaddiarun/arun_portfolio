// Code-drawn "screens" for each project — no screenshots, everything is live UI.
import { useEffect, useRef, useState } from 'react'

const useInView = (ref, threshold = 0.35) => {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, threshold])
  return inView
}

export const AppsVisual = () => (
  <div className="v-apps">
    <div className="phone p-customer">
      <div className="ph-top mono"><span>GoHomey</span><span>Indiranagar ▾</span></div>
      <div className="ph-search">Search home chefs…</div>
      <div className="ph-chips"><i>Meals</i><i>Fitness</i><i>Pantry</i></div>
      {[['Andhra thali', 'Lakshmi’s Kitchen', '₹180'], ['Protein bowl', 'FitFeast', '₹220'], ['Ragi mudde', 'Amma Ruchulu', '₹140']].map(([d, c, p]) => (
        <div className="ph-card" key={d}><div className="ph-img" /><div><b>{d}</b><span>{c}</span></div><em>{p}</em></div>
      ))}
      <div className="ph-btn">Pay with Razorpay</div>
    </div>
    <div className="phone p-chef">
      <div className="ph-top mono"><span>Chef app</span><span className="ok">● Online</span></div>
      <div className="ph-wallet"><span className="mono">Wallet</span><b>₹12,480</b></div>
      {['#1042 · 2× Thali', '#1043 · Protein bowl', '#1044 · Pantry kit'].map((o, i) => (
        <div className="ph-order" key={o}><span>{o}</span><i className={i === 0 ? 'go' : ''}>{i === 0 ? 'Dispatched' : 'Accept'}</i></div>
      ))}
      <div className="ph-track"><span className="mono">Shadowfax · rider 2.1 km away</span><div className="ph-route"><i /></div></div>
    </div>
    <div className="screen p-admin">
      <div className="ph-top mono"><span>Admin portal</span><span>Revenue</span></div>
      <div className="bars">{[38, 52, 46, 70, 64, 88, 76].map((h, i) => <i key={i} style={{ '--h': `${h}%`, '--d': `${i * 0.08}s` }} />)}</div>
      <div className="ph-kpis"><div><b>KYC</b><span>12 pending</span></div><div><b>Orders</b><span>1.2k / wk</span></div></div>
    </div>
  </div>
)

const ANSWER = 'Based on the Q3 report, the South and West regions grew fastest — South led on new accounts while West improved retention. The North held flat.'

export const ChatVisual = () => {
  const ref = useRef(null)
  const inView = useInView(ref)
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return undefined
    setN(0)
    const id = setInterval(() => setN((v) => (v >= ANSWER.length ? v : v + 2)), 28)
    return () => clearInterval(id)
  }, [inView])
  const done = n >= ANSWER.length
  return (
    <div className="v-chat" ref={ref}>
      <div className="chat-top mono"><span className="dot-live"><i /> assistant</span><span>stream: on</span></div>
      <div className="bubble user">Which regions grew in Q3?</div>
      <div className="retrieval mono">
        <span>↳ retrieved 5 chunks</span>
        <div className="vec">{Array.from({ length: 24 }).map((_, i) => <i key={i} style={{ '--d': `${i * 0.05}s` }} />)}</div>
      </div>
      <div className="bubble ai">
        {ANSWER.slice(0, n)}{!done && <span className="caret" />}
        <div className={`sources mono ${done ? 'show' : ''}`}><i>Q3_report.pdf · p4</i><i>regional_kpis.xlsx</i></div>
      </div>
      <div className="chat-input mono">Ask anything about your data… <span>↵</span></div>
    </div>
  )
}

const POINTS = 40
const nextSeries = (prev) => [...prev.slice(1), Math.max(8, Math.min(92, prev[prev.length - 1] + (Math.random() - 0.5) * 22))]

export const IotVisual = () => {
  const ref = useRef(null)
  const inView = useInView(ref, 0.1)
  const [a, setA] = useState(() => Array.from({ length: POINTS }, (_, i) => 50 + Math.sin(i / 3) * 20))
  const [b, setB] = useState(() => Array.from({ length: POINTS }, (_, i) => 35 + Math.cos(i / 4) * 15))
  useEffect(() => {
    if (!inView) return undefined
    const id = setInterval(() => { setA(nextSeries); setB(nextSeries) }, 450)
    return () => clearInterval(id)
  }, [inView])
  const path = (s) => s.map((v, i) => `${(i / (POINTS - 1)) * 100},${100 - v}`).join(' ')
  return (
    <div className="v-iot" ref={ref}>
      <div className="iot-head mono"><span className="dot-live"><i /> live · ws</span><span>Plant 3 · 104 devices</span><span className="ember">2 alerts</span></div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="iot-chart">
        {[25, 50, 75].map((y) => <line key={y} x1="0" x2="100" y1={y} y2={y} />)}
        <polyline points={path(b)} className="s2" />
        <polyline points={path(a)} className="s1" />
      </svg>
      <div className="iot-grid">
        {Array.from({ length: 104 }).map((_, i) => (
          <i key={i} className={i === 17 || i === 66 ? 'alert' : ''} style={{ '--d': `${(i * 37) % 23 / 10}s` }} />
        ))}
      </div>
      <div className="iot-foot mono"><span>Temp 64.2°C</span><span>Pressure 2.1 bar</span><span>Uptime 99.8%</span></div>
    </div>
  )
}

const STEPS = [
  ['git push', 'main · a3f9c1e'],
  ['Cloud Build', 'docker build · tests'],
  ['Artifact Registry', 'image pushed'],
  ['Cloud Run', 'revision live · 100% traffic'],
]

export const PipelineVisual = () => {
  const ref = useRef(null)
  const inView = useInView(ref)
  return (
    <div className={`v-pipe ${inView ? 'run' : ''}`} ref={ref}>
      <div className="pipe-from mono"><span>FROM</span><b>AWS EC2</b><em>manual deploys</em></div>
      <ol>
        {STEPS.map(([t, s], i) => (
          <li key={t} style={{ '--i': i }}>
            <i className="pipe-dot" />
            <div><b>{t}</b><span className="mono">{s}</span></div>
            <span className="pipe-ok mono">✓</span>
          </li>
        ))}
      </ol>
      <div className="pipe-to mono"><span>TO</span><b>Google Cloud Run</b><em>containerised · automated</em></div>
    </div>
  )
}

export const VISUALS = { apps: AppsVisual, chat: ChatVisual, iot: IotVisual, pipeline: PipelineVisual }
