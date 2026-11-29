/**
 * RentPulse Mobile Unified Data & Domain Engines
 * 100% Parity with apps/web/lib/* datasets, pricing, roommate synergy math,
 * bilingual lease clauses, DMP CIMS Form-2, Title Deed registry, and multi-rail ledger.
 */

export type WebPropertyMode = "entire_apartment" | "shared_room";

export interface WebPropertyListing {
  id: string;
  title: string;
  subtitle: string;
  mode: WebPropertyMode;
  category: "apartment" | "shared" | "lakefront" | "penthouse";
  unitNumber: string;
  holdingNumber: string;
  roadNumber: string;
  blockSector: string;
  thana: string;
  latitude: number;
  longitude: number;
  floorLevel: number;
  bedRooms: number;
  bathRooms: number;
  balconies: number;
  carpetAreaSqft: number;
  isVerifiedLessor: boolean;
  landlordName: string;
  landlordTrustScore: number;
  images: string[];
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  amenities: string[];
  costBreakdown: {
    baseRent: number;
    serviceCharge: number;
    electricityBilling: string;
    gasFee: number;
    gasSupplyType: "government_pipeline" | "lpg_cylinder";
    wasaWaterFee: number;
    wasteCollectionFee: number;
    broadbandInternetFee: number;
    securityDepositMonths: number;
    advanceRentMonths: number;
    estimatedGrossMonthlyCost: number;
  };
  roommateSynergy?: {
    compatibilityScore: number;
    matchedFactors: string[];
    currentOccupantsCount: number;
    totalSeatsCount: number;
  };
  nearestLandmark: {
    name: string;
    distanceKm: number;
    commuteMinutes: number;
  };
}

export const DHAKA_NEIGHBORHOODS = [
  {
    id: "dhanmondi",
    name: "Dhanmondi",
    listingsCount: "148 Verified Homes",
    image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=800&auto=format&fit=crop",
    commute: "Near University Clusters",
  },
  {
    id: "gulshan",
    name: "Gulshan & Banani",
    listingsCount: "215 Premium Flats",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
    commute: "Commercial District Hub",
  },
  {
    id: "bashundhara",
    name: "Bashundhara R/A",
    listingsCount: "192 Student & Bachelor Flats",
    image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=800&auto=format&fit=crop",
    commute: "NSU / IUB / AIUB Radius",
  },
  {
    id: "mirpur",
    name: "Mirpur DOHS",
    listingsCount: "110 Gated Family Flats",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800&auto=format&fit=crop",
    commute: "Secure Residential Gated",
  },
  {
    id: "baridhara",
    name: "Baridhara Diplomatic",
    listingsCount: "64 Executive Residences",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800&auto=format&fit=crop",
    commute: "Lakeside & Embassy Enclave",
  },
  {
    id: "uttara",
    name: "Uttara Sectors",
    listingsCount: "136 MRT-6 Connected Flats",
    image: "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?q=80&w=800&auto=format&fit=crop",
    commute: "Uttara North & Center Metro",
  },
  {
    id: "lalmatia",
    name: "Lalmatia & Road 27",
    listingsCount: "78 Brick Heritage Homes",
    image: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?q=80&w=800&auto=format&fit=crop",
    commute: "Asad Gate & Campus Corridor",
  },
  {
    id: "banani",
    name: "Banani Road 11–23",
    listingsCount: "94 Loft & Co-Living Suites",
    image: "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?q=80&w=800&auto=format&fit=crop",
    commute: "Banani Lake & Tech Hubs",
  },
  {
    id: "niketan",
    name: "Niketan Residential",
    listingsCount: "72 Hatirjheel Terrace Homes",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=800&auto=format&fit=crop",
    commute: "Hatirjheel Water Taxi Hub",
  },
  {
    id: "mohakhali",
    name: "Mohakhali DOHS",
    listingsCount: "54 Gated Family Units",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=800&auto=format&fit=crop",
    commute: "Central Cantonment Edge",
  },
  {
    id: "aftabnagar",
    name: "Aftabnagar & Badda",
    listingsCount: "124 Campus & Lake Homes",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=800&auto=format&fit=crop",
    commute: "EWU & BRACU Corridor",
  },
  {
    id: "greenroad",
    name: "Green Rd & Bailey Rd",
    listingsCount: "88 Transit & Academic Flats",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=800&auto=format&fit=crop",
    commute: "Farmgate MRT & DU Shuttle",
  },
];

