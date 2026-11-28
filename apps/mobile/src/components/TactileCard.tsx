import React from "react";
import { View, StyleSheet, ViewStyle, StyleProp } from "react-native";
import { THEME } from "../constants/theme";

interface EditorialCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  backgroundColor?: string;
  borderColor?: string;
  hasShadow?: boolean;
}

const TactileCardInner: React.FC<EditorialCardProps> = ({
  children,
  style,
  backgroundColor = THEME.colors.surface,
  borderColor = THEME.colors.hairline,
  hasShadow = true,
}) => {
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor,
          borderColor,
        },
        hasShadow && styles.shadow,
        style,
      ]}
    >
      {children}
    </View>
  );
};

export const TactileCard = React.memo(TactileCardInner);
export const EditorialCard = TactileCard;

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: THEME.radii.xl,
    padding: THEME.spacing.lg,
    marginVertical: THEME.spacing.sm,
    backgroundColor: THEME.colors.surface,
  },
  shadow: {
    ...THEME.shadows.card,
  },
});
