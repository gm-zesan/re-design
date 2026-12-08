# 04 — Assets & Migration Checklist

## Assets
- **Original Logo (Extracted Clean PNG):** `/images/tourgull-logo.png` (700×273 from `Logo.svg`)
- **Hero Banner:** `https://www.tourgull.com/static/images/home-banner.webp`
- **Newsletter Banner:** `https://www.tourgull.com/static/images/subcribe-sec.webp`
- **Trip Plan Backdrop:** `https://www.tourgull.com/static/images/create-trip-bg.webp`
- **Badges:** `Ratings%20badge.webp`, `payment-img.webp`, `Verified%20tick.webp`
- **Google Maps Embed:** `https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d742397.5368759931!2d87.0896651!3d24.9781784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sbd!4v1694695650000`

## Migration Checklist
- [x] Original Tourgull logo in header & footer + Seagull Pine (`#0F4432`) / Alabaster (`#FAF7F2`) / Coral (`#C8431F`) palette
- [x] Distinct `Fraunces` + `Manrope` typography (with `Noto Serif Bengali` + `Hind Siliguri` Bangla support)
- [x] Full-bleed Hero Banner + 8-category working Search Bar routing to `/explore` (fixing live 404 on `filter.html`)
- [x] Platform Universe 8-stat showcase
- [x] Tours, Offers, Activities, Worldwide Hot Destinations, and Trip Plans (no Home tabs) + `/package/:slug` decision sheets
- [x] Wall of Love, Partners, Journal, Embedded Google Map, and Secret Deals Newsletter
- [x] Full GSAP motion without early `reduce` intercept + zero decorative dots
