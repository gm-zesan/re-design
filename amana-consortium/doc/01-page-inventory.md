# 01 — Page Inventory (`https://amanaconsortium.com/`)

Audited on 2026-12-14. Live site runs WordPress with WPBakery, Smart Slider 3 Pro, and Ostrya theme.

## Primary Navigation & Active Routes
1. **Home** (`/`) — 5-slide architectural hero slider, Mission/Vision/Value 3-column block, "Who We Are" company overview, and 9-card "Products & Services" showcase with category filter tabs (`ALL`, `FOOD IMPORT & SUPPLY`, `IMPORT & SUPPLY`, `REAL ESTATE & HOUSING`, `UNIVISION BUSINESS`).
2. **About Us** (`/about-us/`) — Full company overview (established 2018 under Companies Act 1994, sister concern of Amana Group), Mission (4 bullets), Vision, Value (4 bullets), and Philosophy.
3. **Management Team** (`/management-team/`) — "Directors Profile" featuring 7 directors (Chairman Dr. Muhammad Fazlul Karim, MD Architect Moniruz Zaman, Finance Director Muhammad Masudul Haque, VP A. K. M. Fakhrul Azam, Director Md. Abdus Sattar, Finance Director Mrs. Sajeda Begum, Director Md. Woalid Hossain).
4. **Philosophy** (`/philosophy/`), **Mission** (`/mission/`), **Value** (`/value/`) — Standalone corporate statement pages.
5. **Products & Services** (`/services-style-1/`, `/services-style-2/`, `/service/*`) — 6 real estate projects (`Amana Anubhab`, `Amana Prottoy Condominium`, `Amana Villa`, `Blue Wave, Coxes Bazar`, `Duplex 5 Katha`, `Vacation House`) and 3 diversified business units (`Univision Business Ltd`, `Stone Import & Supply`, `Organic Food Import & Supply`).
   *(Note: Mega-menu links for Land, Apartment, House, Duplex, Farmhouse, Commercial Space, and Sister Concerns point to `#` on the live site; in the redesign, we organize them into clean interactive filters and dedicated Sister Concern & Division sections.)*
6. **Engineering & EPC Projects** (`/our-projects/`, `/portfolio/*`) — 9 major EPC/industrial/commercial projects (`Commercial Building - The City Bank`, `Continental`, `Takraf Tenova Khulna`, `Jamuna Power Limited`, `Seven Rings Cement`, `Orion Power Sonargaon Ltd`, `Summit Power Modongonj`, `Summit Oil & Shipping Company Ltd`, `Summit Power Kodda Gazipur`).
7. **Contact Us** (`/contact-us/`) — 4 offices (`Head Office` Uttara, `Corporate Office` Mohakhali DOHS House #495 Rd #32, `Registered Office` Rajshahi, `Natore Office`), hotline `+880 1844494466`, working hours `Sat - Thu: 10:00 - 18:00`.
8. **Blog / Media Corner** (`/blog/`) — 3 engineering milestone posts (`Major Overhauling`, `Sikalbaha 60MW Plant`, `Khulna 60MW Plant`).
9. **Legacy / Sitemap Pages** — `/company-organogram/`, `/our-team/` (18 staff members), `/board-of-directors/`.

## Redesign Route Map
- `/` — Home (Architectural Hero, Corporate Overview, Featured Real Estate & EPC Projects, Diversified Business Units & Sister Concerns, Mission/Vision/Values, Leadership Preview, Office Network)
- `/projects` — Full Projects & Divisions Explorer (Filterable by Real Estate, EPC & Commercial, and Trading/Supply; Ongoing/Completed status)
- `/projects/:slug` — Individual Project & Division Detail Page (specs, client, location, gallery, inquiry CTA)
- `/about` — About Us, Mission, Vision, Values, Philosophy & Sister Concerns (`Seasons Valley Holdings Ltd`, `City Properties BD`, `Amana Trading Business (Stone)`, `Amana LPG & Conversion Center`)
- `/management` — Management Team (7 Directors Profile) & Engineering Staff
- `/media` — Media Corner / Engineering Dispatches & FAQ
- `/contact` — Contact Us (All 4 Offices, Interactive Inquiry Form, Embedded Mohakhali DOHS Map)