export const WEB_LISTINGS: WebPropertyListing[] = [
  {
    id: "prop-dhanmondi-01",
    title: "Majestine Lake Residence Flat 5-B",
    subtitle: "South-facing premier residence overlooking Dhanmondi Lake",
    mode: "entire_apartment",
    category: "lakefront",
    unitNumber: "Flat 5-B",
    holdingNumber: "House 42",
    roadNumber: "Road 8A",
    blockSector: "Dhanmondi R/A",
    thana: "Dhanmondi",
    latitude: 23.7461,
    longitude: 90.3752,
    floorLevel: 5,
    bedRooms: 4,
    bathRooms: 4,
    balconies: 3,
    carpetAreaSqft: 2150,
    isVerifiedLessor: true,
    landlordName: "Alhaj Rafiqul Islam",
    landlordTrustScore: 4.95,
    originalPrice: 46500,
    rating: 4.9,
    reviewsCount: 142,
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1000&auto=format&fit=crop",
    ],
    amenities: ["Lift", "Generator Backup", "CCTV 24/7", "Car Parking"],
    costBreakdown: {
      baseRent: 42000,
      serviceCharge: 6000,
      electricityBilling: "Prepaid DESCO Card",
      gasFee: 1080,
      gasSupplyType: "government_pipeline",
      wasaWaterFee: 1200,
      wasteCollectionFee: 200,
      broadbandInternetFee: 1500,
      securityDepositMonths: 2,
      advanceRentMonths: 1,
      estimatedGrossMonthlyCost: 51980,
    },
    nearestLandmark: {
      name: "Dhanmondi Lake Park",
      distanceKm: 0.2,
      commuteMinutes: 3,
    },
  },
  {
    id: "prop-bashundhara-01",
    title: "North End Scholar Residency (Master Seat)",
    subtitle: "High-speed optical fiber, solar backup, quiet nocturnal coder setup",
    mode: "shared_room",
    category: "shared",
    unitNumber: "Unit 3-A, Room 2",
    holdingNumber: "Plot 241",
    roadNumber: "Road 14, Block C",
    blockSector: "Bashundhara R/A",
    thana: "Vatara",
    latitude: 23.8164,
    longitude: 90.4262,
    floorLevel: 3,
    bedRooms: 1,
    bathRooms: 1,
    balconies: 1,
    carpetAreaSqft: 280,
    isVerifiedLessor: true,
    landlordName: "Tahmina Begum",
    landlordTrustScore: 4.88,
    originalPrice: 10500,
    rating: 4.9,
    reviewsCount: 98,
    images: [
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1000&auto=format&fit=crop",
    ],
    amenities: ["Fiber 100Mbps", "Prepaid Meter", "RO Water", "Rooftop"],
    costBreakdown: {
      baseRent: 8500,
      serviceCharge: 1200,
      electricityBilling: "Prepaid DESCO Card",
      gasFee: 400,
      gasSupplyType: "government_pipeline",
      wasaWaterFee: 300,
      wasteCollectionFee: 100,
      broadbandInternetFee: 500,
      securityDepositMonths: 1,
      advanceRentMonths: 1,
      estimatedGrossMonthlyCost: 11000,
    },
    roommateSynergy: {
      compatibilityScore: 94,
      matchedFactors: ["Night Owl Chronotype", "Strict Halal", "Silent Study Focus"],
      currentOccupantsCount: 3,
      totalSeatsCount: 4,
    },
    nearestLandmark: {
      name: "NSU & IUB Campuses",
      distanceKm: 0.6,
      commuteMinutes: 7,
    },
  },
  {
    id: "prop-gulshan-01",
    title: "Parkview Executive Diplomatic Suite",
    subtitle: "Overlooking Justice Shahabuddin Ahmed Park with double glazed glass",
    mode: "entire_apartment",
    category: "penthouse",
    unitNumber: "Penthouse 8-A",
    holdingNumber: "House 18",
    roadNumber: "Road 86",
    blockSector: "Gulshan-2",
    thana: "Gulshan",
    latitude: 23.7925,
    longitude: 90.4167,
    floorLevel: 8,
    bedRooms: 3,
    bathRooms: 4,
    balconies: 2,
    carpetAreaSqft: 2850,
    isVerifiedLessor: true,
    landlordName: "Engr. Khandakar Mahbub Alam",
    landlordTrustScore: 5.0,
    originalPrice: 138000,
    rating: 5.0,
    reviewsCount: 215,
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1000&auto=format&fit=crop",
    ],
    amenities: ["Diplomatic Guard", "2-Car Garage", "Lift", "Generator"],
    costBreakdown: {
      baseRent: 125000,
      serviceCharge: 15000,
      electricityBilling: "Prepaid DESCO Card",
      gasFee: 2160,
      gasSupplyType: "government_pipeline",
      wasaWaterFee: 2500,
      wasteCollectionFee: 500,
      broadbandInternetFee: 3000,
      securityDepositMonths: 3,
      advanceRentMonths: 1,
      estimatedGrossMonthlyCost: 148160,
    },
    nearestLandmark: {
      name: "Gulshan-2 Circle & Unimart",
      distanceKm: 0.4,
      commuteMinutes: 5,
    },
  },
  {
    id: "prop-banani-01",
    title: "Banani 11 Tech & Design Collective",
    subtitle: "Modern workspace loft with ergonomic chairs and rooftop garden",
    mode: "shared_room",
    category: "penthouse",
    unitNumber: "Loft 4-C, Studio Bed",
    holdingNumber: "House 72",
    roadNumber: "Road 11",
    blockSector: "Banani",
    thana: "Banani",
    latitude: 23.7937,
    longitude: 90.4066,
    floorLevel: 4,
    bedRooms: 1,
    bathRooms: 1,
    balconies: 1,
    carpetAreaSqft: 320,
    isVerifiedLessor: true,
    landlordName: "Tahmina Begum",
    landlordTrustScore: 4.88,
    originalPrice: 16500,
    rating: 4.9,
    reviewsCount: 112,
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000&auto=format&fit=crop",
    ],
    amenities: ["Ergonomic Studio", "Lift", "Generator", "Rooftop Garden"],
    costBreakdown: {
      baseRent: 14000,
      serviceCharge: 2000,
      electricityBilling: "Prepaid DESCO Card",
      gasFee: 600,
      gasSupplyType: "government_pipeline",
      wasaWaterFee: 400,
      wasteCollectionFee: 150,
      broadbandInternetFee: 800,
      securityDepositMonths: 2,
      advanceRentMonths: 1,
      estimatedGrossMonthlyCost: 17950,
    },
    roommateSynergy: {
      compatibilityScore: 91,
      matchedFactors: ["Design & Tech", "Weekend Social OK", "Cleanliness 5/5"],
      currentOccupantsCount: 2,
      totalSeatsCount: 3,
    },
    nearestLandmark: {
      name: "Banani 11 Strip",
      distanceKm: 0.1,
      commuteMinutes: 2,
    },
  },
  {
    id: "prop-mirpur-01",
    title: "Cantonment Officers Green View Flat 4-A",
    subtitle: "High-security gated enclave with jogging tracks and serene park",
    mode: "entire_apartment",
    category: "apartment",
    unitNumber: "Flat 4-A",
    holdingNumber: "House 105",
    roadNumber: "Avenue 3",
    blockSector: "Mirpur DOHS",
    thana: "Pallabi",
    latitude: 23.8365,
    longitude: 90.3688,
    floorLevel: 4,
    bedRooms: 3,
    bathRooms: 3,
    balconies: 2,
    carpetAreaSqft: 1850,
    isVerifiedLessor: true,
    landlordName: "Alhaj Rafiqul Islam",
    landlordTrustScore: 4.95,
    originalPrice: 39000,
    rating: 4.8,
    reviewsCount: 84,
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=1000&auto=format&fit=crop",
    ],
    amenities: ["Gated Security", "Parking", "Lift", "MRT-6 Access"],
    costBreakdown: {
      baseRent: 35000,
      serviceCharge: 4500,
      electricityBilling: "Prepaid DESCO Card",
      gasFee: 1080,
      gasSupplyType: "government_pipeline",
      wasaWaterFee: 1000,
      wasteCollectionFee: 200,
      broadbandInternetFee: 1200,
      securityDepositMonths: 2,
      advanceRentMonths: 1,
      estimatedGrossMonthlyCost: 42980,
    },
    nearestLandmark: {
      name: "Mirpur-10 Metro Station",
      distanceKm: 2.1,
      commuteMinutes: 10,
    },
  },
  {
    id: "prop-uttara-01",
    title: "Uttara Sector 3 Metro Transit Cohousing",
    subtitle: "3-minute walk to Uttara North MRT-6 Station to Motijheel",
    mode: "shared_room",
    category: "shared",
    unitNumber: "Unit 2-B, Single Pod",
    holdingNumber: "House 19",
    roadNumber: "Road 7",
    blockSector: "Sector 3",
    thana: "Uttara",
    latitude: 23.8683,
    longitude: 90.3984,
    floorLevel: 2,
    bedRooms: 1,
    bathRooms: 1,
    balconies: 1,
    carpetAreaSqft: 220,
    isVerifiedLessor: true,
    landlordName: "Engr. Khandakar Mahbub Alam",
    landlordTrustScore: 5.0,
    originalPrice: 9200,
    rating: 4.8,
    reviewsCount: 76,
    images: [
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1000&auto=format&fit=crop",
    ],
    amenities: ["MRT-6 Walk", "DESCO Prepaid", "Titas Gas", "Lift"],
    costBreakdown: {
      baseRent: 7500,
      serviceCharge: 1000,
      electricityBilling: "Prepaid DESCO Card",
      gasFee: 400,
      gasSupplyType: "government_pipeline",
      wasaWaterFee: 250,
      wasteCollectionFee: 100,
      broadbandInternetFee: 500,
      securityDepositMonths: 1,
      advanceRentMonths: 1,
      estimatedGrossMonthlyCost: 9750,
    },
    roommateSynergy: {
      compatibilityScore: 88,
      matchedFactors: ["Early Bird", "MRT-6 Commuter", "Non-smoker"],
      currentOccupantsCount: 1,
      totalSeatsCount: 2,
    },
    nearestLandmark: {
      name: "Uttara North MRT-6 Station",
      distanceKm: 0.3,
      commuteMinutes: 3,
    },
  },
  {
    id: "prop-banani-02",
    title: "Banani Road 23 Designer Terrace Flat 6-A",
    subtitle: "Corner 2BHK apartment with herringbone hardwood flooring and balcony",
    mode: "entire_apartment",
    category: "apartment",
    unitNumber: "Flat 6-A",
    holdingNumber: "House 29",
    roadNumber: "Road 23",
    blockSector: "Banani",
    thana: "Banani",
    latitude: 23.7985,
    longitude: 90.4035,
    floorLevel: 6,
    bedRooms: 2,
    bathRooms: 2,
    balconies: 2,
    carpetAreaSqft: 1450,
    isVerifiedLessor: true,
    landlordName: "Farhana Yasmin Chowdhury",
    landlordTrustScore: 4.92,
    originalPrice: 60000,
    rating: 4.9,
    reviewsCount: 64,
    images: [
      "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1000&auto=format&fit=crop",
    ],
    amenities: ["Herringbone Floor", "Lift", "Generator", "Car Parking"],
    costBreakdown: {
      baseRent: 54000,
      serviceCharge: 6500,
      electricityBilling: "Prepaid DESCO Card",
      gasFee: 1080,
      gasSupplyType: "government_pipeline",
      wasaWaterFee: 1200,
      wasteCollectionFee: 250,
      broadbandInternetFee: 1500,
      securityDepositMonths: 2,
      advanceRentMonths: 1,
      estimatedGrossMonthlyCost: 64530,
    },
    nearestLandmark: {
      name: "Banani Lake Bridge & DOHS Gate",
      distanceKm: 0.35,
      commuteMinutes: 4,
    },
  },
  {
    id: "prop-gulshan-02",
    title: "Gulshan-1 Skyline Lakefront Co-Living",
    subtitle: "Private en-suite bedroom with shared chef kitchen and lake sunset views",
    mode: "shared_room",
    category: "penthouse",
    unitNumber: "Suite 9-B, Master Room",
    holdingNumber: "House 14",
    roadNumber: "Road 123",
    blockSector: "Gulshan-1",
    thana: "Gulshan",
    latitude: 23.7765,
    longitude: 90.4145,
    floorLevel: 9,
    bedRooms: 1,
    bathRooms: 1,
    balconies: 1,
    carpetAreaSqft: 340,
    isVerifiedLessor: true,
    landlordName: "Engr. Khandakar Mahbub Alam",
    landlordTrustScore: 5.0,
    originalPrice: 22000,
    rating: 4.9,
    reviewsCount: 87,
    images: [
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1000&auto=format&fit=crop",
    ],
    amenities: ["Ensuite Bath", "Open Kitchen", "Lift", "Lakefront"],
    costBreakdown: {
      baseRent: 18500,
      serviceCharge: 2800,
      electricityBilling: "Prepaid DESCO Card",
      gasFee: 540,
      gasSupplyType: "government_pipeline",
      wasaWaterFee: 450,
      wasteCollectionFee: 150,
      broadbandInternetFee: 900,
      securityDepositMonths: 2,
      advanceRentMonths: 1,
      estimatedGrossMonthlyCost: 23340,
    },
    roommateSynergy: {
      compatibilityScore: 93,
      matchedFactors: ["Corporate Consultants", "Quiet Workdays", "Cleanliness 5/5"],
      currentOccupantsCount: 2,
      totalSeatsCount: 3,
    },
    nearestLandmark: {
      name: "Gulshan-1 & Hatirjheel",
      distanceKm: 0.45,
      commuteMinutes: 6,
    },
  },
  {
    id: "prop-bashundhara-02",
    title: "Evergreen Parkside Residence Flat 3-C",
    subtitle: "Newly completed South-East 3BHK family apartment near Evercare & NSU",
    mode: "entire_apartment",
    category: "apartment",
    unitNumber: "Flat 3-C",
    holdingNumber: "Plot 312",
    roadNumber: "Road 9, Block I",
    blockSector: "Bashundhara R/A",
    thana: "Vatara",
    latitude: 23.8240,
    longitude: 90.4310,
    floorLevel: 3,
    bedRooms: 3,
    bathRooms: 3,
    balconies: 2,
    carpetAreaSqft: 1780,
    isVerifiedLessor: true,
    landlordName: "Dr. Shamsul Haque Talukder",
    landlordTrustScore: 4.94,
    originalPrice: 49500,
    rating: 4.8,
    reviewsCount: 59,
    images: [
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560185008-b033106af5c3?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?q=80&w=1000&auto=format&fit=crop",
    ],
    amenities: ["Evercare Near", "Generator", "Parking", "WASA Supply"],
    costBreakdown: {
      baseRent: 44000,
      serviceCharge: 5500,
      electricityBilling: "Prepaid DESCO Card",
      gasFee: 1080,
      gasSupplyType: "government_pipeline",
      wasaWaterFee: 1100,
      wasteCollectionFee: 200,
      broadbandInternetFee: 1400,
      securityDepositMonths: 2,
      advanceRentMonths: 1,
      estimatedGrossMonthlyCost: 53280,
    },
    nearestLandmark: {
      name: "Evercare Hospital & NSU Gate",
      distanceKm: 0.7,
      commuteMinutes: 8,
    },
  },
  {
    id: "prop-dhanmondi-02",
    title: "Dhanmondi 15 Academic Quiet Cohousing",
    subtitle: "Dual-desk study bedroom with filtered water, fiber, and quiet study hours",
    mode: "shared_room",
    category: "shared",
    unitNumber: "Unit 5-B, Dual Study Suite",
    holdingNumber: "House 63",
    roadNumber: "Road 15 (New)",
    blockSector: "Dhanmondi R/A",
    thana: "Dhanmondi",
    latitude: 23.7415,
    longitude: 90.3845,
    floorLevel: 5,
    bedRooms: 2,
    bathRooms: 1,
    balconies: 1,
    carpetAreaSqft: 410,
    isVerifiedLessor: true,
    landlordName: "Prof. Nazrul Islam Bhuiyan",
    landlordTrustScore: 4.96,
    originalPrice: 11800,
    rating: 4.9,
    reviewsCount: 91,
    images: [
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=1000&auto=format&fit=crop",
    ],
    amenities: ["Twin Study Desk", "Fiber Wi-Fi", "Quiet Hours", "RO Filter"],
    costBreakdown: {
      baseRent: 9800,
      serviceCharge: 1200,
      electricityBilling: "Prepaid DESCO Card",
      gasFee: 400,
      gasSupplyType: "government_pipeline",
      wasaWaterFee: 300,
      wasteCollectionFee: 100,
      broadbandInternetFee: 600,
      securityDepositMonths: 1,
      advanceRentMonths: 1,
      estimatedGrossMonthlyCost: 12400,
    },
    roommateSynergy: {
      compatibilityScore: 95,
      matchedFactors: ["DU / BUET Focus", "Early Bird", "Zero Smoking"],
      currentOccupantsCount: 2,
      totalSeatsCount: 4,
    },
    nearestLandmark: {
      name: "Dhanmondi 15 & Dhaka University",
      distanceKm: 1.4,
      commuteMinutes: 10,
    },
  },
  {
    id: "prop-uttara-02",
    title: "Sector 11 Lakeview Architectural Duplex",
    subtitle: "Spacious 4-bedroom cross-ventilated family flat facing Zamzam Canal",
    mode: "entire_apartment",
    category: "lakefront",
    unitNumber: "Duplex 7-B",
    holdingNumber: "House 28",
    roadNumber: "Sonargaon Janapath",
    blockSector: "Sector 11",
    thana: "Uttara",
    latitude: 23.8725,
    longitude: 90.3860,
    floorLevel: 7,
    bedRooms: 4,
    bathRooms: 4,
    balconies: 3,
    carpetAreaSqft: 2320,
    isVerifiedLessor: true,
    landlordName: "Brig. Gen. (Retd.) Tariqul Islam",
    landlordTrustScore: 4.98,
    originalPrice: 58000,
    rating: 4.9,
    reviewsCount: 68,
    images: [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1000&auto=format&fit=crop",
    ],
    amenities: ["Lake Terrace", "Lift", "Generator", "2-Car Garage"],
    costBreakdown: {
      baseRent: 52000,
      serviceCharge: 6000,
      electricityBilling: "Prepaid DESCO Card",
      gasFee: 1080,
      gasSupplyType: "government_pipeline",
      wasaWaterFee: 1200,
      wasteCollectionFee: 200,
      broadbandInternetFee: 1500,
      securityDepositMonths: 2,
      advanceRentMonths: 1,
      estimatedGrossMonthlyCost: 61980,
    },
    nearestLandmark: {
      name: "Uttara Sector 11 Lakefront",
      distanceKm: 0.4,
      commuteMinutes: 5,
    },
  },
  {
    id: "prop-baridhara-01",
    title: "Baridhara Diplomatic Sanctuary Penthouse",
    subtitle: "Private lakefront architectural flat with diplomatic perimeter security",
    mode: "entire_apartment",
    category: "penthouse",
    unitNumber: "Residence 6-A",
    holdingNumber: "House 12",
    roadNumber: "Road 5",
    blockSector: "Baridhara Diplomatic",
    thana: "Baridhara",
    latitude: 23.7990,
    longitude: 90.4265,
    floorLevel: 6,
    bedRooms: 4,
    bathRooms: 5,
    balconies: 3,
    carpetAreaSqft: 3250,
    isVerifiedLessor: true,
    landlordName: "Barrister Sabrina Karim",
    landlordTrustScore: 4.99,
    originalPrice: 158000,
    rating: 5.0,
    reviewsCount: 44,
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=1000&auto=format&fit=crop",
    ],
    amenities: ["Diplomatic Perimeter", "Waterfront Deck", "Lift", "Garage"],
    costBreakdown: {
      baseRent: 145000,
      serviceCharge: 18000,
      electricityBilling: "Prepaid DESCO Card",
      gasFee: 2160,
      gasSupplyType: "government_pipeline",
      wasaWaterFee: 2800,
      wasteCollectionFee: 500,
      broadbandInternetFee: 3000,
      securityDepositMonths: 3,
      advanceRentMonths: 1,
      estimatedGrossMonthlyCost: 171460,
    },
    nearestLandmark: {
      name: "Baridhara Diplomatic Park",
      distanceKm: 0.25,
      commuteMinutes: 4,
    },
  },
  {
    id: "prop-mirpur-02",
    title: "Mirpur-10 MRT Hub Executive Co-Living",
    subtitle: "5-minute walk to MRT-6 Mirpur-10 station with modular kitchen & bedrooms",
    mode: "shared_room",
    category: "shared",
    unitNumber: "Flat 5-D, Twin Pod",
    holdingNumber: "House 34",
    roadNumber: "Senpara Road 4",
    blockSector: "Mirpur-10 Edge",
    thana: "Mirpur",
    latitude: 23.8195,
    longitude: 90.3675,
    floorLevel: 5,
    bedRooms: 2,
    bathRooms: 1,
    balconies: 1,
    carpetAreaSqft: 360,
    isVerifiedLessor: true,
    landlordName: "Kazi Mahfuzur Rahman",
    landlordTrustScore: 4.89,
    originalPrice: 9600,
    rating: 4.8,
    reviewsCount: 53,
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560448075-cbc16bb4af8e?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=1000&auto=format&fit=crop",
    ],
    amenities: ["MRT-6 Walk", "Modular Kitchen", "CCTV", "Generator"],
    costBreakdown: {
      baseRent: 8200,
      serviceCharge: 1100,
      electricityBilling: "Prepaid DESCO Card",
      gasFee: 400,
      gasSupplyType: "government_pipeline",
      wasaWaterFee: 300,
      wasteCollectionFee: 100,
      broadbandInternetFee: 500,
      securityDepositMonths: 1,
      advanceRentMonths: 1,
      estimatedGrossMonthlyCost: 10600,
    },
    roommateSynergy: {
      compatibilityScore: 89,
      matchedFactors: ["Early MRT Commute", "Weekend Tidy Routine", "Non-smoker"],
      currentOccupantsCount: 2,
      totalSeatsCount: 3,
    },
    nearestLandmark: {
      name: "Mirpur-10 MRT-6 Station",
      distanceKm: 0.4,
      commuteMinutes: 5,
    },
  },
  {
    id: "prop-lalmatia-01",
    title: "Lalmatia Brick Terrace Scholars Lodge",
    subtitle: "Tree-lined Block D avenue apartment moments from Asad Gate & Road 27",
    mode: "shared_room",
    category: "shared",
    unitNumber: "Unit 4-A, Private Room",
    holdingNumber: "House 2/8",
    roadNumber: "Block D Main",
    blockSector: "Lalmatia Block D",
    thana: "Mohammadpur",
    latitude: 23.7565,
    longitude: 90.3680,
    floorLevel: 4,
    bedRooms: 1,
    bathRooms: 1,
    balconies: 1,
    carpetAreaSqft: 265,
    isVerifiedLessor: true,
    landlordName: "Mrs. Anwara Hossain",
    landlordTrustScore: 4.91,
    originalPrice: 12200,
    rating: 4.9,
    reviewsCount: 61,
    images: [
      "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585153490-76fb20a32601?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=1000&auto=format&fit=crop",
    ],
    amenities: ["Brick Terrace", "Study Lounge", "CCTV", "WASA Supply"],
    costBreakdown: {
      baseRent: 10500,
      serviceCharge: 1400,
      electricityBilling: "Prepaid DESCO Card",
      gasFee: 450,
      gasSupplyType: "government_pipeline",
      wasaWaterFee: 350,
      wasteCollectionFee: 100,
      broadbandInternetFee: 600,
      securityDepositMonths: 1,
      advanceRentMonths: 1,
      estimatedGrossMonthlyCost: 13400,
    },
    roommateSynergy: {
      compatibilityScore: 92,
      matchedFactors: ["Flexible Hours", "Tea & Books Vibe", "Clean Kitchen"],
      currentOccupantsCount: 2,
      totalSeatsCount: 3,
    },
    nearestLandmark: {
      name: "Dhanmondi 27 & Asad Gate",
      distanceKm: 0.65,
      commuteMinutes: 7,
    },
  },
  {
    "id": "prop-niketan-01",
    "title": "Niketan Block B Courtyard 3-Bed Flat",
    "subtitle": "Quiet tree-lined avenue steps from Hatirjheel boat terminal",
    "mode": "entire_apartment",
    "category": "apartment",
    "unitNumber": "Flat 3-B",
    "holdingNumber": "House 24",
    "roadNumber": "Road 5, Block B",
    "blockSector": "Niketan Block B",
    "thana": "Gulshan",
    "latitude": 23.7628,
    "longitude": 90.3982,
    "floorLevel": 3,
    "bedRooms": 3,
    "bathRooms": 3,
    "balconies": 2,
    "carpetAreaSqft": 1780,
    "isVerifiedLessor": true,
    "landlordName": "Md. Habibur Rahman",
    "landlordTrustScore": 4.91,
    "originalPrice": 51500,
    "rating": 4.7,
    "reviewsCount": 24,
    "images": [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 46000,
      "serviceCharge": 5200,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 1100,
      "wasteCollectionFee": 200,
      "broadbandInternetFee": 1400,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 54980
    },
    "nearestLandmark": {
      "name": "Hatirjheel Niketan Bridge",
      "distanceKm": 0.35,
      "commuteMinutes": 5
    }
  },
  {
    "id": "prop-niketan-02",
    "title": "Niketan Gate 1 Designers Studio Seat",
    "subtitle": "Sunlight-filled shared apartment tailored for media & tech creatives",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Unit 4-A, Private Pod",
    "holdingNumber": "House 18",
    "roadNumber": "Road 2, Block A",
    "blockSector": "Niketan Block A",
    "thana": "Gulshan",
    "latitude": 23.7873,
    "longitude": 90.4001,
    "floorLevel": 4,
    "bedRooms": 1,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 310,
    "isVerifiedLessor": true,
    "landlordName": "Farzana Islam",
    "landlordTrustScore": 4.89,
    "originalPrice": 15100,
    "rating": 4.8,
    "reviewsCount": 31,
    "images": [
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585153490-76fb20a32601?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 13500,
      "serviceCharge": 1800,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 500,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 350,
      "wasteCollectionFee": 150,
      "broadbandInternetFee": 700,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 17000
    },
    "nearestLandmark": {
      "name": "Gulshan-1 Link Rd",
      "distanceKm": 0.4,
      "commuteMinutes": 5
    },
    "roommateSynergy": {
      "compatibilityScore": 92,
      "matchedFactors": [
        "Creative Media Hub",
        "Rooftop Coffee Spot",
        "High-Speed Fiber"
      ],
      "currentOccupantsCount": 2,
      "totalSeatsCount": 3
    }
  },
  {
    "id": "prop-niketan-03",
    "title": "Niketan Lakefront Terrace 4-Bed",
    "subtitle": "Top-floor lakeside breeze residence with dedicated underground parking",
    "mode": "entire_apartment",
    "category": "lakefront",
    "unitNumber": "Flat 6-A",
    "holdingNumber": "House 49",
    "roadNumber": "Road 9, Block C",
    "blockSector": "Niketan Block C",
    "thana": "Gulshan",
    "latitude": 23.7745,
    "longitude": 90.4179,
    "floorLevel": 6,
    "bedRooms": 4,
    "bathRooms": 4,
    "balconies": 3,
    "carpetAreaSqft": 2250,
    "isVerifiedLessor": true,
    "landlordName": "Maj. (Retd.) Shahidul Karim",
    "landlordTrustScore": 4.96,
    "originalPrice": 69400,
    "rating": 4.9,
    "reviewsCount": 38,
    "images": [
      "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1631049035182-249067d7618e?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 62000,
      "serviceCharge": 7000,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 1400,
      "wasteCollectionFee": 250,
      "broadbandInternetFee": 1500,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 73230
    },
    "nearestLandmark": {
      "name": "Hatirjheel Plaza Loop",
      "distanceKm": 0.2,
      "commuteMinutes": 3
    }
  },
  {
    "id": "prop-niketan-04",
    "title": "Niketan Block D Executive Shared Suite",
    "subtitle": "Spacious double-desk co-living pod overlooking Niketan Lake walkway",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Suite 2-C, Window Room",
    "holdingNumber": "House 11",
    "roadNumber": "Road 12, Block D",
    "blockSector": "Niketan Block D",
    "thana": "Gulshan",
    "latitude": 23.7786,
    "longitude": 90.4128,
    "floorLevel": 2,
    "bedRooms": 2,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 380,
    "isVerifiedLessor": true,
    "landlordName": "Nusrat Jahan",
    "landlordTrustScore": 4.9,
    "originalPrice": 13400,
    "rating": 5.0,
    "reviewsCount": 45,
    "images": [
      "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 12000,
      "serviceCharge": 1600,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 450,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 350,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 700,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 15200
    },
    "nearestLandmark": {
      "name": "Gulshan South Ave",
      "distanceKm": 0.5,
      "commuteMinutes": 6
    },
    "roommateSynergy": {
      "compatibilityScore": 90,
      "matchedFactors": [
        "Software Engineers",
        "Quiet Hours 11PM",
        "Halal Kitchen"
      ],
      "currentOccupantsCount": 1,
      "totalSeatsCount": 2
    }
  },
  {
    "id": "prop-mohakhali-01",
    "title": "Mohakhali DOHS Lake Walk Family Flat",
    "subtitle": "Peaceful defense-enclave 3BHK facing lush canopy avenue",
    "mode": "entire_apartment",
    "category": "lakefront",
    "unitNumber": "Flat 4-B",
    "holdingNumber": "House 314",
    "roadNumber": "Road 21",
    "blockSector": "Mohakhali DOHS",
    "thana": "Mohakhali",
    "latitude": 23.7957,
    "longitude": 90.3952,
    "floorLevel": 4,
    "bedRooms": 3,
    "bathRooms": 3,
    "balconies": 2,
    "carpetAreaSqft": 1950,
    "isVerifiedLessor": true,
    "landlordName": "Col. (Retd.) Rezaul Karim",
    "landlordTrustScore": 4.98,
    "originalPrice": 65000,
    "rating": 4.7,
    "reviewsCount": 52,
    "images": [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1623050804066-42bcedb4e81d?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 58000,
      "serviceCharge": 6500,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 1200,
      "wasteCollectionFee": 250,
      "broadbandInternetFee": 1500,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 68530
    },
    "nearestLandmark": {
      "name": "Mohakhali DOHS Mosque & Park",
      "distanceKm": 0.25,
      "commuteMinutes": 4
    }
  },
  {
    "id": "prop-mohakhali-02",
    "title": "Mohakhali DOHS Diplomatic Duplex 5-A",
    "subtitle": "Modern renovated 4-bedroom corporate residence with twin lounge",
    "mode": "entire_apartment",
    "category": "penthouse",
    "unitNumber": "Duplex 5-A",
    "holdingNumber": "House 142",
    "roadNumber": "Road 9",
    "blockSector": "Mohakhali DOHS",
    "thana": "Mohakhali",
    "latitude": 23.7767,
    "longitude": 90.3891,
    "floorLevel": 5,
    "bedRooms": 4,
    "bathRooms": 4,
    "balconies": 3,
    "carpetAreaSqft": 2600,
    "isVerifiedLessor": true,
    "landlordName": "Engr. Tanvirul Haque",
    "landlordTrustScore": 4.97,
    "originalPrice": 98600,
    "rating": 4.8,
    "reviewsCount": 59,
    "images": [
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585152915-d208bec867a1?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 88000,
      "serviceCharge": 9500,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 2160,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 1800,
      "wasteCollectionFee": 350,
      "broadbandInternetFee": 2000,
      "securityDepositMonths": 3,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 103810
    },
    "nearestLandmark": {
      "name": "Banani Rail Crossing & Hub",
      "distanceKm": 0.6,
      "commuteMinutes": 7
    }
  },
  {
    "id": "prop-mohakhali-03",
    "title": "Mohakhali DOHS Quiet Analyst Co-Living",
    "subtitle": "Private study room in tranquil DOHS villa for policy & telecom analysts",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Suite 3-A, Annex Pod",
    "holdingNumber": "House 219",
    "roadNumber": "Road 15",
    "blockSector": "Mohakhali DOHS",
    "thana": "Mohakhali",
    "latitude": 23.7783,
    "longitude": 90.3845,
    "floorLevel": 3,
    "bedRooms": 1,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 300,
    "isVerifiedLessor": true,
    "landlordName": "Col. (Retd.) Rezaul Karim",
    "landlordTrustScore": 4.98,
    "originalPrice": 17400,
    "rating": 4.9,
    "reviewsCount": 66,
    "images": [
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560185008-b033106af5c3?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 15500,
      "serviceCharge": 2200,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 500,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 400,
      "wasteCollectionFee": 150,
      "broadbandInternetFee": 800,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 19550
    },
    "nearestLandmark": {
      "name": "Mohakhali Bus & Flyover Gate",
      "distanceKm": 0.5,
      "commuteMinutes": 6
    },
    "roommateSynergy": {
      "compatibilityScore": 93,
      "matchedFactors": [
        "Corporate Professionals",
        "24/7 Gate Security",
        "Jogging Track"
      ],
      "currentOccupantsCount": 2,
      "totalSeatsCount": 3
    }
  },
  {
    "id": "prop-aftabnagar-01",
    "title": "Aftabnagar Block B EWU Campus Residence",
    "subtitle": "South-facing bright student co-living flat 4 minutes from East West Univ",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Flat 4-C, Seat 1",
    "holdingNumber": "House 16",
    "roadNumber": "Road 3, Block B",
    "blockSector": "Aftabnagar Block B",
    "thana": "Badda",
    "latitude": 23.7562,
    "longitude": 90.4239,
    "floorLevel": 4,
    "bedRooms": 1,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 240,
    "isVerifiedLessor": true,
    "landlordName": "Md. Mizanur Rahman",
    "landlordTrustScore": 4.87,
    "originalPrice": 8700,
    "rating": 5.0,
    "reviewsCount": 73,
    "images": [
      "https://images.unsplash.com/photo-1556912167-f556f1f39fdf?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 7800,
      "serviceCharge": 1100,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 400,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 250,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 500,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 10150
    },
    "nearestLandmark": {
      "name": "East West University Main Gate",
      "distanceKm": 0.3,
      "commuteMinutes": 4
    },
    "roommateSynergy": {
      "compatibilityScore": 94,
      "matchedFactors": [
        "EWU Campus Walk",
        "Prepaid Meter",
        "Study Quiet Focus"
      ],
      "currentOccupantsCount": 3,
      "totalSeatsCount": 4
    }
  },
  {
    "id": "prop-aftabnagar-02",
    "title": "Aftabnagar Block C Lakeside Family 3BHK",
    "subtitle": "Open canal breeze 3-bedroom apartment with wide front veranda",
    "mode": "entire_apartment",
    "category": "lakefront",
    "unitNumber": "Flat 6-B",
    "holdingNumber": "Plot 42",
    "roadNumber": "Road 6, Block C",
    "blockSector": "Aftabnagar Block C",
    "thana": "Badda",
    "latitude": 23.774,
    "longitude": 90.436,
    "floorLevel": 6,
    "bedRooms": 3,
    "bathRooms": 3,
    "balconies": 3,
    "carpetAreaSqft": 1680,
    "isVerifiedLessor": true,
    "landlordName": "Syed Anwar Hossain",
    "landlordTrustScore": 4.89,
    "originalPrice": 35800,
    "rating": 4.7,
    "reviewsCount": 80,
    "images": [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 32000,
      "serviceCharge": 4000,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 900,
      "wasteCollectionFee": 200,
      "broadbandInternetFee": 1200,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 39380
    },
    "nearestLandmark": {
      "name": "Aftabnagar Central Lake Park",
      "distanceKm": 0.25,
      "commuteMinutes": 3
    }
  },
  {
    "id": "prop-badda-01",
    "title": "Merul Badda BRAC Univ Transit Suite",
    "subtitle": "Ultra-convenient single-bed co-living studio 2 minutes from BRACU",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Unit 5-B, Pod A",
    "holdingNumber": "House 58",
    "roadNumber": "Progotishoroni Link",
    "blockSector": "Middle Badda",
    "thana": "Badda",
    "latitude": 23.7595,
    "longitude": 90.4256,
    "floorLevel": 5,
    "bedRooms": 1,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 260,
    "isVerifiedLessor": true,
    "landlordName": "Alhaj Selim Mia",
    "landlordTrustScore": 4.86,
    "originalPrice": 10600,
    "rating": 4.8,
    "reviewsCount": 87,
    "images": [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 9500,
      "serviceCharge": 1300,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 450,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 300,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 600,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 12250
    },
    "nearestLandmark": {
      "name": "BRAC University Permanent Campus",
      "distanceKm": 0.2,
      "commuteMinutes": 2
    },
    "roommateSynergy": {
      "compatibilityScore": 91,
      "matchedFactors": [
        "BRACU 2m Walk",
        "Generator Backup",
        "Student Study Pod"
      ],
      "currentOccupantsCount": 2,
      "totalSeatsCount": 3
    }
  },
  {
    "id": "prop-badda-02",
    "title": "North Badda Lakeview 3-Bed Family Flat",
    "subtitle": "Sunlit corner family home overlooking Gulshan-Badda Link canal",
    "mode": "entire_apartment",
    "category": "lakefront",
    "unitNumber": "Flat 5-A",
    "holdingNumber": "House 12",
    "roadNumber": "Gudaraghat Road",
    "blockSector": "North Badda",
    "thana": "Badda",
    "latitude": 23.7781,
    "longitude": 90.4235,
    "floorLevel": 5,
    "bedRooms": 3,
    "bathRooms": 3,
    "balconies": 2,
    "carpetAreaSqft": 1550,
    "isVerifiedLessor": true,
    "landlordName": "Tahera Khatun",
    "landlordTrustScore": 4.88,
    "originalPrice": 38100,
    "rating": 4.9,
    "reviewsCount": 94,
    "images": [
      "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 34000,
      "serviceCharge": 4200,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 950,
      "wasteCollectionFee": 200,
      "broadbandInternetFee": 1200,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 41630
    },
    "nearestLandmark": {
      "name": "Gulshan-Badda Link Footbridge",
      "distanceKm": 0.3,
      "commuteMinutes": 4
    }
  },
  {
    "id": "prop-greenroad-01",
    "title": "Green Road Crescent 3-Bed Family Flat",
    "subtitle": "Central Dhaka family apartment steps from Square & Labaid hospitals",
    "mode": "entire_apartment",
    "category": "apartment",
    "unitNumber": "Flat 7-A",
    "holdingNumber": "House 44/C",
    "roadNumber": "Green Road Central",
    "blockSector": "Green Road",
    "thana": "Kalabagan",
    "latitude": 23.7517,
    "longitude": 90.3824,
    "floorLevel": 7,
    "bedRooms": 3,
    "bathRooms": 3,
    "balconies": 2,
    "carpetAreaSqft": 1720,
    "isVerifiedLessor": true,
    "landlordName": "Dr. Akhteruzzaman",
    "landlordTrustScore": 4.94,
    "originalPrice": 48200,
    "rating": 5.0,
    "reviewsCount": 101,
    "images": [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560448075-cbc16bb4af8e?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 43000,
      "serviceCharge": 5000,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 1100,
      "wasteCollectionFee": 200,
      "broadbandInternetFee": 1400,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 51780
    },
    "nearestLandmark": {
      "name": "Green Road & Panthapath Square",
      "distanceKm": 0.25,
      "commuteMinutes": 3
    }
  },
  {
    "id": "prop-greenroad-02",
    "title": "Green Corner Scholars & BUET Residency",
    "subtitle": "Organized quiet student residence along BUET & Dhaka Medical shuttle route",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Unit 4-D, Desk Seat",
    "holdingNumber": "House 19",
    "roadNumber": "Green Corner Road",
    "blockSector": "Green Road",
    "thana": "Kalabagan",
    "latitude": 23.7548,
    "longitude": 90.3813,
    "floorLevel": 4,
    "bedRooms": 1,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 235,
    "isVerifiedLessor": true,
    "landlordName": "Mahmudul Hasan",
    "landlordTrustScore": 4.89,
    "originalPrice": 9900,
    "rating": 4.7,
    "reviewsCount": 108,
    "images": [
      "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616137466211-f939a420be84?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560184897-ae75f418493e?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 8800,
      "serviceCharge": 1100,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 400,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 250,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 500,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 11150
    },
    "nearestLandmark": {
      "name": "Science Lab & Central Road",
      "distanceKm": 0.45,
      "commuteMinutes": 6
    },
    "roommateSynergy": {
      "compatibilityScore": 95,
      "matchedFactors": [
        "DU / BUET / DMC Hub",
        "Silence After 10PM",
        "RO Water"
      ],
      "currentOccupantsCount": 3,
      "totalSeatsCount": 4
    }
  },
  {
    "id": "prop-farmgate-01",
    "title": "Indira Road Farmgate MRT-6 Single Suite",
    "subtitle": "3-minute walk to Farmgate MRT-6 Station for corporate or student transit",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Room 3-B",
    "holdingNumber": "House 37",
    "roadNumber": "Indira Road",
    "blockSector": "Farmgate / Green Road",
    "thana": "Tejgaon",
    "latitude": 23.7443,
    "longitude": 90.3787,
    "floorLevel": 3,
    "bedRooms": 1,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 270,
    "isVerifiedLessor": true,
    "landlordName": "Md. Nazim Uddin",
    "landlordTrustScore": 4.9,
    "originalPrice": 12500,
    "rating": 4.8,
    "reviewsCount": 115,
    "images": [
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1599427303058-f04cbcf4756f?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 11200,
      "serviceCharge": 1500,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 450,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 350,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 600,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 14200
    },
    "nearestLandmark": {
      "name": "Farmgate MRT-6 Station",
      "distanceKm": 0.28,
      "commuteMinutes": 3
    },
    "roommateSynergy": {
      "compatibilityScore": 90,
      "matchedFactors": [
        "Farmgate MRT-6",
        "Central Transit",
        "Non-smoker"
      ],
      "currentOccupantsCount": 2,
      "totalSeatsCount": 3
    }
  },
  {
    "id": "prop-nikunja-01",
    "title": "Nikunja-2 Garden Block Modern 3-Bed",
    "subtitle": "Peaceful tree-shaded street next to Le Meridien & Airport transit",
    "mode": "entire_apartment",
    "category": "apartment",
    "unitNumber": "Flat 3-A",
    "holdingNumber": "House 14",
    "roadNumber": "Road 8, Nikunja-2",
    "blockSector": "Nikunja-2",
    "thana": "Khilkhet",
    "latitude": 23.8249,
    "longitude": 90.4245,
    "floorLevel": 3,
    "bedRooms": 3,
    "bathRooms": 3,
    "balconies": 2,
    "carpetAreaSqft": 1690,
    "isVerifiedLessor": true,
    "landlordName": "Engr. Ashraful Alam",
    "landlordTrustScore": 4.92,
    "originalPrice": 41400,
    "rating": 4.9,
    "reviewsCount": 122,
    "images": [
      "https://images.unsplash.com/photo-1576941089067-2de3c901e126?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556912167-f556f1f39fdf?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 37000,
      "serviceCharge": 4200,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 950,
      "wasteCollectionFee": 200,
      "broadbandInternetFee": 1200,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 44630
    },
    "nearestLandmark": {
      "name": "Kuril Flyover & Airport Rd",
      "distanceKm": 0.5,
      "commuteMinutes": 6
    }
  },
  {
    "id": "prop-nikunja-02",
    "title": "Nikunja-2 AIUB & Tech Corridor Room Pod",
    "subtitle": "Quiet shared apartment curated for AIUB CS & Uttara professionals",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Suite 4-B, Single Bed",
    "holdingNumber": "House 29",
    "roadNumber": "Road 15, Nikunja-2",
    "blockSector": "Nikunja-2",
    "thana": "Khilkhet",
    "latitude": 23.8345,
    "longitude": 90.4234,
    "floorLevel": 4,
    "bedRooms": 1,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 250,
    "isVerifiedLessor": true,
    "landlordName": "Engr. Ashraful Alam",
    "landlordTrustScore": 4.92,
    "originalPrice": 9500,
    "rating": 5.0,
    "reviewsCount": 129,
    "images": [
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 8500,
      "serviceCharge": 1100,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 400,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 250,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 500,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 10850
    },
    "nearestLandmark": {
      "name": "Kuril Bishwa Road & AIUB",
      "distanceKm": 0.8,
      "commuteMinutes": 7
    },
    "roommateSynergy": {
      "compatibilityScore": 91,
      "matchedFactors": [
        "AIUB / Kuratoli 5m",
        "Quiet Neighborhood",
        "Fiber Included"
      ],
      "currentOccupantsCount": 2,
      "totalSeatsCount": 3
    }
  },
  {
    "id": "prop-bailey-01",
    "title": "Bailey Road Heritage Garden 3-Bed Flat",
    "subtitle": "Classic wide-veranda residence behind Viqarunnisa Noon campus & Natok Sarani",
    "mode": "entire_apartment",
    "category": "apartment",
    "unitNumber": "Flat 4-A",
    "holdingNumber": "House 17",
    "roadNumber": "New Bailey Road",
    "blockSector": "Bailey Road",
    "thana": "Ramna",
    "latitude": 23.7484,
    "longitude": 90.4113,
    "floorLevel": 4,
    "bedRooms": 3,
    "bathRooms": 3,
    "balconies": 3,
    "carpetAreaSqft": 1890,
    "isVerifiedLessor": true,
    "landlordName": "Syed Golam Kibria",
    "landlordTrustScore": 4.95,
    "originalPrice": 54900,
    "rating": 4.7,
    "reviewsCount": 26,
    "images": [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 49000,
      "serviceCharge": 5500,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 1200,
      "wasteCollectionFee": 250,
      "broadbandInternetFee": 1400,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 58430
    },
    "nearestLandmark": {
      "name": "Bailey Road & Ramna Park",
      "distanceKm": 0.3,
      "commuteMinutes": 4
    }
  },
  {
    "id": "prop-bailey-02",
    "title": "Shantinagar Twin-Access Female Student Suite",
    "subtitle": "High-security guarded apartment reserved for female medical & DU scholars",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Unit 6-B, Twin Desk",
    "holdingNumber": "House 88",
    "roadNumber": "Siddheswari Lane",
    "blockSector": "Bailey Road / Shantinagar",
    "thana": "Ramna",
    "latitude": 23.7577,
    "longitude": 90.4112,
    "floorLevel": 6,
    "bedRooms": 2,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 320,
    "isVerifiedLessor": true,
    "landlordName": "Mrs. Nasreen Sultana",
    "landlordTrustScore": 4.96,
    "originalPrice": 10300,
    "rating": 4.8,
    "reviewsCount": 33,
    "images": [
      "https://images.unsplash.com/photo-1631049035182-249067d7618e?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617103996702-96ff29b1c467?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 9200,
      "serviceCharge": 1200,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 400,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 300,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 600,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 11800
    },
    "nearestLandmark": {
      "name": "Viqarunnisa & Siddheswari",
      "distanceKm": 0.2,
      "commuteMinutes": 3
    },
    "roommateSynergy": {
      "compatibilityScore": 96,
      "matchedFactors": [
        "Female Verified Building",
        "CCTV Gatekeeper",
        "DU 8m Rickshaw"
      ],
      "currentOccupantsCount": 2,
      "totalSeatsCount": 3
    }
  },
  {
    "id": "prop-wari-01",
    "title": "Wari Rankin Street Heritage Family 4-Bed",
    "subtitle": "Spacious Old Dhaka premier family residence overlooking Baldwin park",
    "mode": "entire_apartment",
    "category": "apartment",
    "unitNumber": "Flat 5-B",
    "holdingNumber": "House 31",
    "roadNumber": "Rankin Street",
    "blockSector": "Wari Rankin St",
    "thana": "Wari",
    "latitude": 23.7327,
    "longitude": 90.4288,
    "floorLevel": 5,
    "bedRooms": 4,
    "bathRooms": 4,
    "balconies": 3,
    "carpetAreaSqft": 2100,
    "isVerifiedLessor": true,
    "landlordName": "Haji Abdul Mannan",
    "landlordTrustScore": 4.91,
    "originalPrice": 49300,
    "rating": 4.9,
    "reviewsCount": 40,
    "images": [
      "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 44000,
      "serviceCharge": 4800,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 1100,
      "wasteCollectionFee": 200,
      "broadbandInternetFee": 1300,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 52480
    },
    "nearestLandmark": {
      "name": "Baldwin Garden & Motijheel",
      "distanceKm": 0.9,
      "commuteMinutes": 9
    }
  },
  {
    "id": "prop-khilgaon-01",
    "title": "Khilgaon Block C Cafeteria Strip 3-Bed",
    "subtitle": "Lively family flat steps from Taltola Market, schools, and Kamalapur transit",
    "mode": "entire_apartment",
    "category": "apartment",
    "unitNumber": "Flat 4-C",
    "holdingNumber": "House 412/B",
    "roadNumber": "Road 5, Block C",
    "blockSector": "Khilgaon Block C",
    "thana": "Khilgaon",
    "latitude": 23.7488,
    "longitude": 90.4175,
    "floorLevel": 4,
    "bedRooms": 3,
    "bathRooms": 3,
    "balconies": 2,
    "carpetAreaSqft": 1520,
    "isVerifiedLessor": true,
    "landlordName": "Md. Shafiqur Rahman",
    "landlordTrustScore": 4.88,
    "originalPrice": 32500,
    "rating": 5.0,
    "reviewsCount": 47,
    "images": [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617103996702-96ff29b1c467?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 29000,
      "serviceCharge": 3500,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 850,
      "wasteCollectionFee": 200,
      "broadbandInternetFee": 1100,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 35730
    },
    "nearestLandmark": {
      "name": "Khilgaon Taltola City Park",
      "distanceKm": 0.3,
      "commuteMinutes": 4
    }
  },
  {
    "id": "prop-dhanmondi-03",
    "title": "Dhanmondi Road 27 Sunlit Corner 3-Bed",
    "subtitle": "Airy 3-bedroom residence steps from Rapa Plaza, Asad Gate & lakeside",
    "mode": "entire_apartment",
    "category": "apartment",
    "unitNumber": "Flat 6-A",
    "holdingNumber": "House 21",
    "roadNumber": "Road 27 (Old)",
    "blockSector": "Dhanmondi R/A",
    "thana": "Dhanmondi",
    "latitude": 23.7584,
    "longitude": 90.3868,
    "floorLevel": 6,
    "bedRooms": 3,
    "bathRooms": 3,
    "balconies": 2,
    "carpetAreaSqft": 1980,
    "isVerifiedLessor": true,
    "landlordName": "Barrister Zahirul Haque",
    "landlordTrustScore": 4.95,
    "originalPrice": 58200,
    "rating": 4.7,
    "reviewsCount": 54,
    "images": [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 52000,
      "serviceCharge": 6000,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 1200,
      "wasteCollectionFee": 250,
      "broadbandInternetFee": 1500,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 62030
    },
    "nearestLandmark": {
      "name": "Dhanmondi 27 & Sobhanbag",
      "distanceKm": 0.2,
      "commuteMinutes": 3
    }
  },
  {
    "id": "prop-dhanmondi-04",
    "title": "Dhanmondi Road 4 Lakeside Brick Studio",
    "subtitle": "Charming single-occupant quiet study suite overlooking banyan tree courtyard",
    "mode": "shared_room",
    "category": "lakefront",
    "unitNumber": "Unit 2-A, Garden Room",
    "holdingNumber": "House 11",
    "roadNumber": "Road 4",
    "blockSector": "Dhanmondi R/A",
    "thana": "Dhanmondi",
    "latitude": 23.752,
    "longitude": 90.3857,
    "floorLevel": 2,
    "bedRooms": 1,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 290,
    "isVerifiedLessor": true,
    "landlordName": "Alhaj Rafiqul Islam",
    "landlordTrustScore": 4.95,
    "originalPrice": 12900,
    "rating": 4.8,
    "reviewsCount": 61,
    "images": [
      "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 11500,
      "serviceCharge": 1400,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 450,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 350,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 600,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 14400
    },
    "nearestLandmark": {
      "name": "LabAid & Dhanmondi Lake",
      "distanceKm": 0.3,
      "commuteMinutes": 4
    },
    "roommateSynergy": {
      "compatibilityScore": 93,
      "matchedFactors": [
        "Dhanmondi Lake Walk",
        "Strict Quiet Policy",
        "Backup Solar"
      ],
      "currentOccupantsCount": 2,
      "totalSeatsCount": 3
    }
  },
  {
    "id": "prop-dhanmondi-06",
    "title": "Dhanmondi Road 12A Twin-Pod Medical Suites",
    "subtitle": "Verified flat sharing tailored for DMC & BSMMU postgrad medical residents",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Flat 3-C, Seat B",
    "holdingNumber": "House 32",
    "roadNumber": "Road 12A",
    "blockSector": "Dhanmondi R/A",
    "thana": "Dhanmondi",
    "latitude": 23.733,
    "longitude": 90.3751,
    "floorLevel": 3,
    "bedRooms": 2,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 340,
    "isVerifiedLessor": true,
    "landlordName": "Prof. Nazrul Islam Bhuiyan",
    "landlordTrustScore": 4.96,
    "originalPrice": 11400,
    "rating": 4.9,
    "reviewsCount": 68,
    "images": [
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 10200,
      "serviceCharge": 1300,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 450,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 300,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 600,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 12950
    },
    "nearestLandmark": {
      "name": "Dhanmondi Lake Rabindra Sarobar",
      "distanceKm": 0.3,
      "commuteMinutes": 4
    },
    "roommateSynergy": {
      "compatibilityScore": 92,
      "matchedFactors": [
        "Medical PG Fellows",
        "24/7 Quiet Shift Schedule",
        "Laundry Included"
      ],
      "currentOccupantsCount": 1,
      "totalSeatsCount": 2
    }
  },
  {
    "id": "prop-bashundhara-03",
    "title": "Bashundhara Block B Minimalist Single Pod",
    "subtitle": "Sunlit private bedroom with study nook 5 minutes from Jamuna Future Park",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Flat 4-B, Single Room",
    "holdingNumber": "Plot 112",
    "roadNumber": "Road 6, Block B",
    "blockSector": "Bashundhara R/A",
    "thana": "Vatara",
    "latitude": 23.8235,
    "longitude": 90.4315,
    "floorLevel": 4,
    "bedRooms": 1,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 260,
    "isVerifiedLessor": true,
    "landlordName": "Tahmina Begum",
    "landlordTrustScore": 4.88,
    "originalPrice": 10300,
    "rating": 5.0,
    "reviewsCount": 75,
    "images": [
      "https://images.unsplash.com/photo-1560448075-cbc16bb4af8e?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576941089067-2de3c901e126?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 9200,
      "serviceCharge": 1200,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 400,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 300,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 600,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 11800
    },
    "nearestLandmark": {
      "name": "Jamuna Future Park Gate",
      "distanceKm": 0.45,
      "commuteMinutes": 5
    },
    "roommateSynergy": {
      "compatibilityScore": 92,
      "matchedFactors": [
        "NSU / JFP Walk",
        "Dedicated Fibre",
        "Generator 24/7"
      ],
      "currentOccupantsCount": 2,
      "totalSeatsCount": 3
    }
  },
  {
    "id": "prop-bashundhara-04",
    "title": "Bashundhara Block D Executive 3-Bed Home",
    "subtitle": "Bright open-plan kitchen 3BHK for faculty & Evercare physicians",
    "mode": "entire_apartment",
    "category": "apartment",
    "unitNumber": "Flat 5-B",
    "holdingNumber": "Plot 189",
    "roadNumber": "Road 10, Block D",
    "blockSector": "Bashundhara R/A",
    "thana": "Vatara",
    "latitude": 23.8212,
    "longitude": 90.4239,
    "floorLevel": 5,
    "bedRooms": 3,
    "bathRooms": 3,
    "balconies": 2,
    "carpetAreaSqft": 1840,
    "isVerifiedLessor": true,
    "landlordName": "Dr. Shamsul Haque Talukder",
    "landlordTrustScore": 4.94,
    "originalPrice": 51500,
    "rating": 4.7,
    "reviewsCount": 82,
    "images": [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512916194211-3f2b7f5f7de3?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 46000,
      "serviceCharge": 5500,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 1200,
      "wasteCollectionFee": 200,
      "broadbandInternetFee": 1400,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 55380
    },
    "nearestLandmark": {
      "name": "NSU South Gate & Apollo Rd",
      "distanceKm": 0.5,
      "commuteMinutes": 6
    }
  },
  {
    "id": "prop-bashundhara-05",
    "title": "Bashundhara Block F Scholars Co-Living Loft",
    "subtitle": "3-seat academic apartment with high-ergonomics chairs & common lounge",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Unit 6-A, Study Bay",
    "holdingNumber": "Plot 404",
    "roadNumber": "Road 7, Block F",
    "blockSector": "Bashundhara R/A",
    "thana": "Vatara",
    "latitude": 23.8303,
    "longitude": 90.4263,
    "floorLevel": 6,
    "bedRooms": 3,
    "bathRooms": 2,
    "balconies": 2,
    "carpetAreaSqft": 540,
    "isVerifiedLessor": true,
    "landlordName": "Engr. Kamrul Hasan",
    "landlordTrustScore": 4.9,
    "originalPrice": 8300,
    "rating": 4.8,
    "reviewsCount": 89,
    "images": [
      "https://images.unsplash.com/photo-1556912167-f556f1f39fdf?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585152915-d208bec867a1?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585153490-76fb20a32601?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 7400,
      "serviceCharge": 1000,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 350,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 250,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 500,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 9600
    },
    "nearestLandmark": {
      "name": "IUB & North South Campus",
      "distanceKm": 0.7,
      "commuteMinutes": 8
    },
    "roommateSynergy": {
      "compatibilityScore": 95,
      "matchedFactors": [
        "3-Seat Study Trio",
        "Quiet Exam Culture",
        "Prepaid DESCO"
      ],
      "currentOccupantsCount": 2,
      "totalSeatsCount": 3
    }
  },
  {
    "id": "prop-gulshan-03",
    "title": "Gulshan-2 Road 71 South Avenue Terrace 4BHK",
    "subtitle": "Expansive corporate family flat with chef island & soundproof balcony doors",
    "mode": "entire_apartment",
    "category": "penthouse",
    "unitNumber": "Flat 6-B",
    "holdingNumber": "House 26",
    "roadNumber": "Road 71",
    "blockSector": "Gulshan-2",
    "thana": "Gulshan",
    "latitude": 23.7823,
    "longitude": 90.4027,
    "floorLevel": 6,
    "bedRooms": 4,
    "bathRooms": 4,
    "balconies": 3,
    "carpetAreaSqft": 2950,
    "isVerifiedLessor": true,
    "landlordName": "Khandakar Mahbub Alam",
    "landlordTrustScore": 5.0,
    "originalPrice": 151200,
    "rating": 4.9,
    "reviewsCount": 96,
    "images": [
      "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 135000,
      "serviceCharge": 16000,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 2160,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 2400,
      "wasteCollectionFee": 400,
      "broadbandInternetFee": 2500,
      "securityDepositMonths": 3,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 158460
    },
    "nearestLandmark": {
      "name": "Gulshan-2 Unimart & Park",
      "distanceKm": 0.35,
      "commuteMinutes": 4
    }
  },
  {
    "id": "prop-gulshan-04",
    "title": "Gulshan-1 Road 27 Sunlit 2-Bed Boutique Flat",
    "subtitle": "Contemporary 2BHK ideal for NGO directors and international diplomats",
    "mode": "entire_apartment",
    "category": "apartment",
    "unitNumber": "Flat 4-A",
    "holdingNumber": "House 19",
    "roadNumber": "Road 27",
    "blockSector": "Gulshan-1",
    "thana": "Gulshan",
    "latitude": 23.7744,
    "longitude": 90.427,
    "floorLevel": 4,
    "bedRooms": 2,
    "bathRooms": 2,
    "balconies": 2,
    "carpetAreaSqft": 1580,
    "isVerifiedLessor": true,
    "landlordName": "Mrs. Parveen Akhter",
    "landlordTrustScore": 4.96,
    "originalPrice": 87400,
    "rating": 5.0,
    "reviewsCount": 103,
    "images": [
      "https://images.unsplash.com/photo-1617103996702-96ff29b1c467?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 78000,
      "serviceCharge": 9000,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 1600,
      "wasteCollectionFee": 300,
      "broadbandInternetFee": 2000,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 91980
    },
    "nearestLandmark": {
      "name": "Gulshan-1 DCC & Lake",
      "distanceKm": 0.4,
      "commuteMinutes": 5
    }
  },
  {
    "id": "prop-gulshan-05",
    "title": "Gulshan Avenue Private Executive Room Pod",
    "subtitle": "Refined en-suite bedroom in tranquil corporate residence near Westin",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Suite 7-A, Room 2",
    "holdingNumber": "House 44",
    "roadNumber": "Road 45",
    "blockSector": "Gulshan-2",
    "thana": "Gulshan",
    "latitude": 23.7905,
    "longitude": 90.4164,
    "floorLevel": 7,
    "bedRooms": 1,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 350,
    "isVerifiedLessor": true,
    "landlordName": "Mrs. Parveen Akhter",
    "landlordTrustScore": 4.96,
    "originalPrice": 23500,
    "rating": 4.7,
    "reviewsCount": 110,
    "images": [
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 21000,
      "serviceCharge": 3000,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 600,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 500,
      "wasteCollectionFee": 150,
      "broadbandInternetFee": 1000,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 26250
    },
    "nearestLandmark": {
      "name": "The Westin & Gulshan Circle 2",
      "distanceKm": 0.3,
      "commuteMinutes": 4
    },
    "roommateSynergy": {
      "compatibilityScore": 94,
      "matchedFactors": [
        "Investment Bankers",
        "Westin Circle Walk",
        "Housekeeping Weekly"
      ],
      "currentOccupantsCount": 1,
      "totalSeatsCount": 2
    }
  },
  {
    "id": "prop-banani-03",
    "title": "Banani DOHS Road 4 Diplomatic Villa Flat",
    "subtitle": "Serene tree-lined DOHS residence with private lift lobby & guard post",
    "mode": "entire_apartment",
    "category": "penthouse",
    "unitNumber": "Flat 3-A",
    "holdingNumber": "House 68",
    "roadNumber": "Road 4",
    "blockSector": "Banani DOHS",
    "thana": "Banani",
    "latitude": 23.8081,
    "longitude": 90.4023,
    "floorLevel": 3,
    "bedRooms": 4,
    "bathRooms": 4,
    "balconies": 3,
    "carpetAreaSqft": 2500,
    "isVerifiedLessor": true,
    "landlordName": "Gen. (Retd.) Altaf Hossain",
    "landlordTrustScore": 4.98,
    "originalPrice": 103000,
    "rating": 4.8,
    "reviewsCount": 117,
    "images": [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1631049035182-249067d7618e?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 92000,
      "serviceCharge": 10000,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 2160,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 1800,
      "wasteCollectionFee": 350,
      "broadbandInternetFee": 2000,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 108310
    },
    "nearestLandmark": {
      "name": "Banani DOHS Central Park",
      "distanceKm": 0.25,
      "commuteMinutes": 3
    }
  },
  {
    "id": "prop-banani-04",
    "title": "Banani Road 17 Sunny Co-Living Lounge",
    "subtitle": "Co-living studio 2 minutes off Kemal Ataturk Ave with weekly cleaning",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Unit 5-B, Pod 2",
    "holdingNumber": "House 41",
    "roadNumber": "Road 17",
    "blockSector": "Banani",
    "thana": "Banani",
    "latitude": 23.8077,
    "longitude": 90.4012,
    "floorLevel": 5,
    "bedRooms": 1,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 300,
    "isVerifiedLessor": true,
    "landlordName": "Tahmina Begum",
    "landlordTrustScore": 4.88,
    "originalPrice": 16800,
    "rating": 4.9,
    "reviewsCount": 124,
    "images": [
      "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 15000,
      "serviceCharge": 2000,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 500,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 400,
      "wasteCollectionFee": 150,
      "broadbandInternetFee": 800,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 18850
    },
    "nearestLandmark": {
      "name": "Kemal Ataturk Ave & Sheraton",
      "distanceKm": 0.2,
      "commuteMinutes": 3
    },
    "roommateSynergy": {
      "compatibilityScore": 91,
      "matchedFactors": [
        "Tech Founders",
        "Cafes Walkable",
        "Optical Fiber"
      ],
      "currentOccupantsCount": 2,
      "totalSeatsCount": 3
    }
  },
  {
    "id": "prop-mirpur-03",
    "title": "Mirpur DOHS Avenue 5 Lake Park 4-Bed",
    "subtitle": "Expansive gated 4-bedroom home facing DOHS jogging park & lakeside",
    "mode": "entire_apartment",
    "category": "lakefront",
    "unitNumber": "Flat 5-A",
    "holdingNumber": "House 412",
    "roadNumber": "Avenue 5",
    "blockSector": "Mirpur DOHS",
    "thana": "Mirpur",
    "latitude": 23.8322,
    "longitude": 90.3601,
    "floorLevel": 5,
    "bedRooms": 4,
    "bathRooms": 4,
    "balconies": 3,
    "carpetAreaSqft": 2280,
    "isVerifiedLessor": true,
    "landlordName": "Col. (Retd.) Shamim Ahmed",
    "landlordTrustScore": 4.96,
    "originalPrice": 49300,
    "rating": 5.0,
    "reviewsCount": 131,
    "images": [
      "https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1623050804066-42bcedb4e81d?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 44000,
      "serviceCharge": 5000,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 1200,
      "wasteCollectionFee": 200,
      "broadbandInternetFee": 1400,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 52880
    },
    "nearestLandmark": {
      "name": "Mirpur DOHS Lake Park",
      "distanceKm": 0.2,
      "commuteMinutes": 3
    }
  },
  {
    "id": "prop-mirpur-04",
    "title": "Mirpur DOHS Avenue 2 Quiet Scholars Pod",
    "subtitle": "High-security clean study room steps from BUP campus & DOHS gate",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Unit 2-B, BUP Room",
    "holdingNumber": "House 188",
    "roadNumber": "Avenue 2",
    "blockSector": "Mirpur DOHS",
    "thana": "Mirpur",
    "latitude": 23.8328,
    "longitude": 90.363,
    "floorLevel": 2,
    "bedRooms": 1,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 270,
    "isVerifiedLessor": true,
    "landlordName": "Col. (Retd.) Shamim Ahmed",
    "landlordTrustScore": 4.96,
    "originalPrice": 10600,
    "rating": 4.7,
    "reviewsCount": 28,
    "images": [
      "https://images.unsplash.com/photo-1560448075-cbc16bb4af8e?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 9500,
      "serviceCharge": 1200,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 400,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 300,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 500,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 12000
    },
    "nearestLandmark": {
      "name": "BUP Campus & DOHS Main Gate",
      "distanceKm": 0.3,
      "commuteMinutes": 4
    },
    "roommateSynergy": {
      "compatibilityScore": 95,
      "matchedFactors": [
        "BUP 3m Walk",
        "Gated Security",
        "Early Bird Quiet"
      ],
      "currentOccupantsCount": 1,
      "totalSeatsCount": 2
    }
  },
  {
    "id": "prop-mirpur-06",
    "title": "Mirpur-11 Benarasi Garden 2-Seat Pod",
    "subtitle": "Organized clean bachelor co-living steps from Mirpur-11 MRT-6 elevator",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Unit 4-A, Dual Pod",
    "holdingNumber": "House 14",
    "roadNumber": "Avenue 4, Mirpur-11",
    "blockSector": "Mirpur-11",
    "thana": "Mirpur",
    "latitude": 23.8214,
    "longitude": 90.3833,
    "floorLevel": 4,
    "bedRooms": 2,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 350,
    "isVerifiedLessor": true,
    "landlordName": "Kazi Mahfuzur Rahman",
    "landlordTrustScore": 4.89,
    "originalPrice": 8700,
    "rating": 4.8,
    "reviewsCount": 35,
    "images": [
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 7800,
      "serviceCharge": 1000,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 400,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 250,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 500,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 10050
    },
    "nearestLandmark": {
      "name": "Mirpur-11 MRT-6 Station",
      "distanceKm": 0.3,
      "commuteMinutes": 4
    },
    "roommateSynergy": {
      "compatibilityScore": 90,
      "matchedFactors": [
        "Mirpur-11 Metro",
        "Bright Balconies",
        "Non-smoker"
      ],
      "currentOccupantsCount": 2,
      "totalSeatsCount": 3
    }
  },
  {
    "id": "prop-uttara-03",
    "title": "Uttara Sector 7 Lakeside Park Family 3-Bed",
    "subtitle": "Lush Sector 7 quiet lane home overlooking Uttara Lake & Rabindra Sarani",
    "mode": "entire_apartment",
    "category": "lakefront",
    "unitNumber": "Flat 5-B",
    "holdingNumber": "House 34",
    "roadNumber": "Road 19, Sector 7",
    "blockSector": "Sector 7",
    "thana": "Uttara",
    "latitude": 23.8755,
    "longitude": 90.4017,
    "floorLevel": 5,
    "bedRooms": 3,
    "bathRooms": 3,
    "balconies": 2,
    "carpetAreaSqft": 1880,
    "isVerifiedLessor": true,
    "landlordName": "Mrs. Dilruba Yasmin",
    "landlordTrustScore": 4.94,
    "originalPrice": 51500,
    "rating": 4.9,
    "reviewsCount": 42,
    "images": [
      "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1631049552057-403cdb8f0658?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 46000,
      "serviceCharge": 5200,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 1100,
      "wasteCollectionFee": 200,
      "broadbandInternetFee": 1400,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 54980
    },
    "nearestLandmark": {
      "name": "Uttara Lake & Center MRT",
      "distanceKm": 0.3,
      "commuteMinutes": 4
    }
  },
  {
    "id": "prop-uttara-05",
    "title": "Uttara Sector 13 Aviation & Metro Single Pod",
    "subtitle": "Private sunlit study bedroom 5 minutes from Uttara Center MRT-6",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Unit 4-D, Studio Pod",
    "holdingNumber": "House 22",
    "roadNumber": "Garib-e-Newaz Ave",
    "blockSector": "Sector 13",
    "thana": "Uttara",
    "latitude": 23.8749,
    "longitude": 90.3792,
    "floorLevel": 4,
    "bedRooms": 1,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 260,
    "isVerifiedLessor": true,
    "landlordName": "Brig. Gen. (Retd.) Tariqul Islam",
    "landlordTrustScore": 4.98,
    "originalPrice": 10300,
    "rating": 5.0,
    "reviewsCount": 49,
    "images": [
      "https://images.unsplash.com/photo-1631049035182-249067d7618e?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616137466211-f939a420be84?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 9200,
      "serviceCharge": 1200,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 400,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 300,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 600,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 11800
    },
    "nearestLandmark": {
      "name": "Uttara Center MRT-6 Station",
      "distanceKm": 0.45,
      "commuteMinutes": 5
    },
    "roommateSynergy": {
      "compatibilityScore": 93,
      "matchedFactors": [
        "Center MRT Walk",
        "Quiet Residential Block",
        "Airy Veranda"
      ],
      "currentOccupantsCount": 1,
      "totalSeatsCount": 2
    }
  },
  {
    "id": "prop-baridhara-02",
    "title": "Baridhara DOHS Eastern Avenue 4-Bed Family",
    "subtitle": "Quiet diplomatic-adjacent gated 4BHK with shaded garden courtyard",
    "mode": "entire_apartment",
    "category": "apartment",
    "unitNumber": "Flat 3-B",
    "holdingNumber": "House 214",
    "roadNumber": "Eastern Road, DOHS",
    "blockSector": "Baridhara DOHS",
    "thana": "Baridhara",
    "latitude": 23.8076,
    "longitude": 90.415,
    "floorLevel": 3,
    "bedRooms": 4,
    "bathRooms": 4,
    "balconies": 3,
    "carpetAreaSqft": 2450,
    "isVerifiedLessor": true,
    "landlordName": "Maj. Gen. (Retd.) Enamul Haque",
    "landlordTrustScore": 4.99,
    "originalPrice": 87400,
    "rating": 4.7,
    "reviewsCount": 56,
    "images": [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 78000,
      "serviceCharge": 8500,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 1600,
      "wasteCollectionFee": 300,
      "broadbandInternetFee": 1800,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 91280
    },
    "nearestLandmark": {
      "name": "Baridhara DOHS Gate & JFP",
      "distanceKm": 0.5,
      "commuteMinutes": 6
    }
  },
  {
    "id": "prop-baridhara-04",
    "title": "Baridhara Diplomatic Enclave Guest Suite",
    "subtitle": "Secure furnished room within quiet embassy zone residence for visiting researchers",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Suite 4-A, Private Bay",
    "holdingNumber": "House 19",
    "roadNumber": "Park Road",
    "blockSector": "Baridhara Diplomatic",
    "thana": "Baridhara",
    "latitude": 23.7915,
    "longitude": 90.4264,
    "floorLevel": 4,
    "bedRooms": 1,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 360,
    "isVerifiedLessor": true,
    "landlordName": "Barrister Sabrina Karim",
    "landlordTrustScore": 4.99,
    "originalPrice": 26900,
    "rating": 4.8,
    "reviewsCount": 63,
    "images": [
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1599427303058-f04cbcf4756f?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 24000,
      "serviceCharge": 3200,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 600,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 500,
      "wasteCollectionFee": 150,
      "broadbandInternetFee": 1000,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 29450
    },
    "nearestLandmark": {
      "name": "Baridhara Park Road",
      "distanceKm": 0.2,
      "commuteMinutes": 3
    },
    "roommateSynergy": {
      "compatibilityScore": 95,
      "matchedFactors": [
        "Embassy Security Zone",
        "Serene Park Walk",
        "Housekeeping"
      ],
      "currentOccupantsCount": 1,
      "totalSeatsCount": 2
    }
  },
  {
    "id": "prop-lalmatia-02",
    "title": "Lalmatia Block B Banyan Court 3-Bed Flat",
    "subtitle": "Classic wide-living family flat along tranquil redbrick Lalmatia block",
    "mode": "entire_apartment",
    "category": "apartment",
    "unitNumber": "Flat 3-B",
    "holdingNumber": "House 4/11",
    "roadNumber": "Block B Main Road",
    "blockSector": "Lalmatia Block B",
    "thana": "Mohammadpur",
    "latitude": 23.7663,
    "longitude": 90.3643,
    "floorLevel": 3,
    "bedRooms": 3,
    "bathRooms": 3,
    "balconies": 2,
    "carpetAreaSqft": 1820,
    "isVerifiedLessor": true,
    "landlordName": "Mrs. Anwara Hossain",
    "landlordTrustScore": 4.91,
    "originalPrice": 50400,
    "rating": 4.9,
    "reviewsCount": 70,
    "images": [
      "https://images.unsplash.com/photo-1576941089067-2de3c901e126?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560448075-cbc16bb4af8e?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 45000,
      "serviceCharge": 4800,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 1100,
      "wasteCollectionFee": 200,
      "broadbandInternetFee": 1300,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 53480
    },
    "nearestLandmark": {
      "name": "Lalmatia Aarong & Asad Gate",
      "distanceKm": 0.35,
      "commuteMinutes": 4
    }
  },
  {
    "id": "prop-mohammadpur-02",
    "title": "Japan Garden City Sunlit Tower 3-Bed",
    "subtitle": "Gated multi-tower community apartment with play park, mosque & pharmacy",
    "mode": "entire_apartment",
    "category": "apartment",
    "unitNumber": "Tower 8, Flat 7-C",
    "holdingNumber": "Plot 1",
    "roadNumber": "Ring Road",
    "blockSector": "Japan Garden City",
    "thana": "Mohammadpur",
    "latitude": 23.7508,
    "longitude": 90.354,
    "floorLevel": 7,
    "bedRooms": 3,
    "bathRooms": 3,
    "balconies": 2,
    "carpetAreaSqft": 1580,
    "isVerifiedLessor": true,
    "landlordName": "Md. Golam Mostafa",
    "landlordTrustScore": 4.9,
    "originalPrice": 40300,
    "rating": 5.0,
    "reviewsCount": 77,
    "images": [
      "https://images.unsplash.com/photo-1560185008-b033106af5c3?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 36000,
      "serviceCharge": 4500,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 1000,
      "wasteCollectionFee": 200,
      "broadbandInternetFee": 1200,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 43980
    },
    "nearestLandmark": {
      "name": "Ring Road & Shia Mosque",
      "distanceKm": 0.25,
      "commuteMinutes": 3
    }
  },
  {
    "id": "prop-mohammadpur-03",
    "title": "Tajmahal Road Green Arcade 2-Seat Suite",
    "subtitle": "Lively neighborhood student room sharing steps from Tajmahal Eidgah field",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Flat 4-B, Twin Desk",
    "holdingNumber": "House 21/4",
    "roadNumber": "Tajmahal Road",
    "blockSector": "Tajmahal Road",
    "thana": "Mohammadpur",
    "latitude": 23.7564,
    "longitude": 90.3755,
    "floorLevel": 4,
    "bedRooms": 2,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 350,
    "isVerifiedLessor": true,
    "landlordName": "Md. Golam Mostafa",
    "landlordTrustScore": 4.9,
    "originalPrice": 8800,
    "rating": 4.7,
    "reviewsCount": 84,
    "images": [
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617103996702-96ff29b1c467?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 7900,
      "serviceCharge": 1000,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 400,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 250,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 500,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 10150
    },
    "nearestLandmark": {
      "name": "Tajmahal Eidgah Park",
      "distanceKm": 0.2,
      "commuteMinutes": 3
    },
    "roommateSynergy": {
      "compatibilityScore": 90,
      "matchedFactors": [
        "Cafes & Libraries",
        "Shared Kitchen",
        "Non-smoker"
      ],
      "currentOccupantsCount": 2,
      "totalSeatsCount": 3
    }
  },
  {
    "id": "prop-lalmatia-03",
    "title": "Lalmatia Block G Creative Loft Co-Living",
    "subtitle": "Sunlit redbrick penthouse-floor room sharing for architects & designers",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Unit 6-A, Studio Pod",
    "holdingNumber": "House 7/2",
    "roadNumber": "Block G Avenue",
    "blockSector": "Lalmatia Block G",
    "thana": "Mohammadpur",
    "latitude": 23.7535,
    "longitude": 90.3709,
    "floorLevel": 6,
    "bedRooms": 1,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 310,
    "isVerifiedLessor": true,
    "landlordName": "Arch. Farhan Chowdhury",
    "landlordTrustScore": 4.93,
    "originalPrice": 14000,
    "rating": 4.8,
    "reviewsCount": 91,
    "images": [
      "https://images.unsplash.com/photo-1560448075-cbc16bb4af8e?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 12500,
      "serviceCharge": 1500,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 450,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 350,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 700,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 15600
    },
    "nearestLandmark": {
      "name": "Bengal Boi & Asad Gate",
      "distanceKm": 0.4,
      "commuteMinutes": 5
    },
    "roommateSynergy": {
      "compatibilityScore": 94,
      "matchedFactors": [
        "Design Studio Terrace",
        "Bookshop Corridor",
        "Balcony Herb Garden"
      ],
      "currentOccupantsCount": 2,
      "totalSeatsCount": 3
    }
  },
  {
    "id": "prop-khilgaon-02",
    "title": "Khilgaon Taltola City Park Quiet Student Pod",
    "subtitle": "Affordable tiled bedroom pod steps from Khilgaon rail overpass & buses",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Unit 3-C, Single Pod",
    "holdingNumber": "House 88",
    "roadNumber": "Taltola Road 2",
    "blockSector": "Khilgaon Block B",
    "thana": "Khilgaon",
    "latitude": 23.7551,
    "longitude": 90.4243,
    "floorLevel": 3,
    "bedRooms": 1,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 230,
    "isVerifiedLessor": true,
    "landlordName": "Md. Shafiqur Rahman",
    "landlordTrustScore": 4.88,
    "originalPrice": 8100,
    "rating": 4.9,
    "reviewsCount": 98,
    "images": [
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 7200,
      "serviceCharge": 900,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 350,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 250,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 500,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 9300
    },
    "nearestLandmark": {
      "name": "Khilgaon Taltola Market",
      "distanceKm": 0.25,
      "commuteMinutes": 3
    },
    "roommateSynergy": {
      "compatibilityScore": 89,
      "matchedFactors": [
        "Affordability Leader",
        "Dedicated Desk",
        "Halal Meals"
      ],
      "currentOccupantsCount": 2,
      "totalSeatsCount": 3
    }
  },
  {
    "id": "prop-mirpur-07",
    "title": "Mirpur-12 Pallabi Terminal Lakefront Co-Living",
    "subtitle": "Clean sunlit room sharing 2 minutes from Mirpur-12 Metro start terminal",
    "mode": "shared_room",
    "category": "lakefront",
    "unitNumber": "Suite 5-A, Pod B",
    "holdingNumber": "House 19",
    "roadNumber": "Road 2, Mirpur-12",
    "blockSector": "Mirpur-12",
    "thana": "Mirpur",
    "latitude": 23.8427,
    "longitude": 90.3602,
    "floorLevel": 5,
    "bedRooms": 1,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 245,
    "isVerifiedLessor": true,
    "landlordName": "Md. Jahangir Alam",
    "landlordTrustScore": 4.88,
    "originalPrice": 8000,
    "rating": 5.0,
    "reviewsCount": 105,
    "images": [
      "https://images.unsplash.com/photo-1556912167-f556f1f39fdf?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 7100,
      "serviceCharge": 950,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 400,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 250,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 500,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 9300
    },
    "nearestLandmark": {
      "name": "Mirpur-12 MRT-6 Terminal",
      "distanceKm": 0.25,
      "commuteMinutes": 3
    },
    "roommateSynergy": {
      "compatibilityScore": 91,
      "matchedFactors": [
        "MRT-6 Terminal Start",
        "Always Gets Seat",
        "Quiet Desk"
      ],
      "currentOccupantsCount": 1,
      "totalSeatsCount": 2
    }
  },
  {
    "id": "prop-banani-07",
    "title": "Banani DOHS Road 2 Cozy Analysts Room",
    "subtitle": "Private attached-bath room inside serene Banani DOHS family duplex",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Unit 2-C, Ensuite Room",
    "holdingNumber": "House 19",
    "roadNumber": "Road 2",
    "blockSector": "Banani DOHS",
    "thana": "Banani",
    "latitude": 23.7947,
    "longitude": 90.3971,
    "floorLevel": 2,
    "bedRooms": 1,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 315,
    "isVerifiedLessor": true,
    "landlordName": "Gen. (Retd.) Altaf Hossain",
    "landlordTrustScore": 4.98,
    "originalPrice": 18500,
    "rating": 4.7,
    "reviewsCount": 112,
    "images": [
      "https://images.unsplash.com/photo-1631049035182-249067d7618e?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 16500,
      "serviceCharge": 2200,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 500,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 400,
      "wasteCollectionFee": 150,
      "broadbandInternetFee": 800,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 20550
    },
    "nearestLandmark": {
      "name": "Banani DOHS Gate",
      "distanceKm": 0.3,
      "commuteMinutes": 4
    },
    "roommateSynergy": {
      "compatibilityScore": 93,
      "matchedFactors": [
        "Gated Officers Colony",
        "Walk to Banani",
        "Backup Lift"
      ],
      "currentOccupantsCount": 1,
      "totalSeatsCount": 2
    }
  },
  {
    "id": "prop-bashundhara-08",
    "title": "Bashundhara Block H Corner Rooftop 3-Seat Pod",
    "subtitle": "Spacious shared apartment with study desks, sunlit balcony & kitchen pantry",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Flat 7-A, 3-Bed Pod",
    "holdingNumber": "Plot 275",
    "roadNumber": "Road 8, Block H",
    "blockSector": "Bashundhara R/A",
    "thana": "Vatara",
    "latitude": 23.8203,
    "longitude": 90.413,
    "floorLevel": 7,
    "bedRooms": 3,
    "bathRooms": 2,
    "balconies": 2,
    "carpetAreaSqft": 510,
    "isVerifiedLessor": true,
    "landlordName": "Dr. Shamsul Haque Talukder",
    "landlordTrustScore": 4.94,
    "originalPrice": 8800,
    "rating": 4.8,
    "reviewsCount": 119,
    "images": [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 7900,
      "serviceCharge": 1050,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 400,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 250,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 500,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 10200
    },
    "nearestLandmark": {
      "name": "Apollo / Evercare West Gate",
      "distanceKm": 0.4,
      "commuteMinutes": 5
    },
    "roommateSynergy": {
      "compatibilityScore": 93,
      "matchedFactors": [
        "IUB / NSU 9m Walk",
        "Study Quiet Hours",
        "RO Purifier"
      ],
      "currentOccupantsCount": 2,
      "totalSeatsCount": 3
    }
  },
  {
    "id": "prop-wari-02",
    "title": "Wari Tipu Sultan Rd Scholars & Motijheel Suite",
    "subtitle": "Neat co-living room for Motijheel finance trainees & Jagannath scholars",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Unit 3-A, Bank Trainee",
    "holdingNumber": "House 16",
    "roadNumber": "Tipu Sultan Rd",
    "blockSector": "Wari / Motijheel",
    "thana": "Wari",
    "latitude": 23.725,
    "longitude": 90.406,
    "floorLevel": 3,
    "bedRooms": 1,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 240,
    "isVerifiedLessor": true,
    "landlordName": "Haji Abdul Mannan",
    "landlordTrustScore": 4.91,
    "originalPrice": 9400,
    "rating": 4.9,
    "reviewsCount": 126,
    "images": [
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 8400,
      "serviceCharge": 1000,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 400,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 250,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 500,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 10650
    },
    "nearestLandmark": {
      "name": "Motijheel & Ittefaq Moor",
      "distanceKm": 0.6,
      "commuteMinutes": 7
    },
    "roommateSynergy": {
      "compatibilityScore": 90,
      "matchedFactors": [
        "Motijheel 6m Commute",
        "JnU Walkable",
        "Secure Building"
      ],
      "currentOccupantsCount": 2,
      "totalSeatsCount": 3
    }
  },
  {
    "id": "prop-gulshan-07",
    "title": "Gulshan-1 Lake Terrace Rooftop Studio Pod",
    "subtitle": "Designer penthouse shared room overlooking Gulshan Lake promenade",
    "mode": "shared_room",
    "category": "lakefront",
    "unitNumber": "Penthouse 10-A, Pod 2",
    "holdingNumber": "House 21",
    "roadNumber": "Road 127",
    "blockSector": "Gulshan-1",
    "thana": "Gulshan",
    "latitude": 23.7905,
    "longitude": 90.4232,
    "floorLevel": 10,
    "bedRooms": 1,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 330,
    "isVerifiedLessor": true,
    "landlordName": "Syed Ziaul Hoque",
    "landlordTrustScore": 4.94,
    "originalPrice": 21800,
    "rating": 5.0,
    "reviewsCount": 133,
    "images": [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576941089067-2de3c901e126?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 19500,
      "serviceCharge": 2800,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 550,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 450,
      "wasteCollectionFee": 150,
      "broadbandInternetFee": 900,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 24350
    },
    "nearestLandmark": {
      "name": "Gulshan-1 Lake Park",
      "distanceKm": 0.2,
      "commuteMinutes": 3
    },
    "roommateSynergy": {
      "compatibilityScore": 92,
      "matchedFactors": [
        "Rooftop Lounge",
        "Lakefront View",
        "Housekeeping"
      ],
      "currentOccupantsCount": 1,
      "totalSeatsCount": 2
    }
  },
  {
    "id": "prop-banani-08",
    "title": "Banani Road 27 Sunlit Boutique Penthouse",
    "subtitle": "Duplex-height 4-bed luxury corporate apartment overlooking Banani lakefront",
    "mode": "entire_apartment",
    "category": "penthouse",
    "unitNumber": "Penthouse 8-B",
    "holdingNumber": "House 11",
    "roadNumber": "Road 27",
    "blockSector": "Banani",
    "thana": "Banani",
    "latitude": 23.8009,
    "longitude": 90.3982,
    "floorLevel": 8,
    "bedRooms": 4,
    "bathRooms": 4,
    "balconies": 3,
    "carpetAreaSqft": 2800,
    "isVerifiedLessor": true,
    "landlordName": "Farhana Yasmin Chowdhury",
    "landlordTrustScore": 4.92,
    "originalPrice": 132200,
    "rating": 4.7,
    "reviewsCount": 30,
    "images": [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 118000,
      "serviceCharge": 14000,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 2160,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 2200,
      "wasteCollectionFee": 400,
      "broadbandInternetFee": 2500,
      "securityDepositMonths": 3,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 139260
    },
    "nearestLandmark": {
      "name": "Banani Chairman Bari Lake",
      "distanceKm": 0.3,
      "commuteMinutes": 4
    }
  },
  {
    "id": "prop-uttara-08",
    "title": "Uttara Sector 14 Park Promenade 3-Bed Family",
    "subtitle": "South-facing family residence overlooking Sector 14 green park",
    "mode": "entire_apartment",
    "category": "apartment",
    "unitNumber": "Flat 4-C",
    "holdingNumber": "House 45",
    "roadNumber": "Road 16, Sector 14",
    "blockSector": "Sector 14",
    "thana": "Uttara",
    "latitude": 23.8641,
    "longitude": 90.384,
    "floorLevel": 4,
    "bedRooms": 3,
    "bathRooms": 3,
    "balconies": 2,
    "carpetAreaSqft": 1720,
    "isVerifiedLessor": true,
    "landlordName": "Brig. Gen. (Retd.) Tariqul Islam",
    "landlordTrustScore": 4.98,
    "originalPrice": 43700,
    "rating": 4.8,
    "reviewsCount": 37,
    "images": [
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 39000,
      "serviceCharge": 4500,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 1000,
      "wasteCollectionFee": 200,
      "broadbandInternetFee": 1300,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 47080
    },
    "nearestLandmark": {
      "name": "Sector 14 Park & Metro Walk",
      "distanceKm": 0.55,
      "commuteMinutes": 6
    }
  },
  {
    "id": "prop-bashundhara-09",
    "title": "Bashundhara Block C Sunlit 2-Bed Young Couples",
    "subtitle": "Refined modern 2BHK near Appolo/NSU gate with modular kitchen & lift",
    "mode": "entire_apartment",
    "category": "apartment",
    "unitNumber": "Flat 5-D",
    "holdingNumber": "Plot 174",
    "roadNumber": "Road 11, Block C",
    "blockSector": "Bashundhara R/A",
    "thana": "Vatara",
    "latitude": 23.8212,
    "longitude": 90.4169,
    "floorLevel": 5,
    "bedRooms": 2,
    "bathRooms": 2,
    "balconies": 2,
    "carpetAreaSqft": 1410,
    "isVerifiedLessor": true,
    "landlordName": "Tahmina Begum",
    "landlordTrustScore": 4.88,
    "originalPrice": 43700,
    "rating": 4.9,
    "reviewsCount": 44,
    "images": [
      "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 39000,
      "serviceCharge": 4800,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 1000,
      "wasteCollectionFee": 200,
      "broadbandInternetFee": 1300,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 47380
    },
    "nearestLandmark": {
      "name": "Bashundhara Pocket Gate",
      "distanceKm": 0.35,
      "commuteMinutes": 4
    }
  },
  {
    "id": "prop-baridhara-06",
    "title": "Baridhara J Block Diplomatic Walk Single Suite",
    "subtitle": "Neat budget-friendly co-living suite across Vatara Road from diplomatic park",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Unit 3-B, Room 1",
    "holdingNumber": "House 26",
    "roadNumber": "Road 3, Block J",
    "blockSector": "Baridhara J Block",
    "thana": "Baridhara",
    "latitude": 23.7906,
    "longitude": 90.4328,
    "floorLevel": 3,
    "bedRooms": 1,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 275,
    "isVerifiedLessor": true,
    "landlordName": "Mrs. Rasheda Begum",
    "landlordTrustScore": 4.93,
    "originalPrice": 12900,
    "rating": 5.0,
    "reviewsCount": 51,
    "images": [
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 11500,
      "serviceCharge": 1500,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 450,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 350,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 700,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 14600
    },
    "nearestLandmark": {
      "name": "Coca-Cola / Vatara More",
      "distanceKm": 0.35,
      "commuteMinutes": 4
    },
    "roommateSynergy": {
      "compatibilityScore": 91,
      "matchedFactors": [
        "Diplomatic Rd Walk",
        "Fast Commute Gulshan",
        "Halal Kitchen"
      ],
      "currentOccupantsCount": 2,
      "totalSeatsCount": 3
    }
  },
  {
    "id": "prop-bailey-03",
    "title": "Eskaton Garden Classic High-Ceiling 3-Bed",
    "subtitle": "Heritage-scale sunlit 3BHK moments from Bangla Motor MRT-6 & Ramna",
    "mode": "entire_apartment",
    "category": "apartment",
    "unitNumber": "Flat 3-A",
    "holdingNumber": "House 14/B",
    "roadNumber": "Eskaton Garden Rd",
    "blockSector": "Eskaton / Bailey Road",
    "thana": "Ramna",
    "latitude": 23.7323,
    "longitude": 90.3917,
    "floorLevel": 3,
    "bedRooms": 3,
    "bathRooms": 3,
    "balconies": 2,
    "carpetAreaSqft": 1850,
    "isVerifiedLessor": true,
    "landlordName": "Syed Golam Kibria",
    "landlordTrustScore": 4.95,
    "originalPrice": 52600,
    "rating": 4.7,
    "reviewsCount": 58,
    "images": [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 47000,
      "serviceCharge": 5200,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 1200,
      "wasteCollectionFee": 200,
      "broadbandInternetFee": 1400,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 56080
    },
    "nearestLandmark": {
      "name": "Karwan Bazar & Bangla Motor MRT",
      "distanceKm": 0.45,
      "commuteMinutes": 5
    }
  },
  {
    "id": "prop-aftabnagar-04",
    "title": "Aftabnagar Block H Riverfront View 3-Bed",
    "subtitle": "Serene eastern-edge family residence catching Balu river breeze",
    "mode": "entire_apartment",
    "category": "lakefront",
    "unitNumber": "Flat 6-A",
    "holdingNumber": "Plot 19",
    "roadNumber": "Road 5, Block H",
    "blockSector": "Aftabnagar Block H",
    "thana": "Badda",
    "latitude": 23.7534,
    "longitude": 90.436,
    "floorLevel": 6,
    "bedRooms": 3,
    "bathRooms": 3,
    "balconies": 3,
    "carpetAreaSqft": 1710,
    "isVerifiedLessor": true,
    "landlordName": "Syed Anwar Hossain",
    "landlordTrustScore": 4.89,
    "originalPrice": 33600,
    "rating": 4.8,
    "reviewsCount": 65,
    "images": [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 30000,
      "serviceCharge": 3800,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 900,
      "wasteCollectionFee": 200,
      "broadbandInternetFee": 1100,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 37080
    },
    "nearestLandmark": {
      "name": "Aftabnagar Eastern Promenade",
      "distanceKm": 0.3,
      "commuteMinutes": 4
    }
  },
  {
    "id": "prop-uttara-09",
    "title": "Uttara Sector 12 MRT Walk Quiet Student Suite",
    "subtitle": "Organized shared pod 4 minutes from Uttara North Station & Zamzam Tower",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Flat 4-B, Pod 2",
    "holdingNumber": "House 21",
    "roadNumber": "Road 8, Sector 12",
    "blockSector": "Sector 12",
    "thana": "Uttara",
    "latitude": 23.874,
    "longitude": 90.3999,
    "floorLevel": 4,
    "bedRooms": 1,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 240,
    "isVerifiedLessor": true,
    "landlordName": "Md. Faruk Hossain",
    "landlordTrustScore": 4.86,
    "originalPrice": 8800,
    "rating": 4.9,
    "reviewsCount": 72,
    "images": [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 7900,
      "serviceCharge": 1050,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 400,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 250,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 500,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 10200
    },
    "nearestLandmark": {
      "name": "Uttara North MRT & Zamzam",
      "distanceKm": 0.4,
      "commuteMinutes": 5
    },
    "roommateSynergy": {
      "compatibilityScore": 92,
      "matchedFactors": [
        "North MRT-6 Walk",
        "Dedicated Fibre",
        "Clean Study Room"
      ],
      "currentOccupantsCount": 1,
      "totalSeatsCount": 2
    }
  },
  {
    "id": "prop-greenroad-03",
    "title": "Kalabagan Lake Circus Bright 3-Bed Family",
    "subtitle": "Refined family flat on quiet Lake Circus lane adjacent to Dhanmondi 27",
    "mode": "entire_apartment",
    "category": "lakefront",
    "unitNumber": "Flat 5-A",
    "holdingNumber": "House 38/2",
    "roadNumber": "Lake Circus Road",
    "blockSector": "Kalabagan / Green Road",
    "thana": "Kalabagan",
    "latitude": 23.7571,
    "longitude": 90.3808,
    "floorLevel": 5,
    "bedRooms": 3,
    "bathRooms": 3,
    "balconies": 2,
    "carpetAreaSqft": 1740,
    "isVerifiedLessor": true,
    "landlordName": "Barrister Zahirul Haque",
    "landlordTrustScore": 4.95,
    "originalPrice": 49300,
    "rating": 5.0,
    "reviewsCount": 79,
    "images": [
      "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Parking"
    ],
    "costBreakdown": {
      "baseRent": 44000,
      "serviceCharge": 5000,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 1100,
      "wasteCollectionFee": 200,
      "broadbandInternetFee": 1400,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 52780
    },
    "nearestLandmark": {
      "name": "Kalabagan Dolphin Goli & Lake",
      "distanceKm": 0.25,
      "commuteMinutes": 3
    }
  },
  {
    "id": "prop-niketan-05",
    "title": "Niketan Block E Corner Minimalist 2-Bed Flat",
    "subtitle": "Airy mid-floor 2-bedroom apartment facing Hatirjheel western curve",
    "mode": "entire_apartment",
    "category": "apartment",
    "unitNumber": "Flat 4-C",
    "holdingNumber": "House 38",
    "roadNumber": "Road 14, Block E",
    "blockSector": "Niketan Block E",
    "thana": "Gulshan",
    "latitude": 23.7837,
    "longitude": 90.4032,
    "floorLevel": 4,
    "bedRooms": 2,
    "bathRooms": 2,
    "balconies": 2,
    "carpetAreaSqft": 1390,
    "isVerifiedLessor": true,
    "landlordName": "Nusrat Jahan",
    "landlordTrustScore": 4.9,
    "originalPrice": 44800,
    "rating": 4.7,
    "reviewsCount": 86,
    "images": [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1631049035182-249067d7618e?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 40000,
      "serviceCharge": 4800,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 1080,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 1000,
      "wasteCollectionFee": 200,
      "broadbandInternetFee": 1300,
      "securityDepositMonths": 2,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 48380
    },
    "nearestLandmark": {
      "name": "Kunipara & Hatirjheel Ramp",
      "distanceKm": 0.4,
      "commuteMinutes": 5
    }
  },
  {
    "id": "prop-mirpur-08",
    "title": "Mirpur-6 Milk Vita Road Young Engrs 2-Seat Pod",
    "subtitle": "Neat co-living room steps from Mirpur National Stadium & MRT-6 station",
    "mode": "shared_room",
    "category": "shared",
    "unitNumber": "Unit 5-B, Dual Bed",
    "holdingNumber": "House 11",
    "roadNumber": "Milk Vita Road",
    "blockSector": "Mirpur-6",
    "thana": "Mirpur",
    "latitude": 23.8037,
    "longitude": 90.3566,
    "floorLevel": 5,
    "bedRooms": 2,
    "bathRooms": 1,
    "balconies": 1,
    "carpetAreaSqft": 330,
    "isVerifiedLessor": true,
    "landlordName": "Kazi Mahfuzur Rahman",
    "landlordTrustScore": 4.89,
    "originalPrice": 8400,
    "rating": 4.8,
    "reviewsCount": 93,
    "images": [
      "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1000&auto=format&fit=crop"
    ],
    "amenities": [
      "Lift",
      "Generator",
      "CCTV 24/7",
      "Fiber Ready"
    ],
    "costBreakdown": {
      "baseRent": 7500,
      "serviceCharge": 950,
      "electricityBilling": "Prepaid DESCO Card",
      "gasFee": 400,
      "gasSupplyType": "government_pipeline",
      "wasaWaterFee": 250,
      "wasteCollectionFee": 100,
      "broadbandInternetFee": 500,
      "securityDepositMonths": 1,
      "advanceRentMonths": 1,
      "estimatedGrossMonthlyCost": 9700
    },
    "nearestLandmark": {
      "name": "Mirpur Stadium & MRT-6",
      "distanceKm": 0.45,
      "commuteMinutes": 5
    },
    "roommateSynergy": {
      "compatibilityScore": 89,
      "matchedFactors": [
        "Mirpur-10 Stadium 4m",
        "Clean Modular Kitchen",
        "Optical Fiber"
      ],
      "currentOccupantsCount": 1,
      "totalSeatsCount": 2
    }
  },
];

