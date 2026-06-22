# Minh Kha — Portfolio

Next.js (App Router) + TypeScript + Tailwind CSS + GSAP (ScrollTrigger) rebuild of the original static HTML portfolio.

## Stack

- **Next.js 14** (App Router, `src/` directory)
- **TypeScript**
- **Tailwind CSS** for styling
- **GSAP + ScrollTrigger** for the pinned horizontal→vertical scroll, scroll-reveal animations, and preloader transitions
- Custom cursor, glitch preloader, scramble-text nav, and a self-authored WebGL fragment shader for the contact section background — all ported 1:1 from the original build

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```
src/
  app/
    layout.tsx        — root layout, Google Fonts via next/font
    page.tsx           — assembles all sections, owns preloader state
    globals.css         — design tokens, keyframes not easily done in Tailwind utilities
  components/
    Preloader.tsx        — glitch-text loading screen + curtain reveal
    CustomCursor.tsx      — dot + ring cursor follower
    Nav.tsx                — fixed nav with scramble-text hover links
    HorizontalStage.tsx     — GSAP ScrollTrigger pin: Hero + 6 work panels scroll horizontally
    HeroSection.tsx          — centered name + floating keyword cloud (panel 0 of the stage)
    WorkPanel.tsx             — single project panel (panels 1–6 of the stage)
    Marquee.tsx                — infinite scrolling service tags
    AboutSection.tsx            — bio, stats, skill bars (GSAP scroll reveal)
    ServicesSection.tsx          — 3-column service grid
    ContactSection.tsx            — WebGL shader background + CTA
    Footer.tsx
  hooks/
    useCustomCursor.ts
    useScrambleText.ts
```

## Notes

- The horizontal→vertical scroll behavior uses `gsap.matchMedia()` so the pin/scrub only activates above 900px width. Below that, panels stack vertically with normal scroll — same approach as the original static build.
- The contact section's animated background is a hand-written WebGL fragment shader (no external 3D library needed) that only renders while the section is in the viewport (`IntersectionObserver`), pausing elsewhere to save battery/GPU.
- Replace placeholder copy (email, social links, project details) directly in the relevant component files under `src/components/`.
- This project was scaffolded by hand in a sandboxed environment without npm registry access, so dependencies have not been installed or build-tested here. Run `npm install && npm run build` locally to confirm a clean production build before deploying.
# portfolio-2026
