// Credentials, contact and footer — the closing scenes.
import { useRef, useState } from 'react'
import { gsap, useGSAP, scrollToTarget } from '../lib/motion'
import { PROFILE } from '../data/profile'
import { SectionHead } from './Story'
import { ArrowUpRight, ArrowUp, Copy, Check } from './icons'

export const Credentials = () => {
  const root = useRef(null)
  useGSAP(() => {
    gsap.from('.edu-row', {
      y: 50, autoAlpha: 0, stagger: 0.12, duration: 1.1, ease: 'expo.out',
      scrollTrigger: { trigger: '.edu', start: 'top 80%' },
    })
  }, { scope: root })

  return (
    <section className="section creds" ref={root}>
      <div className="wrap">
        <SectionHead index="05" label="Foundations" />
        <div className="edu">
          {PROFILE.education.map((e) => (
            <div className="edu-row" key={e.title}>
              <span className="mono">{e.year}</span>
              <h3>{e.title}</h3>
              <span className="mono mute">{e.place}{e.extra ? ` · ${e.extra}` : ''}</span>
            </div>
          ))}
        </div>
        <div className="certs">
          <span className="mono eyebrow">Certifications</span>
          <div className="cert-cloud">
            {PROFILE.certs.map((c) => <span className="chip" key={c}>{c}</span>)}
          </div>
        </div>
      </div>
    </section>
  )
}

export const Contact = () => {
  const root = useRef(null)
  const [copied, setCopied] = useState(false)

  useGSAP(() => {
    gsap.to('.big-marquee-track', {
      xPercent: -50, ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
    })
    gsap.from('.contact-orb', {
      scale: 0.4, autoAlpha: 0, duration: 1.6, ease: 'expo.out',
      scrollTrigger: { trigger: '.contact-body', start: 'top 80%' },
    })
  }, { scope: root })

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <section className="section contact" id="contact" ref={root}>
      <div className="big-marquee" aria-hidden="true">
        <div className="big-marquee-track">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i}>Let's build <em className="serif">something</em> ✦ </span>
          ))}
        </div>
      </div>

      <div className="wrap contact-body">
        <div className="contact-left">
          <span className="mono eyebrow">(06) Contact</span>
          <h2 className="contact-title">Hiring for full-stack?<br /><span className="mute">Let's talk this week.</span></h2>
          <div className="contact-lines">
            <button className="contact-line" onClick={copy} data-cursor={copied ? 'Copied' : 'Copy'}>
              <span className="mono mute">Email</span>
              <span>{PROFILE.email}</span>
              {copied ? <Check /> : <Copy />}
            </button>
            <a className="contact-line" href={`tel:${PROFILE.phoneHref}`}>
              <span className="mono mute">Phone</span><span>{PROFILE.phone}</span><ArrowUpRight />
            </a>
            <a className="contact-line" href={PROFILE.linkedin} target="_blank" rel="noopener">
              <span className="mono mute">LinkedIn</span><span>vaddi-arun</span><ArrowUpRight />
            </a>
            <a className="contact-line" href={PROFILE.github} target="_blank" rel="noopener">
              <span className="mono mute">GitHub</span><span>Vaddiarun</span><ArrowUpRight />
            </a>
          </div>
        </div>
        <a href={`mailto:${PROFILE.email}?subject=Let's%20talk%20—%20Full-stack%20role`} className="contact-orb magnetic" data-cursor="Write">
          <span>Say<br />hello</span>
        </a>
      </div>
    </section>
  )
}

export const Footer = () => (
  <footer className="footer">
    <div className="wrap footer-inner mono">
      <span>© {new Date().getFullYear()} {PROFILE.fullName}</span>
      <span className="mute">Designed &amp; built with React, GSAP &amp; Three.js</span>
      <button className="to-top" onClick={() => scrollToTarget(0)} data-cursor="Top">
        Back to top <ArrowUp />
      </button>
    </div>
    <div className="footer-name" aria-hidden="true">{PROFILE.firstName} {PROFILE.lastName}</div>
  </footer>
)
