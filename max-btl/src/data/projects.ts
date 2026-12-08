export type ProjectStatus = "ongoing" | "completed" | "upcoming";
export type ProjectArea =
  | "Gulshan-2"
  | "New DOHS, Mohakhali"
  | "Jolshiri Abashon"
  | "Cox's Bazar"
  | "Lalmatia"
  | "Wari";

export interface ProjectUnit {
  id: string;
  label: string;
  labelBn: string;
  sizeSqft: string;
  bedsBaths: string;
  facing: string;
  status: "Available" | "Sold Out" | "Limited";
  statusBn: string;
  floorNote: string;
}

export interface Project {
  slug: string;
  name: string;
  nameBn: string;
  status: ProjectStatus;
  soldOut?: boolean;
  area: ProjectArea;
  location: string;
  locationBn: string;
  type: string;
  typeBn: string;
  landArea: string;
  floors: string;
  totalUnits: string;
  unitSizeRange: string;
  parking: string;
  frontRoad: string;
  facing: string;
  handover: string;
  architect?: string;
  approval?: string;
  vrUrl?: string;
  summary: string;
  summaryBn: string;
  heroImage: string;
  gallery: string[];
  floorPlans: string[];
  units: ProjectUnit[];
  landmarks: string[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "max-adn",
    name: "Max Adn",
    nameBn: "ম্যাক্স এডিএন",
    status: "ongoing",
    soldOut: true,
    area: "Gulshan-2",
    location: "Plot 6/B, Road 86, Block NE(N), Diplomatic Zone North, Gulshan-2, Dhaka 1212",
    locationBn: "প্লট ৬/বি, রোড ৮৬, ব্লক এনই(এন), ডিপ্লোম্যাটিক জোন নর্থ, গুলশান-২, ঢাকা ১২১২",
    type: "Residential Condominium",
    typeBn: "আবাসিক কন্ডোমিনিয়াম",
    landArea: "18 Katha",
    floors: "14 Storied + 2 Basements",
    totalUnits: "21 Residences (17 Single, 4 Duplex)",
    unitSizeRange: "3,448 – 7,241 Sft",
    parking: "58 Cars",
    frontRoad: "52 ft",
    facing: "West",
    handover: "TODO (client to confirm)",
    architect: "Md. Rafiq Azam (ARCASIA Award Winner)",
    vrUrl: "http://latitude-23.net/VR/mxspace/",
    summary:
      "A 14-storied diplomatic-zone residence in North Gulshan-2 designed by ARCASIA award-winning architect Md. Rafiq Azam, pairing expansive single-floor and duplex layouts with dual-basement parking.",
    summaryBn:
      "আর্কএশিয়া পুরস্কারপ্রাপ্ত স্থপতি মো. রফিক আজমের নকশায় গুলশান-২ এর কূটনৈতিক এলাকায় নির্মিত ১৪ তলা আবাসিক কন্ডোমিনিয়াম।",
    heroImage: "https://maxbtl.com/assets/images/gallery/ongoing/max_adn_big.jpg",
    gallery: [
      "https://maxbtl.com/assets/images/gallery/ongoing/max_adn_big.jpg",
      "https://maxbtl.com/assets/images/gallery_image/max_adn/gallery_1.jpg",
      "https://maxbtl.com/assets/images/gallery_image/max_adn/gallery_2.jpg",
      "https://maxbtl.com/assets/images/gallery_image/max_adn/gallery_3.jpg",
      "https://maxbtl.com/assets/images/gallery_image/max_adn/gallery_4.jpg",
    ],
    floorPlans: [
      "https://maxbtl.com/assets/images/gallery_image/max_adn/gallery_5.jpg",
    ],
    units: [
      {
        id: "adn-a",
        label: "Residence Type A",
        labelBn: "রেসিডেন্স টাইপ এ",
        sizeSqft: "3,448 Sft",
        bedsBaths: "4 Bed · 4 Bath (Approx.)",
        facing: "West",
        status: "Sold Out",
        statusBn: "বিক্রিত",
        floorNote: "Typical Single Floor",
      },
      {
        id: "adn-b",
        label: "Residence Type B",
        labelBn: "রেসিডেন্স টাইপ বি",
        sizeSqft: "3,636 Sft",
        bedsBaths: "4 Bed · 4 Bath (Approx.)",
        facing: "West",
        status: "Sold Out",
        statusBn: "বিক্রিত",
        floorNote: "Typical Single Floor",
      },
      {
        id: "adn-d",
        label: "Sky Duplex",
        labelBn: "স্কাই ডুপ্লেক্স",
        sizeSqft: "7,241 Sft",
        bedsBaths: "5+ Bed Duplex",
        facing: "West / Panoramic",
        status: "Sold Out",
        statusBn: "বিক্রিত",
        floorNote: "Upper Duplex Levels (4 Units)",
      },
    ],
    landmarks: [
      "Gulshan Lake Park — 4 min",
      "Diplomatic Enclave — 2 min",
      "Gulshan-2 Circle — 5 min",
      "United Hospital — 6 min",
    ],
    featured: true,
  },
  {
    slug: "max-sharif",
    name: "Max Sharif",
    nameBn: "ম্যাক্স শরীফ",
    status: "ongoing",
    area: "New DOHS, Mohakhali",
    location: "House 47, Road 11, New DOHS, Mohakhali, Dhaka 1206",
    locationBn: "বাড়ি ৪৭, রোড ১১, নিউ ডিওএইচএস, মহাখালী, ঢাকা ১২০৬",
    type: "Luxury Apartment Residence",
    typeBn: "বিলাসবহুল আবাসিক অ্যাপার্টমেন্ট",
    landArea: "12.5 Katha",
    floors: "B + G + 7",
    totalUnits: "25 Residences",
    unitSizeRange: "1,465 – 3,100 Sft",
    parking: "28 Cars",
    frontRoad: "30 ft",
    facing: "South",
    handover: "TODO (client to confirm)",
    summary:
      "South-facing residences on a quiet 12.5-katha New DOHS corner in Mohakhali, offering flexible 1,465 to 3,100 sft configurations with generous natural light and 28 dedicated parking bays.",
    summaryBn:
      "মহাখালী নিউ ডিওএইচএস-এর ১২.৫ কাঠা জমির ওপর দক্ষিণমুখী বিলাসবহুল আবাসিক প্রকল্প, ১৪৬৫ থেকে ৩১০০ বর্গফুটের প্রশস্ত ফ্ল্যাট।",
    heroImage: "https://maxbtl.com/assets/images/gallery/ongoing/max_sharif_big.jpg",
    gallery: [
      "https://maxbtl.com/assets/images/gallery/ongoing/max_sharif_big.jpg",
      "https://maxbtl.com/assets/images/floor_plan/sharif/image_1.jpg",
      "https://maxbtl.com/assets/images/floor_plan/sharif/image_2.jpg",
      "https://maxbtl.com/assets/images/floor_plan/sharif/image_3.jpg",
      "https://maxbtl.com/assets/images/floor_plan/sharif/image_4.jpg",
    ],
    floorPlans: [
      "https://maxbtl.com/assets/images/floor_plan/sharif/image_1.jpg",
      "https://maxbtl.com/assets/images/floor_plan/sharif/image_2.jpg",
      "https://maxbtl.com/assets/images/floor_plan/sharif/image_3.jpg",
    ],
    units: [
      {
        id: "sharif-a",
        label: "Type A",
        labelBn: "টাইপ এ",
        sizeSqft: "1,642 Sft",
        bedsBaths: "3 Bed · 3 Bath",
        facing: "South",
        status: "Available",
        statusBn: "উপলব্ধ",
        floorNote: "Floors 1 – 7",
      },
      {
        id: "sharif-b",
        label: "Type B",
        labelBn: "টাইপ বি",
        sizeSqft: "1,465 Sft",
        bedsBaths: "3 Bed · 3 Bath",
        facing: "South",
        status: "Available",
        statusBn: "উপলব্ধ",
        floorNote: "Floors 1 – 7",
      },
      {
        id: "sharif-c",
        label: "Type C (Combined)",
        labelBn: "টাইপ সি (সম্মিলিত)",
        sizeSqft: "3,100 Sft",
        bedsBaths: "4 Bed · 4 Bath",
        facing: "South Full-Floor",
        status: "Limited",
        statusBn: "সীমিত",
        floorNote: "Full-Floor Option",
      },
    ],
    landmarks: [
      "New DOHS Central Mosque — 3 min",
      "Raowa Convention Hall — 4 min",
      "Banani DOHS Gate — 5 min",
      "Mohakhali Flyover — 5 min",
    ],
    featured: true,
  },
  {
    slug: "max-space-studio-apartment",
    name: "Max Space Studio Apartment",
    nameBn: "ম্যাক্স স্পেস স্টুডিও অ্যাপার্টমেন্ট",
    status: "ongoing",
    area: "Cox's Bazar",
    location: "Kolatoli, 100 ft Marine Drive Road, Cox's Bazar",
    locationBn: "কলাতলী, ১০০ ফুট মেরিন ড্রাইভ রোড, কক্সবাজার",
    type: "Coastal Hotel Suites & Studio",
    typeBn: "উপকূলীয় হোটেল স্যুইট ও স্টুডিও",
    landArea: "22.5 Katha",
    floors: "12 Storied + 1 Basement",
    totalUnits: "148 Suites",
    unitSizeRange: "517 Sft",
    parking: "Basement + Drop-off",
    frontRoad: "100 ft Marine Drive",
    facing: "Sea-Facing Corridor",
    handover: "TODO (client to confirm)",
    approval: "Cox's Bazar Development Authority Approval No. 65/2012",
    summary:
      "A 12-storied, 148-suite hospitality residence directly on 100 ft Marine Drive Road in Kolatoli, managed by an expert hotel management operator for effortless coastal ownership.",
    summaryBn:
      "কক্সবাজারের কলাতলীতে ১০০ ফুট মেরিন ড্রাইভ রোডের পাশে ২২.৫ কাঠা জমির ওপর ১৪৮টি স্যুইট সমৃদ্ধ ১২ তলা স্টুডিও অ্যাপার্টমেন্ট।",
    heroImage: "https://maxbtl.com/assets/images/gallery/ongoing/max_studio_apartment_big.jpg",
    gallery: [
      "https://maxbtl.com/assets/images/gallery/ongoing/max_studio_apartment_big.jpg",
      "https://maxbtl.com/assets/images/gallery_image/max-studio-apartment/gallery_1.jpg",
      "https://maxbtl.com/assets/images/gallery_image/max-studio-apartment/gallery_2.jpg",
      "https://maxbtl.com/assets/images/gallery_image/max-studio-apartment/gallery_3.jpg",
      "https://maxbtl.com/assets/images/gallery_image/max-studio-apartment/gallery_4.jpg",
    ],
    floorPlans: [
      "https://maxbtl.com/assets/images/floor_plan/studio/image_1.jpg",
      "https://maxbtl.com/assets/images/floor_plan/studio/image_2.jpg",
    ],
    units: [
      {
        id: "studio-517",
        label: "Executive Coastal Suite",
        labelBn: "এক্সিকিউটিভ কোস্টাল স্যুইট",
        sizeSqft: "517 Sft",
        bedsBaths: "Studio Suite · 1 Bath",
        facing: "Marine Drive / Bay View",
        status: "Available",
        statusBn: "উপলব্ধ",
        floorNote: "148 Managed Hotel Suites",
      },
    ],
    landmarks: [
      "Kolatoli Sea Beach — 2 min",
      "Marine Drive Promenade — Direct Frontage",
      "Cox's Bazar Airport — 12 min",
      "Inani Beach Drive — 25 min",
    ],
    featured: true,
  },
  {
    slug: "max-monica-empori",
    name: "Max Monica Empori",
    nameBn: "ম্যাক্স মনিকা এম্পোরি",
    status: "completed",
    area: "New DOHS, Mohakhali",
    location: "House 317, Road 21, New DOHS, Mohakhali, Dhaka 1206",
    locationBn: "বাড়ি ৩১৭, রোড ২১, নিউ ডিওএইচএস, মহাখালী, ঢাকা ১২০৬",
    type: "Completed Luxury Residence",
    typeBn: "সমাপ্ত বিলাসবহুল আবাসন",
    landArea: "5 Katha",
    floors: "G + 6",
    totalUnits: "12 Residences",
    unitSizeRange: "1,425 – 2,850 Sft",
    parking: "12 Cars",
    frontRoad: "60 ft",
    facing: "North",
    handover: "Completed & Handed Over",
    architect: "Front 3 Architects",
    summary:
      "Handed-over north-facing residence on a 60 ft avenue in New DOHS, Mohakhali, crafted with Front 3 Architects featuring 12 private apartments.",
    summaryBn:
      "মহাখালী নিউ ডিওএইচএস-এর ৬০ ফুট প্রশস্ত সড়কের পাশে ফ্রন্ট ৩ আর্কিটেক্টসের নকশায় নির্মিত ও হস্তান্তরিত ১২ ইউনিটের আবাসিক ভবন।",
    heroImage: "https://maxbtl.com/assets/images/gallery/completed/max_monica_empori_big.jpg",
    gallery: [
      "https://maxbtl.com/assets/images/gallery/completed/max_monica_empori_big.jpg",
      "https://maxbtl.com/assets/images/floor_plan/monica/image_1.jpg",
      "https://maxbtl.com/assets/images/floor_plan/monica/image_2.jpg",
      "https://maxbtl.com/assets/images/floor_plan/monica/image_3.jpg",
      "https://maxbtl.com/assets/images/floor_plan/monica/image_4.jpg",
    ],
    floorPlans: [
      "https://maxbtl.com/assets/images/floor_plan/monica/image_1.jpg",
      "https://maxbtl.com/assets/images/floor_plan/monica/image_2.jpg",
    ],
    units: [
      {
        id: "monica-a",
        label: "Type A",
        labelBn: "টাইপ এ",
        sizeSqft: "1,425 Sft",
        bedsBaths: "3 Bed · 3 Bath",
        facing: "North",
        status: "Sold Out",
        statusBn: "হস্তান্তরিত",
        floorNote: "Completed",
      },
      {
        id: "monica-c",
        label: "Type C (Full Floor)",
        labelBn: "টাইপ সি (সম্পূর্ণ ফ্লোর)",
        sizeSqft: "2,850 Sft",
        bedsBaths: "4 Bed · 4 Bath",
        facing: "North",
        status: "Sold Out",
        statusBn: "হস্তান্তরিত",
        floorNote: "Completed",
      },
    ],
    landmarks: [
      "New DOHS Lake — 3 min",
      "Mohakhali DOHS Main Gate — 4 min",
      "Banani 11 — 8 min",
    ],
    featured: true,
  },
  {
    slug: "max-el-dorado",
    name: "Max El Dorado",
    nameBn: "ম্যাক্স এল ডোরাডো",
    status: "completed",
    area: "New DOHS, Mohakhali",
    location: "Mohakhali New DOHS, Dhaka 1206",
    locationBn: "মহাখালী নিউ ডিওএইচএস, ঢাকা ১২০৬",
    type: "Completed Residential Building",
    typeBn: "সমাপ্ত আবাসিক ভবন",
    landArea: "TODO (client to confirm)",
    floors: "Multi-storied Residence",
    totalUnits: "Completed Portfolio",
    unitSizeRange: "1,450 – 2,900 Sft",
    parking: "Dedicated Covered Parking",
    frontRoad: "DOHS Avenue",
    facing: "South / East",
    handover: "Completed & Handed Over",
    summary:
      "An established Max BTL residential landmark in Mohakhali DOHS offering 1,450 to 2,900 sft family apartments.",
    summaryBn:
      "মহাখালী ডিওএইচএস-এ ১৪৫০ থেকে ২৯০০ বর্গফুট আয়তনের হস্তান্তরিত আবাসিক প্রকল্প।",
    heroImage: "https://maxbtl.com/assets/images/gallery/completed/max_el_dorado_big.jpg",
    gallery: [
      "https://maxbtl.com/assets/images/gallery/completed/max_el_dorado_big.jpg",
    ],
    floorPlans: [],
    units: [
      {
        id: "eldorado-std",
        label: "Standard & Full-Floor Units",
        labelBn: "স্ট্যান্ডার্ড ও ফুল-ফ্লোর ইউনিট",
        sizeSqft: "1,450 – 2,900 Sft",
        bedsBaths: "3 – 4 Bed",
        facing: "Mohakhali DOHS",
        status: "Sold Out",
        statusBn: "হস্তান্তরিত",
        floorNote: "Handed Over",
      },
    ],
    landmarks: ["Mohakhali DOHS — Prime Residential Zone", "Banani — 6 min"],
    featured: true,
  },
  {
    slug: "max-naz-empori",
    name: "Max Naz Empori",
    nameBn: "ম্যাক্স নাজ এম্পোরি",
    status: "completed",
    area: "New DOHS, Mohakhali",
    location: "Mohakhali DOHS, Dhaka 1206",
    locationBn: "মহাখালী ডিওএইচএস, ঢাকা ১২০৬",
    type: "Completed Residential Building",
    typeBn: "সমাপ্ত আবাসিক ভবন",
    landArea: "TODO (client to confirm)",
    floors: "Multi-storied Residence",
    totalUnits: "Completed Portfolio",
    unitSizeRange: "1,400 – 2,800 Sft",
    parking: "Dedicated Covered Parking",
    frontRoad: "DOHS Road",
    facing: "North / South",
    handover: "Completed & Handed Over",
    summary:
      "Completed residential apartments in Mohakhali DOHS spanning 1,400 to 2,800 sft with classic Max BTL finishing.",
    summaryBn:
      "মহাখালী ডিওএইচএস-এ ১৪০০ থেকে ২৮০০ বর্গফুটের সমাপ্ত আবাসিক প্রকল্প।",
    heroImage: "https://maxbtl.com/assets/images/gallery/completed/max_naz_empori_big.jpg",
    gallery: [
      "https://maxbtl.com/assets/images/gallery/completed/max_naz_empori_big.jpg",
    ],
    floorPlans: [],
    units: [
      {
        id: "naz-std",
        label: "Apartment Residences",
        labelBn: "আবাসিক ফ্ল্যাট",
        sizeSqft: "1,400 – 2,800 Sft",
        bedsBaths: "3 – 4 Bed",
        facing: "DOHS",
        status: "Sold Out",
        statusBn: "হস্তান্তরিত",
        floorNote: "Handed Over",
      },
    ],
    landmarks: ["Mohakhali DOHS", "Gulshan-1 — 8 min"],
  },
  {
    slug: "max-burj-e-samir",
    name: "Max Burj-E-Samir",
    nameBn: "ম্যাক্স বুর্জ-ই-সামির",
    status: "completed",
    area: "Wari",
    location: "Wari, Old Dhaka",
    locationBn: "ওয়ারী, পুরান ঢাকা",
    type: "Completed Residential Building",
    typeBn: "সমাপ্ত আবাসিক ভবন",
    landArea: "TODO (client to confirm)",
    floors: "Multi-storied Residence",
    totalUnits: "Completed Portfolio",
    unitSizeRange: "1,767 – 2,355 Sft",
    parking: "Covered Parking",
    frontRoad: "Wari Avenue",
    facing: "East / South",
    handover: "Completed & Handed Over",
    summary:
      "Spacious family residences in historic Wari ranging from 1,767 to 2,355 sft, bringing modern structural safety to Old Dhaka.",
    summaryBn:
      "ঐতিহ্যবাহী ওয়ারীতে আধুনিক কাঠামোগত নিরাপত্তায় নির্মিত ১৭৬৭ থেকে ২৩৫৫ বর্গফুটের আবাসিক ভবন।",
    heroImage: "https://maxbtl.com/assets/images/gallery/completed/max_burj_esamir_big.jpg",
    gallery: [
      "https://maxbtl.com/assets/images/gallery/completed/max_burj_esamir_big.jpg",
    ],
    floorPlans: [],
    units: [
      {
        id: "burj-std",
        label: "Family Residences",
        labelBn: "আবাসিক ফ্ল্যাট",
        sizeSqft: "1,767 – 2,355 Sft",
        bedsBaths: "3 – 4 Bed",
        facing: "Wari",
        status: "Sold Out",
        statusBn: "হস্তান্তরিত",
        floorNote: "Handed Over",
      },
    ],
    landmarks: ["Baldaha Garden — 3 min", "Motijheel — 8 min"],
  },
  {
    slug: "max-baitul-mahmood",
    name: "Max Baitul Mahmood",
    nameBn: "ম্যাক্স বাইতুল মাহমুদ",
    status: "completed",
    area: "Lalmatia",
    location: "Lalmatia, Dhaka 1207",
    locationBn: "লালমাটিয়া, ঢাকা ১২০৭",
    type: "Completed Residential Building",
    typeBn: "সমাপ্ত আবাসিক ভবন",
    landArea: "TODO (client to confirm)",
    floors: "Multi-storied Residence",
    totalUnits: "Completed Portfolio",
    unitSizeRange: "1,338 – 2,676 Sft",
    parking: "Covered Parking",
    frontRoad: "Lalmatia Block Road",
    facing: "South",
    handover: "Completed & Handed Over",
    summary:
      "Tree-lined residential living in Lalmatia with 1,338 to 2,676 sft layouts designed for multi-generational comfort.",
    summaryBn:
      "লালমাটিয়ার সবুজ পরিবেশে ১৩৩৮ থেকে ২৬৭৬ বর্গফুট আয়তনের সমাপ্ত আবাসিক প্রকল্প।",
    heroImage: "https://maxbtl.com/assets/images/gallery/completed/mahmood_big.jpg",
    gallery: [
      "https://maxbtl.com/assets/images/gallery/completed/mahmood_big.jpg",
    ],
    floorPlans: [],
    units: [
      {
        id: "mahmood-std",
        label: "Apartment Residences",
        labelBn: "আবাসিক ফ্ল্যাট",
        sizeSqft: "1,338 – 2,676 Sft",
        bedsBaths: "3 – 4 Bed",
        facing: "Lalmatia",
        status: "Sold Out",
        statusBn: "হস্তান্তরিত",
        floorNote: "Handed Over",
      },
    ],
    landmarks: ["Dhanmondi 27 — 3 min", "Asad Gate — 4 min"],
  },
  {
    slug: "max-lancers",
    name: "Max Lancers",
    nameBn: "ম্যাক্স ল্যান্সার্স",
    status: "ongoing",
    area: "Jolshiri Abashon",
    location: "Plot 068, Road 501, Sector 17, Jolshiri Abashon",
    locationBn: "প্লট ০৬৮, রোড ৫০১, সেক্টর ১৭, জলসিঁড়ি আবাসন",
    type: "Jolshiri Residence",
    typeBn: "জলসিঁড়ি আবাসিক প্রকল্প",
    landArea: "5 Katha",
    floors: "G + 8 (Standard Jolshiri)",
    totalUnits: "Single-Unit Floors",
    unitSizeRange: "TODO (client to confirm)",
    parking: "Ground Floor Parking",
    frontRoad: "Road 501",
    facing: "Sector 17",
    handover: "Ongoing",
    summary:
      "Ongoing residential development in Sector 17 of Jolshiri Abashon on Road 501, engineered to army-planned master community standards.",
    summaryBn:
      "জলসিঁড়ি আবাসনের সেক্টর ১৭-এর রোড ৫০১-এ চলমান আধুনিক আবাসিক প্রকল্প।",
    heroImage: "https://maxbtl.com/assets/images/gallery/ongoing/max_adn_big.jpg",
    gallery: ["https://maxbtl.com/assets/images/gallery/ongoing/max_adn_big.jpg"],
    floorPlans: [],
    units: [
      {
        id: "lancers-unit",
        label: "Full-Floor Residence",
        labelBn: "ফুল-ফ্লোর রেসিডেন্স",
        sizeSqft: "Upon Request",
        bedsBaths: "3 – 4 Bed",
        facing: "Road 501",
        status: "Available",
        statusBn: "উপলব্ধ",
        floorNote: "Plot 068 · Sector 17",
      },
    ],
    landmarks: ["Jolshiri Central Park", "Purbachal 300 ft Expressway"],
    featured: true,
  },
];

