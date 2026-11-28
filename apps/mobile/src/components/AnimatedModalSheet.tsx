import React, { useEffect, useRef } from "react";
import {
  Modal,
  View,
  StyleSheet,
  Animated,
  Easing,
  TouchableWithoutFeedback,
  ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { THEME } from "../constants/theme";

interface AnimatedModalSheetProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  contentStyle?: ViewStyle;
}

/**
 * Editorial bottom-sheet modal with native-driver backdrop fade
 * and cubic ease-out slide-up physics + safe bottom padding.
 */
export const AnimatedModalSheet: React.FC<AnimatedModalSheetProps> = ({
  visible,
  onClose,
  children,
  contentStyle,
}) => {
  const insets = useSafeAreaInsets();
  const backdropOpacity = useRef(new Animated.Value(0)).current;
  const sheetTranslateY = useRef(new Animated.Value(60)).current;

  useEffect(() => {
    if (visible) {
      backdropOpacity.setValue(0);
      sheetTranslateY.setValue(60);
      Animated.parallel([
        Animated.timing(backdropOpacity, {
          toValue: 1,
          duration: 220,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(sheetTranslateY, {
          toValue: 0,
          duration: 280,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible, backdropOpacity, sheetTranslateY]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <View style={styles.root}>
        <TouchableWithoutFeedback onPress={onClose}>
          <Animated.View
            style={[styles.backdrop, { opacity: backdropOpacity }]}
          />
        </TouchableWithoutFeedback>

        <Animated.View
          style={[
            styles.sheet,
            {
              paddingBottom: Math.max(insets.bottom + 14, THEME.spacing.xl),
              transform: [{ translateY: sheetTranslateY }],
            },
            contentStyle,
          ]}
        >
          <View style={styles.handle} />
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(28, 26, 23, 0.48)",
  },
  sheet: {
    backgroundColor: THEME.colors.surface,
    borderTopLeftRadius: THEME.radii.xxl,
    borderTopRightRadius: THEME.radii.xxl,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    paddingHorizontal: THEME.spacing.xl,
    paddingTop: THEME.spacing.md,
    maxHeight: "88%",
    ...THEME.shadows.drawer,
  },
  handle: {
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: THEME.colors.hairlineHover,
    alignSelf: "center",
    marginBottom: 14,
  },
});
