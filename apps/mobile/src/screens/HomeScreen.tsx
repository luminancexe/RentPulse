import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";
import { THEME } from "../constants/theme";
import {
  WEB_LISTINGS,
  DHAKA_NEIGHBORHOODS,
} from "../data/ecosystemData";
import { PortalKey, ECOSYSTEM_PORTALS } from "../components/EcosystemHeaderBar";
import { EditorialCard } from "../components/TactileCard";
import { EditorialButton } from "../components/TactileButton";
import { ImagePeekCarouselMobile } from "../components/ImagePeekCarouselMobile";

if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface HomeScreenProps {
  onNavigatePortal: (portal: PortalKey, query?: string) => void;
}

const CATEGORIES = [
  { id: "all", label: "All Properties" },
  { id: "apartment", label: "Family Flats" },
  { id: "shared", label: "Student Seats" },
  { id: "lakefront", label: "Lakefront" },
  { id: "penthouse", label: "Penthouses" },
] as const;

/**
 * Mobile parity of apps/web/app/page.tsx:
 * Dusk hero photography + Floating glass search bar + Rent specials + Neighborhood clusters.
 */
export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigatePortal }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectCategory = (catId: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setSelectedCategory(catId);
  };

  const filteredSpecials =
    selectedCategory === "all"
      ? WEB_LISTINGS
      : WEB_LISTINGS.filter((item) => item.category === selectedCategory);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* 1. CINEMATIC DUSK PHOTOGRAPHY HERO (mirrors web HomePage hero) */}
      <View style={styles.heroCard}>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=85&w=1400&auto=format&fit=crop",
          }}
          style={styles.heroImage}
          resizeMode="cover"
        />
        <View style={styles.heroScrim} />

        <View style={styles.heroOverlay}>
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>
              ✦ Dhaka Residential Collection • Verified Listings
            </Text>
          </View>

          <Text style={styles.heroHeadline}>Find your next stay</Text>
          <Text style={styles.heroSub}>
            Discover your verified Dhaka residence with unbundled utility clarity & AI roommate synergy.
          </Text>

          {/* Floating Glass Search Card */}
          <View style={styles.glassSearchBox}>
            <View style={styles.searchInputRow}>
              <Text style={styles.searchPin}>📍</Text>
              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Where to? (Dhanmondi, Bashundhara, Gulshan)"
                placeholderTextColor={THEME.colors.inkTertiary}
                style={styles.searchInput}
              />
            </View>
            <EditorialButton
              label="🔍  Search Residences"
              variant="blue"
              size="md"
              onPress={() => onNavigatePortal("DISCOVER", searchQuery.trim())}
            />
          </View>
        </View>
      </View>

      {/* 2. RENTALS WITH RENT SPECIALS */}
      <View style={styles.sectionHeader}>
        <View style={{ flex: 1 }}>
          <Text style={styles.eyebrowTerracotta}>🔥 LIMITED-TIME LEASE SPECIALS</Text>
          <Text style={styles.sectionTitle}>Rentals with rent specials</Text>
        </View>
        <TouchableOpacity onPress={() => onNavigatePortal("DISCOVER")}>
          <Text style={styles.viewAllLink}>View all ›</Text>
        </TouchableOpacity>
      </View>

      {/* Category Filter Pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.catScroll}
        contentContainerStyle={styles.catRow}
      >
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <TouchableOpacity
              key={cat.id}
              activeOpacity={0.85}
              onPress={() => selectCategory(cat.id)}
              style={[styles.catPill, active && styles.catPillActive]}
            >
              <Text style={[styles.catText, active && styles.catTextActive]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Specials Feed */}
      {filteredSpecials.map((prop) => {
        const isShared = prop.mode === "shared_room";
        return (
          <EditorialCard key={prop.id} style={styles.listingCard}>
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
              isShortlisted={savedIds.includes(prop.id)}
              onToggleShortlist={() => toggleSave(prop.id)}
            />

            <Text style={styles.cardTitle} numberOfLines={1}>
              {prop.title}
            </Text>
            <Text style={styles.cardLoc} numberOfLines={1}>
              📍 {prop.blockSector}, {prop.thana} • {prop.nearestLandmark.commuteMinutes}m to {prop.nearestLandmark.name}
            </Text>

            <View style={styles.specRow}>
              <Text style={styles.specText}>
                🛏️ {prop.bedRooms} {isShared ? "Seat" : "Beds"} • 🛁 {prop.bathRooms} Bath • 📐 {prop.carpetAreaSqft} sqft
              </Text>
            </View>

            <View style={styles.cardFooter}>
              <View style={styles.priceBlock}>
                {prop.originalPrice && (
                  <Text style={styles.strikePrice}>
                    ৳{prop.originalPrice.toLocaleString()}
                  </Text>
                )}
                <Text style={styles.currentPrice}>
                  ৳{prop.costBreakdown.baseRent.toLocaleString()}
                </Text>
                <Text style={styles.priceUnit}>/ mo</Text>
              </View>

              <View style={styles.ratingRow}>
                <Text style={styles.starIcon}>★</Text>
                <Text style={styles.ratingVal}>{prop.rating}</Text>
                <Text style={styles.ratingCount}>({prop.reviewsCount})</Text>
              </View>
            </View>

            <View style={styles.ctaRow}>
              <EditorialButton
                label="Explore Full Feed"
                size="sm"
                variant="outline"
                onPress={() => onNavigatePortal("DISCOVER", prop.thana)}
                style={{ flex: 1 }}
              />
              <EditorialButton
                label="Book Visit"
                size="sm"
                variant="primary"
                onPress={() =>
                  Alert.alert(
                    "Viewing Inquiry Sent",
                    `Your inspection request for ${prop.title} has been forwarded to the property owner.`
                  )
                }
                style={{ flex: 1 }}
              />
            </View>
          </EditorialCard>
        );
      })}

      {/* 3. EXPLORE DHAKA RESIDENTIAL CLUSTERS */}
      <View style={[styles.sectionHeader, { marginTop: 12 }]}>
        <View>
          <Text style={styles.eyebrowForest}>📍 CURATED SECTORS</Text>
          <Text style={styles.sectionTitle}>Explore Dhaka neighborhoods</Text>
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.clusterRow}
      >
        {DHAKA_NEIGHBORHOODS.map((n) => (
          <TouchableOpacity
            key={n.id}
            activeOpacity={0.88}
            onPress={() => onNavigatePortal("DISCOVER", n.name.split(" ")[0])}
            style={styles.clusterCard}
          >
            <Image
              source={{ uri: n.image }}
              style={styles.clusterImg}
              resizeMode="cover"
            />
            <View style={styles.clusterScrim} />
            <View style={styles.clusterTextWrap}>
              <Text style={styles.clusterName}>{n.name}</Text>
              <Text style={styles.clusterCount}>{n.listingsCount}</Text>
              <Text style={styles.clusterCommute}>{n.commute}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* 4. COMPLETE ECOSYSTEM PORTALS LAUNCHPAD */}
      <View style={[styles.sectionHeader, { marginTop: 22 }]}>
        <View>
          <Text style={styles.eyebrowForest}>🧭 COMPLETE TENANCY ECOSYSTEM</Text>
          <Text style={styles.sectionTitle}>All RentPulse Portals</Text>
        </View>
      </View>

      <View style={styles.portalGrid}>
        {ECOSYSTEM_PORTALS.filter((p) => p.key !== "HOME").map((portal) => (
          <TouchableOpacity
            key={portal.key}
            activeOpacity={0.85}
            onPress={() => onNavigatePortal(portal.key)}
            style={styles.portalTile}
          >
            <View style={styles.portalTileIcon}>
              <Text style={{ fontSize: 18 }}>{portal.icon}</Text>
            </View>
            <Text style={styles.portalTileTitle} numberOfLines={1}>
              {portal.label}
            </Text>
            <Text style={styles.portalTileSub} numberOfLines={2}>
              {portal.subtitle}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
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
  heroCard: {
    borderRadius: THEME.radii.xxl,
    overflow: "hidden",
    backgroundColor: "#1C1A17",
    minHeight: 335,
    marginBottom: 24,
    position: "relative",
    ...THEME.shadows.elevated,
  },
  heroImage: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
  },
  heroScrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(20, 18, 15, 0.56)",
  },
  heroOverlay: {
    padding: THEME.spacing.xl,
    justifyContent: "space-between",
    minHeight: 335,
  },
  heroBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255, 255, 255, 0.16)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.25)",
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: THEME.radii.pill,
  },
  heroBadgeText: {
    color: "#FFFFFF",
    fontSize: 10.5,
    fontWeight: "600",
    letterSpacing: 0.2,
  },
  heroHeadline: {
    fontFamily: THEME.fonts.display,
    fontSize: 31,
    fontWeight: "700",
    color: "#FFFFFF",
    marginTop: 14,
    letterSpacing: -0.5,
  },
  heroSub: {
    fontSize: 13,
    color: "rgba(255, 255, 255, 0.9)",
    lineHeight: 19,
    marginTop: 6,
    marginBottom: 16,
  },
  glassSearchBox: {
    backgroundColor: "rgba(24, 24, 24, 0.62)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.22)",
    borderRadius: THEME.radii.xl,
    padding: 10,
    gap: 8,
  },
  searchInputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.md,
    paddingHorizontal: 12,
    height: 44,
    gap: 8,
  },
  searchPin: {
    fontSize: 14,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: THEME.colors.inkPrimary,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 10,
  },
  eyebrowTerracotta: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.9,
    color: THEME.colors.terracotta,
    marginBottom: 2,
  },
  eyebrowForest: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.9,
    color: THEME.colors.forest,
    marginBottom: 2,
  },
  sectionTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 21,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    letterSpacing: -0.3,
  },
  viewAllLink: {
    fontSize: 13,
    fontWeight: "700",
    color: THEME.colors.electricBlue,
    paddingBottom: 2,
  },
  catScroll: {
    marginBottom: 12,
  },
  catRow: {
    gap: 8,
    paddingVertical: 4,
  },
  catPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: THEME.radii.pill,
    backgroundColor: THEME.colors.surface,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
  },
  catPillActive: {
    backgroundColor: THEME.colors.inkPrimary,
    borderColor: THEME.colors.inkPrimary,
  },
  catText: {
    fontSize: 12,
    fontWeight: "600",
    color: THEME.colors.inkSecondary,
  },
  catTextActive: {
    color: THEME.colors.surface,
  },
  listingCard: {
    marginBottom: 16,
  },
  cardTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 17,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginBottom: 3,
  },
  cardLoc: {
    fontSize: 12,
    color: THEME.colors.forest,
    fontWeight: "600",
    marginBottom: 6,
  },
  specRow: {
    marginBottom: 10,
  },
  specText: {
    fontSize: 11.5,
    color: THEME.colors.inkSecondary,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.hairline,
    marginBottom: 12,
  },
  priceBlock: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 5,
  },
  strikePrice: {
    fontSize: 12,
    color: THEME.colors.inkTertiary,
    textDecorationLine: "line-through",
    fontVariant: ["tabular-nums"],
  },
  currentPrice: {
    fontSize: 18,
    fontWeight: "800",
    color: THEME.colors.inkPrimary,
    fontVariant: ["tabular-nums"],
  },
  priceUnit: {
    fontSize: 11.5,
    color: THEME.colors.inkSecondary,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  starIcon: {
    fontSize: 13,
    color: "#F59E0B",
  },
  ratingVal: {
    fontSize: 12.5,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
  },
  ratingCount: {
    fontSize: 11.5,
    color: THEME.colors.inkTertiary,
  },
  ctaRow: {
    flexDirection: "row",
    gap: 8,
  },
  clusterRow: {
    gap: 12,
    paddingVertical: 4,
  },
  clusterCard: {
    width: 190,
    height: 146,
    borderRadius: THEME.radii.xl,
    overflow: "hidden",
    position: "relative",
    backgroundColor: THEME.colors.inkPrimary,
    ...THEME.shadows.card,
  },
  clusterImg: {
    width: "100%",
    height: "100%",
  },
  clusterScrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(24, 22, 19, 0.45)",
  },
  clusterTextWrap: {
    position: "absolute",
    left: 12,
    right: 12,
    bottom: 12,
  },
  clusterName: {
    fontFamily: THEME.fonts.display,
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  clusterCount: {
    fontSize: 11,
    fontWeight: "700",
    color: "#D1FAE5",
    marginTop: 1,
  },
  clusterCommute: {
    fontSize: 10,
    color: "rgba(255,255,255,0.85)",
    marginTop: 1,
  },
  portalGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  portalTile: {
    width: "48%",
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.xl,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    padding: 14,
    ...THEME.shadows.subtle,
  },
  portalTileIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: THEME.colors.forestLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  portalTileTitle: {
    fontSize: 13.5,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginBottom: 2,
  },
  portalTileSub: {
    fontSize: 11,
    color: THEME.colors.inkSecondary,
    lineHeight: 15,
  },
});
