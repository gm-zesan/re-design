export type MenuCategory =
  | "Appetizers & Shareables"
  | "Soups & Salads"
  | "Rice & Noodles"
  | "Curries & Stir-Fry"
  | "Vegetable & Fish"
  | "Set Meals & Bowls"
  | "Desserts"
  | "Drinks";

export interface DishItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: string;
  description: string;
  popular?: boolean;
  spicy?: boolean;
  shareable?: boolean;
  image: string;
}

const FALLBACKS: Record<MenuCategory, string> = {
  "Appetizers & Shareables":
    "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=1000&q=85",
  "Soups & Salads":
    "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=1000&q=85",
  "Rice & Noodles":
    "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=1000&q=85",
  "Curries & Stir-Fry":
    "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=1000&q=85",
  "Vegetable & Fish":
    "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1000&q=85",
  "Set Meals & Bowls":
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1000&q=85",
  Desserts:
    "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1000&q=85",
  Drinks:
    "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1000&q=85",
};

export function getDishFallback(category: MenuCategory): string {
  return FALLBACKS[category];
}

const FB_PHOTOS = {
  drunkenNoodles:
    "https://scontent.fdac24-5.fna.fbcdn.net/v/t51.82787-15/935913765_18078339278784095_7938700513438203555_n.jpg?stp=dst-jpg_tt6&cstp=mx2176x2704&ctp=s2176x2704&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=4GVLMZ4tir8Q7kNvwESXlyq&_nc_oc=Ado0ih9LgGHPzvnaTOVcYioXtxEyzKcg3J1QVSkwnjlaE0wnP3K7D1XKGXC3b7hG5Mk&_nc_zt=23&_nc_ht=scontent.fdac24-5.fna&_nc_gid=LyekfThjdkWXyiHIdiBKhg&_nc_ss=7b3a8&oh=00_AQWaKVGJ6ym21jP7VuXfv9d_wMmLcHM1nKmjhj0aHrl0dw&oe=6B25404A",
  calamari:
    "https://scontent.fdac198-2.fna.fbcdn.net/v/t51.82787-15/867154389_18073311896784095_5400322065783291197_n.jpg?stp=dst-jpg_tt6&cstp=mx1088x1440&ctp=s1088x1440&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=kgNgVKxnKjMQ7kNvwHlfScS&_nc_oc=Adrhh0nlf-6JSFmMW1U09XeM8A5XwEpBWancQquE-4-sktxhPN4R6LLtlQkZbH3BFtA&_nc_zt=23&_nc_ht=scontent.fdac198-2.fna&_nc_gid=r_R6pxvJutA2sUa1LvuRPQ&_nc_ss=7b3a8&oh=00_AQUxDUUHCzj1rPFab04FLWsFnfsm_cAQmIFEASxnylK2hw&oe=6B255D3D",
  milo:
    "https://scontent.fdac24-5.fna.fbcdn.net/v/t51.82787-15/862543449_18072517430784095_1677402675380784934_n.jpg?stp=dst-jpg_tt6&cstp=mx3280x4096&ctp=s3280x4096&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=eDzCX6IBt6EQ7kNvwHxi9kV&_nc_oc=AdqmNugL9AQV8maaBSHu61Iwfx51IB91tKRqTCfU_chDxb4fh23JliNNFJnyMg1Uk8Y&_nc_zt=23&_nc_ht=scontent.fdac24-5.fna&_nc_gid=SXuiOiub_756Rje8j1hyzA&_nc_ss=7b3a8&oh=00_AQWNG3A5McVKgtRU2RCP2OizWgVJMoM5mRU4fxtI0CEWzg&oe=6B25613C",
  platter:
    "https://scontent.fdac24-5.fna.fbcdn.net/v/t39.30808-6/861206706_1111771031603865_2723739417699693493_n.jpg?stp=dst-jpg_tt6&cstp=mx1153x1440&ctp=s1153x1440&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=ttoX7brTlqsQ7kNvwEd0--S&_nc_oc=AdrJ2yvrGD0hP1OIoXmIopfGut0qHQnmJLHLp7S1ZA3Z1i6kUlMmkl_mKrjh-zxlRUI&_nc_zt=23&_nc_ht=scontent.fdac24-5.fna&_nc_gid=C6re9DBpqtLTxrhjp7dpBA&_nc_ss=7b3a8&oh=00_AQWY2jSIGtBtENjm4G-u7BSzYWeDXx-Kl7a0_WYwhZ3TOQ&oe=6B254588",
  mangoSticky:
    "https://scontent.fdac24-5.fna.fbcdn.net/v/t51.82787-15/858335887_18071831033784095_5666402178213700579_n.jpg?stp=dst-jpg_tt6&cstp=mx3280x4096&ctp=s3280x4096&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=4YRiL3I3eZUQ7kNvwFwl9dG&_nc_oc=AdoEIQH1g_GAQlKy7CNOC3JDI_BpAxNGcygmEUc8vC1V2kG0VpUJsWP6l_HYL7Fsq0w&_nc_zt=23&_nc_ht=scontent.fdac24-5.fna&_nc_gid=O6QbLqwLhHrVS8BSD2GpOQ&_nc_ss=7b3a8&oh=00_AQVRRVsiLG9js6NmmCoJ-S7JGlXY7_zR-zkB30Jylb008A&oe=6B252D72",
  dumplingDuo:
    "https://scontent.fdac24-5.fna.fbcdn.net/v/t51.82787-15/933911491_18077930036784095_3096124521425142349_n.jpg?stp=dst-jpg_tt6&cstp=mx2160x2700&ctp=s2160x2700&_nc_cat=105&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=nhHxzeoDqCYQ7kNvwEr4K-F&_nc_oc=AdrpJDcekCWHz4gxbH-cYwy-ntPXLH_Jry0Z7wjF9nVXBuEickE4RrINGCKG5QlL95I&_nc_zt=23&_nc_ht=scontent.fdac24-5.fna&_nc_gid=xAqvXZLbo5HYS9fmefeqgw&_nc_ss=7b3a8&oh=00_AQU8WBKEJkeI9tO9sOVlyu-MnhXDTSLZZpFuzANNyfEmWw&oe=6B253BA8",
  valueMeal:
    "https://scontent.fdac24-2.fna.fbcdn.net/v/t51.82787-15/846302092_18070272632784095_1959109575143838327_n.jpg?stp=dst-jpg_tt6&cstp=mx1403x1753&ctp=s1403x1753&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_ohc=374V_9r5wYwQ7kNvwFhr_WQ&_nc_oc=AdrSnQYEloX9IH9Ws5Gm8kVFYndqTowKGzTZppvRyVq_c17bcb0_FkomI0WfH-uR6bw&_nc_zt=23&_nc_ht=scontent.fdac24-2.fna&_nc_gid=EtUDpqle_G-bitVQIKdA5w&_nc_ss=7b3a8&oh=00_AQUpXsz6FEKDGLDG4pjac3-HOBgDBez2MTw6yp44xRplsw&oe=6B253030",
};

