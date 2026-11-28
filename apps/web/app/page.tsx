"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import {
  RevealSection,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import {
  MapPin,
  Calendar,
  Users,
  Search,
  Heart,
  ChevronRight,
  Home,
  User,
  Star,
  Bed,
  Bath,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  ChevronDown,
  Building,
  FileCheck2,
  Flame,
  Minus,
  Plus,
} from "lucide-react";
import {
  PROPERTIES_CHANGE_EVENT,
  RentPulseSessionUser,
  SESSION_CHANGE_EVENT,
  getCustomProperties,
  getSavedWishlistIds,
  getSessionUser,
  toggleSavedWishlistId,
} from "@/lib/rentpulse-store";

interface Property {
  id: string;
  title: string;
  location: string;
  searchHint: string;
  mode: "entire_apartment" | "shared_room";
  image: string;
  bedrooms: number;
  bathrooms: number;
  wc: number;
  originalPrice: number;
  discountedPrice: number;
  rating: number;
  reviewsCount: number;
  isSpecial?: boolean;
  verified?: boolean;
  category: "all" | "apartment" | "shared" | "lakefront" | "penthouse";
}

const FEATURED_PROPERTIES: Property[] = [
  {
    id: "prop-1",
    title: "DAMAC Majestine Residence",
    location: "Dhanmondi Road 8A, Dhaka",
    searchHint: "Dhanmondi",
    mode: "entire_apartment",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop",
    bedrooms: 5,
    bathrooms: 4,
    wc: 4,
    originalPrice: 45000,
    discountedPrice: 38500,
    rating: 4.8,
    reviewsCount: 142,
    verified: true,
    category: "apartment",
  },
  {
    id: "prop-2",
    title: "The Glass Penthouse Suite",
    location: "Block C, Bashundhara R/A, Dhaka",
    searchHint: "Bashundhara",
    mode: "shared_room",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1000&auto=format&fit=crop",
    bedrooms: 4,
    bathrooms: 4,
    wc: 4,
    originalPrice: 32000,
    discountedPrice: 27000,
    rating: 4.9,
    reviewsCount: 98,
    verified: true,
    category: "shared",
  },
  {
    id: "prop-3",
    title: "Nordic Terrace Lakeview Flat",
    location: "Road 71, Gulshan-2, Dhaka",
    searchHint: "Gulshan",
    mode: "entire_apartment",
    image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1000&auto=format&fit=crop",
    bedrooms: 5,
    bathrooms: 4,
    wc: 4,
    originalPrice: 72000,
    discountedPrice: 64000,
    rating: 4.9,
    reviewsCount: 215,
    verified: true,
    category: "lakefront",
  },
  {
    id: "prop-4",
    title: "Rosewood Courtyard Villa",
    location: "Avenue 3, Mirpur DOHS, Dhaka",
    searchHint: "Mirpur",
    mode: "entire_apartment",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1000&auto=format&fit=crop",
    bedrooms: 5,
    bathrooms: 4,
    wc: 4,
    originalPrice: 36000,
    discountedPrice: 31000,
    rating: 4.7,
    reviewsCount: 84,
    verified: true,
    category: "apartment",
  },
  {
    id: "prop-5",
    title: "The Diplomatic Skyline Studio",
    location: "Road 11, Banani, Dhaka",
    searchHint: "Banani",
    mode: "shared_room",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop",
    bedrooms: 2,
    bathrooms: 2,
    wc: 2,
    originalPrice: 28000,
    discountedPrice: 23500,
    rating: 4.9,
    reviewsCount: 112,
    verified: true,
    category: "penthouse",
  },
  {
    id: "prop-6",
    title: "Botanical Garden Corner Flat",
    location: "Sector 4, Uttara, Dhaka",
    searchHint: "Uttara",
    mode: "entire_apartment",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1000&auto=format&fit=crop",
    bedrooms: 4,
    bathrooms: 3,
    wc: 3,
    originalPrice: 34000,
    discountedPrice: 29500,
    rating: 4.8,
    reviewsCount: 76,
    verified: true,
    category: "apartment",
  },
  {
    id: "prop-7",
    title: "The University Courtyard Seat",
    location: "Block D, Bashundhara R/A, Dhaka",
    searchHint: "Bashundhara",
    mode: "shared_room",
    image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1000&auto=format&fit=crop",
    bedrooms: 1,
    bathrooms: 1,
    wc: 1,
    originalPrice: 15000,
    discountedPrice: 12500,
    rating: 4.9,
    reviewsCount: 63,
    verified: true,
    category: "shared",
  },
  {
    id: "prop-8",
    title: "Lakefront Sunset Penthouse",
    location: "Baridhara Diplomatic Zone, Dhaka",
    searchHint: "Baridhara",
    mode: "entire_apartment",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000&auto=format&fit=crop",
    bedrooms: 5,
    bathrooms: 5,
    wc: 5,
    originalPrice: 95000,
    discountedPrice: 84000,
    rating: 5.0,
    reviewsCount: 52,
    verified: true,
    category: "lakefront",
  },
  {
    id: "prop-9",
    title: "Baridhara Diplomatic Waterfront Villa",
    location: "Road 5, Baridhara Diplomatic Zone, Dhaka",
    searchHint: "Baridhara",
    mode: "entire_apartment",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1000&auto=format&fit=crop",
    bedrooms: 4,
    bathrooms: 5,
    wc: 5,
    originalPrice: 158000,
    discountedPrice: 145000,
    rating: 5.0,
    reviewsCount: 44,
    verified: true,
    category: "penthouse",
  },
  {
    id: "prop-10",
    title: "Sector 11 Lakeview Architectural Duplex",
    location: "Sector 11, Uttara, Dhaka",
    searchHint: "Uttara",
    mode: "entire_apartment",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop",
    bedrooms: 4,
    bathrooms: 4,
    wc: 4,
    originalPrice: 58000,
    discountedPrice: 52000,
    rating: 4.9,
    reviewsCount: 68,
    verified: true,
    category: "lakefront",
  },
  {
    id: "prop-11",
    title: "Dhanmondi 15 Academic Quiet Cohousing",
    location: "Road 15, Dhanmondi R/A, Dhaka",
    searchHint: "Dhanmondi",
    mode: "shared_room",
    image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=1000&auto=format&fit=crop",
    bedrooms: 2,
    bathrooms: 1,
    wc: 1,
    originalPrice: 11800,
    discountedPrice: 9800,
    rating: 4.9,
    reviewsCount: 91,
    verified: true,
    category: "shared",
  },
  {
    id: "prop-12",
    title: "Gulshan-1 Skyline Lakefront Co-Living",
    location: "Road 123, Gulshan-1, Dhaka",
    searchHint: "Gulshan",
    mode: "shared_room",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1000&auto=format&fit=crop",
    bedrooms: 1,
    bathrooms: 1,
    wc: 1,
    originalPrice: 22000,
    discountedPrice: 18500,
    rating: 4.9,
    reviewsCount: 87,
    verified: true,
    category: "penthouse",
  },
  {
    id: "prop-13",
    title: "Niketan Block B Courtyard 3-Bed Flat",
    location: "Road 5, Niketan, Dhaka",
    searchHint: "Niketan",
    mode: "entire_apartment",
    image: "https://images.unsplash.com/photo-1560185008-b033106af5c3?q=80&w=1000&auto=format&fit=crop",
    bedrooms: 3,
    bathrooms: 3,
    wc: 3,
    originalPrice: 52000,
    discountedPrice: 46000,
    rating: 4.9,
    reviewsCount: 59,
    verified: true,
    category: "apartment",
  },
  {
    id: "prop-14",
    title: "Aftabnagar Block B EWU Study Pod",
    location: "Road 3, Aftabnagar, Dhaka",
    searchHint: "Aftabnagar",
    mode: "shared_room",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1000&auto=format&fit=crop",
    bedrooms: 1,
    bathrooms: 1,
    wc: 1,
    originalPrice: 9200,
    discountedPrice: 7800,
    rating: 4.8,
    reviewsCount: 74,
    verified: true,
    category: "shared",
  },
  {
    id: "prop-15",
    title: "Mohakhali DOHS Lake Walk Family Flat",
    location: "Road 21, Mohakhali DOHS, Dhaka",
    searchHint: "Mohakhali",
    mode: "entire_apartment",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1000&auto=format&fit=crop",
    bedrooms: 3,
    bathrooms: 3,
    wc: 3,
    originalPrice: 65000,
    discountedPrice: 58000,
    rating: 5.0,
    reviewsCount: 41,
    verified: true,
    category: "lakefront",
  },
  {
    id: "prop-16",
    title: "Banani Road 27 Botanical Sky Penthouse",
    location: "Road 27, Banani, Dhaka",
    searchHint: "Banani",
    mode: "entire_apartment",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1000&auto=format&fit=crop",
    bedrooms: 4,
    bathrooms: 4,
    wc: 4,
    originalPrice: 132000,
    discountedPrice: 118000,
    rating: 5.0,
    reviewsCount: 38,
    verified: true,
    category: "penthouse",
  },
];

