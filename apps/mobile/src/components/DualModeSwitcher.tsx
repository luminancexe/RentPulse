import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { THEME } from "../constants/theme";
import { PropertyMode } from "@rentpulse/types";

interface DualModeSwitcherProps {
  currentMode: PropertyMode;
  onModeChange: (mode: PropertyMode) => void;
}

export const DualModeSwitcher: React.FC<DualModeSwitcherProps> = ({
  currentMode,
  onModeChange,
}) => {
  const isEntire = currentMode === "ENTIRE_APARTMENT";

  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.88}
        onPress={() => onModeChange("ENTIRE_APARTMENT")}
        style={[styles.segment, isEntire && styles.segmentActive]}
      >
        <Text style={[styles.label, isEntire && styles.labelActive]}>
          🏢 Entire Apartment
        </Text>
        {isEntire && <View style={styles.badgePill}><Text style={styles.badgeText}>Family</Text></View>}
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.88}
        onPress={() => onModeChange("SHARED_ROOM")}
        style={[styles.segment, !isEntire && styles.segmentActive]}
      >
        <Text style={[styles.label, !isEntire && styles.labelActive]}>
          🛏️ Shared Bed / Mess
        </Text>
        {!isEntire && <View style={styles.badgePill}><Text style={styles.badgeText}>Bachelors</Text></View>}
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
  },
  segment: {
    flex: 1,
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: THEME.radii.pill,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  segmentActive: {
    backgroundColor: THEME.colors.surface,
    ...THEME.shadows.subtle,
  },
  label: {
    fontSize: 12.5,
    fontWeight: "600",
    color: THEME.colors.inkSecondary,
  },
  labelActive: {
    color: THEME.colors.forest,
    fontWeight: "700",
  },
  badgePill: {
    backgroundColor: THEME.colors.forestLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: THEME.radii.pill,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: THEME.colors.forest,
  },
});
