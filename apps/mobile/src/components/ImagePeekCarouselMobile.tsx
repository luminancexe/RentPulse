import React, { useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Animated,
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

export function optimizeMobileImageUrl(uri: string): string {
  if (!uri) return "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=75&w=640&auto=format&fit=crop";
  if (uri.includes("images.unsplash.com")) {
    return uri.replace(/([?&])w=\d+/g, "$1w=640").replace(/([?&])q=\d+/g, "$1q=75");
  }
  return uri;
}

/**
 * Lightweight, zero-jank property photo viewer optimized for Android FlatList recycling:
 * renders one compressed image at a time with instant next/prev controls instead of nesting
 * eager horizontal ScrollViews that steal vertical scroll gestures.
 */
const ImagePeekCarouselInner: React.FC<ImagePeekCarouselMobileProps> = ({
  images,
  isVerifiedLessor = false,
  isShared = false,
  synergyScore,
  seatOccupancy,
  isShortlisted = false,
  onToggleShortlist,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const heartScale = useRef(new Animated.Value(1)).current;

  const safeImages = images.length
    ? images
    : ["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=75&w=640&auto=format&fit=crop"];

  const activeUri = optimizeMobileImageUrl(safeImages[currentIndex % safeImages.length]);

  const handleHeartPress = () => {
    Animated.sequence([
      Animated.timing(heartScale, {
        toValue: 1.24,
        duration: 95,
        useNativeDriver: true,
      }),
      Animated.timing(heartScale, {
        toValue: 1,
        duration: 110,
        useNativeDriver: true,
      }),
    ]).start();
    onToggleShortlist?.();
  };

  const stepPhoto = (delta: number) => {
    if (safeImages.length <= 1) return;
    setCurrentIndex((prev) => (prev + delta + safeImages.length) % safeImages.length);
  };

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: activeUri }}
        style={styles.image}
        resizeMode="cover"
        fadeDuration={80}
      />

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
          style={[styles.heartBtn, isShortlisted && styles.heartBtnActive]}
        >
          <Text style={[styles.heartIcon, isShortlisted && styles.heartIconActive]}>
            {isShortlisted ? "♥" : "♡"}
          </Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Lightweight Prev / Next Peek Arrows */}
      {safeImages.length > 1 && (
        <>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => stepPhoto(-1)}
            style={[styles.peekArrow, styles.peekLeft]}
          >
            <Text style={styles.peekArrowText}>‹</Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => stepPhoto(1)}
            style={[styles.peekArrow, styles.peekRight]}
          >
            <Text style={styles.peekArrowText}>›</Text>
          </TouchableOpacity>
        </>
      )}

      {isShared && seatOccupancy && (
        <View pointerEvents="none" style={styles.bottomLeftPill}>
          <Text style={styles.bottomLeftText}>👥 {seatOccupancy}</Text>
        </View>
      )}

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

export const ImagePeekCarouselMobile = React.memo(ImagePeekCarouselInner);

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 190,
    borderRadius: THEME.radii.lg,
    backgroundColor: THEME.colors.mutedSand,
    overflow: "hidden",
    position: "relative",
    marginBottom: 12,
  },
  image: {
    width: "100%",
    height: 190,
  },
  bottomScrim: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 46,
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
    backgroundColor: "rgba(234, 242, 238, 0.94)",
    borderColor: "rgba(44, 74, 62, 0.22)",
  },
  terracottaGlass: {
    backgroundColor: "rgba(253, 241, 238, 0.94)",
    borderColor: "rgba(189, 83, 56, 0.22)",
  },
  neutralGlass: {
    backgroundColor: "rgba(255, 255, 255, 0.90)",
    borderColor: "rgba(255, 255, 255, 0.7)",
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
    backgroundColor: "rgba(255, 255, 255, 0.90)",
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    alignItems: "center",
    justifyContent: "center",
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
  peekArrow: {
    position: "absolute",
    top: "50%",
    marginTop: -16,
    width: 28,
    height: 32,
    borderRadius: 14,
    backgroundColor: "rgba(28, 26, 23, 0.45)",
    alignItems: "center",
    justifyContent: "center",
  },
  peekLeft: {
    left: 8,
  },
  peekRight: {
    right: 8,
  },
  peekArrowText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
    lineHeight: 20,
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
