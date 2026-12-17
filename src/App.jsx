import { useEffect, useState } from 'react'
import { gsap, ScrollTrigger, SplitText, useGSAP, startSmoothScroll, getLenis } from './lib/motion'
import Preloader from './components/Preloader'
import Hero from './components/Hero'
import Stack from './components/Stack'
import Work from './components/Work'
import Experience from './components/Experience'
import { Nav, Cursor, Grain, useMagnetic } from './components/Chrome'
import { Manifesto, Stats, Marquee } from './components/Story'
import { Credentials, Contact, Footer } from './components/Finale'

const useSectionTitles = () => {
  useGSAP(() => {
    document.fonts?.ready.then(() => {
      gsap.utils.toArray('.split-reveal').forEach((el) => {
        const split = new SplitText(el, { type: 'lines', mask: 'lines' })
        gsap.from(split.lines, {
          yPercent: 110, duration: 1.3, stagger: 0.1, ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        })
      })
      gsap.utils.toArray('.eyebrow').forEach((el) => {
        gsap.from(el, { autoAlpha: 0, x: -20, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } })
      })
      ScrollTrigger.refresh()
    })
  })
}

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    startSmoothScroll()
    getLenis()?.stop()
  }, [])

  useEffect(() => {
    if (!ready) return
    getLenis()?.start()
    document.documentElement.classList.add('is-ready')
  }, [ready])

  useMagnetic()
  useSectionTitles()

  return (
    <>
      <Preloader onDone={() => setReady(true)} />
      <Grain />
      <Cursor />
      <Nav />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <Manifesto />
        <Stats />
        <Stack />
        <Work />
        <Experience />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
