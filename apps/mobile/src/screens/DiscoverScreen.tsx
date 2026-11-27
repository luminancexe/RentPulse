import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from "react-native";
import { THEME } from "../constants/theme";
import { DualModeSwitcher } from "../components/DualModeSwitcher";
import { BadgePill, GlassBadge } from "../components/BadgePill";
import { TactileCard, EditorialCard } from "../components/TactileCard";
import { TactileButton, EditorialButton } from "../components/TactileButton";
import { PropertyListing, PropertyMode } from "@rentpulse/types";

// Mock curated Dhaka listings matching web dataset
const MOCK_LISTINGS: PropertyListing[] = [
  {
    id: "prop-1",
    title: "Bashundhara R/A Block C — Sunlit 3BHK",
    slug: "bashundhara-block-c-3bhk",
    mode: "ENTIRE_APARTMENT",
    locationName: "Bashundhara R/A (Road 4)",
    neighborhood: "Bashundhara R/A",
    coordinates: { latitude: 23.8165, longitude: 90.4285 },
    bhkConfig: "3 BHK • 3 Bath • 2 Balconies",
    monthlyRentBdt: 48000,
    isVerifiedLessor: true,
    transitSummary: "450m from NSU / IUB Campus",
    nearestTransit: {
      hubId: "hub-nsu",
      hubName: "NSU Campus",
      distanceKm: 0.45,
      walkingMinutes: 6,
      bufferCategory: "500m",
    },
    coverImage: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00",
    galleryImages: [],
    amenities: ["Generator Backup", "Lift", "Parking", "CCTV 24/7"],
    utilities: {
      baseRentBdt: 48000,
      serviceChargeBdt: 6500,
      electricityEstimateBdt: 3500,
      gasEstimateBdt: 1080,
      waterEstimateBdt: 1200,
      internetBdt: 1500,
      totalMonthlyEstimatedBdt: 61780,
      securityDepositMonths: 2,
      securityDepositTotalBdt: 96000,
      moveInCapitalRequiredBdt: 150500,
    },
    availableFrom: "Immediate",
    roommateSynergyTags: ["Family Ready", "Strict Security", "Fiber Internet"],
  },
  {
    id: "prop-2",
    title: "Dhanmondi 9/A — Shared Master Bedroom Seat",
    slug: "dhanmondi-9a-shared-seat",
    mode: "SHARED_ROOM",
    locationName: "Dhanmondi R/A (Road 9/A)",
    neighborhood: "Dhanmondi",
    coordinates: { latitude: 23.7512, longitude: 90.3752 },
    seatType: "Attached Bath • Balcony Seat (Male)",
    monthlyRentBdt: 12500,
    isVerifiedLessor: true,
    transitSummary: "8 mins walk to City College / Satmasjid Rd",
    nearestTransit: {
      hubId: "hub-du",
      hubName: "Dhaka University Campus",
      distanceKm: 2.1,
      walkingMinutes: 18,
      bufferCategory: "2km",
    },
    coverImage: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    galleryImages: [],
    amenities: ["Cook Facility", "WIFI 100Mbps", "RO Water Filter", "Daily Maid"],
    utilities: {
      baseRentBdt: 12500,
      serviceChargeBdt: 1800,
      electricityEstimateBdt: 800,
      gasEstimateBdt: 350,
      waterEstimateBdt: 300,
      internetBdt: 400,
      totalMonthlyEstimatedBdt: 16150,
      securityDepositMonths: 1,
      securityDepositTotalBdt: 12500,
      moveInCapitalRequiredBdt: 26800,
    },
    availableFrom: "Dec 1st",
    roommateSynergyTags: ["Non-Smoker", "Night Owl Tech", "Silent Study"],
  },
  {
    id: "prop-3",
    title: "Uttara Sector 4 — Modern Metro-Adjacent 2BHK",
    slug: "uttara-sector-4-2bhk",
    mode: "ENTIRE_APARTMENT",
    locationName: "Uttara Sector 4 (Road 11)",
    neighborhood: "Uttara",
    coordinates: { latitude: 23.8688, longitude: 90.3982 },
    bhkConfig: "2 BHK • 2 Bath • Elevator",
    monthlyRentBdt: 34000,
    isVerifiedLessor: true,
    transitSummary: "320m from Uttara North MRT-6 Metro",
    nearestTransit: {
      hubId: "hub-mrt6-uttara",
      hubName: "Uttara North Metro Station",
      distanceKm: 0.32,
      walkingMinutes: 4,
      bufferCategory: "500m",
    },
    coverImage: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
    galleryImages: [],
    amenities: ["MRT-6 Metro Walk", "DESCO Prepaid", "Titas Gas Line", "Lift"],
    utilities: {
      baseRentBdt: 34000,
      serviceChargeBdt: 4500,
      electricityEstimateBdt: 2500,
      gasEstimateBdt: 1080,
      waterEstimateBdt: 950,
      internetBdt: 1200,
      totalMonthlyEstimatedBdt: 44230,
      securityDepositMonths: 2,
      securityDepositTotalBdt: 68000,
      moveInCapitalRequiredBdt: 106500,
    },
    availableFrom: "Immediate",
    roommateSynergyTags: ["Metro Commute", "DESCO Smart Meter"],
  },
];

