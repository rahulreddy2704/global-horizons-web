# Before showing this to a client

Everything below is placeholder or illustrative content. Replace or confirm each item.

| # | What | Where (file → key) | Current value |
|---|------|--------------------|---------------|
| 1 | Phone number | `src/data/site.ts` → `contact.phone` | `+91 90000 00000` |
| 2 | WhatsApp number (digits, country code, no +) | env `PUBLIC_WHATSAPP_NUMBER`, fallback in `src/data/site.ts` → `contact.whatsapp` | `910000000000` |
| 3 | Email | `src/data/site.ts` → `contact.email` | `hello@globalhorizons.example` |
| 4 | Office address | `src/data/site.ts` → `contact.address` | `Office address placeholder`, `Ameerpet, Hyderabad`, `Telangana, India` |
| 5 | Maps link | `src/data/site.ts` → `contact.mapsUrl` | Google Maps search for Ameerpet |
| 6 | Opening hours | `src/data/site.ts` → `contact.hours` | Mon–Sat 10 AM–7 PM (confirm) |
| 7 | Form endpoint (empty = form opens WhatsApp with a summary) | env `PUBLIC_FORM_ENDPOINT` (see `.env.example`) | empty |
| 8 | Production domain (canonical, OG, sitemap, robots, JSON-LD). **Set this on the client's real domain at deploy.** | env `PUBLIC_SITE_URL`, fallback in `astro.config.mjs` | unset (preview, noindex) |
| 8a | Indexing gate: unset or any `*.vercel.app` URL gives `noindex,nofollow`, `Disallow: /` in robots.txt and no sitemap. A real domain turns indexing on. Keep the rule identical in `astro.config.mjs` and `src/data/site.ts` (`indexable`). | `src/data/site.ts` → `indexable`, `src/layouts/Base.astro`, `src/pages/robots.txt.ts`, `astro.config.mjs` | noindex until `PUBLIC_SITE_URL` is a real domain |
| 9 | Agency link and name, confirm `smanvit.com` is the right domain | `src/data/site.ts` → `brand.agency` | `https://smanvit.com`, `Smanv Info Tech Private Limited` |
| 10 | Testimonials section: off by default, and not rendered at all. Turn on with env `PUBLIC_SHOW_TESTIMONIALS=true` at build time. When on, every card shows a "Sample" tag. Replace the quotes with real, consented testimonials before turning it on. | env `PUBLIC_SHOW_TESTIMONIALS` → `src/data/site.ts` `showTestimonials`; quotes in `testimonials` | off; illustrative quotes |
| 11 | FAQ wording on the first conversation (no price promise, check the policy) | `src/data/site.ts` → `faqs` entry "What happens in the first conversation?" | Describes the first conversation without quoting a fee |
| 12 | "48h to your first consultation" stat (illustrative, caption says so) | `src/data/site.ts` → `stats[0]`, `statsNote` | `48h` |
| 13 | Official destination links: confirm each is still the right page | `src/data/site.ts` → `destinations[].official` | Canada, UK, Australia, US, Germany, Ireland official sites |
| 14 | Destination notes and pathway claims (requirements change) | `src/data/site.ts` → `destinations[].note`, `checklists` | General notes; no fees or timings quoted |
| 15 | Photos | `src/data/images.json` (Unsplash, free licence). Swap for brand photos if available | 12 photos, each used once |
| 16 | Open Graph image (regenerate if the title or copy changes) | `scripts/make-og.mjs` → `public/og.jpg` | Generated from the hero photo |
| 17 | JSON-LD business details (no address or phone is published) | `src/layouts/Base.astro` → `jsonLd` | Concept disclaimer included |
| 18 | Concept label and "not a real consultancy" note (keep visible) | `src/data/site.ts` → `brand.conceptNote`, `hero.badge` | Keep as is for a portfolio demo |
| 19 | Favicon | `public/favicon.svg` | "GH" monogram |

Also check: the consultation success copy (`consult.successBody`) once you know the real reply process.