export interface JolshiriPlotEntry {
  name: string;
  slug: string;
  plot: string;
  road: string;
  sector: string;
  soldOut?: boolean;
}

export const jolshiriPortfolio: JolshiriPlotEntry[] = [
  { name: "Max Lancers", slug: "max-lancers", plot: "068", road: "501", sector: "17" },
  { name: "Max Shopno Sharothi", slug: "max-shopno-sharothi", plot: "004", road: "510A", sector: "11" },
  { name: "Max Fateen", slug: "max-fateen", plot: "029", road: "507", sector: "11" },
  { name: "Max-Khwab", slug: "max-khwab", plot: "041", road: "501", sector: "17" },
  { name: "Max Galaxy", slug: "max-galaxy", plot: "031", road: "504", sector: "16" },
  { name: "Baitun Noor", slug: "baitun-noor", plot: "009", road: "403", sector: "16" },
  { name: "Dreamz", slug: "dreamz", plot: "011", road: "304", sector: "11" },
  { name: "Green Beret", slug: "green-beret", plot: "022", road: "403", sector: "16" },
  { name: "Max Opal", slug: "max-opal", plot: "011", road: "504A", sector: "16" },
  { name: "Max Anjoom", slug: "max-anjoom", plot: "005", road: "510A", sector: "11" },
  { name: "Max Ashar Alo", slug: "max-ashar-alo", plot: "10", road: "404B", sector: "16" },
  { name: "Max Barakah", slug: "max-barakah", plot: "016", road: "502B", sector: "16" },
  { name: "Max Hrid Nibas", slug: "max-hrid-nibas", plot: "002", road: "404A", sector: "16" },
  { name: "Max Mahnaj", slug: "max-mahnaj", plot: "009", road: "507", sector: "16" },
  { name: "Max Sporsho", slug: "max-sporsho", plot: "061", road: "304", sector: "11", soldOut: true },
  { name: "Michecuz Garden", slug: "michecuz-garden", plot: "018", road: "502G", sector: "17" },
];

