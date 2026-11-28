import React, { useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Animated,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from "react-native";
import { THEME } from "../constants/theme";

interface ImagePeekCarouselMobileProps {
  images: string[];
  title: string;
  isVerifiedLessor?: boolean;
  isShared?: boolean;
  synergyScore?: number;
  seatOccupancy?: string;
  isShortlisted?: boolean;
  onToggleShortlist?: () => void;
}

/**
 * Swipeable property photo carousel matching website ImagePeekCarousel.tsx
 * with frosted glass badges, animated heart shortlist bounce, and slide dots.
 */
export const ImagePeekCarouselMobile: React.FC<ImagePeekCarouselMobileProps> = ({
  images,
  title,
  isVerifiedLessor = false,
  isShared = false,
  synergyScore,
  seatOccupancy,
  isShortlisted = false,
  onToggleShortlist,
}) => {
  const [slideWidth, setSlideWidth] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const heartScale = useRef(new Animated.Value(1)).current;

  const safeImages = images.length
    ? images
    : ["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop"];

  const handleScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (slideWidth <= 0) return;
    const idx = Math.round(e.nativeEvent.contentOffset.x / slideWidth);
    setCurrentIndex(Math.max(0, Math.min(safeImages.length - 1, idx)));
  };

  const handleHeartPress = () => {
    Animated.sequence([
      Animated.spring(heartScale, {
        toValue: 1.28,
        useNativeDriver: true,
        speed: 45,
        bounciness: 10,
      }),
      Animated.spring(heartScale, {
        toValue: 1,
        useNativeDriver: true,
        speed: 35,
        bounciness: 6,
      }),
    ]).start();
    onToggleShortlist?.();
  };

  return (
    <View
      style={styles.container}
      onLayout={(e) => setSlideWidth(e.nativeEvent.layout.width)}
    >
      {slideWidth > 0 && (
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handleScrollEnd}
          scrollEventThrottle={16}
        >
          {safeImages.map((uri, idx) => (
            <Image
              key={`${title}-${idx}`}
              source={{ uri }}
              style={[styles.image, { width: slideWidth }]}
              resizeMode="cover"
            />
          ))}
        </ScrollView>
      )}

      {/* Subtle bottom scrim for contrast */}
      <View pointerEvents="none" style={styles.bottomScrim} />

      {/* Top Left Floating Frosted Badges */}
      <View pointerEvents="none" style={styles.topLeftBadges}>
        {isVerifiedLessor && (
          <View style={[styles.glassPill, styles.forestGlass]}>
            <Text style={[styles.glassText, { color: THEME.colors.forest }]}>
              ✓ Verified Lessor
            </Text>
          </View>
        )}
        {isShared && synergyScore ? (
          <View style={[styles.glassPill, styles.terracottaGlass]}>
            <Text style={[styles.glassText, { color: THEME.colors.terracotta }]}>
              ✦ {synergyScore}% Synergy
            </Text>
          </View>
        ) : (
          <View style={[styles.glassPill, styles.neutralGlass]}>
            <Text style={[styles.glassText, { color: THEME.colors.inkPrimary }]}>
              Entire Flat
            </Text>
          </View>
        )}
      </View>

      {/* Top Right Wishlist Heart Button */}
      <Animated.View style={[styles.heartWrap, { transform: [{ scale: heartScale }] }]}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleHeartPress}
          style={[
            styles.heartBtn,
            isShortlisted && styles.heartBtnActive,
          ]}
        >
          <Text style={[styles.heartIcon, isShortlisted && styles.heartIconActive]}>
            {isShortlisted ? "♥" : "♡"}
          </Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Bottom Left Seat Occupancy */}
      {isShared && seatOccupancy && (
        <View pointerEvents="none" style={styles.bottomLeftPill}>
          <Text style={styles.bottomLeftText}>👥 {seatOccupancy}</Text>
        </View>
      )}

      {/* Bottom Center Micro Dots */}
      {safeImages.length > 1 && (
        <View pointerEvents="none" style={styles.dotsRow}>
          {safeImages.map((_, idx) => (
            <View
              key={idx}
              style={[
                styles.dot,
                idx === currentIndex ? styles.dotActive : styles.dotInactive,
              ]}
            />
          ))}
        </View>
      )}

      {/* Bottom Right Slide Counter */}
      {safeImages.length > 1 && (
        <View pointerEvents="none" style={styles.counterPill}>
          <Text style={styles.counterText}>
            {currentIndex + 1} / {safeImages.length}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 196,
    borderRadius: THEME.radii.lg,
    backgroundColor: THEME.colors.mutedSand,
    overflow: "hidden",
    position: "relative",
    marginBottom: 14,
  },
  image: {
    height: 196,
  },
  bottomScrim: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 48,
    backgroundColor: "rgba(28, 26, 23, 0.24)",
  },
  topLeftBadges: {
    position: "absolute",
    top: 10,
    left: 10,
    right: 50,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  glassPill: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: THEME.radii.pill,
    borderWidth: 1,
  },
  forestGlass: {
    backgroundColor: "rgba(234, 242, 238, 0.92)",
    borderColor: "rgba(44, 74, 62, 0.2)",
  },
  terracottaGlass: {
    backgroundColor: "rgba(253, 241, 238, 0.92)",
    borderColor: "rgba(189, 83, 56, 0.2)",
  },
  neutralGlass: {
    backgroundColor: "rgba(255, 255, 255, 0.88)",
    borderColor: "rgba(255, 255, 255, 0.65)",
  },
  glassText: {
    fontSize: 10.5,
    fontWeight: "700",
    letterSpacing: 0.1,
  },
  heartWrap: {
    position: "absolute",
    top: 10,
    right: 10,
  },
  heartBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(255, 255, 255, 0.88)",
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    alignItems: "center",
    justifyContent: "center",
    ...THEME.shadows.subtle,
  },
  heartBtnActive: {
    backgroundColor: THEME.colors.terracotta,
    borderColor: THEME.colors.terracotta,
  },
  heartIcon: {
    fontSize: 15,
    color: THEME.colors.inkPrimary,
    lineHeight: 18,
  },
  heartIconActive: {
    color: "#FFFFFF",
  },
  bottomLeftPill: {
    position: "absolute",
    bottom: 10,
    left: 10,
    backgroundColor: "rgba(28, 26, 23, 0.78)",
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: THEME.radii.pill,
  },
  bottomLeftText: {
    color: THEME.colors.canvas,
    fontSize: 10.5,
    fontWeight: "600",
  },
  dotsRow: {
    position: "absolute",
    bottom: 14,
    alignSelf: "center",
    flexDirection: "row",
    gap: 5,
  },
  dot: {
    height: 5,
    borderRadius: 3,
  },
  dotActive: {
    width: 14,
    backgroundColor: "#FFFFFF",
  },
  dotInactive: {
    width: 5,
    backgroundColor: "rgba(255, 255, 255, 0.55)",
  },
  counterPill: {
    position: "absolute",
    bottom: 10,
    right: 10,
    backgroundColor: "rgba(28, 26, 23, 0.76)",
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    borderRadius: THEME.radii.pill,
  },
  counterText: {
    color: THEME.colors.canvas,
    fontSize: 10,
    fontWeight: "700",
    fontVariant: ["tabular-nums"],
  },
});