// =========================================================================
// ROOMMATE SYNERGY ENGINE (EXACT PORT OF apps/web/lib/matching.ts)
// =========================================================================

export interface CohabitationVector {
  sleepChronotype: number;
  cleanlinessRigor: number;
  noiseTolerance: number;
  guestRhythm: number;
  lifestyleMindset: number;
}

export interface MobileCohabitationCandidate {
  id: string;
  name: string;
  gender: "male" | "female";
  occupation: string;
  institutionOrCompany: string;
  preferredNeighborhood: string;
  budgetMonthlyBdt: number;
  dietaryPreference: "halal" | "no_preference";
  smokingPolicy: "strictly_non_smoking" | "balcony_only";
  vector: CohabitationVector;
  bio: string;
  verifiedStudentOrEmployee: boolean;
  interests: string[];
}

export const DEFAULT_MOBILE_USER_VECTOR: CohabitationVector = {
  sleepChronotype: 2,
  cleanlinessRigor: 4,
  noiseTolerance: 2,
  guestRhythm: 2,
  lifestyleMindset: 4,
};

export const MOBILE_ROOMMATE_CANDIDATES: MobileCohabitationCandidate[] = [
  {
    id: "cand-1",
    name: "Abrar Fahim",
    gender: "male",
    occupation: "Undergraduate Student (CSE)",
    institutionOrCompany: "North South University (NSU)",
    preferredNeighborhood: "Bashundhara R/A (Block C)",
    budgetMonthlyBdt: 9500,
    dietaryPreference: "halal",
    smokingPolicy: "strictly_non_smoking",
    vector: { sleepChronotype: 2, cleanlinessRigor: 4, noiseTolerance: 2, guestRhythm: 2, lifestyleMindset: 4 },
    bio: "Final year NSU CSE student focused on capstone projects, quiet study hours, sleep by 11:30 PM, and spotless kitchen hygiene.",
    verifiedStudentOrEmployee: true,
    interests: ["Competitive Programming", "Coffee", "Badminton"],
  },
  {
    id: "cand-2",
    name: "Arifur Rahman",
    gender: "male",
    occupation: "Senior Financial Analyst",
    institutionOrCompany: "Standard Chartered Bank (SCB)",
    preferredNeighborhood: "Uttara (Sector 4 / 7)",
    budgetMonthlyBdt: 15000,
    dietaryPreference: "halal",
    smokingPolicy: "strictly_non_smoking",
    vector: { sleepChronotype: 2, cleanlinessRigor: 4, noiseTolerance: 3, guestRhythm: 2, lifestyleMindset: 5 },
    bio: "Corporate banker commuting via MRT-6 Uttara North station. Values high financial integrity, elevator buildings, and calm routines.",
    verifiedStudentOrEmployee: true,
    interests: ["Financial Modeling", "Squash", "Literature"],
  },
  {
    id: "cand-3",
    name: "Nafis Kamal",
    gender: "male",
    occupation: "Product Designer",
    institutionOrCompany: "Pathao / Gulshan",
    preferredNeighborhood: "Banani DOHS / Baridhara",
    budgetMonthlyBdt: 16500,
    dietaryPreference: "no_preference",
    smokingPolicy: "strictly_non_smoking",
    vector: { sleepChronotype: 3, cleanlinessRigor: 4, noiseTolerance: 3, guestRhythm: 3, lifestyleMindset: 4 },
    bio: "UI/UX designer appreciating clean architectural interiors, natural light, and transparent bKash bill splitting.",
    verifiedStudentOrEmployee: true,
    interests: ["Design", "Photography", "Espresso"],
  },
  {
    id: "cand-4",
    name: "Shafiqul Islam",
    gender: "male",
    occupation: "BBA Candidate",
    institutionOrCompany: "IBA, Dhaka University",
    preferredNeighborhood: "Dhanmondi (Road 9/A - 15)",
    budgetMonthlyBdt: 11000,
    dietaryPreference: "halal",
    smokingPolicy: "strictly_non_smoking",
    vector: { sleepChronotype: 1, cleanlinessRigor: 5, noiseTolerance: 1, guestRhythm: 1, lifestyleMindset: 5 },
    bio: "IBA student balancing case competitions. Seeking a mature, early-rising flatmate who prioritizes quiet discipline.",
    verifiedStudentOrEmployee: true,
    interests: ["Case Competitions", "Running", "Systems"],
  },
  {
    id: "cand-5",
    name: "Zubair Hossain",
    gender: "male",
    occupation: "Medical Officer / Resident",
    institutionOrCompany: "BIRDEM General Hospital",
    preferredNeighborhood: "Green Road / Panthapath",
    budgetMonthlyBdt: 12500,
    dietaryPreference: "halal",
    smokingPolicy: "strictly_non_smoking",
    vector: { sleepChronotype: 5, cleanlinessRigor: 4, noiseTolerance: 1, guestRhythm: 1, lifestyleMindset: 4 },
    bio: "Resident physician at BIRDEM needing blackout quiet rest after shifts and punctual shared utility settlement.",
    verifiedStudentOrEmployee: true,
    interests: ["Medical Research", "Chess", "Reading"],
  },
  {
    id: "cand-6",
    name: "Tanvir Ahmed",
    gender: "male",
    occupation: "Software Engineer",
    institutionOrCompany: "Brain Station 23 / Mohakhali",
    preferredNeighborhood: "Gulshan-1 / Niketan",
    budgetMonthlyBdt: 14000,
    dietaryPreference: "halal",
    smokingPolicy: "balcony_only",
    vector: { sleepChronotype: 4, cleanlinessRigor: 3, noiseTolerance: 4, guestRhythm: 3, lifestyleMindset: 3 },
    bio: "Hybrid full-stack developer. Enjoys Friday cooking, gaming nights, and transparent monthly utility settlement.",
    verifiedStudentOrEmployee: true,
    interests: ["Open Source", "Gaming", "Cycling"],
  },
  {
    id: "cand-7",
    name: "Tasnim Tabassum",
    gender: "female",
    occupation: "B.Arch Student",
    institutionOrCompany: "North South University (NSU)",
    preferredNeighborhood: "Bashundhara R/A (Block D)",
    budgetMonthlyBdt: 9800,
    dietaryPreference: "halal",
    smokingPolicy: "strictly_non_smoking",
    vector: { sleepChronotype: 2, cleanlinessRigor: 5, noiseTolerance: 2, guestRhythm: 1, lifestyleMindset: 5 },
    bio: "Architecture student working cleanly on studio models. Seeking an organized, smoke-free female flatmate in Block D.",
    verifiedStudentOrEmployee: true,
    interests: ["Architecture", "Plants", "Reading"],
  },
  {
    id: "cand-8",
    name: "Nusrat Jahan Mim",
    gender: "female",
    occupation: "UX Researcher",
    institutionOrCompany: "Grameenphone / Bashundhara",
    preferredNeighborhood: "Baridhara J-Block / Bashundhara",
    budgetMonthlyBdt: 12000,
    dietaryPreference: "halal",
    smokingPolicy: "strictly_non_smoking",
    vector: { sleepChronotype: 2, cleanlinessRigor: 4, noiseTolerance: 3, guestRhythm: 2, lifestyleMindset: 4 },
    bio: "Hybrid tech researcher near GP House. Appreciates calm mornings, clear weekly chore rotations, and bKash bill splits.",
    verifiedStudentOrEmployee: true,
    interests: ["User Psychology", "Gardening", "Baking"],
  },
  {
    id: "cand-9",
    name: "Dr. Maliha Rahman",
    gender: "female",
    occupation: "MBBS Intern Doctor",
    institutionOrCompany: "Dhaka Medical College (DMC)",
    preferredNeighborhood: "Dhanmondi (Road 7/A)",
    budgetMonthlyBdt: 11500,
    dietaryPreference: "halal",
    smokingPolicy: "strictly_non_smoking",
    vector: { sleepChronotype: 4, cleanlinessRigor: 5, noiseTolerance: 1, guestRhythm: 1, lifestyleMindset: 4 },
    bio: "Clinical intern with rotating hospital shifts. Prioritizes acoustic peace, spotless fixtures, and a female-only sanctuary.",
    verifiedStudentOrEmployee: true,
    interests: ["Clinical Medicine", "Badminton", "Mystery Novels"],
  },
  {
    id: "cand-10",
    name: "Sadia Afrin",
    gender: "female",
    occupation: "Brand Marketing Lead",
    institutionOrCompany: "Unilever Bangladesh / Gulshan",
    preferredNeighborhood: "Gulshan-1 / Niketan",
    budgetMonthlyBdt: 15500,
    dietaryPreference: "halal",
    smokingPolicy: "strictly_non_smoking",
    vector: { sleepChronotype: 3, cleanlinessRigor: 4, noiseTolerance: 3, guestRhythm: 3, lifestyleMindset: 4 },
    bio: "Corporate marketer commuting in Gulshan. Enjoys weekend Hatirjheel walks and tidy common living spaces.",
    verifiedStudentOrEmployee: true,
    interests: ["Brand Strategy", "Pilates", "Photography"],
  },
  {
    id: "cand-11",
    name: "Farhana Kabir",
    gender: "female",
    occupation: "BBA Thesis Scholar",
    institutionOrCompany: "BRAC University (BRACU)",
    preferredNeighborhood: "Aftabnagar / Badda Link Rd",
    budgetMonthlyBdt: 9200,
    dietaryPreference: "halal",
    smokingPolicy: "strictly_non_smoking",
    vector: { sleepChronotype: 3, cleanlinessRigor: 4, noiseTolerance: 2, guestRhythm: 2, lifestyleMindset: 5 },
    bio: "BRACU Merul Badda scholar seeking a peaceful balcony room with fast fiber broadband and zero unexpected guests.",
    verifiedStudentOrEmployee: true,
    interests: ["Economics", "Journaling", "Cycling"],
  },
  {
    id: "cand-12",
    name: "Meher Afroz Shila",
    gender: "female",
    occupation: "Software QA Engineer",
    institutionOrCompany: "TigerIT / Banani Road 11",
    preferredNeighborhood: "Banani DOHS / Road 11",
    budgetMonthlyBdt: 13500,
    dietaryPreference: "no_preference",
    smokingPolicy: "strictly_non_smoking",
    vector: { sleepChronotype: 2, cleanlinessRigor: 4, noiseTolerance: 2, guestRhythm: 2, lifestyleMindset: 4 },
    bio: "QA automation lead working flexible hours. Loves natural sunlight, strict non-smoking standards, and calm evening focus.",
    verifiedStudentOrEmployee: true,
    interests: ["Test Automation", "Interiors", "Espresso"],
  },
  {
    id: "cand-13",
    name: "Sumaiya Akter",
    gender: "female",
    occupation: "CA Article Student",
    institutionOrCompany: "ICAB / Kawran Bazar",
    preferredNeighborhood: "Green Road / Lalmatia",
    budgetMonthlyBdt: 8800,
    dietaryPreference: "halal",
    smokingPolicy: "strictly_non_smoking",
    vector: { sleepChronotype: 1, cleanlinessRigor: 5, noiseTolerance: 1, guestRhythm: 1, lifestyleMindset: 5 },
    bio: "CA exam candidate waking at 5:45 AM. Seeking a disciplined, ultra-quiet female flatmate near Green Road or Lalmatia.",
    verifiedStudentOrEmployee: true,
    interests: ["Auditing", "Literature", "Morning Walks"],
  },
  {
    id: "cand-14",
    name: "Zarin Tasnim Chowdhury",
    gender: "female",
    occupation: "Aviation Operations Coordinator",
    institutionOrCompany: "HSIA / Uttara Sector 7",
    preferredNeighborhood: "Uttara (Sector 7 / 11)",
    budgetMonthlyBdt: 13000,
    dietaryPreference: "halal",
    smokingPolicy: "strictly_non_smoking",
    vector: { sleepChronotype: 4, cleanlinessRigor: 5, noiseTolerance: 2, guestRhythm: 1, lifestyleMindset: 5 },
    bio: "Airport coordinator commuting via MRT-6 Uttara North. Keeps spotless shared spaces and respects quiet rest windows.",
    verifiedStudentOrEmployee: true,
    interests: ["Aviation", "Travel Gear", "Cooking"],
  },
  {
    id: "cand-15",
    name: "Mahmudul Hasan",
    gender: "male",
    occupation: "Structural Civil Engineer",
    institutionOrCompany: "MIR Group / Mirpur DOHS",
    preferredNeighborhood: "Mirpur DOHS / Pallabi",
    budgetMonthlyBdt: 10500,
    dietaryPreference: "halal",
    smokingPolicy: "strictly_non_smoking",
    vector: { sleepChronotype: 1, cleanlinessRigor: 4, noiseTolerance: 2, guestRhythm: 2, lifestyleMindset: 4 },
    bio: "Engineer preferring gated Mirpur DOHS security and easy MRT-6 Pallabi access. Early riser and punctual bill splits.",
    verifiedStudentOrEmployee: true,
    interests: ["Structural Design", "Cricket", "Cycling"],
  },
  {
    id: "cand-16",
    name: "Rafiuzzaman Khan",
    gender: "male",
    occupation: "Graduate Research Fellow",
    institutionOrCompany: "East West University (EWU)",
    preferredNeighborhood: "Aftabnagar / Badda",
    budgetMonthlyBdt: 8500,
    dietaryPreference: "halal",
    smokingPolicy: "strictly_non_smoking",
    vector: { sleepChronotype: 3, cleanlinessRigor: 3, noiseTolerance: 2, guestRhythm: 2, lifestyleMindset: 4 },
    bio: "Graduate economics researcher at EWU Aftabnagar. Enjoys quiet reading evenings, shared groceries, and lakefront walks.",
    verifiedStudentOrEmployee: true,
    interests: ["Economics", "Chess", "Photography"],
  },
];

