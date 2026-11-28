import React from "react";
import { View, Text, StyleSheet, ViewStyle, TextStyle, StyleProp } from "react-native";
import { THEME } from "../constants/theme";

export type BadgeVariant =
  | "mint"
  | "forest"
  | "terracotta"
  | "peach"
  | "blue"
  | "lavender"
  | "yellow"
  | "neutral"
  | "outline";

interface GlassBadgeProps {
  label: string;
  variant?: BadgeVariant;
  size?: "sm" | "md";
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  icon?: React.ReactNode;
}

export const BadgePill: React.FC<GlassBadgeProps> = ({
  label,
  variant = "neutral",
  size = "md",
  style,
  textStyle,
  icon,
}) => {
  const getColors = (): { bg: string; text: string; border: string } => {
    switch (variant) {
      case "mint":
      case "forest":
        return {
          bg: THEME.colors.forestLight,
          text: THEME.colors.forest,
          border: "rgba(44, 74, 62, 0.15)",
        };
      case "peach":
      case "terracotta":
        return {
          bg: THEME.colors.terracottaLight,
          text: THEME.colors.terracotta,
          border: "rgba(189, 83, 56, 0.15)",
        };
      case "blue":
        return {
          bg: THEME.colors.accentBlueLight,
          text: THEME.colors.accentBlue,
          border: "rgba(0, 132, 255, 0.15)",
        };
      case "yellow":
        return {
          bg: THEME.colors.accentAmberLight,
          text: THEME.colors.accentAmber,
          border: "rgba(217, 119, 6, 0.15)",
        };
      case "lavender":
        return {
          bg: THEME.colors.accentPurpleLight,
          text: THEME.colors.accentPurple,
          border: "rgba(124, 58, 237, 0.15)",
        };
      case "outline":
        return {
          bg: "transparent",
          text: THEME.colors.inkSecondary,
          border: THEME.colors.hairline,
        };
      case "neutral":
      default:
        return {
          bg: THEME.colors.mutedSand,
          text: THEME.colors.inkPrimary,
          border: THEME.colors.hairline,
        };
    }
  };

  const colors = getColors();
  const isSm = size === "sm";

  return (
    <View
      style={[
        styles.pill,
        {
          backgroundColor: colors.bg,
          borderColor: colors.border,
          paddingVertical: isSm ? 3.5 : 5,
          paddingHorizontal: isSm ? 8 : 12,
        },
        style,
      ]}
    >
      {icon}
      <Text
        style={[
          styles.text,
          {
            color: colors.text,
            fontSize: isSm ? 10.5 : 12,
          },
          textStyle,
        ]}
      >
        {label}
      </Text>
    </View>
  );
};

export const GlassBadge = BadgePill;

const styles = StyleSheet.create({
  pill: {
    borderRadius: THEME.radii.pill,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    alignSelf: "flex-start",
  },
  text: {
    fontWeight: "600",
    letterSpacing: 0.15,
  },
});
