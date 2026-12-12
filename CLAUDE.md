# Global Horizons — project memory for Claude Code

## What this is
A landing page for Global Horizons, a fictional Hyderabad consultancy offering guidance on studying, working, visiting and doing business abroad. It is a concept (fictional brand) that **Smanv Info Tech** shows prospective clients as portfolio work, so it must look and feel premium and market-ready. Deployed as a static site on Vercel.

## Stack (already installed and building — do not swap)
- Astro 7 (static output) · Tailwind CSS 4 via `@tailwindcss/vite` · TypeScript
- GSAP 3 + ScrollTrigger and Lenis for motion (`src/scripts/motion.ts`: `data-reveal`, `data-reveal-words`, `data-count`)
- Self-hosted fonts: Instrument Serif (display) + Plus Jakarta Sans Variable (UI) via Fontsource
- Images: `astro:assets` `<Image>` from `src/assets/images/` (sharp)
- Tests: Playwright (`tests/`)
- No backend, database, login or payments. Do not add a UI framework (React/Vue) unless a component truly needs it; vanilla TS in `<script>` tags is preferred.

## Commands
- `npm install` · `npm run dev` (http://localhost:4321) · `npm run build` · `npm run preview`
- `npm run images` downloads photos listed in `src/data/images.json`
- `npm run test:install` once, then `npm test`

## Where things live
- `src/data/site.ts` — ALL copy and structured content. Never hard-code content in components.
- `src/data/images.json` — image manifest (Unsplash IDs → local file names)
- `src/styles/global.css` — design tokens in `@theme`. Use token classes; no raw hex in components.
- `src/components/` — one `.astro` component per section (see `docs/section-spec.md`)
- `src/layouts/Base.astro` — head, SEO, global script
- `docs/` — section spec, design direction, audit of the original draft
- `reference/original-draft/` — the ChatGPT version. Reference only; never import from it.

## Design direction
Benchmark for craft: https://getsync.si (Framer site): floating glass pill nav, numbered eyebrows (`001 • Our story`), oversized serif statements with word-by-word reveal, big rounded cards, bento grids, generous white space, smooth scroll, restrained motion. Do NOT copy its monochrome palette, 3D object, copy or assets.
Here: calm, trustworthy, globally minded. Navy and paper with a warm sand accent, Instrument Serif headlines with italic emphasis, clean Plus Jakarta Sans UI. Visual metaphors of routes and horizons: a thin animated route line connecting the process steps, destination cards that feel like boarding passes. Confident but never salesy.

## Rules
1. **Honesty:** brand, services, figures, testimonials and destination notes are illustrative. Keep visible labels (concept badge in hero and footer, "illustrative" on prices, figures and quotes). Never invent awards, press logos, certifications or real partner names.
2. **No guarantees:** never promise or imply guaranteed visas, admissions, scholarships, jobs or PR. No 'success rate' or 'visa approval %' figures. No university or employer logos.
3. **Official sources:** destination cards link to the country's official immigration site (URLs in site.ts). Requirements, fees and timelines change, so the page describes what to explore, not specific numbers.
4. **Overseas jobs:** in India, recruiting people for jobs abroad needs a licence under the Emigration Act, 1983. The 'Overseas careers' service is profile and job-search guidance only; never describe it as placement or recruitment.
5. **Accessibility:** WCAG 2.1 AA. No text < 12px. Sand text on paper uses `text-sand-dark`. Keyboard access and visible focus everywhere. Respect `prefers-reduced-motion`.
6. **Performance:** Lighthouse mobile ≥ 90 on all four. Hero image eager + `fetchpriority="high"`, everything else lazy. No layout shift. Ship minimal JS.
7. **Images:** each photo used once on the page (galleries/quick-views may reuse). Alt text from `images.json`.
8. **Verify before saying done:** `npm run build` with zero errors/warnings, `npm test` passing, and look at the page at 390px and 1440px.
9. **Git:** small commits per section with clear messages. Never commit `.env`.