export function computeLiveSynergy(
  userVec: CohabitationVector,
  userSmokeFree: boolean,
  candidate: MobileCohabitationCandidate
) {
  const u = [
    userVec.sleepChronotype,
    userVec.cleanlinessRigor,
    userVec.noiseTolerance,
    userVec.guestRhythm,
    userVec.lifestyleMindset,
  ];
  const c = [
    candidate.vector.sleepChronotype,
    candidate.vector.cleanlinessRigor,
    candidate.vector.noiseTolerance,
    candidate.vector.guestRhythm,
    candidate.vector.lifestyleMindset,
  ];

  let dot = 0;
  let normA = 0;
  let normB = 0;
  let sqDelta = 0;

  for (let i = 0; i < 5; i++) {
    dot += u[i] * c[i];
    normA += u[i] * u[i];
    normB += c[i] * c[i];
    sqDelta += (u[i] - c[i]) * (u[i] - c[i]);
  }

  const cosine = normA === 0 || normB === 0 ? 0 : dot / (Math.sqrt(normA) * Math.sqrt(normB));
  const euclidean = Math.max(0, Math.min(1, 1 - Math.sqrt(sqDelta) / Math.sqrt(80)));
  const penalty =
    userSmokeFree && candidate.smokingPolicy !== "strictly_non_smoking" ? 0.85 : 1.0;

  const score = Math.round(Math.max(30, Math.min(99, (euclidean * 0.6 + cosine * 0.4) * 100 * penalty)));
  const tier: "EXCELLENT" | "STRONG" | "BALANCED" | "FRICTION" =
    score >= 90 ? "EXCELLENT" : score >= 78 ? "STRONG" : score >= 65 ? "BALANCED" : "FRICTION";

  const strengths: string[] = [];
  const watchouts: string[] = [];

  if (Math.abs(userVec.sleepChronotype - candidate.vector.sleepChronotype) <= 1) {
    strengths.push("Synchronized sleep & study wake schedule");
  } else {
    watchouts.push("Different sleep chronotype rhythm");
  }
  if (Math.abs(userVec.cleanlinessRigor - candidate.vector.cleanlinessRigor) <= 1) {
    strengths.push("Aligned kitchen & hygiene standards");
  } else {
    watchouts.push("Different daily chore expectations");
  }
  if (Math.abs(userVec.noiseTolerance - candidate.vector.noiseTolerance) <= 1) {
    strengths.push("Harmonious study quiet & acoustic bounds");
  } else {
    watchouts.push("Noise tolerance divergence");
  }
  if (userSmokeFree && candidate.smokingPolicy !== "strictly_non_smoking") {
    watchouts.push("Smoking policy divergence (balcony smoking vs non-smoker)");
  }

  const labels = [
    "Sleep Chronotype",
    "Cleanliness Rigor",
    "Study & Noise",
    "Guest Rhythm",
    "Lifestyle Mindset",
  ];

  const vertices = labels.map((axisLabel, i) => ({
    axisLabel,
    tenantScore: u[i],
    candidateScore: c[i],
    delta: Math.abs(u[i] - c[i]),
    x: 0,
    y: 0,
  }));

  return {
    score,
    tier,
    cosine: Math.round(cosine * 100) / 100,
    euclidean: Math.round(euclidean * 100) / 100,
    strengths: strengths.length ? strengths : ["Compatible Dhaka budget & sector"],
    watchouts,
    vertices,
  };
}

