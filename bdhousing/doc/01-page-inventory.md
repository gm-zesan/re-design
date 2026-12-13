# 01 — Page Inventory & Audit: bdHousing.com (`https://www.bdhousing.com/`)

## Platform Overview
- **Brand:** bdHousing.com — *The Largest Real Estate Marketing Portal in Bangladesh*
- **Parent Venture:** An e-commerce venture of **Arobil Ltd.** (`https://arobil.com/`)
- **Core Capabilities Audited:** Property marketplace (`Buy`, `Rent`, `Roommate`), Developer directory (`/developers`), Featured & Recent listings, Post Property Ad (`POST AD FREE`), Buyer Requirement Matching (`/postrequirements`), Jobs (`/jobs/`), Blogs, About Us, Contact Us, FAQ, Terms & Privacy.

## Redesign Route Architecture
1. `/` (`HomePage.tsx`) — Full-bleed architectural hero (PL Group + EquitiFy synthesis), integrated live marketplace search (`Buy / Rent / Roommate`, 20 Cities, Residential/Commercial/Land types), Platform KPI Strip (`1.5L+ Listings`, `2L+ Users`, `150+ Developers`, `4,000+ New Projects`), Featured Properties Grid, 4-Column Edge-to-Edge Category Wall (`Apartments`, `Commercial`, `Land & Plots`, `Rental & Roommates`), Premium Developers Showcase (12 real developer logos), Browse by Localities Directory, Requirement Matching CTA, and Dark Charcoal Footer.
2. `/properties` (`PropertiesPage.tsx`) — Full interactive marketplace search & filtering across Buy / Rent, District/City, Category (Apartment/Flats, Residential Plot, Office Space), Construction Status (`Ready`, `Under Construction`, `Almost Ready`, `Upcoming`), Bedrooms, Size & Price sorting.
3. `/properties/:id` (`PropertyDetailPage.tsx`) — Full listing detail sheet (image, specs, size, price, facing/status, developer badge, call/inquiry form with reference ID).
4. `/developers` (`DevelopersPage.tsx`) — All 12 featured Premium Developers + Platinum/Gold developer directory.
5. `/about` (`AboutPage.tsx`) — Platform mission, 17+ year market footprint, and verified statistics.
6. `/contact` (`ContactPage.tsx`) — Banani C/A office address, phone (`+88 01730583483`), emails (`info@bdhousing.com`, `sales@bdhousing.com`, `questions@bdhousing.com`), Post Requirement / Inquiry form, and embedded Banani Block-C Google Map.

## Complete Portal Pages Added (Pass 2)
- `/roommates` (`RoommatesPage.tsx`) — Roommates, Paying Guest (Male/Female, Shared/Private), Independent Mess & Sublet/Room listings.
- `/jobs` (`JobsPage.tsx`) — Real Estate Jobs in Bangladesh (`3199+ real estate jobs from 1100+ developer company`), search bar & 14 job categories.
- `/blog` (`BlogPage.tsx`) — Bilingual Real Estate News (6 English articles + 8 categories, 6 Bangla articles + 2 categories, Recently Added sidebar).
- `/developers` (`DevelopersPage.tsx`) — Full Platinum Members (9), Gold Members (19), and Basic Members (13) tiers with real logos & profiles.
- `/properties` (`PropertiesPage.tsx`) — Full left filter sidebar (Keyword, Sale/Rent/Roommates, Category, Size Min/Max, Min Beds, Price Min/Max, Posted By Company/Individual, Construction Status, Sort).
