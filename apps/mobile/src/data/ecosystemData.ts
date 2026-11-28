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
    thana: "Gulshan",
    latitude: 23.8065,
    longitude: 90.4220,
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
    latitude: 23.8085,
    longitude: 90.3665,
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