// =========================================================================
// BILINGUAL LEASE CLAUSES (Premises Rent Control Act, 1991)
// =========================================================================

export function buildMobileLeaseClauses(
  monthlyRent: number,
  securityDeposit: number,
  serviceCharge: number,
  noticeDays: number
) {
  return [
    {
      number: 1,
      headingBn: "চুক্তির মেয়াদ (Duration of Tenancy)",
      headingEn: "Tenancy Term & Duration",
      contentBn:
        "এই ভাড়ার চুক্তির মেয়াদ ১৫ নভেম্বর ২০২৬ ইং হইতে ১৪ অক্টোবর ২০২৭ ইং পর্যন্ত মোট ১১ (এগারো) মাসের জন্য বলবৎ থাকিবে। উভয় পক্ষের সম্মতিতে নবায়নযোগ্য।",
      contentEn:
        "This residential lease shall remain valid for 11 months from 2026-11-15 to 2027-10-14, renewable upon mutual written consent prior to expiry.",
    },
    {
      number: 2,
      headingBn: "মাসিক ভাড়া ও পরিশোধের নিয়ম (Monthly Rent & Payment)",
      headingEn: "Monthly Rent & Payment Terms",
      contentBn: `ভাড়াকৃত বাসার মাসিক ভাড়া ৳${monthlyRent.toLocaleString()} ধার্য করা হইল। ২য় পক্ষ প্রতি মাসের ৭ তারিখের মধ্যে ব্যাংক বা এমএফএস (বিকাশ/নগদ) মাধ্যমে পরিশোধ করিবেন।`,
      contentEn: `Monthly base rent is agreed at BDT ${monthlyRent.toLocaleString()}, payable on or before the 7th of each month via Bank Transfer or digital MFS (bKash/Nagad).`,
    },
    {
      number: 3,
      headingBn: "নিরাপত্তা জামানত ও অগ্রিম (Security Deposit)",
      headingEn: "Security Deposit & Statutory Advance",
      contentBn: `বাড়ি ভাড়া নিয়ন্ত্রণ আইন ১৯৯১ মোতাবেক ফেরতযোগ্য নিরাপত্তা জামানত ৳${securityDeposit.toLocaleString()} রাখা হইল। বাসা ছাড়িবার সময় সম্পূর্ণ ফেরত প্রদানযোগ্য।`,
      contentEn: `Under the Premises Rent Control Act 1991, a refundable security deposit of BDT ${securityDeposit.toLocaleString()} is held in escrow and returned in full upon handover.`,
    },
    {
      number: 4,
      headingBn: "সার্ভিস চার্জ ও ইউটিলিটি (Service & Utilities)",
      headingEn: "Service Charge & Utilities",
      contentBn: `মাসিক সার্ভিস চার্জ ৳${serviceCharge.toLocaleString()} এবং প্রিপেইড বিদ্যুৎ (ডেসকো) ও তিতাস গ্যাস বিল ভাড়াটিয়া পরিশোধ করিবেন।`,
      contentEn: `The Lessee discharges the monthly building service charge of BDT ${serviceCharge.toLocaleString()} plus DESCO prepaid electricity and Titas pipeline gas.`,
    },
    {
      number: 5,
      headingBn: "ডিএমপি সিআইএমএস পুলিশ ভেরিফিকেশন (DMP CIMS)",
      headingEn: "DMP Police Registration (Form-2)",
      contentBn:
        "ফ্ল্যাটে বসবাসের ৭ দিনের মধ্যে ডিএমপি সিআইএমএস ফরম-২ পূরণপূর্বক সংশ্লিষ্ট থানায় জমা প্রদান বাধ্যতামূলক।",
      contentEn:
        "Pursuant to Dhaka Metropolitan Police directives, CIMS Form-2 must be submitted to the local Thana within 7 days of occupancy.",
    },
    {
      number: 6,
      headingBn: "চুক্তি অবসান ও নোটিশ (Notice Period)",
      headingEn: "Termination & Vacancy Notice",
      contentBn: `যেকোনো পক্ষ বাসা ত্যাগ করিতে চাহিলে অন্যূন ${noticeDays} দিনের লিখিত অগ্রিম নোটিশ প্রদান করিতে হইবে।`,
      contentEn: `Either party wishing to terminate prior to expiry must serve at least ${noticeDays} days prior written notice.`,
    },
  ];
}

