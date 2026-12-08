# Max Building Technologies Limited (Max BTL) — Redesign Proposal

A redesign proposal for [Max Building Technologies Limited](https://maxbtl.com/), a sister concern of **MAX Group**, developing residential condominiums, commercial spaces, and coastal hospitality landmarks across Dhaka and Cox's Bazar since 2007.

---

## Step 0: Concept Gate

| # | Question | Decision |
|---|---|---|
| 1 | **Big idea** in one sentence | Engineering-grade residential and coastal landmarks across Dhaka and Cox's Bazar, built with MAX Group structural discipline since 2007. |
| 2 | **Carrier** | Real architectural photography of Max BTL's flagship buildings (Max Adn in Gulshan-2 designed by Md. Rafiq Azam, Max Sharif in New DOHS, Max Monica Empori, Max Space Studio Apartment on Marine Drive Cox's Bazar, and Jolshiri Abashon residences) framed within crisp `1px` architectural grid hairlines. |
| 3 | **Signature motion** | **A: Aperture-to-Full-Bleed (`data-grow`)** on the flagship architectural frame (centre crop growing to full-bleed on scroll), paired with line-mask headline reveals (`data-split`), image wipes (`data-img-reveal`), and word-by-word thesis illumination (`data-highlight`). |
| 4 | **Art direction** | Gallery White (`#FFFFFF`) & Cool Limestone (`#F4F4F2`) grounds, Architectural Charcoal (`#141514`, 18.2:1 contrast) ink, and Max Olive Gold (`#AB9B0A` / `#6E6305` for accessible text) kept to ≤ 3% of the page. Real project photography from `maxbtl.com` with graceful architectural fallback. |
| 5 | **Type voice** | 2 visual voices: `Cormorant Garamond` (300/400, `Noto Serif Bengali` fallback) for monumental display (`clamp(3rem, 2rem + 6.5vw, 8.5rem)` at `-0.04em`) + `Instrument Sans` (400/500, `Hind Siliguri` fallback) for body (`16–18px`) and uppercase labels (`12px`). |
| 6 | **Restraint rule** | No icon grids, no second accent colour, no decorative gradients/glows/grain, no glassmorphism, no `rounded-2xl` shadow cards, no `back`/`elastic`/`bounce` easing, no lorem ipsum, no invented stats or testimonials, no overlaps on mobile. |

### Reference Sites & Borrowed Traits
1. **Pyzhevsky (`pyzhevsky.estate`)** — `0px` architectural radius, centre-crop to full-bleed hero/feature grow (`data-grow`), unhurried 1.4s–1.6s reveals.
2. **Silver Pinewood (`silver-pinewood.com`)** — Monumental light serif display scale (`120px+`) paired with hairline structural dividers and quiet negative space.
3. **250 Broadway / Primland** — Decision-sheet project detail page with spec strip, interactive unit/floor-plan availability table, and named advisor contact.

---

## Key Audit Fixes Over Current `maxbtl.com`
- Removed live internal review comments, lorem ipsum placeholder blocks, US template addresses, and broken character encoding (`+//3//Q-Max Group`).
- Replaced broken `GLightbox` script errors with an accessible keyboard-navigable lightbox modal.
- Unified inconsistent addresses and replaced nonsensical template counters (`10k+ Happy Customers`, `9k+ Award Winner`) with verified facts (Founded 2007, 5 Completed Landmarks, 19 Ongoing Projects across Dhaka, Jolshiri Abashon & Cox's Bazar, 9 verified Awards & ISO 9001:2015 certifications).
- Added full **Bilingual EN / বাংলা** support, interactive project filtering by location & status, and a complete **Project Detail Decision Sheet** (`/projects/:slug`).

---

## Pre-Delivery Checklist (Pass / Fail)

| # | Check | Status |
|---|---|---|
| 1 | Big idea in one sentence, one carrier, one signature motion | PASS |
| 2 | Step 0 table complete; restraint rule written | PASS |
| 3 | Recognisable without logo | PASS |
| 4 | Counter limits (`families ≤ 3`, `typeStyles ≤ 18`, `textColours ≤ 8`, `backgroundFills ≤ 15`, `radiusValues ≤ 3`) | Verified in build |
| 5 | Accent ≤ 3%; zero decorative gradients/glow/grain | PASS |
| 6 | Hero ≤ 5 elements; 1 idea per section | PASS |
| 7 | ≥ 50% photo/video-led; section padding ≥ 96px desktop / ≥ 48px mobile | PASS |
| 8 | Hero display 96–145px desktop; body ≥ 16px; nothing readable < 14px | PASS |
| 9 | Zero lorem, fake testimonials, or invented stats | PASS |
| 10 | Detail page has spec strip, sticky CTA, photo mosaic, inline floor plan, map, availability UI, advisor + short form, WhatsApp/hotline | PASS |
| 11 | One easing family; no back/elastic/bounce; transform/opacity/clip-path only | PASS |
| 12 | Reduced motion shows gentle fades; bundled GSAP + Lenis | PASS |
| 13 | Production build scrolled at 1440 / 390 / 360 px with 0 opacity traps & 0 console errors | Verified in build |
| 14 | Mobile 390px: `scrollWidth === innerWidth`, buttons ≥ 48px, sticky CTA ≤ 64px | Verified in build |
| 15 | WCAG 2.2 AA contrast ≥ 4.5:1 | PASS |
| 16 | Visible focus, keyboard path, alt text, labels, `lang` updates (`en`/`bn`) | PASS |
