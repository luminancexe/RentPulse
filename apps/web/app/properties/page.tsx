"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  LayoutGrid,
  Map as MapIcon,
  Home,
  Users,
  Search,
  CalendarCheck,
  PlusCircle,
  User,
  X,
  ShieldCheck,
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
import { PortalHeader } from "@/components/navigation";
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
  getSuspendedListingIds,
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
  if (lower.includes("baridhara")) return "Baridhara";
  if (lower.includes("lalmatia")) return "Lalmatia";
  if (lower.includes("mohammadpur")) return "Mohammadpur";
  if (lower.includes("niketan")) return "Niketan";
  if (lower.includes("mohakhali")) return "Mohakhali";
  if (lower.includes("aftabnagar")) return "Aftabnagar";
  if (lower.includes("badda")) return "Badda";
  if (lower.includes("green") || lower.includes("farmgate") || lower.includes("panthapath") || lower.includes("kalabagan")) return "Green Road";
  if (lower.includes("nikunja") || lower.includes("khilkhet")) return "Nikunja";
  if (lower.includes("bailey") || lower.includes("shantinagar") || lower.includes("eskaton")) return "Bailey Road";
  if (lower.includes("wari")) return "Wari";
  if (lower.includes("khilgaon")) return "Khilgaon";
  return raw;
}

function PropertiesDiscoveryContent() {
  const searchParams = useSearchParams();
  const prefersReduced = useReducedMotion();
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
  const [suspendedIds, setSuspendedIds] = useState<string[]>([]);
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
      setSuspendedIds(getSuspendedListingIds());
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
    () =>
      [...customProperties, ...MOCK_PROPERTIES].filter(
        (item) => !suspendedIds.includes(item.id)
      ),
    [customProperties, suspendedIds]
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
      <PortalHeader
        currentPath="/properties"
        centerContent={
          <SegmentedControl
            options={modeOptions}
            value={activeMode}
            onChange={(newMode) => {
              setActiveMode(newMode);
              setSelectedMapProperty(null);
            }}
          />
        }
        mobileSubBar={
          <SegmentedControl
            options={modeOptions}
            value={activeMode}
            onChange={(newMode) => {
              setActiveMode(newMode);
              setSelectedMapProperty(null);
            }}
            size="sm"
          />
        }
        rightExtra={
          <div className="inline-flex p-1 rounded-full bg-muted-sand/70 border border-hairline shadow-subtle shrink-0">
            <button
              type="button"
              onClick={() => setViewLayout("grid")}
              aria-label="Grid layout view"
              aria-pressed={viewLayout === "grid"}
              className={`p-1.5 sm:px-3 sm:py-1.5 rounded-full transition-all cursor-pointer flex items-center gap-1.5 text-xs font-sans font-medium ${
                viewLayout === "grid"
                  ? "bg-surface text-ink-primary shadow-subtle border border-hairline font-semibold"
                  : "text-ink-secondary hover:text-ink-primary"
              }`}
            >
              <LayoutGrid className="w-4 h-4 shrink-0" />
              <span className="hidden md:inline">Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setViewLayout("split_map")}
              aria-label="Split map view"
              aria-pressed={viewLayout === "split_map"}
              className={`p-1.5 sm:px-3 sm:py-1.5 rounded-full transition-all cursor-pointer flex items-center gap-1.5 text-xs font-sans font-medium ${
                viewLayout === "split_map"
                  ? "bg-surface text-ink-primary shadow-subtle border border-hairline font-semibold"
                  : "text-ink-secondary hover:text-ink-primary"
              }`}
            >
              <MapIcon className="w-4 h-4 shrink-0" />
              <span className="hidden md:inline">Map</span>
            </button>
          </div>
        }
      />

      {/* Hero Sub-header */}
      <section className="bg-canvas border-b border-hairline/80 py-7 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-[11px] font-sans font-semibold uppercase tracking-wider text-forest bg-forest-light px-2.5 py-0.5 rounded-full whitespace-nowrap">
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

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href="/auth"
                aria-label={sessionUser ? `Signed in as ${sessionUser.fullName}` : "Register or Login"}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-hairline bg-surface hover:bg-muted-sand text-xs font-semibold text-ink-primary transition-colors"
              >
                <User className="w-3.5 h-3.5 text-forest shrink-0" />
                <span>{sessionUser ? sessionUser.fullName : "Register / Login"}</span>
              </Link>
              {sessionUser?.role === "landlord" ? (
                <Link
                  href="/list-property"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-forest hover:bg-forest-hover text-canvas text-xs font-semibold shadow-subtle transition-all whitespace-nowrap"
                >
                  <PlusCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>List Property</span>
                </Link>
              ) : sessionUser?.role === "admin" ? (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-forest hover:bg-forest-hover text-canvas text-xs font-semibold shadow-subtle transition-all whitespace-nowrap"
                >
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>Admin Panel</span>
                </Link>
              ) : (
                <Link
                  href="/roommates"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-forest hover:bg-forest-hover text-canvas text-xs font-semibold shadow-subtle transition-all whitespace-nowrap"
                >
                  <Users className="w-3.5 h-3.5 shrink-0" />
                  <span>Roommate Match</span>
                </Link>
              )}
            </div>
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
        <AnimatePresence mode="wait">
          {filteredProperties.length === 0 ? (
            /* Empty State */
            <motion.div
              key="empty-state"
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="bg-surface rounded-3xl p-12 text-center border border-hairline max-w-md mx-auto my-12 shadow-subtle"
            >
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
            </motion.div>
          ) : viewLayout === "grid" ? (
            /* 3-Column Responsive Grid View */
            <motion.div
              key="grid-view"
              layout={!prefersReduced}
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredProperties.map((prop, idx) => (
                  <motion.div
                    layout={!prefersReduced}
                    key={prop.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="rp-card-lift rounded-3xl"
                  >
                    <PropertyCard
                      listing={prop}
                      prioritizeImage={idx < 3}
                      onOpenCostBreakdown={(p) => setActiveBreakdownProperty(p)}
                      onSelectProperty={(p) => setActiveBreakdownProperty(p)}
                      onScheduleViewing={(p) => setActiveViewingProperty(p)}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            /* Split Map View */
            <motion.div
              key="split-map-view"
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left Column: Property List (5 cols) */}
              <div className="lg:col-span-5 min-w-0 space-y-6 lg:max-h-[820px] lg:overflow-y-auto lg:pr-2 no-scrollbar">
                {filteredProperties.map((prop) => (
                  <motion.div
                    layout={!prefersReduced}
                    key={prop.id}
                    className={`rounded-3xl transition-shadow ${
                      selectedMapProperty?.id === prop.id
                        ? "ring-2 ring-forest"
                        : ""
                    }`}
                  >
                    <PropertyCard
                      listing={prop}
                      onOpenCostBreakdown={(p) => setActiveBreakdownProperty(p)}
                      onSelectProperty={(p) => setSelectedMapProperty(p)}
                      onScheduleViewing={(p) => setActiveViewingProperty(p)}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Right Column: Sticky Dhaka Map Feed (7 cols) */}
              <div className="lg:col-span-7 min-w-0 lg:sticky lg:top-28 h-[480px] sm:h-[620px] lg:h-[750px]">
                <DhakaMapFeed
                  properties={filteredProperties}
                  selectedProperty={selectedMapProperty}
                  onSelectProperty={(p) => setSelectedMapProperty(p)}
                  onOpenCostBreakdown={(p) => setActiveBreakdownProperty(p)}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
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