const NEIGHBORHOODS = [
  {
    name: "Dhanmondi",
    filterKey: "Dhanmondi",
    listingsCount: "148 Verified Homes",
    image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=800&auto=format&fit=crop",
    commute: "Near University Clusters",
  },
  {
    name: "Gulshan & Gulshan-1",
    filterKey: "Gulshan",
    listingsCount: "215 Premium Flats",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
    commute: "Commercial District Hub",
  },
  {
    name: "Bashundhara R/A",
    filterKey: "Bashundhara",
    listingsCount: "192 Student & Bachelor Flats",
    image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=800&auto=format&fit=crop",
    commute: "NSU / IUB / AIUB Radius",
  },
  {
    name: "Mirpur DOHS & 10",
    filterKey: "Mirpur",
    listingsCount: "110 Gated Family Flats",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800&auto=format&fit=crop",
    commute: "MRT-6 & Secure Enclave",
  },
  {
    name: "Baridhara & DOHS",
    filterKey: "Baridhara",
    listingsCount: "64 Executive Residences",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800&auto=format&fit=crop",
    commute: "Lakeside & Embassy Enclave",
  },
  {
    name: "Uttara Sectors 1–14",
    filterKey: "Uttara",
    listingsCount: "136 MRT-6 Connected Flats",
    image: "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?q=80&w=800&auto=format&fit=crop",
    commute: "Uttara North & Center Metro",
  },
  {
    name: "Lalmatia & Road 27",
    filterKey: "Lalmatia",
    listingsCount: "78 Brick Heritage Homes",
    image: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?q=80&w=800&auto=format&fit=crop",
    commute: "Asad Gate & Campus Corridor",
  },
  {
    name: "Banani & Banani DOHS",
    filterKey: "Banani",
    listingsCount: "94 Loft & Co-Living Suites",
    image: "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?q=80&w=800&auto=format&fit=crop",
    commute: "Banani Lake & Tech Hubs",
  },
  {
    name: "Niketan Residential",
    filterKey: "Niketan",
    listingsCount: "72 Hatirjheel Terrace Homes",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=800&auto=format&fit=crop",
    commute: "Hatirjheel Water Taxi Hub",
  },
  {
    name: "Mohakhali DOHS",
    filterKey: "Mohakhali",
    listingsCount: "54 Gated Family Units",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=800&auto=format&fit=crop",
    commute: "Central Cantonment Edge",
  },
  {
    name: "Aftabnagar & Badda",
    filterKey: "Aftabnagar",
    listingsCount: "124 Campus & Lake Homes",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=800&auto=format&fit=crop",
    commute: "EWU & BRACU Corridor",
  },
  {
    name: "Green Rd & Bailey Rd",
    filterKey: "Green Road",
    listingsCount: "88 Transit & Academic Flats",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=800&auto=format&fit=crop",
    commute: "Farmgate MRT & DU Shuttle",
  },
];