// =========================================================================
// DMP CIMS THANAS & TITLE DEED REGISTRY
// =========================================================================

export const DHAKA_THANAS = [
  { id: "dhanmondi", name: "Dhanmondi Police Station (ধানমন্ডি থানা)", zone: "Ramna Division" },
  { id: "vatara", name: "Vatara Police Station (ভাটারা থানা - বসুন্ধরা)", zone: "Gulshan Division" },
  { id: "gulshan", name: "Gulshan Police Station (গুলশান থানা)", zone: "Gulshan Division" },
  { id: "banani", name: "Banani Police Station (বনানী থানা)", zone: "Gulshan Division" },
  { id: "uttara_east", name: "Uttara East Police Station (উত্তরা পূর্ব থানা)", zone: "Uttara Division" },
  { id: "mirpur", name: "Mirpur Model Police Station (মিরপুর মডেল থানা)", zone: "Mirpur Division" },
];

export interface MobileDeedRecord {
  id: string;
  propertyTitle: string;
  landlordName: string;
  thana: string;
  holdingNumber: string;
  docTypeLabel: string;
  sha256Hash: string;
  auditStatus: "approved_verified" | "pending_audit" | "flagged_duplicate";
  auditorNotes: string;
}

export const INITIAL_MOBILE_DEEDS: MobileDeedRecord[] = [
  {
    id: "deed-001",
    propertyTitle: "Majestine Lake Residence — Road 8A, Dhanmondi",
    landlordName: "Alhaj Rafiqul Islam",
    thana: "Dhanmondi",
    holdingNumber: "House 42, Road 8A",
    docTypeLabel: "Registered Saf-Kabala Deed (সাফ-কবলা দলিল)",
    sha256Hash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    auditStatus: "approved_verified",
    auditorNotes: "Verified against Dhaka Sub-Registry Volume 412. Holding tax clear up to 2026.",
  },
  {
    id: "deed-002",
    propertyTitle: "North End Scholar Residency — Block C, Bashundhara",
    landlordName: "Tahmina Begum",
    thana: "Vatara / Bashundhara",
    holdingNumber: "Plot 241, Road 14, Block C",
    docTypeLabel: "Mutation Porcha & DCR (নামজারি পর্চা)",
    sha256Hash: "8a68c078021c1798ec4d896b010c7bf394e33d0fd4fce46c4f8ee7be293122c4",
    auditStatus: "approved_verified",
    auditorNotes: "Bashundhara allotment deed & AC Land mutation verified.",
  },
  {
    id: "deed-003",
    propertyTitle: "Parkview Diplomatic Suite — Gulshan-2",
    landlordName: "Engr. Khandakar Mahbub Alam",
    thana: "Gulshan",
    holdingNumber: "House 18, Road 86",
    docTypeLabel: "DNCC Holding Tax Receipt (হোল্ডিং ট্যাক্স দাখিলা)",
    sha256Hash: "4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a",
    auditStatus: "approved_verified",
    auditorNotes: "DNCC Zone-3 automated QR tax checksum validated.",
  },
  {
    id: "deed-004",
    propertyTitle: "MRT-6 Transit Studio — Mirpur-10",
    landlordName: "Kamrul Hasan",
    thana: "Mirpur",
    holdingNumber: "Section 10, Block D, Line 4",
    docTypeLabel: "City Survey Khatian (সিটি জরিপ খতিয়ান)",
    sha256Hash: "f2ca1bb6c7e907d06dafe4687e579fce76b37e4e93b7605022da52e6ccc26fd2",
    auditStatus: "pending_audit",
    auditorNotes: "Queued for RAJUK / Sub-Registry confirmation.",
  },
];
