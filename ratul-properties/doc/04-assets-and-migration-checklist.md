# Ratul Properties Limited — Assets, Concept Gate & Migration Checklist

## 1. Key Original Assets
- **Logo:** `https://www.ratulproperties.com.bd/application/public/frontend/images/logo.png`
- **Favicon:** `https://www.ratulproperties.com.bd/application/public/frontend/images/favicon.png`
- **Hero / Banner:** `https://www.ratulproperties.com.bd/application/storage/app/addbanner/1660806283.jpg`
- **Property Photos:** 67+ original property images hosted under `https://www.ratulproperties.com.bd/application/storage/app//property/...` (exact URLs cataloged in [03-properties-catalog.md](file:///Users/zesan/Desktop/My-Work/Redesign-Proposal/ratul-properties/doc/03-properties-catalog.md))
- **Blog Thumbnails:** WordPress featured images under `https://ratulproperties.com.bd/blog/wp-content/uploads/...`

---

## 2. Step 0: Concept Gate (`avoid-ai-generic-design`)

| # | Question | Ratul Properties Decision |
|---|---|---|
| 1 | **Big idea** in one sentence | **Since 2006, Dhaka's trusted property exchange — legally vetted homes, commercial towers, and land under the Rupayan Group.** |
| 2 | **Carrier:** the ONE photo/object | **Editorial Dhaka residential & commercial architecture photography** framed by crisp `1px` architectural hairlines and `0px` radius — no card boxes, no stock couples. |
| 3 | **Signature motion:** the ONE move | **Hero media grows from a centered architectural crop to full-bleed** (`data-grow`, Pyzhevsky-style), paired with `1.1s` `expo.out` line-mask headline reveals and `1.4s` image wipes. |
| 4 | **Art direction:** light, palette, grade | **Logo-harmonized Deep Petrol Teal `#0B4052` on Crisp White `#FFFFFF`** (11.1:1 WCAG AAA) with Mineral Mist `#F3F5F6` surface and **Logo Crimson `#D92027`** used strictly as ≤ 3% accent (hero CTA, section markers, active nav underline, sold-out badge). |
| 5 | **Type voice** | **2 families:** `Cormorant Garamond` (light 300/400 display, 96–136px desktop hero at `-0.04em`) + `Instrument Sans` / `Hind Siliguri` (16px+ body, `tabular-nums` for BDT & sq ft). |
| 6 | **Restraint rule:** what we will NOT do | **No `rounded-2xl` shadow cards, no icon-circle grids, no decorative gradients/glassmorphism, no invented testimonials or fake stats, no `back`/`elastic`/`bounce` easing, no mobile overlaps.** |

**3 Benchmark References & Borrowed Traits:**
1. **Pyzhevsky (`pyzhevsky.estate`):** `0px` architectural radius, 4-color warm ivory/ink palette, hero photo growing from a centered crop to full-bleed.
2. **LET US Ibiza (`letusibiza.com`):** Sticky jump-nav & named advisory contact on every property detail decision sheet.
3. **Equitify Asset (`equitifyasset.com`):** Hairline `1px` cell tables and giant bare numerals for company proof (`2006`, `67` active listings, `4` partner banks).

---

## 3. Content Migration Checklist

- [x] Homepage hero, search bar, Residential & Commercial sections, Popular Places, Testimonials, Footer
- [x] All 67 accessible properties with exact IDs, reference numbers, specs, descriptions, amenities, and original image URLs
- [x] About Us (2006 inception, Rupayan Group, Vision, Mission, Values, 6 Services)
- [x] Contact Us (Rupayan Center address, all 3 phone numbers, email, inquiry form)
- [x] Home Loan Calculator (functional EMI & total loan calculation) + Partner Banks (SCB, City, Brac, MTB)
- [x] List Your Property (intake form with User Role, Purpose, Type, Location)
- [x] Career (CV intake form)
- [x] Property Fair (Live showcase, Latest, Offers, Featured, Fair stats)
- [x] Areas & Area Guides (16 Dhaka/Chattogram/Narayanganj areas with live listing counts)
- [x] Blog Index & 9 full Blog Articles
- [x] Legal Pages (Privacy Policy, Cookie Policy, Terms & Conditions with honest "Updating..." notice)
- [x] Documented live-site defects (4× HTTP 500 posts, Laravel placeholder in `area_details/1`, unrendered PHP in `fair`)

---

## 4. Final Verification Results

- **Production Build (`tsc -b && vite build`):** Passed (0 TypeScript errors, built in 1.53s).
- **Data Completeness Audit:** 67/67 accessible properties in `src/data/properties.ts`; 9/9 blog articles in `src/data/blogs.ts`; all company, service, testimonial, area, partner bank, and legal content in `src/data/company.ts`.
- **Design & Motion Audit (`avoid-ai-generic-design` / `realestate-signature-motion`):**
  - 0 generic card/shadow/gradient red flags (`rounded-2xl`, `shadow-lg`, `gsap.from(`, `elastic`/`bounce` all 0 matches).
  - Single `0px` architectural radius, `#211A19` on `#F9F4EE` (15.7:1 contrast), `#998170` bronze accent ≤ 3%.
  - GSAP 3 + `@gsap/react` + Lenis bundled via npm with `js-pending` failsafe, `fromTo` reveals, and `prefers-reduced-motion: reduce` opacity fades.
- **Browser Runtime QA (Chrome DevTools at `1440×900` and `390×844` on `http://127.0.0.1:4173/`):**
  - **Passed:** Full-page scroll reveals on `/`, `/properties` filtering (`8 of 67` for Gulshan Residential), `/properties/217` decision sheet (spec strip, key facts, enquiry form), zero horizontal overflow at `390px`, zero broken-image icons (graceful `onError` fallbacks for ORB/403-blocked remote images), and full-screen mobile menu drawer covering the bottom sticky bar cleanly.
  - **Note:** `evaluate_script` was blocked by a user MCP permission rule, and remote `/application/storage/app/` images return `HTTP 403` / `ERR_BLOCKED_BY_ORB` from the origin server.
