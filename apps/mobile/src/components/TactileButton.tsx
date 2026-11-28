import React, { useRef } from "react";
import {
  TouchableOpacity,
  Animated,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  StyleProp,
} from "react-native";
import { THEME } from "../constants/theme";

interface EditorialButtonProps {
  label: string;
  onPress: () => void;
  variant?:
    | "primary"
    | "secondary"
    | "forest"
    | "terracotta"
    | "mint"
    | "blue"
    | "outline"
    | "ghost";
  size?: "sm" | "md" | "lg";
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  disabled?: boolean;
  icon?: React.ReactNode;
}

export const TactileButton: React.FC<EditorialButtonProps> = ({
  label,
  onPress,
  variant = "primary",
  size = "md",
  style,
  textStyle,
  disabled = false,
  icon,
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.96,
      useNativeDriver: true,
      speed: 45,
      bounciness: 4,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 35,
      bounciness: 6,
    }).start();
  };

  const getBackgroundColor = () => {
    if (disabled) return THEME.colors.mutedSand;
    switch (variant) {
      case "primary":
      case "forest":
        return THEME.colors.forest;
      case "blue":
        return THEME.colors.electricBlue;
      case "terracotta":
        return THEME.colors.terracotta;
      case "mint":
        return THEME.colors.forestLight;
      case "secondary":
        return THEME.colors.surface;
      case "outline":
      case "ghost":
        return "transparent";
      default:
        return THEME.colors.forest;
    }
  };

  const getTextColor = () => {
    if (disabled) return THEME.colors.inkTertiary;
    switch (variant) {
      case "primary":
      case "forest":
      case "terracotta":
      case "blue":
        return "#FFFFFF";
      case "mint":
        return THEME.colors.forest;
      case "secondary":
      case "outline":
      case "ghost":
      default:
        return THEME.colors.inkPrimary;
    }
  };

  const getBorderColor = () => {
    if (disabled) return "transparent";
    switch (variant) {
      case "secondary":
      case "outline":
        return THEME.colors.hairline;
      case "mint":
        return "rgba(44, 74, 62, 0.16)";
      default:
        return "transparent";
    }
  };

  const getPadding = () => {
    switch (size) {
      case "sm":
        return { paddingVertical: 8, paddingHorizontal: 14, fontSize: 12 };
      case "lg":
        return { paddingVertical: 14, paddingHorizontal: 24, fontSize: 14.5 };
      case "md":
      default:
        return { paddingVertical: 11, paddingHorizontal: 18, fontSize: 13.5 };
    }
  };

  const paddingInfo = getPadding();
  const hasShadow =
    (variant === "primary" || variant === "forest" || variant === "blue") &&
    !disabled;

  return (
    <Animated.View style={[{ transform: [{ scale: scaleAnim }] }, style]}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        style={[
          styles.base,
          {
            backgroundColor: getBackgroundColor(),
            borderColor: getBorderColor(),
            borderWidth:
              variant === "secondary" || variant === "outline" || variant === "mint"
                ? 1
                : 0,
            paddingVertical: paddingInfo.paddingVertical,
            paddingHorizontal: paddingInfo.paddingHorizontal,
          },
          hasShadow && styles.ambientShadow,
        ]}
      >
        {icon}
        <Text
          style={[
            styles.label,
            {
              color: getTextColor(),
              fontSize: paddingInfo.fontSize,
            },
            textStyle,
          ]}
        >
          {label}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

export const EditorialButton = TactileButton;

const styles = StyleSheet.create({
  base: {
    borderRadius: THEME.radii.pill,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  ambientShadow: {
    ...THEME.shadows.subtle,
  },
  label: {
    fontWeight: "600",
    letterSpacing: 0.1,
  },
});