const MOVE_IN_OPTIONS = [
  "Flexible / Immediate",
  "1st of Next Month",
  "6-Month Semester",
  "12-Month Lease",
];

export default function HomePage() {
  const router = useRouter();
  const prefersReduced = useReducedMotion();
  const searchBarRef = useRef<HTMLDivElement>(null);

  const [locationQuery, setLocationQuery] = useState("");
  const [moveInLabel, setMoveInLabel] = useState(MOVE_IN_OPTIONS[0]);
  const [searchMode, setSearchMode] = useState<"entire_apartment" | "shared_room">("entire_apartment");
  const [adultsCount, setAdultsCount] = useState(2);
  const [roomsCount, setRoomsCount] = useState(1);
  const [openPopover, setOpenPopover] = useState<"schedule" | "guests" | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [sessionUser, setSessionUser] = useState<RentPulseSessionUser | null>(null);
  const [customListings, setCustomListings] = useState<Property[]>([]);

  useEffect(() => {
    const syncState = () => {
      setSessionUser(getSessionUser());
      setSavedIds(getSavedWishlistIds());
      const custom = getCustomProperties().map((item): Property => ({
        id: item.id,
        title: item.title,
        location: `${item.blockSector}, ${item.district}`,
        searchHint: item.blockSector,
        mode: item.mode,
        image:
          item.images[0] ||
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop",
        bedrooms: item.bedRooms,
        bathrooms: item.bathRooms,
        wc: item.bathRooms,
        originalPrice: Math.round(item.costBreakdown.baseRent * 1.1),
        discountedPrice: item.costBreakdown.baseRent,
        rating: item.landlordTrustScore || 4.9,
        reviewsCount: 1,
        verified: item.isVerifiedLessor,
        category: item.mode === "shared_room" ? "shared" : "apartment",
      }));
      setCustomListings(custom);
    };

    syncState();
    window.addEventListener(SESSION_CHANGE_EVENT, syncState);
    window.addEventListener(PROPERTIES_CHANGE_EVENT, syncState);
    window.addEventListener("storage", syncState);
    return () => {
      window.removeEventListener(SESSION_CHANGE_EVENT, syncState);
      window.removeEventListener(PROPERTIES_CHANGE_EVENT, syncState);
      window.removeEventListener("storage", syncState);
    };
  }, []);

  // Dismiss hero search popovers on outside click or Escape
  useEffect(() => {
    if (!openPopover) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (searchBarRef.current && !searchBarRef.current.contains(e.target as Node)) {
        setOpenPopover(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPopover(null);
    };
    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [openPopover]);

  const toggleSave = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSavedIds(toggleSavedWishlistId(id));
  };

  const handleHeroSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("mode", searchMode);
    if (locationQuery.trim()) {
      params.set("q", locationQuery.trim());
    }
    if (roomsCount >= 4) {
      params.set("beds", "4+");
    } else if (roomsCount > 1) {
      params.set("beds", String(roomsCount));
    }
    params.set("moveIn", moveInLabel);
    setOpenPopover(null);
    router.push(`/properties?${params.toString()}`);
  };

  const mergedProperties = useMemo(
    () => [...customListings, ...FEATURED_PROPERTIES],
    [customListings]
  );

  const filteredProperties =
    selectedCategory === "all"
      ? mergedProperties
      : mergedProperties.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-canvas text-ink-primary font-sans antialiased selection:bg-forest selection:text-white">
      {/* =========================================================================
          HERO BANNER SECTION (Full-Width Cinematic Photography at Dusk)
         ========================================================================= */}
      <section className="relative w-full min-h-[820px] sm:min-h-[760px] lg:min-h-[840px] bg-canvas overflow-x-clip flex flex-col justify-between">
        {/* Full-width High-Res Background Image with Natural Low-Mist Dissolve */}
        <div 
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            maskImage: "linear-gradient(to bottom, black 0%, black 65%, rgba(0,0,0,0.85) 78%, rgba(0,0,0,0.4) 88%, rgba(0,0,0,0.08) 96%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 65%, rgba(0,0,0,0.85) 78%, rgba(0,0,0,0.4) 88%, rgba(0,0,0,0.08) 96%, transparent 100%)",
          }}
        >
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=85&w=2600&auto=format&fit=crop"
            alt="Modern luxury house at dusk"
            fill
            priority
            className="object-cover object-center"
          />
          {/* Subtle cinematic gradient vignette for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/25" />
          <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/70 to-transparent" />
        </div>

        {/* Ethereal misty gradient overlay concentrated at bottom transition */}
        <div 
          className="absolute inset-x-0 bottom-0 h-72 sm:h-88 pointer-events-none z-10"
          style={{
            background: "linear-gradient(to bottom, transparent 0%, rgba(250, 248, 245, 0.12) 28%, rgba(250, 248, 245, 0.45) 55%, rgba(250, 248, 245, 0.82) 80%, rgba(250, 248, 245, 0.98) 95%, #FAF8F5 100%)"
          }}
        />

        {/* 1. TOP NAVIGATION OVERLAY (Edge-to-Edge with Generous Width) */}
        <header className="relative z-20 w-full max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-16 pt-7 flex items-center justify-between text-white">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="relative w-8 h-8 rounded-lg overflow-hidden shrink-0 flex items-center justify-center">
              <Image 
                src="/logo.png" 
                alt="RentPulse Logo" 
                width={32} 
                height={32} 
                className="object-contain w-8 h-8"
              />
            </div>
            <span className="font-editorial text-2xl lg:text-3xl font-bold tracking-tight text-white group-hover:text-amber-100 transition-colors">
              RentPulse
            </span>
          </Link>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-white/90">
            <Link href="/properties" className="hover:text-amber-100 transition-colors duration-200">
              Explore Properties
            </Link>
            <Link href="/roommates" className="hover:text-amber-100 transition-colors duration-200 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Roommates</span>
            </Link>
            {sessionUser ? (
              <Link
                href={sessionUser.role === "admin" ? "/admin" : "/dossier"}
                className="hover:text-amber-100 transition-colors duration-200 flex items-center gap-1"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
                <span>{sessionUser.role === "admin" ? "Admin Panel" : "Dossier Vault"}</span>
              </Link>
            ) : (
              <Link href="/legal" className="hover:text-amber-100 transition-colors duration-200 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
                <span>Trust &amp; Safety</span>
              </Link>
            )}
            <Link href="/legal#tenancy-standards" className="hover:text-amber-100 transition-colors duration-200 flex items-center gap-1">
              <FileCheck2 className="w-3.5 h-3.5 text-amber-200" />
              <span>Legal Standards</span>
            </Link>
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <Link
              href="/auth"
              aria-label={sessionUser ? `Account: ${sessionUser.fullName}` : "Register or Login"}
              className="flex items-center gap-2 text-sm font-medium text-white/90 hover:text-amber-100 transition-colors duration-200 group shrink-0"
            >
              <User className="w-4 h-4 transition-colors duration-200 group-hover:text-amber-100 shrink-0" />
              <span className="hidden sm:inline max-w-[160px] truncate">
                {sessionUser ? sessionUser.fullName : "Register / Login"}
              </span>
            </Link>

            {sessionUser?.role === "renter" ? (
              <Link
                href="/roommates"
                className="flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-[#0084FF] hover:bg-[#0073E6] text-white text-xs font-semibold shadow-lg transition-all active:scale-[0.98] shrink-0 whitespace-nowrap"
              >
                <Users className="w-4 h-4 shrink-0" />
                <span>Find Roommates</span>
              </Link>
            ) : sessionUser?.role === "admin" ? (
              <Link
                href="/admin"
                className="flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-[#0084FF] hover:bg-[#0073E6] text-white text-xs font-semibold shadow-lg transition-all active:scale-[0.98] shrink-0 whitespace-nowrap"
              >
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Admin Panel</span>
              </Link>
            ) : (
              <Link
                href="/list-property"
                className="flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-[#0084FF] hover:bg-[#0073E6] text-white text-xs font-semibold shadow-lg transition-all active:scale-[0.98] shrink-0 whitespace-nowrap"
              >
                <Home className="w-4 h-4 shrink-0" />
                <span>List Property</span>
              </Link>
            )}
          </div>
        </header>

        {/* 2. HERO HEADLINE & TEXT */}
        <div className="relative z-10 w-full max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-16 flex-1 flex flex-col justify-center py-10 sm:py-16">
          <div className="max-w-2xl">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0.01, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-medium tracking-wide mb-4"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              Dhaka Residential Collection • Verified Listings
            </motion.div>
            <motion.h1
              initial={prefersReduced ? false : { opacity: 0.9, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.15] mb-4 sm:mb-5 drop-shadow-md"
            >
              Find your next stay
            </motion.h1>
            <motion.p
              initial={prefersReduced ? false : { opacity: 0.01, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-lg text-white/90 font-normal leading-relaxed drop-shadow max-w-xl"
            >
              Discover Your Dream Property with Us Where Perfect Meets Possible in Every Home.
            </motion.p>
          </div>
        </div>

        {/* 3. FLOATING GLASS SEARCH BAR (Wide & Immersive) */}
        <motion.div
          ref={searchBarRef}
          initial={prefersReduced ? false : { opacity: 0.92 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-30 w-full max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-16 pb-8 sm:pb-12"
        >
          <search>
            <form
              action="/properties"
              method="GET"
              onSubmit={handleHeroSearch}
              className="w-full max-w-[1400px] mx-auto bg-neutral-900/55 backdrop-blur-2xl border border-white/20 shadow-2xl rounded-2xl p-3 sm:p-3.5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
                {/* Where to Input */}
                <div className="sm:col-span-1 lg:col-span-4 bg-white rounded-xl px-4 py-3.5 flex items-center gap-3 shadow-sm min-w-0">
                  <MapPin className="w-4 h-4 text-ink-secondary shrink-0" />
                  <input
                    type="search"
                    name="q"
                    aria-label="Where to in Dhaka"
                    placeholder="Search area (e.g. Banani, NSU)"
                    value={locationQuery}
                    onChange={(e) => setLocationQuery(e.target.value)}
                    className="w-full bg-transparent text-sm text-ink-primary placeholder:text-ink-tertiary focus:outline-none min-w-0"
                  />
                </div>

                {/* Move-in / Tenure Selector Popover */}
                <div className="relative sm:col-span-1 lg:col-span-3 min-w-0">
                  <button
                    type="button"
                    aria-expanded={openPopover === "schedule"}
                    onClick={() =>
                      setOpenPopover((prev) => (prev === "schedule" ? null : "schedule"))
                    }
                    className="w-full bg-white rounded-xl px-4 py-3.5 flex items-center justify-between shadow-sm cursor-pointer hover:bg-white/95 transition-colors text-left"
                  >
                    <span className="flex items-center gap-2.5 min-w-0 truncate">
                      <Calendar className="w-4 h-4 text-ink-secondary shrink-0" />
                      <span className="text-xs xl:text-sm text-ink-primary font-medium truncate">
                        {moveInLabel}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-ink-tertiary shrink-0 ml-1.5 transition-transform duration-200 ${
                        openPopover === "schedule" ? "rotate-180 text-forest" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {openPopover === "schedule" && (
                      <motion.div
                        key="schedule-popover"
                        initial={prefersReduced ? false : { opacity: 0, y: -6, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.985 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        style={{ transformOrigin: "top center" }}
                        className="absolute left-0 right-0 top-full mt-2 bg-surface border border-hairline rounded-2xl shadow-hover p-2 z-50"
                      >
                        {MOVE_IN_OPTIONS.map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => {
                              setMoveInLabel(option);
                              setOpenPopover(null);
                            }}
                            className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                              moveInLabel === option
                                ? "bg-forest-light text-forest font-semibold"
                                : "text-ink-primary hover:bg-muted-sand/70"
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Occupants / Mode / Beds Selector Popover */}
                <div className="relative sm:col-span-1 lg:col-span-3 min-w-0">
                  <button
                    type="button"
                    aria-expanded={openPopover === "guests"}
                    onClick={() =>
                      setOpenPopover((prev) => (prev === "guests" ? null : "guests"))
                    }
                    className="w-full bg-white rounded-xl px-4 py-3.5 flex items-center justify-between shadow-sm cursor-pointer hover:bg-white/95 transition-colors text-left"
                  >
                    <span className="flex items-center gap-2.5 min-w-0 truncate">
                      <Users className="w-4 h-4 text-ink-secondary shrink-0" />
                      <span className="text-xs xl:text-sm text-ink-primary font-medium truncate">
                        {adultsCount} {adultsCount === 1 ? "Resident" : "Residents"} •{" "}
                        {searchMode === "shared_room" ? "Shared Seat" : "Entire Flat"}
                        {roomsCount > 1 ? ` • ${roomsCount >= 4 ? "4+" : roomsCount} Beds` : ""}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-ink-tertiary shrink-0 ml-1.5 transition-transform duration-200 ${
                        openPopover === "guests" ? "rotate-180 text-forest" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {openPopover === "guests" && (
                      <motion.div
                        key="guests-popover"
                        initial={prefersReduced ? false : { opacity: 0, y: -6, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.985 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        style={{ transformOrigin: "top center" }}
                        className="absolute left-0 right-0 top-full mt-2 bg-surface border border-hairline rounded-2xl shadow-hover p-4 z-50 space-y-3.5 text-ink-primary"
                      >
                      <div>
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-ink-tertiary mb-1.5">
                          Rental Mode
                        </span>
                        <div className="grid grid-cols-2 gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSearchMode("entire_apartment")}
                            className={`px-2.5 py-2 rounded-xl text-xs font-semibold cursor-pointer border ${
                              searchMode === "entire_apartment"
                                ? "bg-forest text-canvas border-forest"
                                : "bg-muted-sand/40 text-ink-secondary border-hairline"
                            }`}
                          >
                            Entire Flat
                          </button>
                          <button
                            type="button"
                            onClick={() => setSearchMode("shared_room")}
                            className={`px-2.5 py-2 rounded-xl text-xs font-semibold cursor-pointer border ${
                              searchMode === "shared_room"
                                ? "bg-forest text-canvas border-forest"
                                : "bg-muted-sand/40 text-ink-secondary border-hairline"
                            }`}
                          >
                            Shared Seat
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold">Residents</span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            aria-label="Decrease residents"
                            onClick={() => setAdultsCount((c) => Math.max(1, c - 1))}
                            className="w-7 h-7 rounded-full border border-hairline flex items-center justify-center hover:bg-muted-sand cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-5 text-center font-bold tabular-nums">{adultsCount}</span>
                          <button
                            type="button"
                            aria-label="Increase residents"
                            onClick={() => setAdultsCount((c) => Math.min(8, c + 1))}
                            className="w-7 h-7 rounded-full border border-hairline flex items-center justify-center hover:bg-muted-sand cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold">
                          {searchMode === "shared_room" ? "Seats" : "Bedrooms"}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            aria-label="Decrease rooms"
                            onClick={() => setRoomsCount((c) => Math.max(1, c - 1))}
                            className="w-7 h-7 rounded-full border border-hairline flex items-center justify-center hover:bg-muted-sand cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-5 text-center font-bold tabular-nums">
                            {roomsCount >= 4 ? "4+" : roomsCount}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase rooms"
                            onClick={() => setRoomsCount((c) => Math.min(4, c + 1))}
                            className="w-7 h-7 rounded-full border border-hairline flex items-center justify-center hover:bg-muted-sand cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Search Submit Button */}
                <div className="sm:col-span-1 lg:col-span-2">
                  <button
                    type="submit"
                    className="w-full h-12 bg-[#0084FF] hover:bg-[#0073E6] text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.97] cursor-pointer whitespace-nowrap"
                  >
                    <Search className="w-4 h-4 shrink-0" />
                    <span>Search</span>
                  </button>
                </div>
              </div>
            </form>
          </search>
        </motion.div>
      </section>

      {/* =========================================================================
          SECTION: RENTALS WITH RENT SPECIALS (Wide Full-Canvas Grid)
         ========================================================================= */}
      <section id="rentals" className="w-full max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-16 pt-16 pb-16">
        {/* Section Header with Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-terracotta tracking-wider uppercase mb-1">
              <Flame className="w-4 h-4 shrink-0" />
              <span>Limited-Time Lease Discounts</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-primary font-editorial">
              Rentals with rent specials
            </h2>
          </div>

          {/* Quick Category Filter Pills (wraps cleanly on mobile/tablet without clipping) */}
          <LayoutGroup id="home-categories">
            <div className="flex flex-wrap items-center gap-2 py-1 max-w-full min-w-0">
              {[
                { id: "all", label: "All Properties" },
                { id: "apartment", label: "Family Apartments" },
                { id: "shared", label: "Student & Bachelor Seats" },
                { id: "lakefront", label: "Lakefront & Terraces" },
                { id: "penthouse", label: "Penthouses" },
              ].map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`relative px-3.5 sm:px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? "text-white"
                        : "bg-surface border border-hairline text-ink-secondary hover:text-ink-primary hover:border-ink-tertiary"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="homeCategoryActivePill"
                        aria-hidden="true"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 460, damping: 36 }
                        }
                        className="absolute inset-0 rounded-full bg-ink-primary shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                  </button>
                );
              })}

              <Link
                href="/properties"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#0084FF] hover:underline px-2 py-1 whitespace-nowrap shrink-0"
              >
                <span>View all</span>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </LayoutGroup>
        </div>

        {/* Responsive Grid with Optimal Card Proportions */}
        <motion.div
          layout={!prefersReduced}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProperties.map((property) => {
              const isSaved = savedIds.includes(property.id);
              const cardHref = `/properties?mode=${property.mode}&neighborhood=${encodeURIComponent(
                property.searchHint
              )}`;
              return (
                <motion.article
                  layout={!prefersReduced}
                  key={property.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                  className="relative group bg-surface rounded-2xl border border-hairline overflow-hidden hover:shadow-hover rp-card-lift flex flex-col"
                >
                  {/* Top-Right Heart Wishlist Button (sibling outside Link for valid semantics) */}
                  <motion.button
                    type="button"
                    whileTap={prefersReduced ? undefined : { scale: 0.86 }}
                    onClick={(e) => toggleSave(property.id, e)}
                    aria-label={isSaved ? "Remove from Wishlist" : "Save to Wishlist"}
                    aria-pressed={isSaved}
                    className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/85 hover:bg-white backdrop-blur-md flex items-center justify-center text-ink-secondary hover:text-terracotta shadow-sm transition-colors cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 transition-colors shrink-0 ${
                        isSaved ? "fill-terracotta text-terracotta" : ""
                      }`}
                    />
                  </motion.button>

                <Link href={cardHref} className="flex flex-col flex-1">
                  {/* Property Image Container (4:3 ratio with rich zoom) */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted-sand">
                    <Image
                      src={property.image}
                      alt={property.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Verified Badge */}
                    {property.verified && (
                      <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-semibold text-forest flex items-center gap-1 shadow-sm">
                        <CheckCircle2 className="w-3.5 h-3.5 text-forest shrink-0" />
                        <span>Verified Deed</span>
                      </div>
                    )}
                  </div>

                  {/* Card Info Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Property Title & Location */}
                      <h3 className="font-semibold text-base text-ink-primary group-hover:text-[#0084FF] transition-colors truncate">
                        {property.title}
                      </h3>
                      <p className="text-xs text-ink-tertiary mt-1 truncate flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-ink-tertiary shrink-0" />
                        <span className="truncate">{property.location}</span>
                      </p>

                      {/* Bedroom & Bathroom Specs */}
                      <div className="flex items-center flex-wrap gap-x-3.5 gap-y-1 mt-3.5 text-xs text-ink-secondary">
                        <div className="flex items-center gap-1.5 shrink-0">
                          <Bed className="w-4 h-4 text-ink-tertiary shrink-0" />
                          <span>{property.bedrooms} Beds</span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <Bath className="w-4 h-4 text-ink-tertiary shrink-0" />
                          <span>{property.bathrooms} Bath • {property.wc} WC</span>
                        </div>
                      </div>
                    </div>

                    {/* Pricing & Rating Footer */}
                    <div className="mt-4 pt-3.5 border-t border-hairline flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-baseline gap-1.5 shrink-0">
                        <span className="text-xs text-ink-tertiary line-through tabular-nums">
                          ৳ {property.originalPrice.toLocaleString()}
                        </span>
                        <span className="text-base sm:text-lg font-bold text-ink-primary tabular-nums">
                          ৳ {property.discountedPrice.toLocaleString()}
                        </span>
                        <span className="text-xs text-ink-secondary font-medium">/ mo</span>
                      </div>

                      {/* Star Rating Badge */}
                      <div className="flex items-center gap-1 text-xs font-semibold text-ink-primary shrink-0">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
                        <span>{property.rating}</span>
                        <span className="text-ink-tertiary font-normal">({property.reviewsCount})</span>
                      </div>
                    </div>
                  </div>
                </Link>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* =========================================================================
          SECTION: EXPLORE DHAKA RESIDENTIAL CLUSTERS (Full Width Tiles)
         ========================================================================= */}
      <section id="neighborhoods" className="w-full max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-16 py-12 border-t border-hairline">
        <RevealSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <span className="text-xs font-bold text-forest uppercase tracking-widest block mb-1">
              Geospatial Commute Search
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-primary font-editorial">
              Explore Popular Dhaka Neighborhoods
            </h2>
          </div>
          <Link href="/properties" className="text-sm font-semibold text-ink-secondary hover:text-ink-primary flex items-center gap-1 shrink-0 whitespace-nowrap">
            <span>View all Dhaka clusters</span>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </Link>
        </RevealSection>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {NEIGHBORHOODS.map((item) => (
            <StaggerItem key={item.name} enableHoverLift>
              <Link
                href={`/properties?neighborhood=${encodeURIComponent(item.filterKey)}`}
                className="group relative h-64 rounded-2xl overflow-hidden shadow-sm hover:shadow-hover cursor-pointer border border-hairline block transition-shadow duration-300"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-[11px] font-semibold text-amber-300 tracking-wider uppercase block mb-1 truncate">
                    {item.commute}
                  </span>
                  <h3 className="font-editorial text-xl font-bold truncate">{item.name}</h3>
                  <p className="text-xs text-white/80 mt-0.5 truncate">{item.listingsCount}</p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* =========================================================================
          SECTION: WHY RENTPULSE (Value Pillars)
         ========================================================================= */}
      <section id="why-rentpulse" className="w-full max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-16 py-14">
        <RevealSection className="p-8 sm:p-12 rounded-3xl bg-surface border border-hairline shadow-card">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold text-forest uppercase tracking-widest block mb-2">
              Enterprise Trust & Verification
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-primary font-editorial">
              How RentPulse Solves Dhaka&apos;s Rental Chaos
            </h2>
            <p className="text-sm text-ink-secondary mt-2">
              Moving past unverified Facebook groups and torn street notices with cryptographic document integrity and algorithmic roommate synergy.
            </p>
          </div>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <StaggerItem className="flex flex-col gap-2.5 p-3 -m-3 rounded-2xl hover:bg-muted-sand/35 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-forest-light flex items-center justify-center text-forest">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-ink-primary">Verified Landlords & Deeds</h3>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Every listing is cross-referenced against official ownership records using SHA-256 document hashing. Zero ghost listings.
              </p>
            </StaggerItem>

            <StaggerItem className="flex flex-col gap-2.5 p-3 -m-3 rounded-2xl hover:bg-muted-sand/35 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-terracotta-light flex items-center justify-center text-terracotta">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-ink-primary">Roommate Synergy Engine</h3>
              <p className="text-xs text-ink-secondary leading-relaxed">
                5-vector living habit compatibility (sleep chronotypes, study noise, cleanliness, guest policy) cuts shared flat conflicts.
              </p>
            </StaggerItem>

            <StaggerItem className="flex flex-col gap-2.5 p-3 -m-3 rounded-2xl hover:bg-muted-sand/35 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-ink-primary">1-Click Tenancy Dossier</h3>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Pre-screened tenant verification bundle (NID badge, student/corporate proof) submitted securely with one click.
              </p>
            </StaggerItem>

            <StaggerItem className="flex flex-col gap-2.5 p-3 -m-3 rounded-2xl hover:bg-muted-sand/35 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#0084FF]">
                <Building className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-sm text-ink-primary">DMP CIMS Police Gateway</h3>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Automated one-click export formatted strictly for the Dhaka Metropolitan Police Citizen Information Management System.
              </p>
            </StaggerItem>
          </StaggerGrid>
        </RevealSection>
      </section>

      {/* =========================================================================
          FULL-WIDTH FOOTER
         ========================================================================= */}
      <footer className="bg-surface pt-14 pb-12 text-ink-secondary border-t border-hairline">
        <div className="w-full max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 text-xs">
            <div className="md:col-span-2">
              <Link href="/" className="flex items-center gap-2.5 group mb-3 shrink-0">
                <div className="relative w-7 h-7 rounded-lg overflow-hidden shrink-0 flex items-center justify-center">
                  <Image 
                    src="/logo.png" 
                    alt="RentPulse Logo" 
                    width={28} 
                    height={28} 
                    className="object-contain w-7 h-7"
                  />
                </div>
                <span className="font-editorial text-2xl font-bold text-ink-primary group-hover:text-forest transition-colors">
                  RentPulse
                </span>
              </Link>
              <p className="text-ink-tertiary max-w-sm leading-relaxed mb-4">
                An intelligent multi-persona house rental discovery, cohabitation compatibility, and tenancy lifecycle management platform for urban renters and verified property owners.
              </p>
              <div className="text-[11px] text-ink-tertiary">
                Operating across Dhaka Metropolitan Area, Bangladesh.
              </div>
            </div>

            <div>
              <h4 className="font-bold text-ink-primary uppercase tracking-wider text-[11px] mb-3">
                For Renters
              </h4>
              <ul className="space-y-2 text-ink-secondary">
                <li><Link href="/properties?mode=entire_apartment" className="hover:text-ink-primary">Entire Family Flats</Link></li>
                <li><Link href="/properties?mode=shared_room" className="hover:text-ink-primary">Student &amp; Bachelor Seats</Link></li>
                <li><Link href="/roommates" className="hover:text-ink-primary">Roommate Compatibility Quiz</Link></li>
                <li><Link href={sessionUser ? "/dossier" : "/auth?next=%2Fdossier"} className="hover:text-ink-primary">Digital Tenancy Dossier</Link></li>
                <li><Link href={sessionUser ? "/ledger" : "/auth?next=%2Fledger"} className="hover:text-ink-primary">Rent &amp; Receipt Ledger</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-ink-primary uppercase tracking-wider text-[11px] mb-3">
                For Property Owners
              </h4>
              <ul className="space-y-2 text-ink-secondary">
                {sessionUser?.role === "landlord" && (
                  <>
                    <li><Link href="/list-property" className="hover:text-ink-primary">List a Residential Unit</Link></li>
                    <li><Link href="/schedule" className="hover:text-ink-primary">Viewing Schedule</Link></li>
                  </>
                )}
                {!sessionUser && (
                  <li><Link href="/auth?mode=register&role=landlord&next=%2Flist-property" className="hover:text-ink-primary">Owner Onboarding &amp; Publishing</Link></li>
                )}
                {sessionUser?.role === "admin" && (
                  <li><Link href="/admin" className="text-forest font-semibold hover:underline">Admin Deed Audit Panel</Link></li>
                )}
                <li><Link href={sessionUser ? "/lease" : "/auth?next=%2Flease"} className="hover:text-ink-primary">Bilingual Digital Leases</Link></li>
                <li><Link href={sessionUser ? "/police-verification" : "/auth?next=%2Fpolice-verification"} className="hover:text-ink-primary">DMP CIMS Police Filing</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-ink-primary uppercase tracking-wider text-[11px] mb-3">
                Legal &amp; Compliance
              </h4>
              <ul className="space-y-2 text-ink-secondary">
                <li><Link href="/legal#dmp-cims" className="hover:text-ink-primary">DMP CIMS Guidelines</Link></li>
                <li><Link href="/legal#tenancy-standards" className="hover:text-ink-primary">Tenancy Agreement Standards</Link></li>
                <li><Link href="/legal#privacy" className="hover:text-ink-primary">Data Privacy &amp; Security</Link></li>
                <li><Link href="/legal#terms" className="hover:text-ink-primary">Terms of Service</Link></li>
                <li><Link href="/legal#arbitration" className="hover:text-ink-primary">Dispute Arbitration</Link></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-hairline flex flex-col sm:flex-row items-center justify-between text-xs text-ink-tertiary gap-4 text-center sm:text-left">
            <p>© {new Date().getFullYear()} RentPulse. All rights reserved.</p>
            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-6 gap-y-2">
              <Link href="/legal#privacy" className="hover:text-ink-primary whitespace-nowrap">Privacy Policy</Link>
              <Link href="/legal#terms" className="hover:text-ink-primary whitespace-nowrap">Terms &amp; Conditions</Link>
              <Link href="/legal#security" className="hover:text-ink-primary whitespace-nowrap">Security Architecture</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
