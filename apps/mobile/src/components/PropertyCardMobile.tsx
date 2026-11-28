import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { THEME } from "../constants/theme";
import { WebPropertyListing } from "../data/ecosystemData";
import { EditorialCard } from "./TactileCard";
import { EditorialButton } from "./TactileButton";
import { ImagePeekCarouselMobile } from "./ImagePeekCarouselMobile";

interface PropertyCardMobileProps {
  listing: WebPropertyListing;
  isShortlisted: boolean;
  onToggleShortlist: (id: string) => void;
  onOpenBreakdown: (listing: WebPropertyListing) => void;
  onBookVisit: (listing: WebPropertyListing) => void;
  compact?: boolean;
}

const PropertyCardMobileInner: React.FC<PropertyCardMobileProps> = ({
  listing,
  isShortlisted,
  onToggleShortlist,
  onOpenBreakdown,
  onBookVisit,
  compact = false,
}) => {
  const isShared = listing.mode === "shared_room";

  return (
    <EditorialCard style={[styles.card, compact && styles.compactCard]} hasShadow={!compact}>
      <ImagePeekCarouselMobile
        images={listing.images}
        title={listing.title}
        isVerifiedLessor={listing.isVerifiedLessor}
        isShared={isShared}
        synergyScore={listing.roommateSynergy?.compatibilityScore}
        seatOccupancy={
          listing.roommateSynergy
            ? `${listing.roommateSynergy.currentOccupantsCount} of ${listing.roommateSynergy.totalSeatsCount} Seats`
            : undefined
        }
        isShortlisted={isShortlisted}
        onToggleShortlist={() => onToggleShortlist(listing.id)}
      />

      <View style={styles.locRow}>
        <Text style={styles.cardLocation} numberOfLines={1}>
          📍 {listing.blockSector}, {listing.thana}
        </Text>
        <View style={styles.commuteBadge}>
          <Text style={styles.commuteText}>
            {listing.nearestLandmark.commuteMinutes}m • {listing.nearestLandmark.name}
          </Text>
        </View>
      </View>

      <Text style={styles.cardTitle} numberOfLines={1}>
        {listing.title}
      </Text>
      <Text style={styles.cardConfig} numberOfLines={1}>
        🛏️ {listing.bedRooms} {isShared ? "Seat" : "Beds"} • 🛁 {listing.bathRooms} Baths • 📐{" "}
        {listing.carpetAreaSqft} sqft • Fl. {listing.floorLevel}
      </Text>

      <View style={styles.priceRow}>
        <View style={{ flex: 1 }}>
          <View style={styles.priceLine}>
            {listing.originalPrice && (
              <Text style={styles.strikePrice}>
                ৳{listing.originalPrice.toLocaleString()}
              </Text>
            )}
            <Text style={styles.priceNumber}>
              ৳{listing.costBreakdown.baseRent.toLocaleString()}
              <Text style={styles.priceSuffix}> / mo</Text>
            </Text>
          </View>
          <Text style={styles.priceMuted}>
            ~৳{listing.costBreakdown.estimatedGrossMonthlyCost.toLocaleString()} est. all-in
          </Text>
        </View>

        <View style={styles.btnPair}>
          <EditorialButton
            label="Breakdown"
            size="sm"
            variant="outline"
            onPress={() => onOpenBreakdown(listing)}
          />
          <EditorialButton
            label="Visit"
            size="sm"
            variant="primary"
            onPress={() => onBookVisit(listing)}
          />
        </View>
      </View>

      {!compact && (
        <View style={styles.amenitiesRow}>
          {listing.amenities.slice(0, 4).map((amenity, idx) => (
            <View key={idx} style={styles.amenityTag}>
              <Text style={styles.amenityText}>• {amenity}</Text>
            </View>
          ))}
        </View>
      )}
    </EditorialCard>
  );
};

export const PropertyCardMobile = React.memo(PropertyCardMobileInner);

const styles = StyleSheet.create({
  card: {
    marginBottom: 14,
    marginTop: 0,
  },
  compactCard: {
    width: 312,
    marginRight: 12,
    marginBottom: 4,
  },
  locRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  cardLocation: {
    fontSize: 11,
    color: THEME.colors.inkSecondary,
    flex: 1,
  },
  commuteBadge: {
    backgroundColor: THEME.colors.forestLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: THEME.radii.pill,
    maxWidth: 165,
  },
  commuteText: {
    fontSize: 9.5,
    fontWeight: "700",
    color: THEME.colors.forest,
  },
  cardTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 16.5,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginBottom: 2,
  },
  cardConfig: {
    fontSize: 11.5,
    color: THEME.colors.inkSecondary,
    marginBottom: 10,
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.hairline,
    gap: 8,
  },
  priceLine: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 5,
  },
  strikePrice: {
    fontSize: 11,
    color: THEME.colors.inkTertiary,
    textDecorationLine: "line-through",
  },
  priceNumber: {
    fontSize: 17,
    fontWeight: "800",
    color: THEME.colors.inkPrimary,
    fontVariant: ["tabular-nums"],
  },
  priceSuffix: {
    fontSize: 11.5,
    fontWeight: "400",
    color: THEME.colors.inkSecondary,
  },
  priceMuted: {
    fontSize: 10.5,
    color: THEME.colors.forest,
    fontWeight: "600",
  },
  btnPair: {
    flexDirection: "row",
    gap: 6,
  },
  amenitiesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 10,
  },
  amenityTag: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderRadius: THEME.radii.md,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
  },
  amenityText: {
    fontSize: 10,
    color: THEME.colors.inkSecondary,
  },
});
