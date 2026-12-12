# Section spec — Global Horizons

Build top to bottom. One component per row in `src/components/`. Content comes from `src/data/site.ts`.

| # | Component | What it must do |
|---|-----------|-----------------|
| — | `Nav.astro` | Floating glass pill: "GH" monogram · links · "Free consultation". Mobile: full-screen navy overlay menu; Esc/link closes; focus trapped. |
| 000 | `Hero.astro` | Full-bleed `hero-horizon.jpg` with navy gradient. Headline in Instrument Serif with italic second line, lines rise on load. Two CTAs. A slowly drawing SVG "route" arc across the hero (dotted line between two points) as the signature motif. Concept badge. |
| — | `Ribbon.astro` | Navy band with the four `ribbon` steps, numbered, looping as a marquee on mobile and static on desktop. |
| 001 | `Statement.astro` | Eyebrow `001 • Our approach`. Word-by-word reveal statement beside `about-advisor.jpg` in a rounded frame. Three stat counters; caption "Figures are illustrative". |
| 002 | `Services.astro` | Eyebrow `002 • How we help`. Bento grid: study + careers as large cards with images, visit and business as smaller cards (business card text-only with an icon). Each card: number/label, title, body, three points, "Ask about this" link that prefills the consultation form's interest. |
| 003 | `Destinations.astro` | Eyebrow `003 • Destinations`. Six cards styled like boarding passes (perforated edge, region code, paths as small chips). Image on top with slow zoom on hover. "Official info ↗" link opens the official site in a new tab (`rel="noopener"`). `destinationNote` shown under the grid. Horizontal scroll with snap on mobile. |
| 004 | `PathwayFinder.astro` | Eyebrow `004 • Pathway finder`. Three questions shown one at a time as large selectable cards with a progress bar. Result card: matching service title and points, stage advice, timeline note, and "Book this consultation" which scrolls to the form and prefills interest + a summary in the message. "Start again" resets. Works with keyboard (radio groups). |
| 005 | `Checklist.astro` | Eyebrow `005 • Get ready`. Accessible tabs per goal. Each item is a checkbox the visitor can tick (state in memory only), with a progress count, plus a "Copy checklist" button. `checklistNote` underneath. |
| 006 | `Process.astro` | Eyebrow `006 • How it works`. Four steps connected by an SVG route line that draws as you scroll, with a small plane icon travelling along it (static under reduced motion). |
| 007 | `Testimonials.astro` | Eyebrow `007 • Client stories`. Card carousel; label "Illustrative client stories". |
| 008 | `Faq.astro` | Eyebrow `008 • Honest answers`. Numbered `<details>` accordion. |
| 009 | `Consult.astro` | Eyebrow `009 • Book a consultation`. Navy panel. Left: copy, phone, WhatsApp, email, office, hours, map link. Right: 3-step form (About you: name, email, phone · Your plans: interest, destination, timeline, message · Contact: preferred mode, consent). Step indicator, back/next, inline validation, answers kept when going back. Submit via `fetch` to `PUBLIC_FORM_ENDPOINT` if set, else WhatsApp with a summary. Success state. |
| — | `Footer.astro` | Wordmark, links, contact, concept note (including "not a real consultancy or legal/immigration service"), "Website by Smanv Info Tech", © year. |

## Quality bar
- Mobile first; test at 360, 390, 768, 1024, 1280, 1440
- No text under 12px; AA contrast (`text-sand-dark` for sand text on paper)
- Every image via `astro:assets` `<Image>`; hero eager, rest lazy
- Keyboard-usable finder, tabs, accordion, carousel, multi-step form, menu, with correct ARIA
- Motion purposeful (route lines, reveals); off under reduced motion
- Lighthouse mobile ≥ 90 in all four categories