/** Resolves any project slug—including all 16 Jolshiri Abashon plots—into a complete Project record. */
export function getProjectBySlug(slug?: string): Project {
  const direct = projects.find((p) => p.slug === slug);
  if (direct) return direct;

  const jolshiri = jolshiriPortfolio.find((j) => j.slug === slug);
  if (jolshiri) {
    return {
      slug: jolshiri.slug,
      name: jolshiri.name,
      nameBn: jolshiri.name,
      status: "ongoing",
      soldOut: jolshiri.soldOut,
      area: "Jolshiri Abashon",
      location: `Plot ${jolshiri.plot}, Road ${jolshiri.road}, Sector ${jolshiri.sector}, Jolshiri Abashon`,
      locationBn: `প্লট ${jolshiri.plot}, রোড ${jolshiri.road}, সেক্টর ${jolshiri.sector}, জলসিঁড়ি আবাসন`,
      type: "Jolshiri Residential Project",
      typeBn: "জলসিঁড়ি আবাসিক প্রকল্প",
      landArea: "Jolshiri Standard Plot",
      floors: "Residential Multi-Storied",
      totalUnits: "Single-Unit Floors",
      unitSizeRange: "Upon Request",
      parking: "Ground Floor Parking",
      frontRoad: `Road ${jolshiri.road}`,
      facing: `Sector ${jolshiri.sector}`,
      handover: "Ongoing",
      summary: `${jolshiri.name} is an ongoing Max BTL residential development on Plot ${jolshiri.plot}, Road ${jolshiri.road} in Sector ${jolshiri.sector} of Jolshiri Abashon.`,
      summaryBn: `${jolshiri.name} জলসিঁড়ি আবাসনের সেক্টর ${jolshiri.sector}, রোড ${jolshiri.road}, প্লট ${jolshiri.plot}-এ নির্মিতব্য ম্যাক্স বিটিএল আবাসিক প্রকল্প।`,
      heroImage: "https://maxbtl.com/assets/images/gallery/ongoing/max_adn_big.jpg",
      gallery: ["https://maxbtl.com/assets/images/gallery/ongoing/max_adn_big.jpg"],
      floorPlans: [],
      units: [
        {
          id: `${jolshiri.slug}-unit`,
          label: "Residential Apartment",
          labelBn: "আবাসিক ফ্ল্যাট",
          sizeSqft: "Upon Request",
          bedsBaths: "3 – 4 Bed",
          facing: `Sector ${jolshiri.sector}`,
          status: jolshiri.soldOut ? "Sold Out" : "Available",
          statusBn: jolshiri.soldOut ? "বিক্রিত" : "উপলব্ধ",
          floorNote: `Plot ${jolshiri.plot} · Road ${jolshiri.road}`,
        },
      ],
      landmarks: [
        `Jolshiri Sector ${jolshiri.sector} Community Zone`,
        "Jolshiri Central Park",
        "Purbachal 300 ft Expressway",
      ],
    };
  }

  return projects[0];
}
