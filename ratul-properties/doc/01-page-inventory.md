# Ratul Properties Limited — Complete Page Inventory

**Reference Website:** https://www.ratulproperties.com.bd/  
**Audit Date:** December 8, 2026  
**Total Sitemap URLs:** 346 (including 177 area/type filter permutations, 71 `single-post` property pages, 48 `property/*/*` category pages, 15 `area_list/*` pages, and 18 core/info/legal pages)  
**Additional Discovered Pages:** `/blog/` and 9 WordPress blog articles (`/blog/<slug>/`)

## 1. Core & Informational Pages

| Page | Original URL | Status | Redesign Route | Notes |
|---|---|---|---|---|
| Homepage | `/` | 200 OK | `/` | Hero, search, Residential & Commercial carousels, Popular Places, Client Comments, Footer |
| About Us | `/page/about_us` | 200 OK | `/about` | Inception (2006), Rupayan Group sister concern, Vision, Mission, Values, 6 Services |
| Contact Us | `/contact-us` | 200 OK | `/contact` | Rupayan Center address, phones, email, inquiry form, property ref `Rproperty - RPL00160` |
| Find Property (Search/All) | `/find-property/` | 200 OK | `/properties` | Filterable by Purpose (Buy/Sell/Exchange/Rent), Category/Type, Area, Beds, Baths, Sort |
| Category Listings | `/property/<purpose>/<type>` | 200 OK | `/properties?purpose=...&type=...` | 48 combinations for buy/sale/exchange × apartment/flat/house/plot/land/commercial/office/shop/tower/building/duplex/room |
| New Projects | `/new-projects` | 200 OK | `/new-projects` | Paginated (12 pages) recently launched & featured listings |
| Area Guides Index | `/areas` | 200 OK | `/areas` | 16 Dhaka & Chattogram + Narayanganj areas |
| Area Listing Pages | `/area_list/<id>` | 200 OK | `/areas/:slug` | Filtered listings per area (IDs 10, 14–27) |
| Area Details | `/area_details/1` | 200 OK (Defect) | Merged into `/areas` | **Live site defect:** Contains leftover Laravel 5.7 tutorial placeholder text for "mirpur 14" |
| Property Fair | `/fair` | 200 OK (Defect) | `/fair` | Live Stream, Latest, Offers, Featured properties, stats (`105K`, `5999+`, `5988+`, `8569+`). **Live site defect:** Prints raw PHP `{$latest_property->price}` |
| Home Loan Calculator | `/home-loan` | 200 OK | `/home-loan` | Interactive EMI & total loan calculator + link to Apply for Loan & Partner Banks |
| Apply for Loan | `/page/Apply_for_Loan` | 200 OK | `/home-loan#apply` | Hotline `+8801713859269` + 4 partner bank contacts (SCB, City Bank, Brac Bank, MTB) |
| Partner Banks | `/page/Partner_Banks` | 200 OK (Empty) | `/home-loan#banks` | **Live site defect:** Empty body on `/page/Partner_Banks`; bank contacts live on `/page/Apply_for_Loan` |
| List Your Property | `/list-your-property` | 200 OK | `/list-property` | Intake form: User Role (Owner/Manager/Guard/Representative), Purpose (Sell/Exchange), Type, Location |
| Career | `/career` | 200 OK | `/career` | CV submission form (Full Name, Email, Phone, PDF CV upload) |
| Seller Profile | `/seller/29` | 200 OK | Integrated in `/properties` | Lists properties for Ratul Properties Limited |
| Blog Index | `/blog/` | 200 OK | `/blog` | WordPress blog with 9 articles on Dhaka real estate, mortgages, and buying guides |
| Blog Article | `/blog/<slug>/` | 200 OK | `/blog/:slug` | 9 full articles extracted |
| Privacy Policy | `/page/privacy_policy` | 200 OK | `/privacy-policy` | Full legal policy text |
| Cookie Policy | `/page/Cookie_Policy` | 200 OK | `/cookie-policy` | Full cookie consent policy text |
| Terms & Conditions | `/page/terms_conditions` | 200 OK (Stub) | `/terms` | **Live site note:** Body reads `"Updating..."` — preserved honestly with notice |
| Login / Registration | `/registration` | 200 OK | Omitted / Modal note | Auth backend out of scope for static frontend redesign |

## 2. Individual Property Detail Pages (`/single-post/<id>`)
- **67 Accessible Pages:** HTTP 200 OK (see [03-properties-catalog.md](file:///Users/zesan/Desktop/My-Work/Redesign-Proposal/ratul-properties/doc/03-properties-catalog.md))
- **4 Inaccessible Pages (HTTP 500 on live site):** `/single-post/219`, `/single-post/220`, `/single-post/223`, `/single-post/226`
