import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";
import { THEME } from "../constants/theme";
import { PropertyMode } from "@rentpulse/types";
import {
  WEB_LISTINGS,
  WebPropertyListing,
} from "../data/ecosystemData";
import { DualModeSwitcher } from "../components/DualModeSwitcher";
import { GlassBadge } from "../components/BadgePill";
import { ScreenHeader } from "../components/ScreenHeader";
import { EditorialCard } from "../components/TactileCard";
import { EditorialButton } from "../components/TactileButton";
import { ImagePeekCarouselMobile } from "../components/ImagePeekCarouselMobile";
import { DhakaMapMobile } from "../components/DhakaMapMobile";
import { AnimatedModalSheet } from "../components/AnimatedModalSheet";
import { PortalKey } from "../components/EcosystemHeaderBar";

if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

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

export const DiscoverScreen: React.FC<DiscoverScreenProps> = ({
  initialFilter,
  onNavigatePortal,
}) => {
  const [mode, setMode] = useState<PropertyMode>("ENTIRE_APARTMENT");
  const [viewLayout, setViewLayout] = useState<"grid" | "map">("grid");
  const [hubFilter, setHubFilter] = useState<string>(initialFilter || "all");
  const [sortBy, setSortBy] = useState<"recommended" | "price_asc" | "price_desc">("recommended");
  const [shortlistedIds, setShortlistedIds] = useState<string[]>([]);
  const [selectedMapProp, setSelectedMapProp] = useState<WebPropertyListing | null>(null);
  const [selectedUtilityProp, setSelectedUtilityProp] = useState<WebPropertyListing | null>(null);

  const webMode = mode === "ENTIRE_APARTMENT" ? "entire_apartment" : "shared_room";

  const filtered = useMemo(() => {
    return WEB_LISTINGS.filter((item) => {
      if (item.mode !== webMode) return false;
      if (hubFilter !== "all" && hubFilter.trim() !== "") {
        const q = hubFilter.toLowerCase();
        const matches =
          item.thana.toLowerCase().includes(q) ||
          item.blockSector.toLowerCase().includes(q) ||
          item.title.toLowerCase().includes(q) ||
          item.nearestLandmark.name.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === "price_asc") return a.costBreakdown.baseRent - b.costBreakdown.baseRent;
      if (sortBy === "price_desc") return b.costBreakdown.baseRent - a.costBreakdown.baseRent;
      return 0;
    });
  }, [webMode, hubFilter, sortBy]);

  const toggleShortlist = (id: string) => {
    setShortlistedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleModeChange = (next: PropertyMode) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setMode(next);
    setSelectedMapProp(null);
  };

  const handleLayoutToggle = (next: "grid" | "map") => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setViewLayout(next);
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          eyebrow={
            mode === "ENTIRE_APARTMENT"
              ? "EXCLUSIVE FLAT LEASES • ZERO HIDDEN SURCHARGES"
              : "COHABITATION & SEATS • TRANSIT MATCHED"
          }
          title={
            mode === "ENTIRE_APARTMENT"
              ? "Curated Dhaka Residences"
              : "Shared Flats & Seats"
          }
          subtitle={
            mode === "ENTIRE_APARTMENT"
              ? "Verified family apartments across Dhanmondi, Gulshan, and Mirpur DOHS with unbundled utility disclosure."
              : "Student & young professional cohabitation seats near NSU, IUB, Banani & MRT-6."
          }
          badgeLabel="Verified Deeds"
        />

        {/* Dual Mode Switcher */}
        <DualModeSwitcher currentMode={mode} onModeChange={handleModeChange} />

        {/* View Toggle (List vs Spatial Map) & Sort Selector */}
        <View style={styles.toolbarRow}>
          <View style={styles.viewToggle}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => handleLayoutToggle("grid")}
              style={[styles.toggleBtn, viewLayout === "grid" && styles.toggleBtnActive]}
            >
              <Text style={[styles.toggleText, viewLayout === "grid" && styles.toggleTextActive]}>
                ☷ List
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => handleLayoutToggle("map")}
              style={[styles.toggleBtn, viewLayout === "map" && styles.toggleBtnActive]}
            >
              <Text style={[styles.toggleText, viewLayout === "map" && styles.toggleTextActive]}>
                🗺️ Dhaka Map
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => {
              LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
              setSortBy((prev) =>
                prev === "recommended"
                  ? "price_asc"
                  : prev === "price_asc"
                  ? "price_desc"
                  : "recommended"
              );
            }}
            style={styles.sortPill}
          >
            <Text style={styles.sortText}>
              ⇅{" "}
              {sortBy === "recommended"
                ? "Recommended"
                : sortBy === "price_asc"
                ? "Rent: Low → High"
                : "Rent: High → Low"}
            </Text>
          </TouchableOpacity>
        </View>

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
                onPress={() => {
                  LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
                  setHubFilter(hub.id);
                }}
              >
                <GlassBadge
                  label={hub.label}
                  variant={active ? "forest" : "neutral"}
                />
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <Text style={styles.feedCount}>
          Showing {filtered.length} verified residence{filtered.length === 1 ? "" : "s"} in Dhaka
        </Text>

        {/* Map View */}
        {viewLayout === "map" && (
          <DhakaMapMobile
            properties={filtered}
            selectedProperty={selectedMapProp}
            onSelectProperty={setSelectedMapProp}
            onOpenBreakdown={setSelectedUtilityProp}
            onScheduleVisit={(p) =>
              Alert.alert(
                "Inspection Request Sent",
                `Your interest in ${p.title} (${p.blockSector}) has been sent to the property owner for confirmation.`
              )
            }
          />
        )}

        {/* Empty State */}
        {filtered.length === 0 ? (
          <EditorialCard style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No matching properties found</Text>
            <Text style={styles.emptySub}>
              Try clearing your neighborhood filter to browse all verified Dhaka listings in this mode.
            </Text>
            <EditorialButton
              label="Reset All Filters"
              variant="outline"
              size="sm"
              onPress={() => {
                LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
                setHubFilter("all");
              }}
            />
          </EditorialCard>
        ) : (
          filtered.map((prop) => {
            const isShared = prop.mode === "shared_room";
            return (
              <EditorialCard key={prop.id} style={styles.card}>
                <ImagePeekCarouselMobile
                  images={prop.images}
                  title={prop.title}
                  isVerifiedLessor={prop.isVerifiedLessor}
                  isShared={isShared}
                  synergyScore={prop.roommateSynergy?.compatibilityScore}
                  seatOccupancy={
                    prop.roommateSynergy
                      ? `${prop.roommateSynergy.currentOccupantsCount} of ${prop.roommateSynergy.totalSeatsCount} Seats Taken`
                      : undefined
                  }
                  isShortlisted={shortlistedIds.includes(prop.id)}
                  onToggleShortlist={() => toggleShortlist(prop.id)}
                />

                <View style={styles.locRow}>
                  <Text style={styles.cardLocation} numberOfLines={1}>
                    📍 {prop.blockSector}, {prop.thana}
                  </Text>
                  <View style={styles.commuteBadge}>
                    <Text style={styles.commuteText}>
                      {prop.nearestLandmark.commuteMinutes}m to {prop.nearestLandmark.name}
                    </Text>
                  </View>
                </View>

                <Text style={styles.cardTitle}>{prop.title}</Text>
                <Text style={styles.cardConfig}>
                  🛏️ {prop.bedRooms} {isShared ? "Seat" : "Beds"} • 🛁 {prop.bathRooms} Baths • 📐 {prop.carpetAreaSqft} sqft • Fl. {prop.floorLevel}
                </Text>

                {/* Pricing & Actions matching PropertyCard.tsx */}
                <View style={styles.priceRow}>
                  <View>
                    <Text style={styles.priceNumber}>
                      ৳{prop.costBreakdown.baseRent.toLocaleString()}
                      <Text style={styles.priceSuffix}> / mo</Text>
                    </Text>
                    <Text style={styles.priceMuted}>
                      ~৳{prop.costBreakdown.estimatedGrossMonthlyCost.toLocaleString()} est. all-in outlay
                    </Text>
                  </View>

                  <View style={styles.btnPair}>
                    <EditorialButton
                      label="Breakdown"
                      size="sm"
                      variant="outline"
                      onPress={() => setSelectedUtilityProp(prop)}
                    />
                    <EditorialButton
                      label="Visit"
                      size="sm"
                      variant="primary"
                      onPress={() =>
                        Alert.alert(
                          "Inspection Request Sent",
                          `Your viewing request for ${prop.title} has been forwarded to the landlord.`
                        )
                      }
                    />
                  </View>
                </View>

                <View style={styles.amenitiesRow}>
                  {prop.amenities.map((amenity, idx) => (
                    <View key={idx} style={styles.amenityTag}>
                      <Text style={styles.amenityText}>• {amenity}</Text>
                    </View>
                  ))}
                </View>
              </EditorialCard>
            );
          })
        )}
      </ScrollView>

      {/* Animated Cost Breakdown Drawer (mirrors CostBreakdownDrawer.tsx) */}
      <AnimatedModalSheet
        visible={Boolean(selectedUtilityProp)}
        onClose={() => setSelectedUtilityProp(null)}
      >
        {selectedUtilityProp && (
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.modalHeader}>
              <View style={{ flex: 1, paddingRight: 10 }}>
                <GlassBadge label="Transparent Itemized Breakdown" variant="forest" size="sm" />
                <Text style={styles.modalTitle}>{selectedUtilityProp.title}</Text>
                <Text style={styles.modalSubtitle}>
                  {selectedUtilityProp.unitNumber} • {selectedUtilityProp.roadNumber}, {selectedUtilityProp.blockSector}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => setSelectedUtilityProp(null)}
                style={styles.closeBtn}
              >
                <Text style={styles.closeBtnText}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.costTable}>
              <View style={styles.costRow}>
                <Text style={styles.costLabel}>Base Rental (Exclusive)</Text>
                <Text style={styles.costValue}>৳{selectedUtilityProp.costBreakdown.baseRent.toLocaleString()}</Text>
              </View>
              <View style={styles.costRow}>
                <Text style={styles.costLabel}>Building Service Charge</Text>
                <Text style={styles.costValue}>৳{selectedUtilityProp.costBreakdown.serviceCharge.toLocaleString()}</Text>
              </View>
              <View style={styles.costRow}>
                <Text style={styles.costLabel}>Electricity Billing</Text>
                <Text style={styles.costValue}>{selectedUtilityProp.costBreakdown.electricityBilling}</Text>
              </View>
              <View style={styles.costRow}>
                <Text style={styles.costLabel}>Titas Pipeline Gas</Text>
                <Text style={styles.costValue}>৳{selectedUtilityProp.costBreakdown.gasFee.toLocaleString()}</Text>
              </View>
              <View style={styles.costRow}>
                <Text style={styles.costLabel}>Dhaka WASA Water & Waste</Text>
                <Text style={styles.costValue}>
                  ৳{(selectedUtilityProp.costBreakdown.wasaWaterFee + selectedUtilityProp.costBreakdown.wasteCollectionFee).toLocaleString()}
                </Text>
              </View>
              <View style={styles.costRow}>
                <Text style={styles.costLabel}>Optical Fiber Broadband</Text>
                <Text style={styles.costValue}>৳{selectedUtilityProp.costBreakdown.broadbandInternetFee.toLocaleString()}</Text>
              </View>

              <View style={[styles.costRow, styles.costTotalRow]}>
                <Text style={styles.costTotalLabel}>Estimated Gross Monthly Outlay</Text>
                <Text style={styles.costTotalValue}>
                  ৳{selectedUtilityProp.costBreakdown.estimatedGrossMonthlyCost.toLocaleString()}
                </Text>
              </View>
            </View>

            <View style={styles.capitalBox}>
              <Text style={styles.capitalLabel}>REQUIRED MOVE-IN CAPITAL (DEPOSIT + ADVANCE)</Text>
              <Text style={styles.capitalValue}>
                ৳
                {(
                  selectedUtilityProp.costBreakdown.baseRent *
                  (selectedUtilityProp.costBreakdown.securityDepositMonths +
                    selectedUtilityProp.costBreakdown.advanceRentMonths)
                ).toLocaleString()}
              </Text>
              <Text style={styles.capitalMuted}>
                Includes {selectedUtilityProp.costBreakdown.securityDepositMonths} mo refundable security deposit +{" "}
                {selectedUtilityProp.costBreakdown.advanceRentMonths} mo initial rent.
              </Text>
            </View>

            <View style={styles.modalActions}>
              <EditorialButton
                label="Request Property Visit"
                size="md"
                variant="primary"
                onPress={() => {
                  const chosenTitle = selectedUtilityProp.title;
                  setSelectedUtilityProp(null);
                  Alert.alert(
                    "Inspection Request Sent",
                    `Your viewing inquiry for ${chosenTitle} has been sent to the Property Owner.`
                  );
                }}
                style={{ flex: 1 }}
              />
              <EditorialButton
                label="Close"
                size="md"
                variant="outline"
                onPress={() => setSelectedUtilityProp(null)}
              />
            </View>
          </ScrollView>
        )}
      </AnimatedModalSheet>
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
    paddingBottom: 42,
  },
  toolbarRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    gap: 8,
  },
  viewToggle: {
    flexDirection: "row",
    backgroundColor: THEME.colors.mutedSand,
    padding: 3,
    borderRadius: THEME.radii.pill,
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
    ...THEME.shadows.subtle,
  },
  toggleText: {
    fontSize: 11.5,
    fontWeight: "600",
    color: THEME.colors.inkSecondary,
  },
  toggleTextActive: {
    color: THEME.colors.inkPrimary,
    fontWeight: "700",
  },
  sortPill: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: THEME.radii.pill,
    backgroundColor: THEME.colors.surface,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
  },
  sortText: {
    fontSize: 11.5,
    fontWeight: "600",
    color: THEME.colors.inkPrimary,
  },
  transitRow: {
    marginBottom: THEME.spacing.md,
  },
  transitChips: {
    gap: 8,
    paddingVertical: 2,
  },
  feedCount: {
    fontSize: 12,
    color: THEME.colors.inkSecondary,
    fontWeight: "600",
    marginBottom: THEME.spacing.md,
  },
  emptyCard: {
    alignItems: "center",
    paddingVertical: 28,
    gap: 8,
  },
  emptyTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 17,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
  },
  emptySub: {
    fontSize: 12,
    color: THEME.colors.inkSecondary,
    textAlign: "center",
    marginBottom: 6,
  },
  card: {
    marginBottom: 16,
  },
  locRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  cardLocation: {
    fontSize: 11.5,
    color: THEME.colors.inkSecondary,
    fontWeight: "500",
    flex: 1,
  },
  commuteBadge: {
    backgroundColor: THEME.colors.forestLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: THEME.radii.pill,
  },
  commuteText: {
    fontSize: 10,
    fontWeight: "700",
    color: THEME.colors.forest,
  },
  cardTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 17.5,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    letterSpacing: -0.2,
    marginBottom: 4,
  },
  cardConfig: {
    fontSize: 12,
    color: THEME.colors.inkSecondary,
    marginBottom: 12,
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    borderTopWidth: 1,
    borderTopColor: THEME.colors.hairline,
    paddingTop: 12,
    marginBottom: 12,
    gap: 8,
  },
  priceNumber: {
    fontSize: 18.5,
    fontWeight: "800",
    color: THEME.colors.inkPrimary,
    fontVariant: ["tabular-nums"],
  },
  priceSuffix: {
    fontSize: 12,
    fontWeight: "500",
    color: THEME.colors.inkTertiary,
  },
  priceMuted: {
    fontSize: 11,
    color: THEME.colors.forest,
    fontWeight: "600",
    marginTop: 2,
    fontVariant: ["tabular-nums"],
  },
  btnPair: {
    flexDirection: "row",
    gap: 6,
  },
  amenitiesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  amenityTag: {
    backgroundColor: THEME.colors.mutedSand,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: THEME.radii.pill,
  },
  amenityText: {
    fontSize: 11,
    color: THEME.colors.inkPrimary,
    fontWeight: "500",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 14,
  },
  modalTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 18,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginTop: 6,
  },
  modalSubtitle: {
    fontSize: 12,
    color: THEME.colors.inkSecondary,
    marginTop: 2,
  },
  closeBtn: {
    padding: 6,
  },
  closeBtnText: {
    fontSize: 16,
    fontWeight: "600",
    color: THEME.colors.inkSecondary,
  },
  costTable: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderRadius: THEME.radii.lg,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    padding: THEME.spacing.md,
  },
  costRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  costLabel: {
    fontSize: 12.5,
    color: THEME.colors.inkSecondary,
    fontWeight: "500",
  },
  costValue: {
    fontSize: 12.5,
    fontWeight: "600",
    color: THEME.colors.inkPrimary,
    fontVariant: ["tabular-nums"],
  },
  costTotalRow: {
    borderTopWidth: 1,
    borderTopColor: THEME.colors.hairline,
    marginTop: 8,
    paddingTop: 10,
  },
  costTotalLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
  },
  costTotalValue: {
    fontSize: 15,
    fontWeight: "800",
    color: THEME.colors.forest,
    fontVariant: ["tabular-nums"],
  },
  capitalBox: {
    backgroundColor: THEME.colors.forestLight,
    borderWidth: 1,
    borderColor: "rgba(44, 74, 62, 0.16)",
    borderRadius: THEME.radii.lg,
    padding: THEME.spacing.md,
    marginTop: 14,
  },
  capitalLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: THEME.colors.forest,
    letterSpacing: 0.6,
  },
  capitalValue: {
    fontSize: 19,
    fontWeight: "800",
    color: THEME.colors.forest,
    marginVertical: 3,
    fontVariant: ["tabular-nums"],
  },
  capitalMuted: {
    fontSize: 11,
    color: THEME.colors.inkSecondary,
    lineHeight: 16,
  },
  modalActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 16,
  },
});
