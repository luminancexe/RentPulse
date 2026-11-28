"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  LayoutGrid,
  Map as MapIcon,
  Home,
  Users,
  Search,
  CalendarCheck,
  ChevronLeft,
  PlusCircle,
  User,
  X,
} from "lucide-react";
import { SegmentedControl, SegmentOption } from "@/components/ui/SegmentedControl";
import { EditorialButton } from "@/components/ui/EditorialButton";
import {
  PropertyCard,
  CostBreakdownDrawer,
  FilterToolbar,
  DhakaMapFeed,
  FilterState,
  PropertyListingItem,
} from "@/components/listings";
import { MOCK_PROPERTIES } from "@/lib/property-data";
import { EcosystemNavMenu } from "@/components/navigation";
import { ViewingCalendarModal } from "@/components/viewing";
import {
  ViewingAppointment,
  INITIAL_VIEWING_APPOINTMENTS,
} from "@/lib/viewing-calendar";
import {
  PROPERTIES_CHANGE_EVENT,
  RentPulseSessionUser,
  SESSION_CHANGE_EVENT,
  getCustomProperties,
  getSessionUser,
} from "@/lib/rentpulse-store";

type ModeType = "entire_apartment" | "shared_room";
type ViewLayout = "grid" | "split_map";

function normalizeNeighborhoodParam(raw: string | null): string {
  if (!raw || raw === "all") return "all";
  const lower = raw.toLowerCase();
  if (lower.includes("dhanmondi")) return "Dhanmondi";
  if (lower.includes("bashundhara")) return "Bashundhara";
  if (lower.includes("gulshan")) return "Gulshan";
  if (lower.includes("banani")) return "Banani";
  if (lower.includes("mirpur")) return "Mirpur";
  if (lower.includes("uttara")) return "Uttara";
  return raw;
}

