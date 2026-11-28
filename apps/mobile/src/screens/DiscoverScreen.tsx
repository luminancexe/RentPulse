import React, { useCallback, useMemo, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ScrollView,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from "react-native";
import { THEME } from "../constants/theme";
import { PropertyMode } from "@rentpulse/types";
import { WebPropertyListing } from "../data/ecosystemData";
import { PortalKey, useMobileApp } from "../context/MobileAppContext";
import { DualModeSwitcher } from "../components/DualModeSwitcher";
import { GlassBadge } from "../components/BadgePill";
import { ScreenHeader } from "../components/ScreenHeader";
import { EditorialCard } from "../components/TactileCard";
import { EditorialButton } from "../components/TactileButton";
import { DhakaMapMobile } from "../components/DhakaMapMobile";
import { PropertyCardMobile } from "../components/PropertyCardMobile";
import { CostBreakdownModalMobile } from "../components/CostBreakdownModalMobile";
import { ViewingBookingModalMobile } from "../components/ViewingBookingModalMobile";

interface DiscoverScreenProps {
  initialFilter?: string;
  onNavigatePortal?: (portal: PortalKey) => void;
}

const TRANSIT_HUBS = [
  { id: "all", label: "All Dhaka Hubs" },
  { id: "Dhanmondi", label: "🏛️ Dhanmondi / DU" },
  { id: "Bashundhara", label: "🎓 NSU / Bashundhara" },
  { id: "Gulshan", label: "🏙️ Gulshan 1 & 2" },
  { id: "Banani", label: "✨ Banani & DOHS" },
  { id: "Mirpur", label: "🛡️ Mirpur DOHS & 10" },
  { id: "Uttara", label: "🚆 Uttara MRT-6" },
  { id: "Baridhara", label: "🌿 Baridhara" },
  { id: "Lalmatia", label: "🧱 Lalmatia" },
  { id: "Niketan", label: "🌉 Niketan" },
  { id: "Mohakhali", label: "🌳 Mohakhali DOHS" },
  { id: "Aftabnagar", label: "📚 Aftabnagar" },
  { id: "Badda", label: "🚌 Badda / BRACU" },
  { id: "Green Road", label: "🏥 Green Rd / Farmgate" },
  { id: "Nikunja", label: "✈️ Nikunja-2" },
  { id: "Bailey Road", label: "🎭 Bailey Road" },
  { id: "Wari", label: "🏛️ Wari" },
  { id: "Khilgaon", label: "🏘️ Khilgaon" },
];

const BUDGET_CAPS = [
  { label: "Any Budget", val: 0 },
  { label: "≤ ৳15k", val: 15000 },
  { label: "≤ ৳30k", val: 30000 },
  { label: "≤ ৳55k", val: 55000 },
  { label: "≤ ৳90k", val: 90000 },
];

export const DiscoverScreen: React.FC<DiscoverScreenProps> = ({
  initialFilter,
}) => {
  const { allListings, shortlistedIds, toggleShortlist } = useMobileApp();

  const [mode, setMode] = useState<PropertyMode>("ENTIRE_APARTMENT");
  const [viewLayout, setViewLayout] = useState<"grid" | "map">("grid");
  const [hubFilter, setHubFilter] = useState<string>(initialFilter || "all");
  const [searchText, setSearchText] = useState<string>("");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [maxRent, setMaxRent] = useState(0);
  const [minBeds, setMinBeds] = useState(0);
  const [sortBy, setSortBy] = useState<"recommended" | "price_asc" | "price_desc" | "synergy">(
    "recommended"
  );
  const [selectedMapProp, setSelectedMapProp] = useState<WebPropertyListing | null>(null);
  const [breakdownProp, setBreakdownProp] = useState<WebPropertyListing | null>(null);
  const [bookingProp, setBookingProp] = useState<WebPropertyListing | null>(null);

  const webMode = mode === "ENTIRE_APARTMENT" ? "entire_apartment" : "shared_room";

  const filtered = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    const hub = hubFilter.toLowerCase();
    return allListings
      .filter((item) => {
        if (item.mode !== webMode) return false;
        if (verifiedOnly && !item.isVerifiedLessor) return false;
        if (savedOnly && !shortlistedIds.includes(item.id)) return false;
        if (maxRent > 0 && item.costBreakdown.baseRent > maxRent) return false;
        if (minBeds > 0 && item.bedRooms < minBeds) return false;
        if (hub !== "all" && hub !== "") {
          const matchesHub =
            item.thana.toLowerCase().includes(hub) ||
            item.blockSector.toLowerCase().includes(hub) ||
            item.title.toLowerCase().includes(hub) ||
            item.nearestLandmark.name.toLowerCase().includes(hub);
          if (!matchesHub) return false;
        }
        if (q) {
          const matchesQuery =
            item.title.toLowerCase().includes(q) ||
            item.blockSector.toLowerCase().includes(q) ||
            item.thana.toLowerCase().includes(q) ||
            item.nearestLandmark.name.toLowerCase().includes(q);
          if (!matchesQuery) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price_asc") return a.costBreakdown.baseRent - b.costBreakdown.baseRent;
        if (sortBy === "price_desc") return b.costBreakdown.baseRent - a.costBreakdown.baseRent;
        if (sortBy === "synergy") {
          return (
            (b.roommateSynergy?.compatibilityScore || 0) -
            (a.roommateSynergy?.compatibilityScore || 0)
          );
        }
        return 0;
      });
  }, [
    allListings,
    webMode,
    verifiedOnly,
    savedOnly,
    shortlistedIds,
    maxRent,
    minBeds,
    hubFilter,
    searchText,
    sortBy,
  ]);

  const handleModeChange = (next: PropertyMode) => {
    setMode(next);
    setSelectedMapProp(null);
  };

  const renderItem = useCallback(
    ({ item }: { item: WebPropertyListing }) => (
      <PropertyCardMobile
        listing={item}
        isShortlisted={shortlistedIds.includes(item.id)}
        onToggleShortlist={toggleShortlist}
        onOpenBreakdown={setBreakdownProp}
        onBookVisit={setBookingProp}
      />
    ),
    [shortlistedIds, toggleShortlist]
  );

  const listHeader = useMemo(
    () => (
      <View>
        <ScreenHeader
          eyebrow={
            mode === "ENTIRE_APARTMENT"
              ? "EXCLUSIVE FLAT LEASES • ZERO HIDDEN SURCHARGES"
              : "COHABITATION & SEATS • TRANSIT MATCHED"
          }
          title={
            mode === "ENTIRE_APARTMENT" ? "Curated Dhaka Residences" : "Shared Flats & Seats"
          }
          subtitle={
            mode === "ENTIRE_APARTMENT"
              ? "Verified family apartments across Dhanmondi, Gulshan, and Mirpur DOHS with unbundled utility disclosure."
              : "Student & young professional cohabitation seats near NSU, IUB, Banani & MRT-6."
          }
          badgeLabel="Verified Deeds"
        />

        <DualModeSwitcher currentMode={mode} onModeChange={handleModeChange} />

        {/* Live Search Input */}
        <TextInput
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Search area, road, campus, or residence name..."
          placeholderTextColor={THEME.colors.inkTertiary}
          style={styles.searchBar}
        />

        {/* View Toggle & Sort */}
        <View style={styles.toolbarRow}>
          <View style={styles.viewToggle}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setViewLayout("grid")}
              style={[styles.toggleBtn, viewLayout === "grid" && styles.toggleBtnActive]}
            >
              <Text style={[styles.toggleText, viewLayout === "grid" && styles.toggleTextActive]}>
                ☷ List
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setViewLayout("map")}
              style={[styles.toggleBtn, viewLayout === "map" && styles.toggleBtnActive]}
            >
              <Text style={[styles.toggleText, viewLayout === "map" && styles.toggleTextActive]}>
                🗺️ Dhaka Map
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() =>
              setSortBy((prev) =>
                prev === "recommended"
                  ? "price_asc"
                  : prev === "price_asc"
                  ? "price_desc"
                  : prev === "price_desc" && mode === "SHARED_ROOM"
                  ? "synergy"
                  : "recommended"
              )
            }
            style={styles.sortPill}
          >
            <Text style={styles.sortText}>
              ⇅{" "}
              {sortBy === "recommended"
                ? "Recommended"
                : sortBy === "price_asc"
                ? "Rent ↑"
                : sortBy === "price_desc"
                ? "Rent ↓"
                : "Top Synergy"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Quick Parity Filters (Saved, Verified, Budget, Beds) */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterPillsRow}
        >
          <TouchableOpacity
            onPress={() => setSavedOnly((v) => !v)}
            style={[styles.filterPill, savedOnly && styles.filterPillActive]}
          >
            <Text style={[styles.filterPillText, savedOnly && styles.filterPillTextActive]}>
              ♥ Saved ({shortlistedIds.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setVerifiedOnly((v) => !v)}
            style={[styles.filterPill, verifiedOnly && styles.filterPillActive]}
          >
            <Text style={[styles.filterPillText, verifiedOnly && styles.filterPillTextActive]}>
              ✓ Verified Only
            </Text>
          </TouchableOpacity>

          {BUDGET_CAPS.map((b) => (
            <TouchableOpacity
              key={b.label}
              onPress={() => setMaxRent(b.val)}
              style={[styles.filterPill, maxRent === b.val && styles.filterPillActive]}
            >
              <Text
                style={[styles.filterPillText, maxRent === b.val && styles.filterPillTextActive]}
              >
                {b.label}
              </Text>
            </TouchableOpacity>
          ))}

          {[0, 1, 2, 3].map((beds) => (
            <TouchableOpacity
              key={`beds-${beds}`}
              onPress={() => setMinBeds(beds)}
              style={[styles.filterPill, minBeds === beds && styles.filterPillActive]}
            >
              <Text
                style={[styles.filterPillText, minBeds === beds && styles.filterPillTextActive]}
              >
                {beds === 0 ? "Any Beds" : `${beds}+ Beds`}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Transit & Neighborhood Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.transitRow}
          contentContainerStyle={styles.transitChips}
        >
          {TRANSIT_HUBS.map((hub) => {
            const active = hubFilter.toLowerCase() === hub.id.toLowerCase();
            return (
              <TouchableOpacity
                key={hub.id}
                activeOpacity={0.82}
                onPress={() => setHubFilter(hub.id)}
              >
                <GlassBadge label={hub.label} variant={active ? "forest" : "neutral"} />
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <Text style={styles.feedCount}>
          Showing {filtered.length} verified residence{filtered.length === 1 ? "" : "s"} in Dhaka
        </Text>

        {viewLayout === "map" && (
          <View style={{ marginBottom: 14 }}>
            <DhakaMapMobile
              properties={filtered}
              selectedProperty={selectedMapProp}
              onSelectProperty={setSelectedMapProp}
              onOpenBreakdown={setBreakdownProp}
              onScheduleVisit={setBookingProp}
            />
          </View>
        )}
      </View>
    ),
    [
      mode,
      searchText,
      viewLayout,
      sortBy,
      savedOnly,
      shortlistedIds.length,
      verifiedOnly,
      maxRent,
      minBeds,
      hubFilter,
      filtered,
      selectedMapProp,
    ]
  );

  const emptyState = (
    <EditorialCard style={styles.emptyCard}>
      <Text style={styles.emptyTitle}>No matching properties found</Text>
      <Text style={styles.emptySub}>
        Clear active filters to browse all verified Dhaka residences in this mode.
      </Text>
      <EditorialButton
        label="Reset All Filters"
        variant="outline"
        size="sm"
        onPress={() => {
          setHubFilter("all");
          setSearchText("");
          setMaxRent(0);
          setMinBeds(0);
          setVerifiedOnly(false);
          setSavedOnly(false);
        }}
      />
    </EditorialCard>
  );

  return (
    <View style={styles.screen}>
      <FlatList
        data={viewLayout === "grid" ? filtered : []}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListHeaderComponent={listHeader}
        ListEmptyComponent={viewLayout === "grid" ? emptyState : null}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        initialNumToRender={4}
        maxToRenderPerBatch={3}
        windowSize={5}
        updateCellsBatchingPeriod={40}
        removeClippedSubviews={Platform.OS === "android"}
        keyboardShouldPersistTaps="handled"
      />

      <CostBreakdownModalMobile
        listing={breakdownProp}
        onClose={() => setBreakdownProp(null)}
        onBookVisit={setBookingProp}
      />

      <ViewingBookingModalMobile
        listing={bookingProp}
        onClose={() => setBookingProp(null)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: THEME.colors.canvas,
  },
  content: {
    paddingHorizontal: THEME.spacing.lg,
    paddingTop: THEME.spacing.md,
    paddingBottom: 36,
  },
  searchBar: {
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    borderRadius: THEME.radii.pill,
    backgroundColor: THEME.colors.surface,
    paddingHorizontal: 14,
    paddingVertical: 9,
    fontSize: 13,
    color: THEME.colors.inkPrimary,
    marginBottom: 10,
  },
  toolbarRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
    gap: 8,
  },
  viewToggle: {
    flexDirection: "row",
    backgroundColor: THEME.colors.mutedSand,
    borderRadius: THEME.radii.pill,
    padding: 3,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
  },
  toggleBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: THEME.radii.pill,
  },
  toggleBtnActive: {
    backgroundColor: THEME.colors.surface,
  },
  toggleText: {
    fontSize: 11.5,
    fontWeight: "600",
    color: THEME.colors.inkSecondary,
  },
  toggleTextActive: {
    color: THEME.colors.forest,
    fontWeight: "700",
  },
  sortPill: {
    backgroundColor: THEME.colors.surface,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: THEME.radii.pill,
  },
  sortText: {
    fontSize: 11.5,
    fontWeight: "600",
    color: THEME.colors.inkPrimary,
  },
  filterPillsRow: {
    gap: 6,
    paddingVertical: 4,
    marginBottom: 6,
  },
  filterPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: THEME.radii.pill,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    backgroundColor: THEME.colors.surface,
  },
  filterPillActive: {
    backgroundColor: THEME.colors.forest,
    borderColor: THEME.colors.forest,
  },
  filterPillText: {
    fontSize: 11,
    fontWeight: "600",
    color: THEME.colors.inkSecondary,
  },
  filterPillTextActive: {
    color: THEME.colors.canvas,
  },
  transitRow: {
    marginBottom: 10,
  },
  transitChips: {
    gap: 8,
    paddingVertical: 2,
  },
  feedCount: {
    fontSize: 12,
    fontWeight: "600",
    color: THEME.colors.inkSecondary,
    marginBottom: 10,
  },
  emptyCard: {
    alignItems: "center",
    paddingVertical: 28,
  },
  emptyTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 18,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginBottom: 6,
  },
  emptySub: {
    fontSize: 12.5,
    color: THEME.colors.inkSecondary,
    textAlign: "center",
    marginBottom: 14,
  },
});
