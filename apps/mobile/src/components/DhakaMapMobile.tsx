import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { THEME } from "../constants/theme";
import { WebPropertyListing } from "../data/ecosystemData";
import { EditorialCard } from "./TactileCard";
import { EditorialButton } from "./TactileButton";
import { GlassBadge } from "./BadgePill";

interface DhakaMapMobileProps {
  properties: WebPropertyListing[];
  selectedProperty: WebPropertyListing | null;
  onSelectProperty: (prop: WebPropertyListing) => void;
  onOpenBreakdown: (prop: WebPropertyListing) => void;
  onScheduleVisit: (prop: WebPropertyListing) => void;
}

// Map bounds covering Dhaka core sectors (Uttara North -> Dhanmondi Lake)
const LAT_MIN = 23.735;
const LAT_MAX = 23.88;
const LNG_MIN = 90.355;
const LNG_MAX = 90.44;

const toPercent = (lat: number, lng: number) => {
  const x = Math.min(88, Math.max(12, ((lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * 100));
  const y = Math.min(86, Math.max(14, (1 - (lat - LAT_MIN) / (LAT_MAX - LAT_MIN)) * 100));
  return { left: `${x}%` as const, top: `${y}%` as const };
};

export const DhakaMapMobile: React.FC<DhakaMapMobileProps> = ({
  properties,
  selectedProperty,
  onSelectProperty,
  onOpenBreakdown,
  onScheduleVisit,
}) => {
  const active = selectedProperty || properties[0] || null;

  return (
    <View>
      <EditorialCard style={styles.mapCard}>
        <View style={styles.mapTopRow}>
          <View>
            <Text style={styles.mapTitle}>Dhaka PostGIS Transit Canvas</Text>
            <Text style={styles.mapSub}>MRT-6 Corridor • Tap a pin to inspect rent</Text>
          </View>
          <GlassBadge label="ST_DWithin Active" variant="forest" size="sm" />
        </View>

        {/* Interactive Spatial Viewport */}
        <View style={styles.canvasArea}>
          {/* Subtle grid lines */}
          <View style={[styles.gridLineH, { top: "28%" }]} />
          <View style={[styles.gridLineH, { top: "55%" }]} />
          <View style={[styles.gridLineH, { top: "80%" }]} />
          <View style={[styles.gridLineV, { left: "34%" }]} />
          <View style={[styles.gridLineV, { left: "66%" }]} />

          {/* MRT-6 Metro Line Path */}
          <View style={styles.mrtCorridor}>
            <Text style={styles.mrtLabel}>MRT-6 METRO</Text>
          </View>

          {/* Neighborhood Watermarks */}
          <Text style={[styles.zoneWatermark, { top: "14%", left: "44%" }]}>UTTARA</Text>
          <Text style={[styles.zoneWatermark, { top: "36%", left: "14%" }]}>MIRPUR DOHS</Text>
          <Text style={[styles.zoneWatermark, { top: "42%", right: "10%" }]}>BASHUNDHARA</Text>
          <Text style={[styles.zoneWatermark, { top: "62%", right: "18%" }]}>GULSHAN / BANANI</Text>
          <Text style={[styles.zoneWatermark, { bottom: "10%", left: "14%" }]}>DHANMONDI</Text>

          {/* Property Pins */}
          {properties.map((prop) => {
            const pos = toPercent(prop.latitude, prop.longitude);
            const isSelected = active?.id === prop.id;
            const rentLabel = `৳${(prop.costBreakdown.baseRent / 1000).toFixed(
              prop.costBreakdown.baseRent % 1000 === 0 ? 0 : 1
            )}k`;

            return (
              <TouchableOpacity
                key={prop.id}
                activeOpacity={0.85}
                onPress={() => onSelectProperty(prop)}
                style={[
                  styles.pinPill,
                  { left: pos.left, top: pos.top },
                  isSelected && styles.pinPillActive,
                ]}
              >
                <Text style={[styles.pinText, isSelected && styles.pinTextActive]}>
                  {rentLabel}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Selected Pin Preview */}
        {active && (
          <View style={styles.previewBox}>
            <View style={styles.previewInfo}>
              <Text style={styles.previewNeighborhood}>
                📍 {active.blockSector}, {active.thana} • {active.nearestLandmark.commuteMinutes}m to {active.nearestLandmark.name}
              </Text>
              <Text style={styles.previewTitle} numberOfLines={1}>
                {active.title}
              </Text>
              <Text style={styles.previewPrice}>
                ৳{active.costBreakdown.baseRent.toLocaleString()}
                <Text style={styles.previewSub}> / mo • Est. All-In ৳{active.costBreakdown.estimatedGrossMonthlyCost.toLocaleString()}</Text>
              </Text>
            </View>

            <View style={styles.previewActions}>
              <EditorialButton
                label="Breakdown"
                size="sm"
                variant="outline"
                onPress={() => onOpenBreakdown(active)}
                style={{ flex: 1 }}
              />
              <EditorialButton
                label="Schedule Visit"
                size="sm"
                variant="primary"
                onPress={() => onScheduleVisit(active)}
                style={{ flex: 1 }}
              />
            </View>
          </View>
        )}
      </EditorialCard>
    </View>
  );
};

const styles = StyleSheet.create({
  mapCard: {
    marginBottom: 16,
  },
  mapTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    gap: 8,
  },
  mapTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 16,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
  },
  mapSub: {
    fontSize: 11.5,
    color: THEME.colors.inkSecondary,
    marginTop: 1,
  },
  canvasArea: {
    height: 290,
    backgroundColor: "#EFECE6",
    borderRadius: THEME.radii.lg,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    position: "relative",
    overflow: "hidden",
    marginBottom: 12,
  },
  gridLineH: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: "rgba(28, 26, 23, 0.05)",
  },
  gridLineV: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: "rgba(28, 26, 23, 0.05)",
  },
  mrtCorridor: {
    position: "absolute",
    top: 24,
    bottom: 24,
    left: "39%",
    width: 3,
    backgroundColor: "rgba(44, 74, 62, 0.35)",
    borderRadius: 2,
    transform: [{ rotate: "-10deg" }],
  },
  mrtLabel: {
    position: "absolute",
    top: 6,
    left: 8,
    fontSize: 8.5,
    fontWeight: "800",
    color: THEME.colors.forest,
    letterSpacing: 0.6,
    width: 80,
  },
  zoneWatermark: {
    position: "absolute",
    fontSize: 9.5,
    fontWeight: "700",
    letterSpacing: 0.8,
    color: "rgba(28, 26, 23, 0.3)",
  },
  pinPill: {
    position: "absolute",
    transform: [{ translateX: -24 }, { translateY: -14 }],
    backgroundColor: THEME.colors.surface,
    borderWidth: 1,
    borderColor: THEME.colors.hairlineHover,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: THEME.radii.pill,
    ...THEME.shadows.card,
  },
  pinPillActive: {
    backgroundColor: THEME.colors.forest,
    borderColor: THEME.colors.forest,
    zIndex: 10,
    transform: [{ translateX: -26 }, { translateY: -16 }, { scale: 1.08 }],
  },
  pinText: {
    fontSize: 11.5,
    fontWeight: "800",
    color: THEME.colors.inkPrimary,
    fontVariant: ["tabular-nums"],
  },
  pinTextActive: {
    color: THEME.colors.canvas,
  },
  previewBox: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderRadius: THEME.radii.lg,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    padding: 12,
  },
  previewInfo: {
    marginBottom: 10,
  },
  previewNeighborhood: {
    fontSize: 11,
    fontWeight: "600",
    color: THEME.colors.forest,
    marginBottom: 2,
  },
  previewTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 15,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
  },
  previewPrice: {
    fontSize: 15,
    fontWeight: "800",
    color: THEME.colors.inkPrimary,
    marginTop: 2,
    fontVariant: ["tabular-nums"],
  },
  previewSub: {
    fontSize: 11,
    fontWeight: "500",
    color: THEME.colors.inkSecondary,
  },
  previewActions: {
    flexDirection: "row",
    gap: 8,
  },
});
