# 04 — Assets & Migration Checklist: bdHousing.com

## Extracted Brand & Developer Media URLs
- **Header Logo:** `https://www.bdhousing.com/img/bdhousinglogo.png`
- **Hero Developer Banners (3):**
  - `https://www.bdhousing.com/api/banner/listings/image/251775/4fd0567757e76973ad075f35f24c7a7b.jpg`
  - `https://www.bdhousing.com/api/banner/listings/image/251675/b10dd2517dc3e3c429883b84aab8d4dc.jpeg`
  - `https://www.bdhousing.com/api/banner/listings/image/244671/51298fa1f39921f4f81d565ffbed1739.jpg`
- **Developer Logos (12 Featured):** All extracted via `https://www.bdhousing.com/api/Common/getDeveloperLogo/users/150X150/...`
- **Property Thumbnails (22+):** All extracted via `https://www.bdhousing.com/api/list/listings/564X394/...`

## Migration Checklist
- [x] Extract real logo, palette (`#33A148` Brand Green + `#FAAA39` Amber), and all marketplace categories
- [x] Extract 22 verified properties across Dhaka & Chittagong (Sale & Rent, Apartments, Commercial, Plots)
- [x] Extract 12 Premium Developer logos & Banani Block-C address/phone/emails
- [ ] Build Awwwards-level `DM Sans` marketplace experience with live search/filtering, developer showcase, locality directory, zero decorative dots, and GSAP motion
- [ ] Verify `npm run build` and Chrome QA at `1440×900` and `390×844`
