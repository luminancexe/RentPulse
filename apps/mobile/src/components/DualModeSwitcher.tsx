import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
import { THEME } from "../constants/theme";
import { PropertyMode } from "@rentpulse/types";

interface DualModeSwitcherProps {
  currentMode: PropertyMode;
  onModeChange: (mode: PropertyMode) => void;
}

/**
 * Animated dual-mode segmented control matching website SegmentedControl.tsx
 * with smooth spring indicator slide between Entire Apartment & Shared Bed/Seat.
 */
export const DualModeSwitcher: React.FC<DualModeSwitcherProps> = ({
  currentMode,
  onModeChange,
}) => {
  const isEntire = currentMode === "ENTIRE_APARTMENT";
  const [segmentWidth, setSegmentWidth] = useState(0);
  const slideAnim = useRef(new Animated.Value(isEntire ? 0 : 1)).current;

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: isEntire ? 0 : 1,
      useNativeDriver: true,
      speed: 22,
      bounciness: 5,
    }).start();
  }, [isEntire, slideAnim]);

  const translateX = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, segmentWidth],
  });

  return (
    <View
      style={styles.container}
      onLayout={(e) => {
        const innerWidth = Math.max(0, e.nativeEvent.layout.width - 8);
        setSegmentWidth(innerWidth / 2);
      }}
    >
      {segmentWidth > 0 && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.slidingPill,
            {
              width: segmentWidth,
              transform: [{ translateX }],
            },
          ]}
        />
      )}

      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => onModeChange("ENTIRE_APARTMENT")}
        style={styles.segment}
      >
        <Text style={[styles.label, isEntire && styles.labelActive]}>
          🏢 Entire Flat
        </Text>
        <View style={[styles.badgePill, isEntire && styles.badgePillActive]}>
          <Text style={[styles.badgeText, isEntire && styles.badgeTextActive]}>
            Family
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => onModeChange("SHARED_ROOM")}
        style={styles.segment}
      >
        <Text style={[styles.label, !isEntire && styles.labelActive]}>
          🛏️ Shared Seat
        </Text>
        <View style={[styles.badgePill, !isEntire && styles.badgePillActive]}>
          <Text style={[styles.badgeText, !isEntire && styles.badgeTextActive]}>
            Students
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: THEME.colors.mutedSand,
    borderRadius: THEME.radii.pill,
    padding: 4,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    marginVertical: THEME.spacing.md,
    position: "relative",
  },
  slidingPill: {
    position: "absolute",
    top: 4,
    bottom: 4,
    left: 4,
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.pill,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    ...THEME.shadows.subtle,
  },
  segment: {
    flex: 1,
    paddingVertical: 9,
    paddingHorizontal: 10,
    borderRadius: THEME.radii.pill,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    zIndex: 1,
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
    color: THEME.colors.inkSecondary,
  },
  labelActive: {
    color: THEME.colors.inkPrimary,
    fontWeight: "700",
  },
  badgePill: {
    backgroundColor: "rgba(28, 26, 23, 0.05)",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: THEME.radii.pill,
  },
  badgePillActive: {
    backgroundColor: THEME.colors.forestLight,
  },
  badgeText: {
    fontSize: 9.5,
    fontWeight: "700",
    color: THEME.colors.inkTertiary,
  },
  badgeTextActive: {
    color: THEME.colors.forest,
  },
});
