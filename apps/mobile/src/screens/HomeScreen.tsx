import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  FlatList,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";
import { THEME } from "../constants/theme";
import {
  DHAKA_NEIGHBORHOODS,
  WebPropertyListing,
} from "../data/ecosystemData";
import { PortalKey, useMobileApp } from "../context/MobileAppContext";
import { getVisiblePortals } from "../components/EcosystemHeaderBar";
import { optimizeMobileImageUrl } from "../components/ImagePeekCarouselMobile";
import { EditorialButton } from "../components/TactileButton";
import { EditorialCard } from "../components/TactileCard";
import { PropertyCardMobile } from "../components/PropertyCardMobile";
import { CostBreakdownModalMobile } from "../components/CostBreakdownModalMobile";
import { ViewingBookingModalMobile } from "../components/ViewingBookingModalMobile";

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
 * Fast, responsive Home screen matching apps/web/app/page.tsx:
 * Hero search + role-aware actions + capped curated 6-card specials FlatList +
 * Dhaka Neighborhood Clusters FlatList + role-filtered Ecosystem Portal Grid.
 */
export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigatePortal }) => {
  const { sessionUser, allListings, shortlistedIds, toggleShortlist } = useMobileApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [breakdownProp, setBreakdownProp] = useState<WebPropertyListing | null>(null);
  const [bookingProp, setBookingProp] = useState<WebPropertyListing | null>(null);

  // Cap home specials to 6 curated items (like website homepage) to eliminate boot lag
  const featuredSpecials = useMemo(() => {
    const base =
      selectedCategory === "all"
        ? allListings
        : allListings.filter((item) => item.category === selectedCategory);
    return base.slice(0, 6);
  }, [allListings, selectedCategory]);

  const visiblePortals = useMemo(
    () => getVisiblePortals(sessionUser?.role).filter((p) => p.key !== "HOME"),
    [sessionUser?.role]
  );

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Role-Aware Quick Top Action Strip */}
        <View style={styles.topStrip}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => onNavigatePortal("AUTH")}
            style={styles.authPill}
          >
            <Text style={styles.authPillText}>
              👤 {sessionUser ? `${sessionUser.fullName} (${sessionUser.role})` : "Register / Login"}
            </Text>
          </TouchableOpacity>

          {sessionUser?.role === "renter" ? (
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => onNavigatePortal("ROOMMATES")}
              style={styles.actionPill}
            >
              <Text style={styles.actionPillText}>👥 Find Roommates</Text>
            </TouchableOpacity>
          ) : sessionUser?.role === "admin" ? (
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => onNavigatePortal("ADMIN")}
              style={styles.actionPill}
            >
              <Text style={styles.actionPillText}>🛡️ Admin Panel</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => onNavigatePortal("LIST_PROPERTY")}
              style={styles.actionPill}
            >
              <Text style={styles.actionPillText}>🏠 List Property</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* 1. CINEMATIC HERO CARD */}
        <View style={styles.heroCard}>
          <Image
            source={{
              uri: optimizeMobileImageUrl(
                "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=75&w=640&auto=format&fit=crop"
              ),
            }}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <View style={styles.heroScrim} />

          <View style={styles.heroOverlay}>
            <View style={styles.heroBadge}>
              <Text style={styles.heroBadgeText}>
                ✦ Dhaka Residential Collection • {allListings.length} Active Homes
              </Text>
            </View>

            <Text style={styles.heroHeadline}>Find your next stay</Text>
            <Text style={styles.heroSub}>
              Verified Dhaka homes with unbundled utility clarity, AI roommate synergy &amp; SHA-256 deed protection.
            </Text>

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

        {/* 2. CURATED RENTALS WITH RENT SPECIALS (6-item Virtualized Horizontal FlatList) */}
        <View style={styles.sectionHeader}>
          <View style={{ flex: 1 }}>
            <Text style={styles.eyebrowTerracotta}>🔥 CURATED LEASE SPECIALS</Text>
            <Text style={styles.sectionTitle}>Featured verified homes</Text>
          </View>
          <TouchableOpacity onPress={() => onNavigatePortal("DISCOVER")}>
            <Text style={styles.viewAllLink}>View all ({allListings.length}) ›</Text>
          </TouchableOpacity>
        </View>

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
                onPress={() => setSelectedCategory(cat.id)}
                style={[styles.catPill, active && styles.catPillActive]}
              >
                <Text style={[styles.catText, active && styles.catTextActive]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <FlatList
          horizontal
          data={featuredSpecials}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          initialNumToRender={2}
          maxToRenderPerBatch={2}
          windowSize={3}
          removeClippedSubviews={Platform.OS === "android"}
          renderItem={({ item }) => (
            <PropertyCardMobile
              compact
              listing={item}
              isShortlisted={shortlistedIds.includes(item.id)}
              onToggleShortlist={toggleShortlist}
              onOpenBreakdown={setBreakdownProp}
              onBookVisit={setBookingProp}
            />
          )}
        />

        {/* 3. EXPLORE DHAKA RESIDENTIAL CLUSTERS */}
        <View style={[styles.sectionHeader, { marginTop: 18 }]}>
          <View>
            <Text style={styles.eyebrowForest}>📍 CURATED SECTORS</Text>
            <Text style={styles.sectionTitle}>Explore Dhaka neighborhoods</Text>
          </View>
        </View>

        <FlatList
          horizontal
          data={DHAKA_NEIGHBORHOODS}
          keyExtractor={(n) => n.id}
          showsHorizontalScrollIndicator={false}
          initialNumToRender={4}
          windowSize={4}
          contentContainerStyle={styles.clusterRow}
          renderItem={({ item: n }) => (
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={() => onNavigatePortal("DISCOVER", n.name.split(" ")[0])}
              style={styles.clusterCard}
            >
              <Image
                source={{ uri: optimizeMobileImageUrl(n.image) }}
                style={styles.clusterImg}
                resizeMode="cover"
                fadeDuration={80}
              />
              <View style={styles.clusterScrim} />
              <View style={styles.clusterTextWrap}>
                <Text style={styles.clusterName}>{n.name}</Text>
                <Text style={styles.clusterCount}>{n.listingsCount}</Text>
                <Text style={styles.clusterCommute}>{n.commute}</Text>
              </View>
            </TouchableOpacity>
          )}
        />

        {/* 4. HOW IT WORKS TRUST HIGHLIGHTS */}
        <EditorialCard style={styles.trustCard} hasShadow={false}>
          <Text style={styles.eyebrowForest}>🛡️ DHAKA ZERO-BROKERAGE STANDARD</Text>
          <Text style={styles.trustTitle}>Built for safety &amp; utility clarity</Text>
          <Text style={styles.trustSub}>
            • Cryptographic SHA-256 title deeds reviewed by Admins{"\n"}
            • Zero-knowledge AES-256-GCM Tenancy Dossier Vault{"\n"}
            • Premises Rent Control Act 1991 bilingual leases &amp; CIMS Form-2
          </Text>
        </EditorialCard>

        {/* 5. ROLE-AWARE ECOSYSTEM PORTALS LAUNCHPAD */}
        <View style={[styles.sectionHeader, { marginTop: 14 }]}>
          <View>
            <Text style={styles.eyebrowForest}>🧭 COMPLETE TENANCY ECOSYSTEM</Text>
            <Text style={styles.sectionTitle}>Available Portals ({visiblePortals.length})</Text>
          </View>
        </View>

        <View style={styles.portalGrid}>
          {visiblePortals.map((portal) => (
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
  screen: { flex: 1, backgroundColor: THEME.colors.canvas },
  content: { paddingHorizontal: THEME.spacing.lg, paddingTop: THEME.spacing.sm, paddingBottom: 42 },
  topStrip: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 10 },
  authPill: {
    flex: 1,
    backgroundColor: THEME.colors.surface,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    borderRadius: THEME.radii.pill,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  authPillText: { fontSize: 11.5, fontWeight: "700", color: THEME.colors.inkPrimary },
  actionPill: {
    backgroundColor: THEME.colors.electricBlue,
    borderRadius: THEME.radii.pill,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  actionPillText: { fontSize: 11.5, fontWeight: "700", color: "#FFFFFF" },
  heroCard: {
    borderRadius: THEME.radii.xxl,
    overflow: "hidden",
    backgroundColor: "#1C1A17",
    minHeight: 310,
    marginBottom: 20,
    position: "relative",
    ...THEME.shadows.card,
  },
  heroImage: { ...StyleSheet.absoluteFillObject, width: "100%", height: "100%" },
  heroScrim: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(20, 18, 15, 0.56)" },
  heroOverlay: { padding: THEME.spacing.xl, justifyContent: "space-between", minHeight: 310 },
  heroBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255, 255, 255, 0.16)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.25)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: THEME.radii.pill,
  },
  heroBadgeText: { color: "#FFFFFF", fontSize: 10.5, fontWeight: "600" },
  heroHeadline: {
    fontFamily: THEME.fonts.display,
    fontSize: 29,
    fontWeight: "700",
    color: "#FFFFFF",
    marginTop: 10,
    letterSpacing: -0.4,
  },
  heroSub: { fontSize: 12.5, color: "rgba(255, 255, 255, 0.9)", lineHeight: 18, marginTop: 4, marginBottom: 12 },
  glassSearchBox: {
    backgroundColor: "rgba(24, 24, 24, 0.65)",
    borderRadius: THEME.radii.lg,
    padding: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
    gap: 8,
  },
  searchInputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.md,
    paddingHorizontal: 10,
  },
  searchPin: { fontSize: 14, marginRight: 6 },
  searchInput: { flex: 1, fontSize: 12.5, color: THEME.colors.inkPrimary, paddingVertical: 8 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 10 },
  eyebrowTerracotta: { fontSize: 10, fontWeight: "700", color: THEME.colors.terracotta, letterSpacing: 0.4 },
  eyebrowForest: { fontSize: 10, fontWeight: "700", color: THEME.colors.forest, letterSpacing: 0.4 },
  sectionTitle: { fontFamily: THEME.fonts.display, fontSize: 20, fontWeight: "700", color: THEME.colors.inkPrimary, marginTop: 2 },
  viewAllLink: { fontSize: 12, fontWeight: "700", color: THEME.colors.forest },
  catScroll: { marginBottom: 12 },
  catRow: { gap: 8 },
  catPill: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: THEME.radii.pill,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    backgroundColor: THEME.colors.surface,
  },
  catPillActive: { backgroundColor: THEME.colors.forest, borderColor: THEME.colors.forest },
  catText: { fontSize: 11.5, fontWeight: "600", color: THEME.colors.inkSecondary },
  catTextActive: { color: THEME.colors.canvas, fontWeight: "700" },
  clusterRow: { gap: 12, paddingVertical: 4 },
  clusterCard: {
    width: 185,
    height: 140,
    borderRadius: THEME.radii.xl,
    overflow: "hidden",
    position: "relative",
    backgroundColor: THEME.colors.inkPrimary,
  },
  clusterImg: { width: "100%", height: "100%" },
  clusterScrim: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(24, 22, 19, 0.45)" },
  clusterTextWrap: { position: "absolute", left: 12, right: 12, bottom: 12 },
  clusterName: { fontFamily: THEME.fonts.display, fontSize: 15.5, fontWeight: "700", color: "#FFFFFF" },
  clusterCount: { fontSize: 11, fontWeight: "700", color: "#D1FAE5", marginTop: 1 },
  clusterCommute: { fontSize: 10, color: "rgba(255,255,255,0.85)", marginTop: 1 },
  trustCard: { marginTop: 18, backgroundColor: THEME.colors.forestLight, borderColor: "rgba(44, 74, 62, 0.2)" },
  trustTitle: { fontFamily: THEME.fonts.display, fontSize: 16.5, fontWeight: "700", color: THEME.colors.inkPrimary, marginTop: 3 },
  trustSub: { fontSize: 11.5, color: THEME.colors.inkSecondary, lineHeight: 18, marginTop: 6 },
  portalGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  portalTile: {
    width: "48%",
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.xl,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    padding: 13,
  },
  portalTileIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: THEME.colors.forestLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  portalTileTitle: { fontSize: 13, fontWeight: "700", color: THEME.colors.inkPrimary, marginBottom: 2 },
  portalTileSub: { fontSize: 10.5, color: THEME.colors.inkSecondary, lineHeight: 14 },
});