export const DiscoverScreen: React.FC = () => {
  const [mode, setMode] = useState<PropertyMode>("ENTIRE_APARTMENT");
  const [selectedUtilityProp, setSelectedUtilityProp] = useState<PropertyListing | null>(null);

  const filtered = MOCK_LISTINGS.filter((item) => item.mode === mode);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {/* Header Bar matching Web Editorial styling */}
      <View style={styles.header}>
        <View>
          <Text style={styles.brandTitle}>RentPulse</Text>
          <Text style={styles.brandSubtitle}>Dhaka Spatial Rental Discovery</Text>
        </View>
        <GlassBadge label="Verified Portfolios" variant="forest" size="sm" />
      </View>

      {/* Dual Mode Switcher */}
      <DualModeSwitcher currentMode={mode} onModeChange={setMode} />

      {/* Transit Centroid Quick Filter */}
      <View style={styles.transitRow}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.transitChips}>
            <GlassBadge label="🚆 MRT-6 Metro (500m)" variant="forest" style={styles.chip} />
            <GlassBadge label="🎓 NSU / IUB Hub" variant="neutral" style={styles.chip} />
            <GlassBadge label="🏛️ DU / Dhanmondi" variant="neutral" style={styles.chip} />
            <GlassBadge label="📍 Mirpur-10 Hub" variant="neutral" style={styles.chip} />
          </View>
        </ScrollView>
      </View>

      {/* Listing Feed */}
      <View style={styles.feed}>
        <Text style={styles.feedCount}>
          Showing {filtered.length} verified listings in Dhaka
        </Text>

        {filtered.map((prop) => (
          <EditorialCard key={prop.id} style={styles.card}>
            {/* Top Badges */}
            <View style={styles.cardBadges}>
              {prop.isVerifiedLessor && (
                <GlassBadge label="✓ VERIFIED LESSOR" variant="forest" size="sm" />
              )}
              <GlassBadge
                label={`📍 ${prop.nearestTransit.walkingMinutes}m walk (${prop.nearestTransit.bufferCategory})`}
                variant="neutral"
                size="sm"
              />
            </View>

            {/* 16:10 Aspect Ratio Image Container */}
            <View style={styles.imageBox}>
              <Text style={styles.imageOverlayTag}>16:10 EDITORIAL</Text>
              <Text style={styles.imageMockText}>📷 {prop.neighborhood}</Text>
            </View>

            {/* Listing Title & Location */}
            <Text style={styles.cardTitle}>{prop.title}</Text>
            <Text style={styles.cardLocation}>📍 {prop.locationName}</Text>
            <Text style={styles.cardConfig}>
              {prop.bhkConfig || prop.seatType}
            </Text>

            {/* Price Row */}
            <View style={styles.priceRow}>
              <View>
                <Text style={styles.priceNumber}>
                  ৳ {prop.monthlyRentBdt.toLocaleString()}
                  <Text style={styles.priceSuffix}> / month</Text>
                </Text>
                <Text style={styles.priceMuted}>
                  Est. All-In: ৳{prop.utilities.totalMonthlyEstimatedBdt.toLocaleString()}
                </Text>
              </View>

              <EditorialButton
                label="View Utilities"
                size="sm"
                variant="outline"
                onPress={() => setSelectedUtilityProp(prop)}
              />
            </View>

            {/* Amenities Pills */}
            <View style={styles.amenitiesRow}>
              {prop.amenities.map((amenity, idx) => (
                <View key={idx} style={styles.amenityTag}>
                  <Text style={styles.amenityText}>• {amenity}</Text>
                </View>
              ))}
            </View>
          </EditorialCard>
        ))}
      </View>

      {/* Unbundled Utility Transparency Modal Drawer */}
      <Modal
        visible={!!selectedUtilityProp}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSelectedUtilityProp(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedUtilityProp && (
              <>
                <View style={styles.modalHeader}>
                  <View>
                    <Text style={styles.modalTitle}>
                      Unbundled Utility Breakdown
                    </Text>
                    <Text style={styles.modalSubtitle}>
                      {selectedUtilityProp.title}
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => setSelectedUtilityProp(null)}
                    style={styles.closeBtn}
                  >
                    <Text style={styles.closeBtnText}>✕</Text>
                  </TouchableOpacity>
                </View>

                {/* Line Item Breakdown Table */}
                <View style={styles.costTable}>
                  <View style={styles.costRow}>
                    <Text style={styles.costLabel}>Base Rent (Lessor Net)</Text>
                    <Text style={styles.costValue}>
                      ৳ {selectedUtilityProp.utilities.baseRentBdt.toLocaleString()}
                    </Text>
                  </View>
                  <View style={styles.costRow}>
                    <Text style={styles.costLabel}>Building Service Charge</Text>
                    <Text style={styles.costValue}>
                      ৳ {selectedUtilityProp.utilities.serviceChargeBdt.toLocaleString()}
                    </Text>
                  </View>
                  <View style={styles.costRow}>
                    <Text style={styles.costLabel}>DESCO Electricity (Est.)</Text>
                    <Text style={styles.costValue}>
                      ৳ {selectedUtilityProp.utilities.electricityEstimateBdt.toLocaleString()}
                    </Text>
                  </View>
                  <View style={styles.costRow}>
                    <Text style={styles.costLabel}>Titas Gas Supply (Govt Line)</Text>
                    <Text style={styles.costValue}>
                      ৳ {selectedUtilityProp.utilities.gasEstimateBdt.toLocaleString()}
                    </Text>
                  </View>
                  <View style={styles.costRow}>
                    <Text style={styles.costLabel}>WASA Water & Sewerage</Text>
                    <Text style={styles.costValue}>
                      ৳ {selectedUtilityProp.utilities.waterEstimateBdt.toLocaleString()}
                    </Text>
                  </View>
                  <View style={styles.costRow}>
                    <Text style={styles.costLabel}>High-Speed Optical Fiber</Text>
                    <Text style={styles.costValue}>
                      ৳ {selectedUtilityProp.utilities.internetBdt.toLocaleString()}
                    </Text>
                  </View>

                  <View style={[styles.costRow, styles.costTotalRow]}>
                    <Text style={styles.costTotalLabel}>
                      Estimated All-In Monthly
                    </Text>
                    <Text style={styles.costTotalValue}>
                      ৳ {selectedUtilityProp.utilities.totalMonthlyEstimatedBdt.toLocaleString()}
                    </Text>
                  </View>
                </View>

                {/* Move-in Capital Required Box */}
                <View style={styles.capitalBox}>
                  <Text style={styles.capitalLabel}>
                    REQUIRED MOVE-IN CAPITAL
                  </Text>
                  <Text style={styles.capitalValue}>
                    ৳ {selectedUtilityProp.utilities.moveInCapitalRequiredBdt.toLocaleString()}
                  </Text>
                  <Text style={styles.capitalMuted}>
                    Includes {selectedUtilityProp.utilities.securityDepositMonths} months security deposit (৳
                    {selectedUtilityProp.utilities.securityDepositTotalBdt.toLocaleString()}) + 1st month base rent & service charge.
                  </Text>
                </View>

                {/* Actions */}
                <View style={styles.modalActions}>
                  <EditorialButton
                    label="Schedule Viewing"
                    size="md"
                    variant="primary"
                    onPress={() => setSelectedUtilityProp(null)}
                    style={{ flex: 1 }}
                  />
                  <EditorialButton
                    label="Close"
                    size="md"
                    variant="outline"
                    onPress={() => setSelectedUtilityProp(null)}
                  />
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: THEME.colors.canvas,
  },
  content: {
    padding: THEME.spacing.lg,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: THEME.spacing.sm,
  },
  brandTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: THEME.colors.inkPrimary,
    letterSpacing: -0.5,
  },
  brandSubtitle: {
    fontSize: 12,
    color: THEME.colors.inkSecondary,
    fontWeight: "500",
    marginTop: 2,
  },
  transitRow: {
    marginBottom: THEME.spacing.md,
  },
  transitChips: {
    flexDirection: "row",
    gap: 8,
  },
  chip: {
    marginRight: 6,
  },
  feed: {
    marginTop: THEME.spacing.xs,
  },
  feedCount: {
    fontSize: 12,
    color: THEME.colors.inkSecondary,
    fontWeight: "600",
    marginBottom: THEME.spacing.md,
  },
  card: {
    marginBottom: 16,
  },
  cardBadges: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 10,
  },
  imageBox: {
    height: 180,
    backgroundColor: THEME.colors.mutedSand,
    borderRadius: THEME.radii.lg,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    marginBottom: 14,
    overflow: "hidden",
  },
  imageOverlayTag: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: THEME.radii.pill,
    fontSize: 9.5,
    fontWeight: "700",
    color: THEME.colors.forest,
  },
  imageMockText: {
    fontSize: 14,
    fontWeight: "600",
    color: THEME.colors.inkSecondary,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    letterSpacing: -0.3,
    marginBottom: 4,
  },
  cardLocation: {
    fontSize: 12.5,
    color: THEME.colors.forest,
    fontWeight: "600",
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
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: THEME.colors.hairline,
    paddingTop: 12,
    marginBottom: 12,
  },
  priceNumber: {
    fontSize: 18,
    fontWeight: "800",
    color: THEME.colors.forest,
  },
  priceSuffix: {
    fontSize: 12,
    fontWeight: "500",
    color: THEME.colors.inkSecondary,
  },
  priceMuted: {
    fontSize: 11,
    color: THEME.colors.inkSecondary,
    fontWeight: "500",
    marginTop: 2,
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
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(28, 26, 23, 0.45)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: THEME.colors.surface,
    borderTopLeftRadius: THEME.radii.xxl,
    borderTopRightRadius: THEME.radii.xxl,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    padding: THEME.spacing.xl,
    maxHeight: "85%",
    ...THEME.shadows.drawer,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 14,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    letterSpacing: -0.3,
  },
  closeBtn: {
    padding: 6,
  },
  closeBtnText: {
    fontSize: 16,
    fontWeight: "600",
    color: THEME.colors.inkSecondary,
  },
  modalSubtitle: {
    fontSize: 12,
    color: THEME.colors.inkSecondary,
    marginTop: 2,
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
    fontSize: 14.5,
    fontWeight: "800",
    color: THEME.colors.forest,
  },
  capitalBox: {
    backgroundColor: THEME.colors.forestLight,
    borderWidth: 1,
    borderColor: "rgba(44, 74, 62, 0.15)",
    borderRadius: THEME.radii.lg,
    padding: THEME.spacing.md,
    marginTop: 14,
  },
  capitalLabel: {
    fontSize: 10.5,
    fontWeight: "700",
    color: THEME.colors.forest,
    letterSpacing: 0.5,
  },
  capitalValue: {
    fontSize: 18,
    fontWeight: "800",
    color: THEME.colors.forest,
    marginVertical: 3,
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
