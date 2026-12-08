export type ProjectStatus = "ongoing" | "handover";

export interface ProjectUnit {
  label: string;
  size: string;
  layout: string;
  status: string;
}

export interface Project {
  slug: string;
  name: string;
  nameBn: string;
  status: ProjectStatus;
  area: string;
  location: string;
  locationBn: string;
  floors: string;
  unitSizes: string;
  road: string;
  contactPhone: string;
  heroImage: string;
  floorPlans: string[];
  summary: string;
  summaryBn: string;
  units: ProjectUnit[];
  amenities: string[];
}

export const projects: Project[] = [
  {
    slug: "rowshan-sharifa-garden",
    name: "Multi-Tech Rowshan Sharifa Garden",
    nameBn: "মাল্টি-টেক রওশন শরীফা গার্ডেন",
    status: "ongoing",
    area: "Nobinbag, Khilgaon",
    location: "Nobinbag, Titas Road, Khilgaon, Dhaka (near D-Block, Banasree)",
    locationBn: "নবীনবাগ, তিতাস রোড, খিলগাঁও, ঢাকা (বনশ্রী ডি-ব্লক সংলগ্ন)",
    floors: "Multi-Storied Residence",
    unitSizes: "1,400 – 1,550 Sft",
    road: "20'-0\" Proposed Wide Road",
    contactPhone: "+880 1731 515565",
    heroImage: "/images/rowshan-sharifa.jpg",
    floorPlans: ["/images/rowshan-plan-typical.jpg", "/images/rowshan-plan-ground.jpg"],
    summary:
      "Luxury residential apartment building located at Nobinbag, Titas Road, Khilgaon near D-Block Banasree, featuring 4 units per floor (1,400 to 1,550 sft) with 2 lifts, smoke-free staircase, and ~24 ground-floor car parking slots.",
    summaryBn:
      "বনশ্রী ডি-ব্লক সংলগ্ন খিলগাঁও তিতাস রোডের নবীনবাগে অবস্থিত বিলাসবহুল আবাসিক ভবন; প্রতি ফ্লোরে ৪টি ইউনিট (১৪০০–১৫৫০ বর্গফুট), ২টি লিফট ও পর্যাপ্ত পার্কিং।",
    units: [
      { label: "Unit A", size: "1,400 Sft", layout: "3 Bed · 3 Toilet · 2 Balconies · Drawing & Dining", status: "Available" },
      { label: "Unit B", size: "1,450 Sft", layout: "3 Bed · 3 Toilet · 2 Balconies · Drawing & Dining", status: "Available" },
      { label: "Unit C", size: "1,550 Sft", layout: "3 Bed · 3 Toilet · 3 Balconies · Dress · Drawing & Dining", status: "Available" },
      { label: "Unit D", size: "1,550 Sft", layout: "3 Bed · 3 Toilet · 4 Balconies · Drawing & Dining", status: "Available" },
    ],
    amenities: [
      "~24 Car Parking Slots + Motorcycle Bays",
      "2 Passenger Lifts & 5'-6\" Wide Corridor",
      "Staircase with Smoke-Free Zone",
      "Substation, Guard Post & Gate Entry/Exit",
    ],
  },
  {
    slug: "multitech-garden-aftabnagar",
    name: "Multi-Tech Garden (Aftabnagar)",
    nameBn: "মাল্টি-টেক গার্ডেন (আফতাবনগর)",
    status: "ongoing",
    area: "Aftabnagar, Dhaka",
    location: "Aftabnagar, Dhaka",
    locationBn: "আফতাবনগর, ঢাকা",
    floors: "8 Storied (G + 7)",
    unitSizes: "1,510 Sft (Single Unit)",
    road: "Aftabnagar Avenue",
    contactPhone: "+880 1731 515565",
    heroImage: "/images/aftabnagar-garden.jpg",
    floorPlans: [],
    summary:
      "8-storied (G+7) single-unit residential apartment & land-share development in Aftabnagar offering private 1,510 sft full-floor residences.",
    summaryBn:
      "আফতাবনগরে ৮ তলা (জি+৭) সিঙ্গেল-ইউনিট আবাসিক ভবন, প্রতিটি ফ্ল্যাটের আয়তন ১৫১০ বর্গফুট।",
    units: [
      { label: "Single Unit Full Floor", size: "1,510 Sft", layout: "Full-Floor Privacy · Flat & Land Share", status: "Available" },
    ],
    amenities: [
      "Single-Unit Full-Floor Privacy",
      "8-Storied (G + 7) Structure",
      "Flat & Land Sale Options",
    ],
  },
  {
    slug: "monowara-garden",
    name: "Multi-Tech Monowara Garden",
    nameBn: "মাল্টি-টেক মনোয়ারা গার্ডেন",
    status: "handover",
    area: "Titas Road, Khilgaon",
    location: "Titas Road, Khilgaon, Dhaka",
    locationBn: "তিতাস রোড, খিলগাঁও, ঢাকা",
    floors: "10 Storied (G + 9)",
    unitSizes: "Handed Over",
    road: "Titas Road",
    contactPhone: "+880 1841 030030",
    heroImage: "/images/monowara-garden.jpg",
    floorPlans: [],
    summary:
      "Delivered 10-storied residential landmark at Titas Road, Khilgaon from Multi-Tech Real Estate Limited's handover portfolio.",
    summaryBn: "খিলগাঁওয়ের তিতাস রোডে হস্তান্তরিত ১০ তলা আবাসিক ভবন।",
    units: [
      { label: "Completed Residences", size: "Handed Over", layout: "Multi-Storied Apartments", status: "Handed Over" },
    ],
    amenities: ["Completed & Handed Over", "Titas Road, Khilgaon"],
  },
  {
    slug: "rose-garden",
    name: "Multi-Tech Rose Garden",
    nameBn: "মাল্টি-টেক রোজ গার্ডেন",
    status: "handover",
    area: "Nobinbag, Khilgaon",
    location: "289/GHA, Nobinbag, Titas Road, Khilgaon, Dhaka",
    locationBn: "২৮৯/ঘ, নবীনবাগ, তিতাস রোড, খিলগাঁও, ঢাকা",
    floors: "Residential Building",
    unitSizes: "Handed Over",
    road: "Titas Road",
    contactPhone: "+880 1731 515565",
    heroImage: "/images/rose-surya-garden.jpg",
    floorPlans: [],
    summary:
      "Completed and handed-over residential apartment building located at 289/GHA, Nobinbag, Titas Road, Khilgaon.",
    summaryBn: "খিলগাঁও তিতাস রোডের ২৮৯/ঘ নবীনবাগে সফলভাবে হস্তান্তরিত আবাসিক প্রকল্প।",
    units: [
      { label: "Completed Residences", size: "Handed Over", layout: "Family Apartments", status: "Handed Over" },
    ],
    amenities: ["Completed & Handed Over", "289/GHA Nobinbag"],
  },
  {
    slug: "surya-dream",
    name: "Multi-Tech Surya Dream",
    nameBn: "মাল্টি-টেক সূর্য ড্রিম",
    status: "handover",
    area: "Nobinbag, Khilgaon",
    location: "Nobinbag, Titas Road, Khilgaon, Dhaka",
    locationBn: "নবীনবাগ, তিতাস রোড, খিলগাঁও, ঢাকা",
    floors: "Residential Building",
    unitSizes: "Handed Over",
    road: "Titas Road",
    contactPhone: "+880 1731 515565",
    heroImage: "/images/rose-surya-garden.jpg",
    floorPlans: [],
    summary:
      "Completed residential development at Nobinbag, Titas Road, Khilgaon delivered to proud homeowners.",
    summaryBn: "খিলগাঁও তিতাস রোডের নবীনবাগে হস্তান্তরিত আবাসিক প্রকল্প।",
    units: [
      { label: "Completed Residences", size: "Handed Over", layout: "Family Apartments", status: "Handed Over" },
    ],
    amenities: ["Completed & Handed Over", "Nobinbag, Titas Road"],
  },
];
