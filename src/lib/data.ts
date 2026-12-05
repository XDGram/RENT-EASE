import type {
  Application,
  Landlord,
  MaintenanceRequest,
  Payment,
  Property,
  TenantRecord,
  Thread,
} from "./types";

export const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const face = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&crop=faces&w=200&h=200&q=80`;

/** Exterior photos — all residential buildings photographed in Nigeria. */
const EXT = {
  lagosBlock: "photo-1531300365552-da5abe58a725", // apartment block with balconies, Lagos
  lagosTower: "photo-1543414347-1c348021f279", // white residential high-rise, Lagos
  lagosEstate: "photo-1561848277-141e09d45928", // colourful estate blocks, Lagos
  lagosHouse: "photo-1585011191285-8b443579631c", // house with palms and hedge
  lagosPalms: "photo-1641506796188-513cb099f526", // high-rise behind palm trees
  lagosDuplex: "photo-1643297551340-19d8ad4f20ad", // modern terrace duplex
  estateStreet: "photo-1752622176337-5d9315e2df6e", // gated estate street of terrace duplexes
  greenTerrace: "photo-1643643704183-f7a8ede67efa", // row of terraces with green roofs
  whiteColumns: "photo-1643297550841-1386b3a10612", // white detached duplex with columns
  curvedVilla: "photo-1779487581808-145bfb858e4d", // curved modern villa
  curvedTower: "photo-1784077289872-b9bada84f028", // residential tower with curved balconies
  whiteModern: "photo-1779487552425-65861889810b", // modern white estate building
  sepiaModern: "photo-1779487552783-19fbfa804d03", // modern building with roof terrace
  estateComplex: "photo-1779487581779-c1161ae174af", // modern estate complex
  streetBlock: "photo-1628144688607-c373d8e3f31b", // block of flats on a street
  oldHouse: "photo-1773745230717-85ea9f77245f", // old white house with zinc roof
};

const INT = {
  living1: "photo-1600607687939-ce8a6c25118c",
  living2: "photo-1600566753190-17f0baa2a6c3",
  living3: "photo-1600210492486-724fe5c67fb0",
  loft: "photo-1502672260266-1c1ef2d93688",
  cozy: "photo-1522708323590-d24dbb6b0267",
  bright: "photo-1493809842364-78817add7ffb",
  studio: "photo-1560448204-e02f11c3d0e2",
  dining: "photo-1484154218962-a197022b5858",
  bed1: "photo-1505691938895-1758d7feb511",
  chair: "photo-1586023492125-27b2c045efd7",
  lounge: "photo-1554995207-c18c203602cb",
  kitchen1: "photo-1633119713175-c53c29479984", // marble kitchen, Nigerian new build
  kitchen2: "photo-1633119712778-30d94755de54", // marble kitchen, Nigerian new build
  ngRoom1: "photo-1633019485704-44b7ec2d3f08",
  ngRoom2: "photo-1633019485790-622e70a35be0",
  ngStairs: "photo-1633019485164-c255a43fdd7e",
  bed2: "photo-1540518614846-7eded433c457",
  plants: "photo-1616594039964-ae9021a400a0",
  open: "photo-1600573472550-8090b5e0745e",
  hall: "photo-1507089947368-19c1da9775ae",
  bed3: "photo-1631049307264-da0ec9d70304",
  bed4: "photo-1522771739844-6a9f6d5f14af",
};

export const AVATARS = {
  m1: face("photo-1688143029511-b37423aa60a2"), // Babatunde Adeyemi (landlord)
  f1: face("photo-1505421031134-e57263cae630"), // Ngozi Eze (landlord)
  m2: face("photo-1618051438543-9f85cab01c60"), // Tunde Bakare
  f2: face("photo-1756588534346-e8899364757b"), // Adaeze Nwosu (demo tenant)
  m3: face("photo-1598547461182-45d03f6661e4"), // Emeka Nwankwo (landlord)
  f3: face("photo-1586171984069-1dbce3573a10"), // Aisha Bello (landlord)
  m4: face("photo-1574487086609-ae8c9be52e44"), // Ifeanyi Okeke
  f4: face("photo-1743871698163-a2e470d8eac7"), // Zainab Yusuf
  f5: face("photo-1644152993066-9b9ee687930d"), // Temitope Alade
  f6: face("photo-1613876215075-276fd62c89a4"), // Folake Adebayo
  m5: face("photo-1533108344127-a586d2b02479"), // Chief Olumide Bankole
  m6: face("photo-1620932934088-fbdb2920e484"), // Segun Olatunji
  m7: face("photo-1617440431587-138ca5c563ec"), // Chinedu Obi
  f7: face("photo-1602342323893-b11f757957c9"), // Blessing Okon
  f8: face("photo-1602058746409-a4adc6d68270"), // Ebiere Tamuno
};

export const HERO_IMAGE = img(EXT.lagosDuplex, 1800);
export const AUTH_IMAGE = img(EXT.estateStreet, 1600);
export const BENEFIT_IMAGES = { tenant: img(INT.ngStairs, 1000), landlord: img(EXT.lagosBlock, 1000) };

/** The signed-in demo identities used by the dashboards. */
export const CURRENT_TENANT_ID = "me";
export const CURRENT_LANDLORD_ID = "l1";
export const CURRENT_RENTAL_ID = "p3";
export const DEMO_TENANT_NAME = "Adaeze Nwosu";
export const DEMO_LANDLORD_NAME = "Babatunde Adeyemi";

export const landlords: Landlord[] = [
  {
    id: "l1",
    name: "Babatunde Adeyemi",
    avatar: AVATARS.m1,
    phone: "+234 803 555 0148",
    email: "babatunde.adeyemi@rentease.demo",
    responseTime: "within 1 hour",
    joined: "2021",
    verified: true,
    rating: 4.9,
  },
  {
    id: "l2",
    name: "Ngozi Eze",
    avatar: AVATARS.f1,
    phone: "+234 806 555 0192",
    email: "ngozi.eze@rentease.demo",
    responseTime: "within 2 hours",
    joined: "2022",
    verified: true,
    rating: 4.8,
  },
  {
    id: "l3",
    name: "Emeka Nwankwo",
    avatar: AVATARS.m3,
    phone: "+234 809 555 0117",
    email: "emeka.nwankwo@rentease.demo",
    responseTime: "within a day",
    joined: "2020",
    verified: true,
    rating: 4.7,
  },
  {
    id: "l4",
    name: "Aisha Bello",
    avatar: AVATARS.f3,
    phone: "+234 813 555 0163",
    email: "aisha.bello@rentease.demo",
    responseTime: "within 3 hours",
    joined: "2023",
    verified: false,
    rating: 4.6,
  },
];

export const ALL_AMENITIES = [
  "24/7 power supply",
  "Borehole water",
  "Gated estate",
  "24/7 security",
  "Air conditioning",
  "Fitted kitchen",
  "Parking space",
  "Prepaid meter",
  "Swimming pool",
  "Gym",
  "Boys' quarters (BQ)",
  "Balcony",
  "Elevator",
  "Furnished",
  "Wi-Fi",
  "Inverter backup",
];

const daysAgo = (n: number) => {
  const d = new Date();
  d.setUTCMinutes(0, 0, 0);
  d.setUTCHours(d.getUTCHours() - 2);
  d.setUTCDate(d.getUTCDate() - n);
  return d.toISOString();
};

export const seedProperties: Property[] = [
  {
    id: "p1",
    title: "Admiralty Court Terrace",
    neighborhood: "Lekki Phase 1",
    city: "Lagos",
    address: "14 Admiralty Way, Lekki Phase 1, Lagos",
    price: 12000000,
    serviceCharge: 1500000,
    type: "Terrace",
    bedrooms: 3,
    bathrooms: 4,
    area: 220,
    images: [img(EXT.lagosDuplex), img(INT.living1), img(INT.kitchen1), img(INT.bed1)],
    description:
      "A contemporary three-bedroom terrace duplex in a quiet gated estate off Admiralty Way. All rooms are en-suite, with a fitted kitchen, a spacious living area that opens to a small garden, and a guest toilet downstairs. Constant power from the estate's central generator and inverter backup, treated borehole water and 24/7 security. Minutes from Lekki Toll Gate, restaurants and Nike Art Gallery.",
    amenities: ["24/7 power supply", "Borehole water", "Gated estate", "24/7 security", "Fitted kitchen", "Parking space", "Air conditioning", "Inverter backup"],
    landlordId: "l1",
    featured: true,
    listedAt: daysAgo(3),
    rating: 4.9,
    reviews: 42,
    status: "Active",
    views: 1284,
  },
  {
    id: "p2",
    title: "Bourdillon Heights 12B",
    neighborhood: "Ikoyi",
    city: "Lagos",
    address: "Bourdillon Road, Ikoyi, Lagos",
    price: 30000000,
    serviceCharge: 6000000,
    type: "Flat",
    bedrooms: 2,
    bathrooms: 3,
    area: 140,
    images: [img(EXT.lagosTower), img(INT.bright), img(INT.kitchen2), img(INT.bed2)],
    description:
      "A serviced two-bedroom apartment on the 12th floor of a modern Ikoyi tower, with lagoon views from the balcony. The building has a pool, gym, elevators and a concierge, plus 24-hour power and water. Service charge covers cleaning of common areas, diesel and security.",
    amenities: ["24/7 power supply", "Swimming pool", "Gym", "Elevator", "24/7 security", "Air conditioning", "Balcony", "Fitted kitchen"],
    landlordId: "l1",
    featured: true,
    listedAt: daysAgo(1),
    rating: 4.8,
    reviews: 31,
    status: "Active",
    views: 976,
  },
  {
    id: "p3",
    title: "Adeola Court Flat",
    neighborhood: "Yaba",
    city: "Lagos",
    address: "8 Adeola Street, Sabo, Yaba, Lagos",
    price: 4000000,
    serviceCharge: 300000,
    type: "Flat",
    bedrooms: 2,
    bathrooms: 2,
    area: 110,
    images: [img(EXT.lagosBlock), img(INT.cozy), img(INT.dining), img(INT.bed4)],
    description:
      "A neat two-bedroom flat in a well-kept block close to UNILAG, Yaba Tech and the tech hubs on Herbert Macaulay Way. Both bedrooms are en-suite, with a prepaid meter, borehole water and a shared compound with parking.",
    amenities: ["Borehole water", "Prepaid meter", "Parking space", "24/7 security", "Fitted kitchen"],
    landlordId: "l1",
    featured: false,
    listedAt: daysAgo(60),
    rating: 4.7,
    reviews: 18,
    status: "Rented",
    views: 642,
  },
  {
    id: "p4",
    title: "Ocean Crest Villa",
    neighborhood: "Banana Island",
    city: "Lagos",
    address: "Banana Island Road, Ikoyi, Lagos",
    price: 150000000,
    serviceCharge: 15000000,
    type: "Duplex",
    bedrooms: 5,
    bathrooms: 6,
    area: 650,
    images: [img(EXT.curvedVilla), img(INT.ngStairs), img(INT.kitchen1), img(INT.bed3)],
    description:
      "An exceptional five-bedroom detached duplex on Banana Island with a private pool, cinema room, and a two-room boys' quarters. Floor-to-ceiling glass looks over landscaped gardens. Fully serviced with 24/7 power, water treatment and estate security.",
    amenities: ["24/7 power supply", "Swimming pool", "Boys' quarters (BQ)", "Gated estate", "24/7 security", "Air conditioning", "Furnished", "Parking space", "Borehole water"],
    landlordId: "l2",
    featured: true,
    listedAt: daysAgo(6),
    rating: 5.0,
    reviews: 12,
    status: "Active",
  },
  {
    id: "p5",
    title: "Trans-Amadi Self-contain",
    neighborhood: "Trans-Amadi",
    city: "Port Harcourt",
    address: "Trans-Amadi Layout, Port Harcourt, Rivers",
    price: 600000,
    serviceCharge: 0,
    type: "Self-contain",
    bedrooms: 0,
    bathrooms: 1,
    area: 30,
    images: [img(EXT.streetBlock), img(INT.studio), img(INT.chair)],
    description:
      "A clean, tiled self-contain with a kitchenette and private bathroom, in a secure compound with a borehole and prepaid meter. Ideal for young professionals working around Trans-Amadi and the Garden City.",
    amenities: ["Borehole water", "Prepaid meter", "24/7 security", "Wi-Fi"],
    landlordId: "l2",
    featured: false,
    listedAt: daysAgo(2),
    rating: 4.5,
    reviews: 27,
    status: "Active",
  },
  {
    id: "p6",
    title: "Old GRA Family Duplex",
    neighborhood: "Old GRA",
    city: "Port Harcourt",
    address: "Forces Avenue, Old GRA, Port Harcourt, Rivers",
    price: 15000000,
    serviceCharge: 0,
    type: "Duplex",
    bedrooms: 5,
    bathrooms: 5,
    area: 480,
    images: [img(EXT.whiteColumns), img(INT.living3), img(INT.kitchen2), img(INT.bed1)],
    description:
      "A bright five-bedroom detached duplex on a quiet, tree-lined street in Old GRA, with a swimming pool, boys' quarters and parking for four cars. Close to schools, Port Harcourt Club and the Waterlines junction.",
    amenities: ["Swimming pool", "Boys' quarters (BQ)", "Parking space", "Borehole water", "24/7 security", "Air conditioning", "Inverter backup"],
    landlordId: "l2",
    featured: true,
    listedAt: daysAgo(12),
    rating: 4.9,
    reviews: 22,
    status: "Active",
  },
  {
    id: "p7",
    title: "Wuse 2 Garden Apartment",
    neighborhood: "Wuse 2",
    city: "Abuja",
    address: "Aminu Kano Crescent, Wuse 2, Abuja",
    price: 7000000,
    serviceCharge: 800000,
    type: "Flat",
    bedrooms: 2,
    bathrooms: 2,
    area: 120,
    images: [img(EXT.lagosEstate), img(INT.plants), img(INT.dining), img(INT.bed2)],
    description:
      "A calm two-bedroom apartment in a serviced estate just off Aminu Kano Crescent, walking distance to Banex Plaza, restaurants and banks. Includes 24-hour power, water and a dedicated parking space.",
    amenities: ["24/7 power supply", "Borehole water", "Gated estate", "Parking space", "Fitted kitchen"],
    landlordId: "l3",
    featured: false,
    listedAt: daysAgo(4),
    rating: 4.6,
    reviews: 35,
    status: "Active",
  },
  {
    id: "p8",
    title: "Maitama Heights",
    neighborhood: "Maitama",
    city: "Abuja",
    address: "Gana Street, Maitama, Abuja",
    price: 18000000,
    serviceCharge: 2500000,
    type: "Flat",
    bedrooms: 3,
    bathrooms: 4,
    area: 180,
    images: [img(EXT.lagosPalms), img(INT.living1), img(INT.ngRoom1), img(INT.bed3)],
    description:
      "Luxury three-bedroom apartment in a high-rise with views across Maitama. Every room is en-suite with a separate guest toilet, a fitted kitchen with pantry, and a rooftop pool and gym in the building.",
    amenities: ["24/7 power supply", "Swimming pool", "Gym", "Elevator", "24/7 security", "Air conditioning", "Parking space", "Balcony"],
    landlordId: "l3",
    featured: true,
    listedAt: daysAgo(9),
    rating: 4.8,
    reviews: 40,
    status: "Active",
  },
  {
    id: "p9",
    title: "Gwarinpa Family Terrace",
    neighborhood: "Gwarinpa",
    city: "Abuja",
    address: "3rd Avenue, Gwarinpa Estate, Abuja",
    price: 6500000,
    serviceCharge: 600000,
    type: "Terrace",
    bedrooms: 4,
    bathrooms: 5,
    area: 260,
    images: [img(EXT.greenTerrace), img(INT.lounge), img(INT.kitchen1), img(INT.bed4)],
    description:
      "A spacious four-bedroom terrace with a BQ in one of Abuja's largest estates. Family-friendly with a small garden, ample parking and good schools nearby. Water from a dedicated borehole and a prepaid meter.",
    amenities: ["Boys' quarters (BQ)", "Borehole water", "Prepaid meter", "Parking space", "Gated estate", "Fitted kitchen"],
    landlordId: "l3",
    featured: false,
    listedAt: daysAgo(15),
    rating: 4.7,
    reviews: 16,
    status: "Active",
  },
  {
    id: "p10",
    title: "Bodija Self-contain",
    neighborhood: "Bodija",
    city: "Ibadan",
    address: "Awolowo Avenue, Old Bodija, Ibadan, Oyo",
    price: 350000,
    serviceCharge: 0,
    type: "Self-contain",
    bedrooms: 0,
    bathrooms: 1,
    area: 28,
    images: [img(EXT.oldHouse), img(INT.bright), img(INT.chair)],
    description:
      "A neat, tiled self-contain with POP ceilings and a private kitchenette in a quiet Old Bodija compound, a few minutes from the University of Ibadan and Bodija Market. Prepaid meter and running water.",
    amenities: ["Prepaid meter", "Borehole water", "Furnished", "Wi-Fi"],
    landlordId: "l4",
    featured: false,
    listedAt: daysAgo(0),
    rating: 4.4,
    reviews: 9,
    status: "Active",
  },
  {
    id: "p11",
    title: "Jericho GRA Duplex",
    neighborhood: "Jericho GRA",
    city: "Ibadan",
    address: "Jericho Reservation Area, Ibadan, Oyo",
    price: 4500000,
    serviceCharge: 0,
    type: "Duplex",
    bedrooms: 4,
    bathrooms: 4,
    area: 320,
    images: [img(EXT.lagosHouse), img(INT.hall), img(INT.dining), img(INT.bed1)],
    description:
      "An elegant four-bedroom duplex in Jericho GRA with a large compound, boys' quarters and mature trees. Quiet and secure, close to the Jericho Specialist Hospital and Dugbe.",
    amenities: ["Boys' quarters (BQ)", "Parking space", "Borehole water", "24/7 security", "Inverter backup", "Balcony"],
    landlordId: "l4",
    featured: true,
    listedAt: daysAgo(7),
    rating: 4.9,
    reviews: 19,
    status: "Active",
  },
  {
    id: "p12",
    title: "Chevron Drive Terrace",
    neighborhood: "Chevron, Lekki",
    city: "Lagos",
    address: "Chevron Drive, Lekki, Lagos",
    price: 15000000,
    serviceCharge: 2000000,
    type: "Terrace",
    bedrooms: 4,
    bathrooms: 5,
    area: 280,
    images: [img(EXT.estateStreet), img(INT.living3), img(INT.ngRoom2), img(INT.bed3)],
    description:
      "A modern four-bedroom terrace duplex with a BQ in a serviced estate along Chevron Drive. Spacious living and dining, a family lounge upstairs and a shared estate pool and gym.",
    amenities: ["24/7 power supply", "Swimming pool", "Gym", "Gated estate", "Boys' quarters (BQ)", "Parking space", "Air conditioning"],
    landlordId: "l1",
    featured: false,
    listedAt: daysAgo(5),
    rating: 4.8,
    reviews: 14,
    status: "Active",
    views: 540,
  },
  {
    id: "p13",
    title: "Gbagada Mini Flat",
    neighborhood: "Gbagada Phase 2",
    city: "Lagos",
    address: "Gbagada Phase 2, Lagos",
    price: 2500000,
    serviceCharge: 150000,
    type: "Mini flat",
    bedrooms: 1,
    bathrooms: 1,
    area: 55,
    images: [img(EXT.whiteModern), img(INT.loft), img(INT.kitchen2), img(INT.bed4)],
    description:
      "A newly built one-bedroom mini flat in a quiet close in Gbagada Phase 2, with easy access to the Third Mainland Bridge and Ikorodu Road. Prepaid meter and borehole.",
    amenities: ["Prepaid meter", "Borehole water", "Parking space", "Fitted kitchen"],
    landlordId: "l1",
    featured: false,
    listedAt: daysAgo(20),
    rating: 4.6,
    reviews: 11,
    status: "Draft",
    views: 0,
  },
  {
    id: "p14",
    title: "Eko Atlantic Penthouse",
    neighborhood: "Eko Atlantic",
    city: "Lagos",
    address: "Eko Atlantic City, Victoria Island, Lagos",
    price: 85000000,
    serviceCharge: 10000000,
    type: "Penthouse",
    bedrooms: 3,
    bathrooms: 4,
    area: 300,
    images: [img(EXT.curvedTower), img(INT.living1), img(INT.open), img(INT.bed2)],
    description:
      "A rare penthouse overlooking the Atlantic, with a private terrace, smart-home controls and premium finishes. Residents enjoy a rooftop pool, concierge and uninterrupted power.",
    amenities: ["24/7 power supply", "Swimming pool", "Elevator", "Furnished", "Gym", "24/7 security", "Air conditioning", "Balcony"],
    landlordId: "l2",
    featured: false,
    listedAt: daysAgo(10),
    rating: 4.9,
    reviews: 8,
    status: "Active",
  },
  {
    id: "p15",
    title: "Asokoro Penthouse",
    neighborhood: "Asokoro",
    city: "Abuja",
    address: "Yakubu Gowon Crescent, Asokoro, Abuja",
    price: 35000000,
    serviceCharge: 4000000,
    type: "Penthouse",
    bedrooms: 4,
    bathrooms: 5,
    area: 340,
    images: [img(EXT.sepiaModern), img(INT.lounge), img(INT.ngStairs), img(INT.bed1)],
    description:
      "A refined four-bedroom penthouse with a wide terrace and views over Asokoro's diplomatic district. Fitted kitchen, study, BQ, and round-the-clock power and security.",
    amenities: ["24/7 power supply", "Balcony", "Elevator", "Boys' quarters (BQ)", "24/7 security", "Air conditioning", "Parking space"],
    landlordId: "l3",
    featured: false,
    listedAt: daysAgo(8),
    rating: 4.7,
    reviews: 13,
    status: "Active",
  },
  {
    id: "p16",
    title: "Oluyole Mini Flat",
    neighborhood: "Oluyole Estate",
    city: "Ibadan",
    address: "Oluyole Estate, Ibadan, Oyo",
    price: 900000,
    serviceCharge: 0,
    type: "Mini flat",
    bedrooms: 1,
    bathrooms: 1,
    area: 60,
    images: [img(EXT.estateComplex), img(INT.ngRoom2), img(INT.kitchen2), img(INT.bed3)],
    description:
      "A tastefully finished one-bedroom mini flat in Oluyole Estate with a fitted kitchen, POP ceilings and a quiet, secure compound. Close to Ring Road and Challenge.",
    amenities: ["Prepaid meter", "Borehole water", "Fitted kitchen", "24/7 security", "Parking space"],
    landlordId: "l4",
    featured: false,
    listedAt: daysAgo(3),
    rating: 4.8,
    reviews: 21,
    status: "Active",
  },
];

export const CITIES = ["Lagos", "Abuja", "Port Harcourt", "Ibadan"];
export const PROPERTY_TYPES = ["Flat", "Mini flat", "Self-contain", "Terrace", "Duplex", "Penthouse"] as const;

export const TYPE_PLURALS: Record<string, string> = {
  Flat: "Flats",
  "Mini flat": "Mini flats",
  "Self-contain": "Self-contains",
  Terrace: "Terraces",
  Duplex: "Duplexes",
  Penthouse: "Penthouses",
};

export const CATEGORY_IMAGES: Record<string, string> = {
  Flat: img(EXT.lagosEstate, 800),
  "Mini flat": img(EXT.whiteModern, 800),
  "Self-contain": img(EXT.streetBlock, 800),
  Terrace: img(EXT.greenTerrace, 800),
  Duplex: img(EXT.whiteColumns, 800),
  Penthouse: img(EXT.curvedTower, 800),
};

/** Photos offered in the landlord "add property" picker. */
export const PHOTO_LIBRARY = [
  EXT.lagosDuplex,
  EXT.estateStreet,
  EXT.whiteColumns,
  EXT.lagosBlock,
  EXT.lagosEstate,
  EXT.greenTerrace,
  EXT.streetBlock,
  EXT.whiteModern,
  INT.kitchen1,
  INT.ngStairs,
  INT.living1,
  INT.bed1,
].map((id) => img(id));

export const testimonials = [
  {
    name: "Adaeze Nwosu",
    role: "Tenant · Yaba, Lagos",
    avatar: AVATARS.f2,
    quote:
      "I found my flat in Yaba in four days — no agent wahala. I messaged the landlord directly and booked an inspection from my phone.",
  },
  {
    name: "Babatunde Adeyemi",
    role: "Landlord · 5 properties in Lagos",
    avatar: AVATARS.m1,
    quote:
      "RentEase replaced my notebooks and endless WhatsApp chats. Applications, maintenance and rent tracking now live in one calm dashboard.",
  },
  {
    name: "Blessing Okon",
    role: "Tenant · Wuse 2, Abuja",
    avatar: AVATARS.f7,
    quote:
      "The filters are genuinely useful — I could narrow down to estates with 24-hour power and borehole water, then compare them side by side.",
  },
  {
    name: "Chief Olumide Bankole",
    role: "Landlord · Ibadan",
    avatar: AVATARS.m5,
    quote:
      "Verified applicants and clear details mean I fill my flats faster, and with tenants who actually fit.",
  },
];

export const seedApplications: Application[] = [
  {
    id: "a1",
    propertyId: "p2",
    applicantId: "me",
    applicantName: "Adaeze Nwosu",
    applicantAvatar: AVATARS.f2,
    applicantEmail: "adaeze.nwosu@rentease.demo",
    occupation: "Product designer",
    income: 1500000,
    moveIn: "2027-01-15",
    leaseMonths: 12,
    message: "Good afternoon sir, I'd love to move closer to my office on the Island. I have excellent references from my current landlord.",
    status: "Under review",
    createdAt: daysAgo(2),
  },
  {
    id: "a2",
    propertyId: "p7",
    applicantId: "me",
    applicantName: "Adaeze Nwosu",
    applicantAvatar: AVATARS.f2,
    applicantEmail: "adaeze.nwosu@rentease.demo",
    occupation: "Product designer",
    income: 1500000,
    moveIn: "2027-02-01",
    leaseMonths: 12,
    message: "I'm considering a transfer to our Abuja office — is the flat still available in February?",
    status: "Declined",
    createdAt: daysAgo(18),
  },
  {
    id: "a3",
    propertyId: "p1",
    applicantId: "u-tunde",
    applicantName: "Tunde Bakare",
    applicantAvatar: AVATARS.m2,
    applicantEmail: "tunde.bakare@rentease.demo",
    occupation: "Software engineer",
    income: 2800000,
    moveIn: "2027-01-01",
    leaseMonths: 12,
    message: "My wife and I are relocating from Ibadan. We both work remotely, so the steady power supply is a big plus.",
    status: "Pending",
    createdAt: daysAgo(1),
  },
  {
    id: "a4",
    propertyId: "p2",
    applicantId: "u-zainab",
    applicantName: "Zainab Yusuf",
    applicantAvatar: AVATARS.f4,
    applicantEmail: "zainab.yusuf@rentease.demo",
    occupation: "Medical doctor",
    income: 3200000,
    moveIn: "2026-12-20",
    leaseMonths: 24,
    message: "I'm starting at a hospital on the Island next month and the location is perfect for me.",
    status: "Pending",
    createdAt: daysAgo(0),
  },
  {
    id: "a5",
    propertyId: "p12",
    applicantId: "u-ifeanyi",
    applicantName: "Ifeanyi Okeke",
    applicantAvatar: AVATARS.m4,
    applicantEmail: "ifeanyi.okeke@rentease.demo",
    occupation: "Architect",
    income: 3500000,
    moveIn: "2027-01-10",
    leaseMonths: 24,
    message: "Family of four looking for a long-term home in Lekki. We would also use the BQ for our nanny.",
    status: "Approved",
    createdAt: daysAgo(6),
  },
];

export const seedThreads: Thread[] = [
  {
    id: "t1",
    tenantId: "me",
    tenantName: "Adaeze Nwosu",
    tenantAvatar: AVATARS.f2,
    landlordId: "l1",
    propertyId: "p3",
    unreadFor: "tenant",
    messages: [
      { id: "m1", from: "tenant", text: "Good morning sir, the kitchen tap has started leaking again. Could someone come and check it this week?", at: daysAgo(2) },
      { id: "m2", from: "landlord", text: "Thanks for letting me know, Adaeze. I've booked our plumber for Thursday between 10am and 12pm — will you be around?", at: daysAgo(2) },
      { id: "m3", from: "tenant", text: "Thursday works perfectly, thank you sir!", at: daysAgo(1) },
      { id: "m4", from: "landlord", text: "Great. Also, the estate generator will be serviced on Monday morning, so expect about two hours without power.", at: daysAgo(0) },
    ],
  },
  {
    id: "t2",
    tenantId: "me",
    tenantName: "Adaeze Nwosu",
    tenantAvatar: AVATARS.f2,
    landlordId: "l2",
    propertyId: "p6",
    unreadFor: null,
    messages: [
      { id: "m5", from: "tenant", text: "Good evening ma, is the Old GRA duplex available for inspection next weekend?", at: daysAgo(5) },
      { id: "m6", from: "landlord", text: "Hello Adaeze! Yes — Saturday at 11am or Sunday after church, around 2pm, are both free.", at: daysAgo(5) },
    ],
  },
  {
    id: "t3",
    tenantId: "u-tunde",
    tenantName: "Tunde Bakare",
    tenantAvatar: AVATARS.m2,
    landlordId: "l1",
    propertyId: "p1",
    unreadFor: "landlord",
    messages: [
      { id: "m7", from: "tenant", text: "Good afternoon sir. I just applied for Admiralty Court Terrace. Is the ₦1.5M service charge negotiable, and is there parking for two cars?", at: daysAgo(1) },
    ],
  },
  {
    id: "t4",
    tenantId: "u-zainab",
    tenantName: "Zainab Yusuf",
    tenantAvatar: AVATARS.f4,
    landlordId: "l1",
    propertyId: "p2",
    unreadFor: null,
    messages: [
      { id: "m8", from: "tenant", text: "Could I schedule a virtual inspection of the Ikoyi flat this week?", at: daysAgo(3) },
      { id: "m9", from: "landlord", text: "Of course — I can do Wednesday at 6pm over video call.", at: daysAgo(3) },
      { id: "m10", from: "tenant", text: "Perfect, see you then.", at: daysAgo(3) },
    ],
  },
];

export const seedMaintenance: MaintenanceRequest[] = [
  {
    id: "r1",
    propertyId: "p3",
    tenantId: "me",
    tenantName: "Adaeze Nwosu",
    category: "Plumbing",
    title: "Leaking kitchen tap",
    description: "The kitchen tap keeps dripping even when it is fully closed.",
    priority: "Medium",
    status: "In progress",
    createdAt: daysAgo(2),
  },
  {
    id: "r2",
    propertyId: "p3",
    tenantId: "me",
    tenantName: "Adaeze Nwosu",
    category: "Electrical",
    title: "Prepaid meter not reading",
    description: "The prepaid meter stopped accepting new tokens after the last recharge.",
    priority: "High",
    status: "Resolved",
    createdAt: daysAgo(40),
  },
  {
    id: "r3",
    propertyId: "p12",
    tenantId: "u-ifeanyi",
    tenantName: "Ifeanyi Okeke",
    category: "Electrical",
    title: "Compound lights not working",
    description: "Two of the security lights in the compound stopped working after the heavy rain.",
    priority: "High",
    status: "Open",
    createdAt: daysAgo(1),
  },
  {
    id: "r4",
    propertyId: "p1",
    tenantId: "u-folake",
    tenantName: "Folake Adebayo",
    category: "Water supply",
    title: "Low water pressure",
    description: "Water pressure upstairs is very low — the borehole pump may need servicing.",
    priority: "Medium",
    status: "Open",
    createdAt: daysAgo(3),
  },
];

export const tenantPayments: Payment[] = [
  { id: "pay1", date: "2026-10-01", description: "Service charge (Q4 2026)", amount: 75000, method: "Debit card •••• 4242", status: "Paid" },
  { id: "pay2", date: "2026-07-01", description: "Service charge (Q3 2026)", amount: 75000, method: "Debit card •••• 4242", status: "Paid" },
  { id: "pay3", date: "2026-06-24", description: "Annual rent (Jul 2026 – Jun 2027)", amount: 4000000, method: "Bank transfer", status: "Paid" },
  { id: "pay4", date: "2026-06-24", description: "Caution fee (refundable, 10%)", amount: 400000, method: "Bank transfer", status: "Paid" },
  { id: "pay5", date: "2026-06-24", description: "Agency fee (10%)", amount: 400000, method: "Bank transfer", status: "Paid" },
  { id: "pay6", date: "2026-06-24", description: "Legal / agreement fee (10%)", amount: 400000, method: "Bank transfer", status: "Paid" },
];

/** Bills the demo tenant can pay next (simulated). */
export const UPCOMING_BILLS = [
  { description: "Service charge (Q1 2027)", amount: 75000, due: "2027-01-01" },
  { description: "Rent renewal (Jul 2027 – Jun 2028)", amount: 4000000, due: "2027-07-01" },
];
export const LEASE = { start: "2026-07-01", end: "2027-06-30", renewal: "2027-07-01" };

export const landlordTenants: TenantRecord[] = [
  {
    id: "tn1",
    name: "Adaeze Nwosu",
    avatar: AVATARS.f2,
    email: "adaeze.nwosu@rentease.demo",
    phone: "+234 802 555 0101",
    propertyId: "p3",
    leaseStart: "2026-07-01",
    leaseEnd: "2027-06-30",
    rent: 4000000,
    paymentStatus: "Paid",
  },
  {
    id: "tn2",
    name: "Folake Adebayo",
    avatar: AVATARS.f6,
    email: "folake.adebayo@rentease.demo",
    phone: "+234 805 555 0134",
    propertyId: "p1",
    leaseStart: "2026-03-01",
    leaseEnd: "2027-02-28",
    rent: 12000000,
    paymentStatus: "Pending",
  },
  {
    id: "tn3",
    name: "Ifeanyi Okeke",
    avatar: AVATARS.m4,
    email: "ifeanyi.okeke@rentease.demo",
    phone: "+234 807 555 0177",
    propertyId: "p12",
    leaseStart: "2025-12-01",
    leaseEnd: "2026-11-30",
    rent: 15000000,
    paymentStatus: "Overdue",
  },
];

/** Rent, caution fees and quarterly service charges collected each month in 2026.
 *  Nigerian rent is paid yearly, so collections spike in renewal months. */
export const monthlyIncome = [
  { month: "Jan", amount: 875000 },
  { month: "Feb", amount: 0 },
  { month: "Mar", amount: 13575000 },
  { month: "Apr", amount: 875000 },
  { month: "May", amount: 0 },
  { month: "Jun", amount: 4400000 },
  { month: "Jul", amount: 950000 },
  { month: "Aug", amount: 0 },
  { month: "Sep", amount: 0 },
  { month: "Oct", amount: 950000 },
  { month: "Nov", amount: 0 },
  { month: "Dec", amount: 0 },
];
