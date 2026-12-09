# 01 — Page Inventory & Audit: Saad Realtors (`https://saadpropertiesbd.com/`)

## Domain & Technical Audit
- **Base URL:** `http://saadpropertiesbd.com/` -> `https://saadpropertiesbd.com/`
- **Legacy Stack:** Laravel + Ocaberry Bootstrap 5 theme (`/ocaberry/css/style.css`), Google Analytics `UA-84213520-6`
- **Sitemap / Robots:** `/sitemap.xml` returns `404`; `/robots.txt` allows all (`User-agent: * / Disallow:`)
- **Legacy Site Bugs Found:**
  1. Missing jQuery before `/user/js/*` and `/toastr/toastr.min.js` causes `jQuery is not defined` on every page.
  2. `/ocaberry/js/google-map.js` throws `Map: Expected mapDiv of type HTMLElement but was passed null` on every page and targets New York coordinates instead of Dhaka.
  3. `/properties` throws `Swiper is not defined`.
  4. `/contact-us` wraps phone and email in `<p>` inside `href="tel://<p>..."` and `href="mailto:<p>..."`.
  5. `/faq` contains 9 unedited Lorem Ipsum placeholder questions.
  6. `/terms-and-conditions` and `/privacy-policy` are completely blank (`&nbsp;`).
  7. `/services`, `/team` return `404`; `/agents` returns `500`.

## Top Navigation Links (Original)
- `Home` (`/`)
- `About Us` (`/about-us`)
- `All properties` (`/properties?page_type=list_view`)
- `Pages` dropdown: `FAQ` (`/faq`), `Blog` (`/blog`)
- `Contact` (`/contact-us`)
- `My Account` (`/user/dashboard` -> `/login`)

## Footer Links (Original)
- **Column 1 (Brand & Socials):** Footer logo + generic `facebook.com`, `twitter.com`, `linkedin.com`, `instagram.com`, `youtube.com` links.
- **Column 2 (`Short Links`):** `About Us`, `All Properties`, `Blog`
- **Column 3 (`Help Link`):** `Terms and Conditions`, `Privacy Policy`, `FAQ`, `Contact`
- **Column 4 (`Have a Questions?`):** `Praasad Trade Centre, 6, Kemal Ataturk Avenue, Banani, Dhaka`, `+8801799-993322`, `enquiry@saadpropertiesbd.com`

## Redesign Route Map
1. `/` — Home (Editorial Hero + Live Property Search + Featured Portfolio + Advisory Overview + Client Reviews + Market Insights + Direct Banani Contact)
2. `/properties` — Full Filterable & Searchable Property Catalog (All 37 verified listings: Commercial & Residential, Rent & Sale, Location filter: Banani, Gulshan, Baridhara, Tejgaon, plus interactive detail modal/drawer or `/properties/:slug`)
3. `/properties/:id` — Individual Property Detail Page (Gallery, Specs, Amenities, Full Description, Direct Call/WhatsApp & Email Inquiry with Reference ID)
4. `/about` — About Saad Realtors (`Our Objective`, Banani/Gulshan/Baridhara specialization, Client Reviews)
5. `/blog` — Market Insights & News (3 verified external industry articles)
6. `/faq` — Real Estate Advisory FAQ (Cleaned-up practical buyer/tenant/landlord FAQ replacing legacy Lorem Ipsum, plus note)
7. `/contact` — Banani Office Directory, Inquiry Form, and Embedded Google Map for Praasad Trade Centre, 6 Kemal Ataturk Avenue, Banani
8. `/terms` & `/privacy` — Clean legal summary pages replacing blank legacy pages