function PropertiesDiscoveryContent() {
  const searchParams = useSearchParams();
  const initialModeParam = searchParams.get("mode");
  const initialNeighborhoodParam = searchParams.get("neighborhood");
  const initialBedsParam = searchParams.get("beds");
  const initialQueryParam = searchParams.get("q") || "";

  const [activeMode, setActiveMode] = useState<ModeType>(
    initialModeParam === "shared_room" ? "shared_room" : "entire_apartment"
  );
  const [viewLayout, setViewLayout] = useState<ViewLayout>("grid");
  const [activeBreakdownProperty, setActiveBreakdownProperty] = useState<PropertyListingItem | null>(null);
  const [activeViewingProperty, setActiveViewingProperty] = useState<PropertyListingItem | null>(null);
  const [viewingAppointments, setViewingAppointments] = useState<ViewingAppointment[]>(INITIAL_VIEWING_APPOINTMENTS);
  const [selectedMapProperty, setSelectedMapProperty] = useState<PropertyListingItem | null>(null);
  const [bookingToast, setBookingToast] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>(initialQueryParam);
  const [customProperties, setCustomProperties] = useState<PropertyListingItem[]>([]);
  const [sessionUser, setSessionUser] = useState<RentPulseSessionUser | null>(null);

  const [filters, setFilters] = useState<FilterState>({
    neighborhood: normalizeNeighborhoodParam(initialNeighborhoodParam),
    bedrooms: initialBedsParam || "all",
    sortBy: "recommended",
    verifiedOnly: false,
  });

  // Sync URL query updates cleanly when navigating within app
  useEffect(() => {
    if (initialModeParam === "shared_room" || initialModeParam === "entire_apartment") {
      setActiveMode(initialModeParam);
    }
    if (initialNeighborhoodParam) {
      setFilters((prev) => ({
        ...prev,
        neighborhood: normalizeNeighborhoodParam(initialNeighborhoodParam),
      }));
    }
    if (initialBedsParam) {
      setFilters((prev) => ({ ...prev, bedrooms: initialBedsParam }));
    }
    if (initialQueryParam) {
      setSearchQuery(initialQueryParam);
    }
  }, [initialModeParam, initialNeighborhoodParam, initialBedsParam, initialQueryParam]);

  // Load user-published listings & session user from local store
  useEffect(() => {
    const syncLocal = () => {
      setCustomProperties(getCustomProperties());
      setSessionUser(getSessionUser());
    };
    syncLocal();
    window.addEventListener(PROPERTIES_CHANGE_EVENT, syncLocal);
    window.addEventListener(SESSION_CHANGE_EVENT, syncLocal);
    window.addEventListener("storage", syncLocal);
    return () => {
      window.removeEventListener(PROPERTIES_CHANGE_EVENT, syncLocal);
      window.removeEventListener(SESSION_CHANGE_EVENT, syncLocal);
      window.removeEventListener("storage", syncLocal);
    };
  }, []);

  const allProperties = useMemo(
    () => [...customProperties, ...MOCK_PROPERTIES],
    [customProperties]
  );

  const modeOptions: SegmentOption<ModeType>[] = [
    {
      value: "entire_apartment",
      label: "Entire Apartment",
      badge: "Family & Exec",
      icon: <Home className="w-4 h-4" />,
    },
    {
      value: "shared_room",
      label: "Shared Room / Seat",
      badge: "Students & Singles",
      icon: <Users className="w-4 h-4" />,
    },
  ];

  // Filter & Sort Logic
  const filteredProperties = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allProperties.filter((item) => {
      // 1. Filter by mode (Entire vs Shared)
      if (item.mode !== activeMode) return false;

      // 2. Text search query (?q=)
      if (q) {
        const haystack = [
          item.title,
          item.subtitle,
          item.thana,
          item.blockSector,
          item.roadNumber || "",
          item.nearestLandmark?.name || "",
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      // 3. Filter by neighborhood
      if (filters.neighborhood !== "all") {
        const target = filters.neighborhood.toLowerCase();
        const matchesThana = item.thana.toLowerCase().includes(target);
        const matchesBlock = item.blockSector.toLowerCase().includes(target);
        if (!matchesThana && !matchesBlock) return false;
      }

      // 4. Filter by bedrooms / seats
      if (filters.bedrooms !== "all") {
        if (filters.bedrooms === "4+") {
          if (item.bedRooms < 4) return false;
        } else {
          if (item.bedRooms !== parseInt(filters.bedrooms, 10)) return false;
        }
      }

      // 5. Verified Lessor
      if (filters.verifiedOnly && !item.isVerifiedLessor) return false;

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === "price_asc") {
        return a.costBreakdown.baseRent - b.costBreakdown.baseRent;
      }
      if (filters.sortBy === "price_desc") {
        return b.costBreakdown.baseRent - a.costBreakdown.baseRent;
      }
      if (filters.sortBy === "synergy" && a.roommateSynergy && b.roommateSynergy) {
        return b.roommateSynergy.compatibilityScore - a.roommateSynergy.compatibilityScore;
      }
      return 0; // Default curated order
    });
  }, [allProperties, activeMode, filters, searchQuery]);

  const handleScheduleViewing = (prop: PropertyListingItem) => {
    setActiveViewingProperty(prop);
  };

  const handleAppointmentBooked = (appointment: ViewingAppointment) => {
    setViewingAppointments((prev) => [appointment, ...prev]);
    setBookingToast(`Viewing confirmed for ${appointment.propertyTitle}! Reference: ${appointment.bookingRef}`);
    setTimeout(() => setBookingToast(null), 5000);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink-primary flex flex-col font-sans">
      {/* Top Notification Toast */}
      {bookingToast && (
        <div className="fixed top-4 right-4 z-50 animate-in fade-in slide-in-from-top-3 duration-300">
          <div className="bg-forest text-canvas px-4 py-3 rounded-2xl shadow-hover flex items-center gap-3 border border-forest-hover">
            <CalendarCheck className="w-5 h-5 text-canvas flex-shrink-0" />
            <p className="text-xs font-sans font-medium">{bookingToast}</p>
          </div>
        </div>
      )}

      {/* Primary Sticky Header */}
      <header className="sticky top-0 z-40 bg-surface/90 backdrop-blur-md border-b border-hairline">
        <div className="w-full max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-16 h-22 sm:h-24 flex items-center justify-between gap-6">
          {/* Logo & Back button */}
          <div className="flex items-center gap-5 shrink-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-ink-secondary hover:text-ink-primary font-medium transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Home</span>
            </Link>

            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-forest flex items-center justify-center p-1.5 text-canvas shadow-subtle shrink-0">
                <Image src="/logo.png" alt="RentPulse" width={26} height={26} className="brightness-200" />
              </div>
              <span className="font-editorial text-2xl font-bold tracking-tight text-ink-primary">
                RentPulse
              </span>
            </Link>
          </div>

          {/* Central Dual-Mode Segmented Control (Spacious single-line pill) */}
          <div className="hidden md:flex items-center justify-center shrink-0">
            <SegmentedControl
              options={modeOptions}
              value={activeMode}
              onChange={(newMode) => {
                setActiveMode(newMode);
                setSelectedMapProperty(null);
              }}
            />
          </div>

          {/* View Mode Toggle (Grid vs Split Map), List Property & Ecosystem Dropdown */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/list-property"
              className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-forest hover:bg-forest-hover text-canvas text-xs font-semibold shadow-subtle transition-all whitespace-nowrap"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>List Property</span>
            </Link>

            <Link
              href="/auth"
              aria-label={sessionUser ? `Signed in as ${sessionUser.fullName}` : "Register or Login"}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-hairline bg-surface hover:bg-muted-sand text-xs font-semibold text-ink-primary transition-colors max-w-[140px]"
            >
              <User className="w-3.5 h-3.5 text-forest shrink-0" />
              <span className="truncate">{sessionUser ? sessionUser.fullName : "Login"}</span>
            </Link>

            {/* Ecosystem Navigation Dropdown */}
            <EcosystemNavMenu currentPath="/properties" />

            <div className="inline-flex p-1 rounded-full bg-muted-sand/70 border border-hairline shadow-subtle">
              <button
                type="button"
                onClick={() => setViewLayout("grid")}
                aria-label="Grid layout view"
                className={`p-2 sm:px-3 sm:py-2 rounded-full transition-all cursor-pointer flex items-center gap-1.5 text-xs font-sans font-medium ${
                  viewLayout === "grid"
                    ? "bg-surface text-ink-primary shadow-subtle border border-hairline font-semibold"
                    : "text-ink-secondary hover:text-ink-primary"
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
                <span className="hidden lg:inline">Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewLayout("split_map")}
                aria-label="Split map view"
                className={`p-2 sm:px-3 sm:py-2 rounded-full transition-all cursor-pointer flex items-center gap-1.5 text-xs font-sans font-medium ${
                  viewLayout === "split_map"
                    ? "bg-surface text-ink-primary shadow-subtle border border-hairline font-semibold"
                    : "text-ink-secondary hover:text-ink-primary"
                }`}
              >
                <MapIcon className="w-4 h-4" />
                <span className="hidden lg:inline">Map</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dual-Mode Switcher */}
        <div className="md:hidden px-4 py-2.5 border-t border-hairline/60 bg-surface/40 flex justify-center overflow-x-auto no-scrollbar">
          <SegmentedControl
            options={modeOptions}
            value={activeMode}
            onChange={(newMode) => {
              setActiveMode(newMode);
              setSelectedMapProperty(null);
            }}
            size="sm"
            className="w-auto shrink-0"
          />
        </div>
      </header>

      {/* Hero Sub-header */}
      <section className="bg-canvas border-b border-hairline/80 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-sans font-semibold uppercase tracking-wider text-forest bg-forest-light px-2.5 py-0.5 rounded-full">
                {activeMode === "entire_apartment" ? "Exclusive Flat Leases" : "Roommate Cohabitation & Seats"}
              </span>
              <span className="text-xs text-ink-tertiary">• Zero Hidden Utility Surcharges</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl text-ink-primary font-normal tracking-tight mb-2">
              {activeMode === "entire_apartment"
                ? "Curated Residences in Dhaka's Prime Sectors"
                : "Verified Shared Flats & Cohabitation Seats"}
            </h1>

            <p className="text-sm sm:text-base text-ink-secondary font-sans leading-relaxed">
              {activeMode === "entire_apartment"
                ? "Explore verified family apartments across Dhanmondi, Gulshan, and Mirpur DOHS with full transparent utility unbundling and verified ownership deeds."
                : "Match with compatible students and young professionals based on sleep chronotypes, noise tolerance, and transit proximity to NSU, IUB, BRACU, and MRT-6."}
            </p>
          </div>

          {/* Filter Toolbar */}
          <div className="mt-6 pt-6 border-t border-hairline space-y-3">
            {searchQuery.trim() && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-light text-forest text-xs font-semibold border border-forest/20">
                <span>Search query: &ldquo;{searchQuery}&rdquo;</span>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search query"
                  className="hover:text-forest-hover cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
            <FilterToolbar
              filters={filters}
              onChange={setFilters}
              totalResults={filteredProperties.length}
              isSharedMode={activeMode === "shared_room"}
            />
          </div>
        </div>
      </section>

      {/* Main Content View (Grid or Split Map) */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filteredProperties.length === 0 ? (
          /* Empty State */
          <div className="bg-surface rounded-3xl p-12 text-center border border-hairline max-w-md mx-auto my-12 shadow-subtle">
            <div className="w-12 h-12 rounded-full bg-muted-sand flex items-center justify-center mx-auto mb-4 text-ink-tertiary">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="font-display text-xl font-normal text-ink-primary mb-1">
              No matching properties found
            </h3>
            <p className="text-xs text-ink-secondary mb-6">
              Try relaxing your neighborhood or bedroom filters to see more verified residences.
            </p>
            <EditorialButton
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchQuery("");
                setFilters({
                  neighborhood: "all",
                  bedrooms: "all",
                  sortBy: "recommended",
                  verifiedOnly: false,
                });
              }}
            >
              Reset All Filters
            </EditorialButton>
          </div>
        ) : viewLayout === "grid" ? (
          /* 3-Column Responsive Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProperties.map((prop) => (
              <PropertyCard
                key={prop.id}
                listing={prop}
                onOpenCostBreakdown={(p) => setActiveBreakdownProperty(p)}
                onSelectProperty={(p) => setActiveBreakdownProperty(p)}
                onScheduleViewing={(p) => setActiveViewingProperty(p)}
              />
            ))}
          </div>
        ) : (
          /* Split Map View */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Property List (5 cols) */}
            <div className="lg:col-span-5 space-y-6 max-h-[820px] overflow-y-auto pr-2 no-scrollbar">
              {filteredProperties.map((prop) => (
                <div
                  key={prop.id}
                  className={
                    selectedMapProperty?.id === prop.id
                      ? "ring-2 ring-forest rounded-3xl"
                      : ""
                  }
                >
                  <PropertyCard
                    listing={prop}
                    onOpenCostBreakdown={(p) => setActiveBreakdownProperty(p)}
                    onSelectProperty={(p) => setSelectedMapProperty(p)}
                    onScheduleViewing={(p) => setActiveViewingProperty(p)}
                  />
                </div>
              ))}
            </div>

            {/* Right Column: Sticky Dhaka Map Feed (7 cols) */}
            <div className="lg:col-span-7 sticky top-28 h-[750px]">
              <DhakaMapFeed
                properties={filteredProperties}
                selectedProperty={selectedMapProperty}
                onSelectProperty={(p) => setSelectedMapProperty(p)}
                onOpenCostBreakdown={(p) => setActiveBreakdownProperty(p)}
              />
            </div>
          </div>
        )}
      </main>

      {/* Itemized Cost Breakdown Drawer */}
      <CostBreakdownDrawer
        listing={activeBreakdownProperty}
        isOpen={Boolean(activeBreakdownProperty)}
        onClose={() => setActiveBreakdownProperty(null)}
        onScheduleViewing={handleScheduleViewing}
      />

      {/* Anti-Collision Viewing Calendar Modal */}
      <ViewingCalendarModal
        property={activeViewingProperty}
        isOpen={Boolean(activeViewingProperty)}
        onClose={() => setActiveViewingProperty(null)}
        existingAppointments={viewingAppointments}
        onAppointmentBooked={handleAppointmentBooked}
      />
    </div>
  );
}

export default function PropertiesDiscoveryPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-canvas flex items-center justify-center text-sm text-ink-secondary">
          Loading Dhaka Spatial Discovery Feed...
        </div>
      }
    >
      <PropertiesDiscoveryContent />
    </Suspense>
  );
}
