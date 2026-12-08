export type PackageCategory =
  | "Tours"
  | "Activities"
  | "Offers"
  | "Trip Plans";

export interface TravelPackage {
  slug: string;
  title: string;
  titleBn: string;
  category: PackageCategory;
  location: string;
  locationBn: string;
  duration: string;
  badge?: string;
  rating: string;
  booked: string;
  price: string;
  originalPrice?: string;
  seats?: string;
  tags: string[];
  image: string;
  gallery: string[];
  summary: string;
  summaryBn: string;
}

export const tourgullBrand = {
  name: "Tourgull",
  headline: {
    en: "Your Travel Universe in One Platform",
    bn: "এক প্ল্যাটফর্মেই আপনার সম্পূর্ণ ভ্রমণ বিশ্ব",
  },
  subheadline: {
    en: "Explore thousands of options across hotels, flights, activities, tours, and more — all in one place.",
    bn: "হোটেল, ফ্লাইট, অ্যাক্টিভিটি, ট্যুর এবং কাস্টম ট্রিপ প্ল্যান—সবকিছু এক জায়গায়।",
  },
  footerTagline: {
    en: "Design amazing digital experiences that create more happy in the world.",
    bn: "বিশ্বজুড়ে ভ্রমণকারীদের জন্য আনন্দময় অভিজ্ঞতা তৈরি করাই আমাদের লক্ষ্য।",
  },
  heroBanner: "https://www.tourgull.com/static/images/offer%20(1).webp",
  newsletterBanner: "https://www.tourgull.com/static/images/subcribe-sec.webp",
  tripPlanBg: "https://www.tourgull.com/static/images/create-trip-bg.webp",
  ratingBadge: "https://www.tourgull.com/static/images/Ratings%20badge.webp",
  paymentBadge: "https://www.tourgull.com/static/images/payment-img.webp",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d742397.5368759931!2d87.0896651!3d24.9781784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sbd!4v1694695650000",
  searchCategories: [
    "Tours",
    "Activities",
    "Cars",
    "Flight + Hotel",
    "Flights",
    "Transportation",
    "Visa",
    "Food",
  ],
  universeStats: [
    { label: "Hotels & Resort", labelBn: "হোটেল ও রিসোর্ট", value: "1,000+" },
    { label: "Airlines & Flight", labelBn: "এয়ারলাইন্স ও ফ্লাইট", value: "500+" },
    { label: "Tours", labelBn: "ট্যুর প্যাকেজ", value: "80,000+" },
    { label: "Travel Gear", labelBn: "ট্রাভেল গিয়ার", value: "500+" },
    { label: "Activities & Attractions", labelBn: "অ্যাক্টিভিটি ও আকর্ষণ", value: "4,000+" },
    { label: "Transportation", labelBn: "পরিবহন ব্যবস্থা", value: "2,000+" },
    { label: "Food & Dining Plans", labelBn: "খাবার ও ডাইনিং প্ল্যান", value: "2,000+" },
    { label: "Tour Guides", labelBn: "ট্যুর গাইড", value: "5,000+" },
  ],
  packages: [
    {
      slug: "james-bond-island-phuket",
      title: "James Bond Island Hopping Tour: Phuket, Thailand",
      titleBn: "জেমস বন্ড আইল্যান্ড হপিং ট্যুর: ফুকেট, থাইল্যান্ড",
      category: "Tours",
      location: "Phuket, Thailand",
      locationBn: "ফুকেট, থাইল্যান্ড",
      duration: "3 Days & 4 Nights",
      badge: "Special Offer",
      rating: "4.5",
      booked: "50k+ Booked",
      price: "US$75.00",
      originalPrice: "US$80.00",
      tags: ["Island Hopping", "Special Offer", "2025"],
      image: "https://i.ibb.co.com/99b3TbfC/tour-cart2.jpg",
      gallery: [
        "https://i.ibb.co.com/99b3TbfC/tour-cart2.jpg",
        "https://i.ibb.co.com/3YkBFMrn/tour-cart1.jpg",
        "https://i.ibb.co.com/LdXkRqfK/tourcart3.webp",
      ],
      summary:
        "3 days & 4 nights island-hopping journey across Phuket's iconic limestone karsts and emerald bays with guided transfers.",
      summaryBn:
        "ফুকেটের চুনাপাথরের দ্বীপ ও পান্না-সবুজ উপসাগরে ৩ দিন ৪ রাতের গাইডেড আইল্যান্ড হপিং ট্যুর।",
    },
    {
      slug: "nha-trang-island-floating-party",
      title: "Nha Trang Island Hopping Tour: Floating Party",
      titleBn: "নহা ট্রাং আইল্যান্ড হপিং ট্যুর: ফ্লোটিং পার্টি",
      category: "Tours",
      location: "Bangkok · Phuket · Phi Phi Islands",
      locationBn: "ব্যাংকক · ফুকেট · ফি ফি আইল্যান্ডস",
      duration: "3 Days & 4 Nights",
      badge: "Popular",
      rating: "4.5 (580)",
      booked: "50k+ Booked",
      price: "US$75.00",
      originalPrice: "US$80.00",
      tags: ["Rail Tour", "Wildlife", "Honeymoon", "Study Tour"],
      image: "https://i.ibb.co.com/3YkBFMrn/tour-cart1.jpg",
      gallery: [
        "https://i.ibb.co.com/3YkBFMrn/tour-cart1.jpg",
        "https://i.ibb.co.com/LdXkRqfK/tourcart3.webp",
      ],
      summary:
        "Bangkok + Phuket + Phi Phi Islands itinerary combining rail segments, wildlife reserves, honeymoon stays, and coastal excursions.",
      summaryBn:
        "ব্যাংকক, ফুকেট ও ফি ফি দ্বীপপুঞ্জের সমন্বয়ে ৩ দিন ৪ রাতের আনন্দময় ভ্রমণ প্যাকেজ।",
    },
    {
      slug: "mountain-escape-offer",
      title: "Mountain Escape Deal",
      titleBn: "মাউন্টেন এস্কেপ অফার",
      category: "Offers",
      location: "Highland Alpine Trails",
      locationBn: "পার্বত্য ভ্রমণ",
      duration: "Flexible Dates",
      badge: "-15%",
      rating: "4.5",
      booked: "50k+ Booked",
      price: "US$75.00",
      originalPrice: "US$88.00",
      tags: ["Mountain", "-15% Off"],
      image: "https://www.tourgull.com/static/images/offer%20(1).webp",
      gallery: [
        "https://www.tourgull.com/static/images/offer%20(1).webp",
        "https://www.tourgull.com/static/images/offer%20(2).webp",
        "https://www.tourgull.com/static/images/offer%20(3).webp",
      ],
      summary:
        "Seasonal mountain getaway package with 15% savings on stays and guided excursions.",
      summaryBn: "১৫% বিশেষ ছাড়ে পার্বত্য অবকাশ ও গাইডেড ভ্রমণ প্যাকেজ।",
    },
    {
      slug: "chicago-usa-city",
      title: "Chicago, USA City Break",
      titleBn: "শিকাগো, যুক্তরাষ্ট্র সিটি ব্রেক",
      category: "Offers",
      location: "Chicago, Illinois, USA",
      locationBn: "শিকাগো, যুক্তরাষ্ট্র",
      duration: "City Pass",
      badge: "-15%",
      rating: "4.5",
      booked: "50k+ Booked",
      price: "US$99.00",
      originalPrice: "US$116.00",
      tags: ["City Tour", "-15% Off"],
      image: "https://www.tourgull.com/static/images/offer%20(3).webp",
      gallery: ["https://www.tourgull.com/static/images/offer%20(3).webp"],
      summary:
        "Curated urban architecture, lakefront museum passes, and downtown hotel savings in Chicago.",
      summaryBn: "শিকাগো শহরের স্থাপত্য, জাদুঘর ও হোটেল বুকিংয়ে ১৫% ছাড়।",
    },
    {
      slug: "russia-archives-india-outbounds",
      title: "Russia Archives — India Outbounds",
      titleBn: "রাশিয়া আর্কাইভস — ইন্ডিয়া আউটবাউন্ডস",
      category: "Activities",
      location: "Greater London, United Kingdom",
      locationBn: "গ্রেটার লন্ডন, যুক্তরাজ্য",
      duration: "Event Pass",
      badge: "VIP Access",
      rating: "4.5",
      booked: "900 Seats",
      price: "US$75.00",
      originalPrice: "US$80.00",
      seats: "26 Available / 900 Total",
      tags: ["VIP Access", "Pick-up: India City Center"],
      image: "https://www.tourgull.com/static/images/activities%20(1).webp",
      gallery: ["https://www.tourgull.com/static/images/activities%20(1).webp"],
      summary:
        "VIP access event pass in Greater London with organized city-center transfer coordination.",
      summaryBn: "গ্রেটার লন্ডনে ভিআইপি অ্যাক্সেস ইভেন্ট পাস ও সিটি-সেন্টার ট্রান্সফার।",
    },
    {
      slug: "infrastructure-construction-london",
      title: "Infrastructure Construction London",
      titleBn: "ইনফ্রাস্ট্রাকচার কনস্ট্রাকশন লন্ডন",
      category: "Activities",
      location: "London, United Kingdom",
      locationBn: "লন্ডন, যুক্তরাজ্য",
      duration: "3 Days International Expo",
      badge: "VIP Access",
      rating: "4.5",
      booked: "222 Seats",
      price: "US$122.00",
      originalPrice: "US$140.00",
      seats: "11 Available / 222 Total",
      tags: ["International Expo", "VIP Access"],
      image: "https://www.tourgull.com/static/images/activities%20(3).webp",
      gallery: ["https://www.tourgull.com/static/images/activities%20(3).webp"],
      summary:
        "3-day international infrastructure & construction expo pass in London with VIP delegation access.",
      summaryBn: "লন্ডনে ৩ দিনব্যাপী আন্তর্জাতিক অবকাঠামো এক্সপোতে ভিআইপি প্রবেশাধিকার।",
    },
    {
      slug: "domestic-workers-ilc",
      title: "Domestic Workers ILC 2025–2026",
      titleBn: "ডোমেস্টিক ওয়ার্কার্স আইএলসি ২০২৫–২০২৬",
      category: "Activities",
      location: "International Labour Conference",
      locationBn: "আন্তর্জাতিক শ্রম সম্মেলন",
      duration: "Conference Pass",
      badge: "VIP Access",
      rating: "4.5",
      booked: "900 Seats",
      price: "US$75.00",
      originalPrice: "US$80.00",
      seats: "26 Available / 900 Total",
      tags: ["Conference", "VIP Access"],
      image: "https://www.tourgull.com/static/images/activities%20(2).webp",
      gallery: ["https://www.tourgull.com/static/images/activities%20(2).webp"],
      summary:
        "Delegate registration and travel logistics for the International Labour Conference.",
      summaryBn: "আন্তর্জাতিক শ্রম সম্মেলনের ডেলিগেট রেজিস্ট্রেশন ও ভ্রমণ সহায়তা।",
    },
    {
      slug: "explore-us-trip-plan",
      title: "Explore US — Ready Trip Plan",
      titleBn: "এক্সপ্লোর ইউএস — রেডি ট্রিপ প্ল্যান",
      category: "Trip Plans",
      location: "United States",
      locationBn: "যুক্তরাষ্ট্র",
      duration: "50+ Ready Trips",
      badge: "Best Seller",
      rating: "4.8",
      booked: "Popular",
      price: "Custom Plan",
      tags: ["Customizable", "Best Seller"],
      image: "https://www.tourgull.com/static/images/pl%20(1).webp",
      gallery: [
        "https://www.tourgull.com/static/images/pl%20(1).webp",
        "https://www.tourgull.com/static/images/pl%20(2).webp",
        "https://www.tourgull.com/static/images/pl%20(3).webp",
        "https://www.tourgull.com/static/images/pl%20(4).webp",
      ],
      summary:
        "Browse 50+ ready-to-customize US itineraries combining flights, cars, hotels, and city passes.",
      summaryBn: "ফ্লাইট, গাড়ি ও হোটেল সমন্বিত ৫০টিরও বেশি কাস্টমাইজেবল ট্রিপ প্ল্যান।",
    },
  ] as TravelPackage[],
  hotDestinations: [
    {
      name: "Nepal",
      meta: "FLIGHT · CARS · HOTEL",
      count: "Himalayan Escape",
      image: "https://www.tourgull.com/static/images/hot-dest%20(1).webp",
    },
    {
      name: "Central Asia",
      meta: "5 COUNTRIES",
      count: "50+ Major Destinations",
      image: "https://www.tourgull.com/static/images/hot-dest%20(2).webp",
    },
    {
      name: "South Asia",
      meta: "8 COUNTRIES",
      count: "50+ Major Destinations",
      image: "https://www.tourgull.com/static/images/hot-dest%20(3).webp",
    },
    {
      name: "South East Asia",
      meta: "11 COUNTRIES",
      count: "50+ Major Destinations",
      image: "https://www.tourgull.com/static/images/hot-dest%20(5).webp",
    },
    {
      name: "East Asia",
      meta: "11 COUNTRIES",
      count: "50+ Major Destinations",
      image: "https://www.tourgull.com/static/images/hot-dest%20(6).webp",
    },
    {
      name: "MENA",
      meta: "15 COUNTRIES",
      count: "50+ Major Destinations",
      image: "https://www.tourgull.com/static/images/hot-dest%20(7).webp",
    },
  ],
  partners: [
    "https://www.tourgull.com/static/images/blogs/Company%20logo%20(1).png",
    "https://www.tourgull.com/static/images/blogs/Company%20logo%20(2).png",
    "https://www.tourgull.com/static/images/blogs/Company%20logo%20(3).png",
    "https://www.tourgull.com/static/images/blogs/Company%20logo%20(4).png",
    "https://www.tourgull.com/static/images/blogs/Company%20logo%20(5).png",
  ],
  testimonials: [
    {
      platform: "Google",
      author: "Sienna Hewitt",
      handle: "@siennahewitt",
      quote:
        "We’ve been using Tourgull to kick start every new trip and can’t imagine planning without it.",
      note: "TODO (client to replace placeholder review)",
    },
    {
      platform: "Trip Advisor",
      author: "Sienna Hewitt",
      handle: "@siennahewitt",
      quote:
        "Seamless itinerary planning across hotels, flights, and guided island tours in one place.",
      note: "TODO (client to replace placeholder review)",
    },
  ],
  blogs: [
    {
      category: "Travel & Design",
      title: "Curating Seamless Multi-City Itineraries",
      date: "20 Jan 2025",
      author: "Olivia Rhye",
      excerpt:
        "How modern travelers combine rail passes, coastal stays, and local guides without spreadsheet chaos.",
      image: "https://www.tourgull.com/static/images/blogs/blog%20(1).png",
    },
    {
      category: "Platform Engineering",
      title: "Building Unified Travel Discovery",
      date: "20 Jan 2025",
      author: "Olivia Rhye",
      excerpt:
        "Behind the scenes of connecting 1,000+ resorts, 500+ airlines, and 80,000+ tour experiences.",
      image: "https://www.tourgull.com/static/images/blogs/blog%20(2).jpg",
    },
  ],
};
