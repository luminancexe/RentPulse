import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated, Easing } from "react-native";
import { THEME } from "../constants/theme";
import { RadarVertex } from "@rentpulse/types";

interface RadarChartMobileProps {
  vertices: RadarVertex[];
  candidateName: string;
}

export const RadarChartMobile: React.FC<RadarChartMobileProps> = ({
  vertices,
  candidateName,
}) => {
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    progressAnim.setValue(0.15);
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 420,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [candidateName, vertices, progressAnim]);

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.chartTitle}>5-Axis Lifestyle Alignment</Text>
        <Text style={styles.legend}>
          <Text style={{ color: THEME.colors.forest, fontWeight: "700" }}>● You</Text> vs{" "}
          <Text style={{ color: THEME.colors.terracotta, fontWeight: "700" }}>● {candidateName}</Text>
        </Text>
      </View>

      <View style={styles.axesContainer}>
        {vertices.map((v, idx) => {
          const tenantPercent = Math.min(100, Math.max(12, (v.tenantScore / 5) * 100));
          const candidatePercent = Math.min(100, Math.max(12, (v.candidateScore / 5) * 100));
          const deltaAbs = Math.abs(v.tenantScore - v.candidateScore);
          const isAligned = deltaAbs <= 1;

          const tenantWidth = progressAnim.interpolate({
            inputRange: [0, 1],
            outputRange: ["0%", `${tenantPercent}%`],
          });
          const candidateWidth = progressAnim.interpolate({
            inputRange: [0, 1],
            outputRange: ["0%", `${candidatePercent}%`],
          });

          return (
            <View key={idx}>
              <View style={styles.labelRow}>
                <Text style={styles.axisName}>{v.axisLabel}</Text>
                <View
                  style={[
                    styles.deltaBadge,
                    {
                      backgroundColor: isAligned
                        ? THEME.colors.forestLight
                        : THEME.colors.terracottaLight,
                      borderColor: isAligned
                        ? "rgba(44, 74, 62, 0.16)"
                        : "rgba(189, 83, 56, 0.16)",
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.deltaText,
                      { color: isAligned ? THEME.colors.forest : THEME.colors.terracotta },
                    ]}
                  >
                    {isAligned ? "✓ ALIGNED" : `Δ ${deltaAbs} DIFF`}
                  </Text>
                </View>
              </View>

              <View style={styles.barTrack}>
                <Animated.View
                  style={[
                    styles.barFill,
                    {
                      width: tenantWidth,
                      backgroundColor: THEME.colors.forest,
                    },
                  ]}
                />
              </View>

              <View style={styles.barTrackSecondary}>
                <Animated.View
                  style={[
                    styles.barFill,
                    {
                      width: candidateWidth,
                      backgroundColor: THEME.colors.terracotta,
                    },
                  ]}
                />
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderRadius: THEME.radii.lg,
    padding: THEME.spacing.md,
    marginVertical: THEME.spacing.sm,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: THEME.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.hairline,
    paddingBottom: 6,
  },
  chartTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    letterSpacing: -0.1,
  },
  legend: {
    fontSize: 11,
    color: THEME.colors.inkSecondary,
  },
  axesContainer: {
    gap: 10,
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  axisName: {
    fontSize: 11.5,
    fontWeight: "600",
    color: THEME.colors.inkPrimary,
  },
  deltaBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: THEME.radii.pill,
    borderWidth: 1,
  },
  deltaText: {
    fontSize: 9.5,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  barTrack: {
    height: 5.5,
    backgroundColor: THEME.colors.mutedSand,
    borderRadius: 3,
    overflow: "hidden",
    marginBottom: 3,
  },
  barTrackSecondary: {
    height: 5.5,
    backgroundColor: THEME.colors.mutedSand,
    borderRadius: 3,
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: 3,
  },
});
