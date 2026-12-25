# Oussama Seqqam, portfolio

**Live site: https://oseqqam.vercel.app**

My personal portfolio, staged as a night lecture hall: I taught computing before becoming a full-stack engineer, so the site presents my work as a class, with a 3D chalkboard and animated scenes.

## What's inside

- 3D scenes built with three.js and React Three Fiber
- Scroll-driven animation with GSAP and Lenis smooth scrolling
- English, French and Arabic, with a right-to-left layout for Arabic
- The visitor's browser language picks the version they land on
- CV downloads in English and French

## Built with

Next.js, React, TypeScript, Tailwind CSS, three.js, React Three Fiber, GSAP, Lenis. Deployed on Vercel.

## Run it

```sh
npm install
npm run dev
```

Then open http://localhost:3000.

## Code map

| Path | Content |
| --- | --- |
| `src/app/[lang]/` | The page, one per language |
| `src/components/sections/` | Page sections and project case studies |
| `src/components/scene/` | 3D scenes |
| `src/content/` | Text in the three languages |
| `src/proxy.ts` | Language redirect |
