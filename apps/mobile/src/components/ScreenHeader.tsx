import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { THEME } from "../constants/theme";
import { GlassBadge, BadgeVariant } from "./BadgePill";

interface ScreenHeaderProps {
  title: string;
  subtitle: string;
  badgeLabel: string;
  badgeVariant?: BadgeVariant;
  eyebrow?: string;
  isBrand?: boolean;
}

/**
 * Shared editorial screen header matching website hero typography
 * (Fraunces/Georgia display headline + micro-eyebrow + GlassBadge).
 */
export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  subtitle,
  badgeLabel,
  badgeVariant = "forest",
  eyebrow,
  isBrand = false,
}) => {
  return (
    <View style={styles.container}>
      {eyebrow && (
        <View style={styles.eyebrowRow}>
          <Text style={styles.eyebrowText}>{eyebrow}</Text>
        </View>
      )}
      <View style={styles.header}>
        <View style={styles.textColumn}>
          <Text style={isBrand ? styles.brandTitle : styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
        <GlassBadge
          label={badgeLabel}
          variant={badgeVariant}
          size="sm"
          style={styles.badge}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: THEME.spacing.md,
  },
  eyebrowRow: {
    marginBottom: 4,
  },
  eyebrowText: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.1,
    textTransform: "uppercase",
    color: THEME.colors.forest,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
  },
  textColumn: {
    flex: 1,
  },
  brandTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 27,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    letterSpacing: -0.4,
  },
  title: {
    fontFamily: THEME.fonts.display,
    fontSize: 24,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 12.5,
    color: THEME.colors.inkSecondary,
    fontWeight: "500",
    marginTop: 3,
    lineHeight: 17,
  },
  badge: {
    flexShrink: 0,
    marginTop: 3,
  },
});
