export type DivisionCategory = "Real Estate" | "EPC & Commercial" | "Trading & Supply";
export type ProjectStatus = "Ongoing" | "Completed" | "Active Division";

export interface AmanaProject {
  slug: string;
  name: string;
  division: DivisionCategory;
  type: string;
  status: ProjectStatus;
  location: string;
  areaOrSize: string;
  client: string;
  summary: string;
  image: string;
  gallery: string[];
  sourceUrl: string;
  featured?: boolean;
}

export const projects: AmanaProject[] = [
  {
    slug: "amana-anubhab",
    name: "Amana Anubhab",
    division: "Real Estate",
    type: "Residential Apartment",
    status: "Ongoing",
    location: "Kallyanpur, Dhaka",
    areaOrSize: "1,750 SFT & 1,470 SFT",
    client: "Amana Homes Ltd",
    summary:
      "Modern residential apartment development in Kallyanpur, Dhaka featuring 1,750 sft and 1,470 sft configurations engineered for natural ventilation and lasting structural integrity.",
    image: "https://amanaconsortium.com/wp-content/uploads/2020/12/ANUBHAB-1200x800.jpg",
    gallery: [
      "https://amanaconsortium.com/wp-content/uploads/2020/12/ANUBHAB-1200x800.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2020/12/building-1.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2020/12/building-3.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2020/12/building-6.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2020/12/building-7.jpg",
    ],
    sourceUrl: "https://amanaconsortium.com/service/consulting-engineering/",
    featured: true,
  },
  {
    slug: "amana-prottoy-condominium",
    name: "Amana Prottoy Condominium",
    division: "Real Estate",
    type: "Residential Condominium",
    status: "Ongoing",
    location: "Boshpara, Rajshahi",
    areaOrSize: "33 Katha",
    client: "Amana Homes Ltd",
    summary:
      "Landmark 33-Katha residential condominium in Boshpara, Rajshahi combining landscaped open courtyards with multi-tower family residences.",
    image: "https://amanaconsortium.com/wp-content/uploads/2020/12/night-render-600x400.jpg",
    gallery: [
      "https://amanaconsortium.com/wp-content/uploads/2020/12/night-render-600x400.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2020/12/adadasefasefsf.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2020/12/awawawawa.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2020/12/back-page.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2020/12/night-veranda.jpg",
    ],
    sourceUrl: "https://amanaconsortium.com/service/power-sector/",
    featured: true,
  },
  {
    slug: "blue-wave-coxs-bazar",
    name: "Blue Wave, Cox's Bazar",
    division: "Real Estate",
    type: "Hospitality & Hotel",
    status: "Ongoing",
    location: "Marine Drive Road, Cox's Bazar",
    areaOrSize: "16 Katha",
    client: "Samarah Development Ltd.",
    summary:
      "Coastal hotel and hospitality landmark positioned along Marine Drive Road in Cox's Bazar on a 16-Katha sea-facing parcel.",
    image: "https://amanaconsortium.com/wp-content/uploads/2020/12/blue-wave-1200x800.jpg",
    gallery: [
      "https://amanaconsortium.com/wp-content/uploads/2020/12/blue-wave-1200x800.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2020/12/11891042_1631690073772735_3874881999537292609_n.jpg",
    ],
    sourceUrl: "https://amanaconsortium.com/service/telecommunication-sector/",
    featured: true,
  },
  {
    slug: "amana-villa",
    name: "Amana Villa",
    division: "Real Estate",
    type: "Residential Apartment",
    status: "Ongoing",
    location: "Padma Abashik Area, Rajshahi",
    areaOrSize: "5 Katha",
    client: "Amana Homes Ltd",
    summary:
      "Contemporary 5-Katha residential apartment building situated in Padma Abashik Area, Rajshahi.",
    image: "https://amanaconsortium.com/wp-content/uploads/2020/12/2ND-1200x800.jpg",
    gallery: [
      "https://amanaconsortium.com/wp-content/uploads/2020/12/2ND-1200x800.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2020/12/final-psd.jpg",
    ],
    sourceUrl: "https://amanaconsortium.com/service/civil-construction/",
  },
  {
    slug: "duplex-5-katha",
    name: "Duplex 5 Katha",
    division: "Real Estate",
    type: "Residential Duplex",
    status: "Ongoing",
    location: "Seasons Valley Duplex City, Keranigonj",
    areaOrSize: "5 Katha",
    client: "Season Valley Holdings Ltd",
    summary:
      "Bespoke 5-Katha duplex residence with rooftop terrace and private swimming pool in Seasons Valley Duplex City, Keranigonj.",
    image: "https://amanaconsortium.com/wp-content/uploads/2020/12/5-katha1-1200x800.jpg",
    gallery: [
      "https://amanaconsortium.com/wp-content/uploads/2020/12/5-katha1-1200x800.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2020/12/5-katha-2.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2020/12/5-katha-roof-top.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2020/12/5-katha-swiming-pool.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2020/12/5-katha-swimming-pool-1.jpg",
    ],
    sourceUrl: "https://amanaconsortium.com/service/sbs-workshop/",
    featured: true,
  },
  {
    slug: "vacation-house",
    name: "Vacation House",
    division: "Real Estate",
    type: "Residential (Duplex House)",
    status: "Completed",
    location: "Sreepur, Gazipur",
    areaOrSize: "16 Bigha",
    client: "Mr. M.A. Manan, Chairman LG Butterfly Group",
    summary:
      "Completed 16-Bigha private duplex retreat in Sreepur, Gazipur designed for serene countryside living.",
    image:
      "https://amanaconsortium.com/wp-content/uploads/2020/12/11903857_1631674777107598_8990704423726469308_n-768x512.jpg",
    gallery: [
      "https://amanaconsortium.com/wp-content/uploads/2020/12/11903857_1631674777107598_8990704423726469308_n-1.jpg",
    ],
    sourceUrl: "https://amanaconsortium.com/service/sbs-shipping-limited/",
  },
  {
    slug: "city-bank-commercial",
    name: "Commercial Building – The City Bank",
    division: "EPC & Commercial",
    type: "15-Storied Commercial EPC",
    status: "Completed",
    location: "Uttara, Dhaka",
    areaOrSize: "100,000 Sq. Ft. · 15 Stories",
    client: "The City Bank Limited",
    summary:
      "EPC construction of a 15-storied, 100,000 square feet commercial headquarters building for The City Bank Limited.",
    image:
      "https://amanaconsortium.com/wp-content/uploads/2021/03/City-Uttara_3D-page-002-1200x800.jpg",
    gallery: [
      "https://amanaconsortium.com/wp-content/uploads/2021/03/City-Uttara_3D-page-002-1200x800.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2021/02/City01.jpg",
    ],
    sourceUrl: "https://amanaconsortium.com/portfolio/commercial-building-the-city-bank/",
    featured: true,
  },
  {
    slug: "jamuna-power",
    name: "Jamuna Power Limited (78 MW)",
    division: "EPC & Commercial",
    type: "Gas Fired Power Plant",
    status: "Ongoing",
    location: "Habiganj, Sylhet",
    areaOrSize: "78 MW Capacity",
    client: "Jamuna Power Limited",
    summary:
      "Design, supply, installation, testing & commissioning for the 78 MW gas fired power plant in Habiganj, Sylhet.",
    image: "https://amanaconsortium.com/wp-content/uploads/2021/02/jamuna-1200x800.jpg",
    gallery: [
      "https://amanaconsortium.com/wp-content/uploads/2021/02/jamuna-1200x800.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2021/03/01.jpeg",
      "https://amanaconsortium.com/wp-content/uploads/2021/03/02-1.jpeg",
      "https://amanaconsortium.com/wp-content/uploads/2021/03/03-1.jpeg",
    ],
    sourceUrl: "https://amanaconsortium.com/portfolio/jamuna-power/",
  },
  {
    slug: "orion-power-sonargaon",
    name: "Orion Power Sonargaon Ltd (104 MW)",
    division: "EPC & Commercial",
    type: "HFO Power Plant EPC",
    status: "Completed",
    location: "Sonargaon",
    areaOrSize: "104 MW HFO Project",
    client: "Orion Power Sonargaon Ltd",
    summary:
      "Fabrication, erection, and testing & commissioning for tanks, exhaust systems, support structures, and piping systems.",
    image: "https://amanaconsortium.com/wp-content/uploads/2021/02/orion-1200x800.jpg",
    gallery: [
      "https://amanaconsortium.com/wp-content/uploads/2021/02/orion-1200x800.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2021/03/01-1.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2021/03/02.jpg",
    ],
    sourceUrl: "https://amanaconsortium.com/portfolio/orion-power-sonargaon-ltd/",
  },
  {
    slug: "seven-rings-cement",
    name: "Seven Rings Cement Steel Shell",
    division: "EPC & Commercial",
    type: "Industrial Steel Structure",
    status: "Completed",
    location: "Ghorashal, Kaliganj",
    areaOrSize: "Slag Storage Shed",
    client: "Seven Rings Cement",
    summary:
      "Assembly and erection of grid/lattice steel shell structure for the slag storage shed at Ghorashal, Kaliganj.",
    image: "https://amanaconsortium.com/wp-content/uploads/2021/02/sevenrings-1200x800.jpg",
    gallery: [
      "https://amanaconsortium.com/wp-content/uploads/2021/02/sevenrings-1200x800.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2021/03/02.jpeg",
      "https://amanaconsortium.com/wp-content/uploads/2021/03/03.jpeg",
    ],
    sourceUrl: "https://amanaconsortium.com/portfolio/seven-rings-cement-ghorashal-kaliganj/",
  },
  {
    slug: "takraf-tenova-khulna",
    name: "Takraf Tenova (Khulna)",
    division: "EPC & Commercial",
    type: "Mechanical Erection",
    status: "Ongoing",
    location: "Khulna",
    areaOrSize: "4 Portal Reclaimers",
    client: "Takraf Tenova",
    summary: "Mechanical erection and commissioning of 4 Portal Reclaimers in Khulna.",
    image: "https://amanaconsortium.com/wp-content/uploads/2021/02/teknaf2-1200x800.jpg",
    gallery: [
      "https://amanaconsortium.com/wp-content/uploads/2021/02/teknaf2-1200x800.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2021/03/01-1.jpeg",
    ],
    sourceUrl: "https://amanaconsortium.com/portfolio/takraf-tenova-khulna/",
  },
  {
    slug: "summit-oil-shipping",
    name: "Summit Oil & Shipping Tank",
    division: "EPC & Commercial",
    type: "Liquid Fuel Storage EPC",
    status: "Completed",
    location: "Madanganj, Narayanganj",
    areaOrSize: "1,500 MT & 6,500 MT",
    client: "Summit Oil & Shipping Company Ltd",
    summary:
      "EPC construction (mechanical and civil) of liquid fuel storage tanks (1 × 1500 MT & 1 × 6500 MT).",
    image: "https://amanaconsortium.com/wp-content/uploads/2020/12/S_oil.jpg",
    gallery: ["https://amanaconsortium.com/wp-content/uploads/2020/12/S_oil.jpg"],
    sourceUrl: "https://amanaconsortium.com/portfolio/summit-oil-shipping-company-ltd/",
  },
  {
    slug: "summit-power-kodda",
    name: "Summit Power Kodda Gazipur",
    division: "EPC & Commercial",
    type: "Fuel Storage Fabrication",
    status: "Ongoing",
    location: "Kodda, Gazipur",
    areaOrSize: "7,000 MT Tank",
    client: "Summit Power Limited",
    summary:
      "Mechanical fabrication and erection of a 7,000 MT fuel storage tank at Kodda, Gazipur.",
    image: "https://amanaconsortium.com/wp-content/uploads/2020/12/summitp.jpg",
    gallery: ["https://amanaconsortium.com/wp-content/uploads/2020/12/summitp.jpg"],
    sourceUrl: "https://amanaconsortium.com/portfolio/summit-power-kodda-gazipur/",
  },
  {
    slug: "summit-power-modongonj",
    name: "Summit Power Modongonj",
    division: "EPC & Commercial",
    type: "Fire Water Tank EPC",
    status: "Completed",
    location: "Modongonj",
    areaOrSize: "500 MT Tank",
    client: "Summit Power Limited",
    summary: "EPC construction of a 500 MT fire water tank at Modongonj.",
    image: "https://amanaconsortium.com/wp-content/uploads/2020/12/summit-modon.jpeg",
    gallery: ["https://amanaconsortium.com/wp-content/uploads/2020/12/summit-modon.jpeg"],
    sourceUrl: "https://amanaconsortium.com/portfolio/summit-power-modongonj/",
  },
  {
    slug: "continental",
    name: "Continental",
    division: "EPC & Commercial",
    type: "Industrial & Logistics Facility",
    status: "Completed",
    location: "Bangladesh",
    areaOrSize: "Industrial EPC",
    client: "Continental",
    summary: "Industrial and logistics infrastructure engineering and construction project.",
    image: "https://amanaconsortium.com/wp-content/uploads/2021/03/Conti-1.2-600x400.jpg",
    gallery: [
      "https://amanaconsortium.com/wp-content/uploads/2021/03/Conti-1.2-600x400.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2021/03/Conti-2.1.png",
      "https://amanaconsortium.com/wp-content/uploads/2021/03/Conti-2.2.png",
      "https://amanaconsortium.com/wp-content/uploads/2021/03/Conti-1.2.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2021/03/Conti-1.1.jpg",
    ],
    sourceUrl: "https://amanaconsortium.com/portfolio/continental/",
  },
  {
    slug: "stone-import-supply",
    name: "Stone Import & Supply",
    division: "Trading & Supply",
    type: "Construction Materials",
    status: "Active Division",
    location: "Nationwide, Bangladesh",
    areaOrSize: "Stone, Dust, Bricks, Rod & Cement",
    client: "Amana Trading Business",
    summary:
      "Importing crushed stone from India and local natural resources, supplying crushed stone in custom grades alongside dust, bricks, rod, and cement across Bangladesh.",
    image: "https://amanaconsortium.com/wp-content/uploads/2026/06/Amana-Stone-pic-15-1200x800.jpg",
    gallery: [
      "https://amanaconsortium.com/wp-content/uploads/2026/06/Amana-Stone-pic-15-1200x800.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2026/06/Amana-Stone-pic-4.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2026/06/Amana-Stone-pic-6.jpg",
    ],
    sourceUrl: "https://amanaconsortium.com/service/stone-import-supply/",
    featured: true,
  },
  {
    slug: "univision-business-ltd",
    name: "Univision Business Ltd.",
    division: "Trading & Supply",
    type: "Digital & Industrial Supply",
    status: "Active Division",
    location: "Nationwide, Bangladesh",
    areaOrSize: "Est. 2019 · Govt & Private Supply",
    client: "Univision Business Ltd.",
    summary:
      "Incorporated in 2019 to supply goods, digital equipment, and technical engineering services to government and private companies across Bangladesh.",
    image: "https://amanaconsortium.com/wp-content/uploads/2026/06/univision-logo-1200x800.jpg",
    gallery: ["https://amanaconsortium.com/wp-content/uploads/2026/06/univision-logo-1200x800.jpg"],
    sourceUrl: "https://amanaconsortium.com/service/univision-business-ltd/",
  },
  {
    slug: "organic-food-import-supply",
    name: "Organic Food Import & Supply",
    division: "Trading & Supply",
    type: "Organic Agro & Food Supply",
    status: "Active Division",
    location: "Nationwide, Bangladesh",
    areaOrSize: "Preservative-Free Supply",
    client: "Amana Group Agro",
    summary:
      "Importing and distributing safe, preservative-free organic food products across cities in Bangladesh.",
    image:
      "https://amanaconsortium.com/wp-content/uploads/2026/06/265990_1100-732x549-1-600x400.jpg",
    gallery: [
      "https://amanaconsortium.com/wp-content/uploads/2026/06/265990_1100-732x549-1-600x400.jpg",
      "https://amanaconsortium.com/wp-content/uploads/2026/06/Keene-Garlic-Everything-324-1-e1564360706497.jpg",
    ],
    sourceUrl: "https://amanaconsortium.com/service/organic-food-import-supply/",
  },
];