const PHOTOS = {
  dumplings: FB_PHOTOS.dumplingDuo,
  fried: FB_PHOTOS.calamari,
  soup:
    "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=1000&q=85",
  salad:
    "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1000&q=85",
  noodles: FB_PHOTOS.drunkenNoodles,
  rice:
    "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=1000&q=85",
  curry:
    "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=1000&q=85",
  fish:
    "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1000&q=85",
  bowl: FB_PHOTOS.valueMeal,
  dessert: FB_PHOTOS.mangoSticky,
  drink: FB_PHOTOS.milo,
};

export const menuItems: DishItem[] = [
  // 1. Appetizers & Shareables
  {
    id: "crab-rangoon",
    name: "Crab Rangoon (6 pcs)",
    category: "Appetizers & Shareables",
    price: "490 BDT",
    description:
      "6 pieces of deep-fried wontons filled with a rich mixture of cream cheese and crab meat.",
    popular: true,
    image: PHOTOS.fried,
  },
  {
    id: "thai-siu-mai",
    name: "Thai Siu Mai Dumpling (6 pcs)",
    category: "Appetizers & Shareables",
    price: "400 BDT",
    description:
      "Steamed shrimp & chicken dumplings topped with crispy garlic and spicy Thai sauce.",
    popular: true,
    image: PHOTOS.dumplings,
  },
  {
    id: "thai-prawn-dumpling",
    name: "Thai Prawn Dumpling (6 pcs)",
    category: "Appetizers & Shareables",
    price: "410 BDT",
    description:
      "Steamed dumplings filled with minced prawns, drizzled with garlic oil and coriander-chili-lime dipping sauce.",
    popular: true,
    image: PHOTOS.dumplings,
  },
  {
    id: "fried-calamari",
    name: "Fried Calamari",
    category: "Appetizers & Shareables",
    price: "430 BDT",
    description:
      "Crumb-coated calamari rings, deep fried until crisp and served with sweet chili dipping sauce.",
    popular: true,
    image: PHOTOS.fried,
  },
  {
    id: "bangkok-fried-chicken",
    name: "Bangkok Fried Chicken (5 pcs)",
    category: "Appetizers & Shareables",
    price: "390 BDT",
    description: "Crispy golden fried chicken finished with fragrant Thai aromatics.",
    popular: true,
    image: PHOTOS.fried,
  },
  {
    id: "spring-roll",
    name: "Spring Roll (5 pcs)",
    category: "Appetizers & Shareables",
    price: "265 BDT",
    description: "Deep-fried wheat paper rolls filled with crisp julienned vegetables.",
    image: PHOTOS.fried,
  },
  {
    id: "shrimp-fish-cake",
    name: "Shrimp / Fish Cake (5 pcs)",
    category: "Appetizers & Shareables",
    price: "390 BDT",
    description:
      "Minced shrimp and fish patties bursting with sweet, salty, sour, and spicy Thai herbs.",
    image: PHOTOS.fried,
  },
  {
    id: "prawn-butterfly",
    name: "Prawn Butterfly (6 pcs)",
    category: "Appetizers & Shareables",
    price: "400 BDT",
    description: "Crumb-coated butterfly prawns served with sweet chili dipping sauce.",
    image: PHOTOS.fried,
  },
  {
    id: "lemongrass-shrimp",
    name: "Lemongrass Shrimp",
    category: "Appetizers & Shareables",
    price: "375 BDT",
    description: "Prawn dumplings glazed in fragrant lemongrass sauce.",
    image: PHOTOS.dumplings,
  },
  {
    id: "namjim-jaew-dumplings",
    name: "Namjim Jaew Prawn Dumplings",
    category: "Appetizers & Shareables",
    price: "355 BDT",
    description: "Prawn dumplings flavored with smoky, spicy Thai nam jim jaew sauce.",
    spicy: true,
    image: PHOTOS.dumplings,
  },
  {
    id: "appetizer-platter",
    name: "Appetizer Platter",
    category: "Appetizers & Shareables",
    price: "1,045 BDT",
    description:
      "Shareable platter with crab fry, fried calamari, crab rangoon, Thai chicken salad, prawn butterfly, and spring rolls.",
    shareable: true,
    image: FB_PHOTOS.platter,
  },

  // 2. Soups & Salads
  {
    id: "tom-yum-soup",
    name: "Tom Yum Soup (Chicken / Seafood)",
    category: "Soups & Salads",
    price: "390 / 450 BDT",
    description: "Classic hot and sour Thai broth infused with lemongrass, galangal, and kaffir lime.",
    popular: true,
    spicy: true,
    image: PHOTOS.soup,
  },
  {
    id: "tom-kha",
    name: "Tom Kha Coconut Spicy Soup (Chicken / Seafood)",
    category: "Soups & Salads",
    price: "390 / 450 BDT",
    description: "Velvety coconut milk soup balanced with Thai chilies, galangal, and lime.",
    spicy: true,
    image: PHOTOS.soup,
  },
  {
    id: "clear-soup",
    name: "Clear Soup (Chicken / Seafood)",
    category: "Soups & Salads",
    price: "350 / 410 BDT",
    description: "Light aromatic clear Thai broth with glass noodles and fresh greens.",
    image: PHOTOS.soup,
  },
  {
    id: "som-tam",
    name: "Som Tam (Green Papaya Salad)",
    category: "Soups & Salads",
    price: "370 BDT",
    description: "Hand-pounded shredded green papaya with bird's eye chili, lime, and roasted peanuts.",
    popular: true,
    spicy: true,
    image: PHOTOS.salad,
  },
  {
    id: "laab-gai",
    name: "Laab Gai (Chicken Salad)",
    category: "Soups & Salads",
    price: "390 BDT",
    description: "Warm minced chicken salad tossed with toasted rice powder, mint, and lime.",
    spicy: true,
    image: PHOTOS.salad,
  },
  {
    id: "yum-nua",
    name: "Yum Nua (Beef Salad)",
    category: "Soups & Salads",
    price: "480 BDT",
    description: "Grilled sliced beef dressed in tangy Thai chili-lime dressing and fresh herbs.",
    popular: true,
    spicy: true,
    image: PHOTOS.salad,
  },
  {
    id: "yum-talay",
    name: "Yum Talay (Seafood Salad)",
    category: "Soups & Salads",
    price: "490 BDT",
    description: "Mixed prawns and calamari tossed with crisp aromatics and spicy lime dressing.",
    popular: true,
    spicy: true,
    image: PHOTOS.salad,
  },

  // 3. Rice & Noodles
  {
    id: "pad-thai",
    name: "Pad Thai (Chicken / Seafood)",
    category: "Rice & Noodles",
    price: "420 / 460 BDT",
    description: "Wok-tossed flat rice noodles in tamarind sauce with egg, bean sprouts, and crushed peanuts.",
    popular: true,
    image: PHOTOS.noodles,
  },
  {
    id: "drunken-noodles",
    name: "Drunken Noodles (Chicken / Beef / Seafood)",
    category: "Rice & Noodles",
    price: "400 / 450 / 460 BDT",
    description: "Fiery wok-seared broad rice noodles with holy basil, chilies, and garlic.",
    popular: true,
    spicy: true,
    image: PHOTOS.noodles,
  },
  {
    id: "khao-soi",
    name: "Khao Soi (Chicken / Seafood)",
    category: "Rice & Noodles",
    price: "450 / 500 BDT",
    description: "Northern Thai coconut curry noodle bowl topped with crispy golden noodles.",
    image: PHOTOS.noodles,
  },
  {
    id: "tom-yum-noodles",
    name: "Tom Yum / Red Curry Noodles (Chicken / Seafood)",
    category: "Rice & Noodles",
    price: "430 / 500 BDT",
    description: "Rich spicy Tom Yum or Red Curry broth served over tender rice noodles.",
    spicy: true,
    image: PHOTOS.noodles,
  },
  {
    id: "basil-fried-rice",
    name: "Basil Fried Rice (Chicken / Beef / Seafood)",
    category: "Rice & Noodles",
    price: "390 / 430 / 460 BDT",
    description: "Jasmine rice stir-fried on high flame with Thai holy basil and chilies (Shareable: 550–620 BDT).",
    popular: true,
    spicy: true,
    image: PHOTOS.rice,
  },
  {
    id: "tom-yum-fried-rice",
    name: "Tom Yum Fried Rice (Chicken / Beef / Seafood)",
    category: "Rice & Noodles",
    price: "390 / 430 / 460 BDT",
    description: "Fragrant jasmine rice infused with Tom Yum paste, lemongrass, and lime leaf (Shareable: 550–620 BDT).",
    spicy: true,
    image: PHOTOS.rice,
  },
  {
    id: "curry-fried-rice",
    name: "Yellow / Red / Green Curry Fried Rice",
    category: "Rice & Noodles",
    price: "425 / 445 BDT",
    description: "Wok-fried rice simmered with signature Thai curry pastes (Chicken / Beef / Seafood).",
    spicy: true,
    image: PHOTOS.rice,
  },

  // 4. Curries & Stir-Fry
  {
    id: "green-curry",
    name: "Green Curry (Chicken / Seafood)",
    category: "Curries & Stir-Fry",
    price: "485 / 550 BDT",
    description: "Aromatic green chili & sweet basil coconut curry (shareable for two).",
    shareable: true,
    spicy: true,
    image: PHOTOS.curry,
  },
  {
    id: "red-curry",
    name: "Red Curry (Chicken / Beef / Seafood)",
    category: "Curries & Stir-Fry",
    price: "485 / 550 BDT",
    description: "Rich roasted red chili coconut curry with bamboo shoots and Thai basil.",
    popular: true,
    shareable: true,
    spicy: true,
    image: PHOTOS.curry,
  },
  {
    id: "panang-curry",
    name: "Panang Curry (Chicken / Beef / Seafood)",
    category: "Curries & Stir-Fry",
    price: "485 / 550 BDT",
    description: "Thick, nutty red Panang curry finished with shredded kaffir lime leaves.",
    shareable: true,
    spicy: true,
    image: PHOTOS.curry,
  },
  {
    id: "basil-chicken-beef",
    name: "Basil Chicken / Beef",
    category: "Curries & Stir-Fry",
    price: "410 / 490 BDT",
    description: "Pad Kra Pao stir-fry with minced or sliced meat, garlic, chili, and holy basil.",
    spicy: true,
    image: PHOTOS.curry,
  },
  {
    id: "chilli-paste-stirfry",
    name: "Stir-fried Chicken / Seafood with Chilli Paste",
    category: "Curries & Stir-Fry",
    price: "450 / 520 BDT",
    description: "Wok-tossed chicken or mixed seafood glazed in roasted Thai chilli paste.",
    shareable: true,
    spicy: true,
    image: PHOTOS.curry,
  },
  {
    id: "mango-chicken",
    name: "Mango Chicken",
    category: "Curries & Stir-Fry",
    price: "545 BDT",
    description: "Crispy chicken tossed in a bright sweet-and-tangy Thai mango glaze.",
    image: PHOTOS.curry,
  },

  // 5. Vegetable & Fish
  {
    id: "steamed-fish",
    name: "Lime and Garlic Steamed Fish (Whole Sea Bass)",
    category: "Vegetable & Fish",
    price: "910 BDT",
    description: "Whole steamed sea bass bathed in fresh lime juice, garlic, and bird's eye chilies.",
    popular: true,
    shareable: true,
    spicy: true,
    image: PHOTOS.fish,
  },
  {
    id: "fried-fish",
    name: "Fried Fish (Turmeric Garlic / Chili Garlic)",
    category: "Vegetable & Fish",
    price: "990 BDT",
    description: "Crispy whole marinated sea bass topped with golden turmeric garlic or chili garlic.",
    popular: true,
    shareable: true,
    image: PHOTOS.fish,
  },
  {
    id: "morning-glory",
    name: "Stir-fried Morning Glory (Kolmi Shaak)",
    category: "Vegetable & Fish",
    price: "320 BDT",
    description: "High-heat wok-tossed kolmi shaak with fish sauce, minced garlic, and red chilies.",
    shareable: true,
    image: PHOTOS.salad,
  },
  {
    id: "basil-eggplant",
    name: "Basil Eggplant",
    category: "Vegetable & Fish",
    price: "350 BDT",
    description: "Tender glazed eggplant stir-fried with sweet Thai basil and savory soy.",
    shareable: true,
    image: PHOTOS.curry,
  },

  // 6. Set Meals & Bowls
  {
    id: "bangkok-basil-bowl",
    name: "Bangkok Basil Bowl",
    category: "Set Meals & Bowls",
    price: "345 BDT",
    description:
      "Wok-tossed basil chicken, yellow fried rice, crispy Thai-style fried chicken, and prik nam pla.",
    image: PHOTOS.bowl,
  },
  {
    id: "garlic-pepper-bowl",
    name: "Garlic Black Pepper Bowl",
    category: "Set Meals & Bowls",
    price: "385 BDT",
    description:
      "Black pepper garlic chicken, yellow curry fried rice, smoky nam jim jaew dumplings, and prik nam pla.",
    image: PHOTOS.bowl,
  },
  {
    id: "andaman-heat-bowl",
    name: "Andaman Heat Bowl",
    category: "Set Meals & Bowls",
    price: "495 BDT",
    description:
      "Red curry seafood, yellow fried rice, crispy Bangkok fried chicken, and spicy prik nam pla.",
    spicy: true,
    image: PHOTOS.bowl,
  },
  {
    id: "curry-set-meal",
    name: "Set Meal: Green or Red Curry (Chicken / Seafood)",
    category: "Set Meals & Bowls",
    price: "400 / 450 BDT",
    description: "Served individually with steamed jasmine rice and a crisp vegetable spring roll.",
    image: PHOTOS.bowl,
  },
  {
    id: "chilli-paste-set-meal",
    name: "Set Meal: Stir Fried Chicken / Seafood with Chilli Paste",
    category: "Set Meals & Bowls",
    price: "390 / 440 BDT",
    description: "Served individually with steamed jasmine rice and a crisp vegetable spring roll.",
    image: PHOTOS.bowl,
  },
  {
    id: "basil-set-meal",
    name: "Set Meal: Basil Chicken / Beef",
    category: "Set Meals & Bowls",
    price: "390 / 440 BDT",
    description: "Served individually with fried egg, steamed jasmine rice, and a spring roll.",
    image: PHOTOS.bowl,
  },
  {
    id: "jasmine-rice-addon",
    name: "Add-on: Steamed Jasmine Rice",
    category: "Set Meals & Bowls",
    price: "60 BDT",
    description: "Fragrant steamed Thai jasmine rice portion.",
    image: PHOTOS.rice,
  },
  {
    id: "fried-egg-addon",
    name: "Add-on: Fried Egg",
    category: "Set Meals & Bowls",
    price: "30 BDT",
    description: "Crispy-edged Thai-style fried egg.",
    image: PHOTOS.bowl,
  },
  {
    id: "puja-feast-platter",
    name: "The Puja Feast Platter",
    category: "Set Meals & Bowls",
    price: "1,599 BDT",
    description: "Generous group sharing feast curated for family and friends.",
    shareable: true,
    image: PHOTOS.bowl,
  },

  // 7. Desserts
  {
    id: "mango-sticky-icecream",
    name: "Mango Sticky Rice with Coconut Ice-cream",
    category: "Desserts",
    price: "410 BDT",
    description: "Warm sweet coconut sticky rice paired with ripe mango and house coconut ice cream.",
    popular: true,
    image: PHOTOS.dessert,
  },
  {
    id: "mango-sticky-rice",
    name: "Mango Sticky Rice",
    category: "Desserts",
    price: "350 BDT",
    description: "Traditional Thai glutinous rice drizzled in salted coconut cream with fresh mango.",
    image: PHOTOS.dessert,
  },
  {
    id: "sticky-rice-coconut-icecream",
    name: "Sticky Rice with Coconut Ice-cream",
    category: "Desserts",
    price: "350 BDT",
    description: "Warm sweet coconut sticky rice served with house coconut ice cream.",
    image: PHOTOS.dessert,
  },
  {
    id: "coconut-icecream",
    name: "Coconut Ice-cream",
    category: "Desserts",
    price: "200 BDT",
    description: "Creamy house-style Thai coconut ice cream.",
    image: PHOTOS.dessert,
  },

  // 8. Drinks
  {
    id: "thai-lemon-tea",
    name: "Thai Lemon Iced Tea",
    category: "Drinks",
    price: "230 BDT",
    description: "Brewed Thai tea brightened with fresh Dhaka lemon over crushed ice.",
    popular: true,
    image: PHOTOS.drink,
  },
  {
    id: "thai-milk-tea",
    name: "Thai Milk Tea",
    category: "Drinks",
    price: "300 BDT",
    description: "Rich spiced black Thai tea layered with condensed and evaporated milk.",
    popular: true,
    image: PHOTOS.drink,
  },
  {
    id: "coconut-slushy",
    name: "Coconut Slushy",
    category: "Drinks",
    price: "300 BDT",
    description: "Chilled blended young coconut slushy.",
    popular: true,
    image: PHOTOS.drink,
  },
  {
    id: "mojitos",
    name: "Pink Guava / Peach / Passion Fruit / Lemon Mint Mojito",
    category: "Drinks",
    price: "190 – 270 BDT",
    description: "Refreshing crushed-mint Thai fruit coolers (Lemon Mint 190, Pink Guava 200, Passion Fruit 230, Peach 270 BDT).",
    image: PHOTOS.drink,
  },
  {
    id: "guava-mint",
    name: "Guava Mint",
    category: "Drinks",
    price: "230 BDT",
    description: "Chilled pink guava blended with fresh garden mint.",
    image: PHOTOS.drink,
  },
  {
    id: "pina-colada",
    name: "Piña Colada Mocktail",
    category: "Drinks",
    price: "300 BDT",
    description: "Tropical pineapple and coconut cream cooler.",
    image: PHOTOS.drink,
  },
  {
    id: "mango-sticky-slushy",
    name: "Mango Sticky Rice Slushy",
    category: "Drinks",
    price: "350 BDT",
    description: "Signature blended mango and coconut cream slushy.",
    image: PHOTOS.drink,
  },
  {
    id: "goa-lemon",
    name: "Goa Lemon",
    category: "Drinks",
    price: "335 BDT",
    description: "Zesty house citrus cooler.",
    image: PHOTOS.drink,
  },
  {
    id: "iced-milo",
    name: "Iced Milo",
    category: "Drinks",
    price: "315 BDT",
    description: "Chilled chocolate malt favorite.",
    image: PHOTOS.drink,
  },
  {
    id: "salted-mint-lemonade",
    name: "Salted Mint Lemonade",
    category: "Drinks",
    price: "210 BDT",
    description: "Savory-tart fresh lime and mint cooler.",
    image: PHOTOS.drink,
  },
  {
    id: "seasonal-fresh-juice",
    name: "Seasonal Fresh Juice",
    category: "Drinks",
    price: "195 BDT",
    description: "Freshly pressed seasonal fruit juice.",
    image: PHOTOS.drink,
  },
  {
    id: "soft-drinks-water",
    name: "Coke / Sprite / Fanta & Bottled Water",
    category: "Drinks",
    price: "50 BDT / MRP",
    description: "Chilled soft drinks (50 BDT; Canned 40 BDT) and mineral water (MRP).",
    image: PHOTOS.drink,
  },
];
