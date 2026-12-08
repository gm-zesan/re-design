export type ProjectStatus = "ongoing" | "handover";

export interface Project {
  slug: string;
  name: string;
  nameBn: string;
  status: ProjectStatus;
  area: string;
  location: string;
  locationBn: string;
  type: string;
  typeBn: string;
  landArea: string;
  floors: string;
  unitSizes: string;
  handover: string;
  summary: string;
  summaryBn: string;
  heroImage: string;
  landmarks: string[];
}

export const projects: Project[] = [
  {
    slug: "shipu-omnitrust",
    name: "Shipu Omnitrust",
    nameBn: "শিপু অমনিট্রাস্ট",
    status: "ongoing",
    area: "Mirpur, Dhaka-1216",
    location: "Sagufta NM Housing, Plot #2904/a, Block #H, Road #05, Mirpur, Dhaka-1216",
    locationBn: "সাগুফতা এনএম হাউজিং, প্লট #২৯০৪/এ, ব্লক #এইচ, রোড #০৫, মিরপুর, ঢাকা-১২১৬",
    type: "Ongoing Residential Development",
    typeBn: "চলমান আবাসিক প্রকল্প",
    landArea: "TODO (client to confirm)",
    floors: "TODO (client to confirm)",
    unitSizes: "TODO (client to confirm)",
    handover: "Ongoing",
    summary:
      "Ongoing residential apartment project located inside Sagufta NM Housing, Block H, Road 05 in Mirpur, designed for family comfort and modern urban connectivity.",
    summaryBn:
      "মিরপুরের সাগুফতা এনএম হাউজিংয়ের ব্লক এইচ, রোড ০৫-এ অবস্থিত আধুনিক ও পারিবারিক বসবাসোপযোগী চলমান আবাসিক প্রকল্প।",
    heroImage: "https://www.omnitrust.com.bd/ShipuOmnitrust.png",
    landmarks: [
      "Sagufta NM Housing Gate — 2 min",
      "Mirpur ECB Chattar — 5 min",
      "Kalshi Flyover — 4 min",
    ],
  },
  {
    slug: "omnitrust-tania",
    name: "Omnitrust Tania",
    nameBn: "অমনিট্রাস্ট তানিয়া",
    status: "ongoing",
    area: "Bashundhara R/A, Dhaka-1229",
    location: "Block #L, Bashundhara R/A, Dhaka-1229",
    locationBn: "ব্লক #এল, বসুন্ধরা আবাসিক এলাকা, ঢাকা-১২২৯",
    type: "Ongoing Urban Residence",
    typeBn: "চলমান আরবান রেসিডেন্স",
    landArea: "TODO (client to confirm)",
    floors: "TODO (client to confirm)",
    unitSizes: "TODO (client to confirm)",
    handover: "Ongoing",
    summary:
      "Contemporary urban residential development in Block L of Bashundhara Residential Area, pairing quiet neighbourhood living with proximity to universities and hospitals.",
    summaryBn:
      "বসুন্ধরা আবাসিক এলাকার ব্লক এল-এ অবস্থিত আধুনিক আবাসিক প্রকল্প, যেখানে রয়েছে শান্ত পরিবেশ এবং শিক্ষা ও চিকিৎসা প্রতিষ্ঠানের সহজ সংযোগ।",
    heroImage: "https://www.omnitrust.com.bd/OmnitrustTania.jpg",
    landmarks: [
      "Bashundhara Block L Avenue — Direct Access",
      "Evercare Hospital Dhaka — 8 min",
      "North South University — 10 min",
    ],
  },
  {
    slug: "rose-villa",
    name: "Rose Villa",
    nameBn: "রোজ ভিলা",
    status: "handover",
    area: "Dhaka",
    location: "Dhaka (TODO: client to confirm exact plot)",
    locationBn: "ঢাকা (নিশ্চিতকরণ সাপেক্ষ)",
    type: "Handover Residential Project",
    typeBn: "হস্তান্তরিত আবাসিক প্রকল্প",
    landArea: "TODO (client to confirm)",
    floors: "TODO (client to confirm)",
    unitSizes: "TODO (client to confirm)",
    handover: "Handed Over",
    summary:
      "Completed and handed-over residential development from Omnitrust Properties Ltd.'s delivered portfolio.",
    summaryBn: "অমনিট্রাস্ট প্রপার্টিজ লিমিটেডের সফলভাবে হস্তান্তরিত আবাসিক প্রকল্প।",
    heroImage: "https://www.omnitrust.com.bd/prospectus2.png",
    landmarks: ["Handed Over Community"],
  },
  {
    slug: "zerin-garden",
    name: "Zerin Garden",
    nameBn: "জেরিন গার্ডেন",
    status: "handover",
    area: "Dhaka",
    location: "Dhaka (TODO: client to confirm exact plot)",
    locationBn: "ঢাকা (নিশ্চিতকরণ সাপেক্ষ)",
    type: "Handover Residential Project",
    typeBn: "হস্তান্তরিত আবাসিক প্রকল্প",
    landArea: "TODO (client to confirm)",
    floors: "TODO (client to confirm)",
    unitSizes: "TODO (client to confirm)",
    handover: "Handed Over",
    summary:
      "Completed and handed-over residential building delivered with Omnitrust's quality assurance standards.",
    summaryBn: "অমনিট্রাস্টের গুণগত মান নিশ্চয়তায় সম্পন্ন ও হস্তান্তরিত আবাসিক ভবন।",
    heroImage: "https://www.omnitrust.com.bd/prospectus7.png",
    landmarks: ["Handed Over Community"],
  },
  {
    slug: "hanif-tower",
    name: "Hanif Tower",
    nameBn: "হানিফ টাওয়ার",
    status: "handover",
    area: "Dhaka",
    location: "Dhaka (TODO: client to confirm exact plot)",
    locationBn: "ঢাকা (নিশ্চিতকরণ সাপেক্ষ)",
    type: "Handover Multi-Storied Tower",
    typeBn: "হস্তান্তরিত বহুতল ভবন",
    landArea: "TODO (client to confirm)",
    floors: "TODO (client to confirm)",
    unitSizes: "TODO (client to confirm)",
    handover: "Handed Over",
    summary:
      "Handed-over multi-storied landmark showcasing Omnitrust's structural reliability and timely delivery.",
    summaryBn: "সময়োপযোগী ও নির্ভরযোগ্য নির্মাণে হস্তান্তরিত বহুতল প্রকল্প।",
    heroImage: "https://www.omnitrust.com.bd/prospectus9.png",
    landmarks: ["Handed Over Landmark"],
  },
  {
    slug: "alomgir-khan-tower",
    name: "Alomgir Khan Tower",
    nameBn: "আলমগীর খান টাওয়ার",
    status: "handover",
    area: "Dhaka",
    location: "Dhaka (TODO: client to confirm exact plot)",
    locationBn: "ঢাকা (নিশ্চিতকরণ সাপেক্ষ)",
    type: "Handover Residential & Commercial",
    typeBn: "হস্তান্তরিত আবাসিক ও বাণিজ্যিক ভবন",
    landArea: "TODO (client to confirm)",
    floors: "TODO (client to confirm)",
    unitSizes: "TODO (client to confirm)",
    handover: "Handed Over",
    summary:
      "Delivered multi-storied tower from the Omnitrust Properties Ltd. handover collection.",
    summaryBn: "অমনিট্রাস্ট প্রপার্টিজ লিমিটেডের হস্তান্তরিত বহুতল স্থাপনা।",
    heroImage: "https://www.omnitrust.com.bd/prospectus3.png",
    landmarks: ["Handed Over Landmark"],
  },
  {
    slug: "najirer-shopno-nonunai",
    name: "Najirer Shopno Nonunai",
    nameBn: "নাজিরের স্বপ্ন ননুনাই",
    status: "handover",
    area: "Dhaka",
    location: "Dhaka (TODO: client to confirm exact plot)",
    locationBn: "ঢাকা (নিশ্চিতকরণ সাপেক্ষ)",
    type: "Handover Residential Project",
    typeBn: "হস্তান্তরিত আবাসিক প্রকল্প",
    landArea: "TODO (client to confirm)",
    floors: "TODO (client to confirm)",
    unitSizes: "TODO (client to confirm)",
    handover: "Handed Over",
    summary:
      "Completed residential development handed over to proud homeowners.",
    summaryBn: "গ্রাহকদের কাছে সফলভাবে হস্তান্তরিত আবাসিক প্রকল্প।",
    heroImage: "https://www.omnitrust.com.bd/prospectus5.png",
    landmarks: ["Handed Over Community"],
  },
];
