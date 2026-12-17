# Vaddi Arun Kumar — Full-Stack Portfolio

A cinematic, scroll-driven portfolio built with React + Vite, GSAP (ScrollTrigger, SplitText), Lenis smooth scrolling and a Three.js shader hero.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build
```

## Edit the content

Every word on the site lives in `src/data/profile.js` — experience, projects, stack, stats, contact links.
The résumé download is `public/Vaddi_Arun_Kumar_Resume.pdf` and the portrait is `public/arun.webp`.

## What's inside

| Scene | File |
| --- | --- |
| Preloader (letterbox shutters + counter) | `src/components/Preloader.jsx` |
| Hero with WebGL noise orb | `src/components/Hero.jsx`, `HeroOrb.jsx` |
| Manifesto, portrait, impact numbers | `src/components/Story.jsx` |
| Pinned "one request, every layer" stack walk | `src/components/Stack.jsx` |
| Horizontal project film strip with live mock UIs | `src/components/Work.jsx`, `Visuals.jsx` |
| Experience chapters | `src/components/Experience.jsx` |
| Education, certifications, contact, footer | `src/components/Finale.jsx` |
| Nav, custom cursor, magnetic buttons, film grain | `src/components/Chrome.jsx` |

Motion respects `prefers-reduced-motion`, the custom cursor turns off on touch devices, and the WebGL orb pauses when off-screen.
