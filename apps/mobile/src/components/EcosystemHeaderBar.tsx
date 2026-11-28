import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Modal,
  TouchableWithoutFeedback,
  Animated,
  Easing,
  ScrollView,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { THEME } from "../constants/theme";

export type PortalKey =
  | "HOME"
  | "DISCOVER"
  | "ROOMMATES"
  | "DOSSIER"
  | "DEED_VERIFY"
  | "SCHEDULE"
  | "LEASE"
  | "DMP_CIMS"
  | "INSPECTION"
  | "LEDGER";

interface PortalMenuItem {
  key: PortalKey;
  label: string;
  subtitle: string;
  icon: string;
}

export const ECOSYSTEM_PORTALS: PortalMenuItem[] = [
  { key: "HOME", label: "Home Showcase", subtitle: "Hero Search & Rent Specials", icon: "✨" },
  { key: "DISCOVER", label: "Discovery Feed", subtitle: "Dhaka Spatial Map & Flats", icon: "🏠" },
  { key: "ROOMMATES", label: "Roommate Synergy", subtitle: "5-Axis Compatibility Engine", icon: "👥" },
  { key: "DOSSIER", label: "Tenancy Dossier", subtitle: "AES-256-GCM Credential Vault", icon: "🔒" },
  { key: "DEED_VERIFY", label: "Admin Deed Audit", subtitle: "Compliance Admin Only • SHA-256", icon: "📜" },
  { key: "SCHEDULE", label: "Landlord Viewing Schedule", subtitle: "Landlord Only • Inspection Slots", icon: "📅" },
  { key: "LEASE", label: "Bilingual Lease", subtitle: "বাংলা / EN Act 1991 Contract", icon: "⚖️" },
  { key: "DMP_CIMS", label: "DMP CIMS Form-2", subtitle: "Police Tenant Registration", icon: "🪪" },
  { key: "INSPECTION", label: "Move-In Audit", subtitle: "SHA-256 Condition Camera", icon: "📸" },
  { key: "LEDGER", label: "Rent Ledger", subtitle: "Cards, MFS & Statutory Receipt", icon: "💳" },
];

interface EcosystemHeaderBarProps {
  activePortal: PortalKey;
  onSelectPortal: (key: PortalKey) => void;
  topOffset: number;
}

/**
 * Sticky website-matched header bar (`RentPulse` serif logo + `Ecosystem Portals ▾` dropdown)
 * giving seamless 1-tap animated access to every website portal from mobile.
 */
export const EcosystemHeaderBar: React.FC<EcosystemHeaderBarProps> = ({
  activePortal,
  onSelectPortal,
  topOffset,
}) => {
  const [open, setOpen] = useState(false);
  const insets = useSafeAreaInsets();
  const popOpacity = useRef(new Animated.Value(0)).current;
  const popScale = useRef(new Animated.Value(0.94)).current;
  const popY = useRef(new Animated.Value(-8)).current;

  useEffect(() => {
    if (open) {
      popOpacity.setValue(0);
      popScale.setValue(0.94);
      popY.setValue(-8);
      Animated.parallel([
        Animated.timing(popOpacity, {
          toValue: 1,
          duration: 180,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.spring(popScale, {
          toValue: 1,
          useNativeDriver: true,
          speed: 26,
          bounciness: 5,
        }),
        Animated.timing(popY, {
          toValue: 0,
          duration: 200,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [open, popOpacity, popScale, popY]);

  const headerTopPad = Math.max(topOffset, insets.top);

  return (
    <>
      <View style={[styles.headerShell, { paddingTop: headerTopPad }]}>
        <View style={styles.headerRow}>
          {/* Brand Logo + Editorial Serif Wordmark */}
          <TouchableOpacity
            activeOpacity={0.82}
            onPress={() => onSelectPortal("HOME")}
            style={styles.brandTouch}
          >
            <View style={styles.logoBox}>
              <Image
                source={require("../../assets/logo.png")}
                style={styles.logoImage}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.brandText}>RentPulse</Text>
          </TouchableOpacity>

          {/* Website-Matched Ecosystem Portals Pill */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setOpen(true)}
            style={[styles.portalBtn, open && styles.portalBtnActive]}
          >
            <Text style={[styles.portalIcon, open && styles.portalTextActive]}>🧭</Text>
            <Text style={[styles.portalLabel, open && styles.portalTextActive]}>
              Portals
            </Text>
            <View style={[styles.countBadge, open && styles.countBadgeActive]}>
              <Text style={[styles.countText, open && styles.countTextActive]}>
                {ECOSYSTEM_PORTALS.length}
              </Text>
            </View>
            <Text style={[styles.chevron, open && styles.portalTextActive]}>▾</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Animated Floating Dropdown Card */}
      <Modal
        visible={open}
        transparent
        animationType="none"
        onRequestClose={() => setOpen(false)}
      >
        <TouchableWithoutFeedback onPress={() => setOpen(false)}>
          <View style={styles.modalBackdrop}>
            <TouchableWithoutFeedback>
              <Animated.View
                style={[
                  styles.dropdownCard,
                  {
                    marginTop: headerTopPad + 58,
                    opacity: popOpacity,
                    transform: [{ scale: popScale }, { translateY: popY }],
                  },
                ]}
              >
                <View style={styles.dropdownHeader}>
                  <Text style={styles.dropdownEyebrow}>ECOSYSTEM PORTALS</Text>
                  <Text style={styles.dropdownBrand}>RentPulse</Text>
                </View>

                <ScrollView style={styles.portalScroll} showsVerticalScrollIndicator={false}>
                  {ECOSYSTEM_PORTALS.map((item) => {
                    const isActive = item.key === activePortal;
                    return (
                      <TouchableOpacity
                        key={item.key}
                        activeOpacity={0.82}
                        onPress={() => {
                          setOpen(false);
                          onSelectPortal(item.key);
                        }}
                        style={[styles.portalItem, isActive && styles.portalItemActive]}
                      >
                        <View
                          style={[
                            styles.itemIconBox,
                            isActive && styles.itemIconBoxActive,
                          ]}
                        >
                          <Text style={styles.itemIcon}>{item.icon}</Text>
                        </View>
                        <View style={styles.itemTextCol}>
                          <Text
                            style={[
                              styles.itemLabel,
                              isActive && styles.itemLabelActive,
                            ]}
                          >
                            {item.label}
                          </Text>
                          <Text style={styles.itemSub}>{item.subtitle}</Text>
                        </View>
                        {isActive && <Text style={styles.activeCheck}>✓</Text>}
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>
              </Animated.View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  headerShell: {
    backgroundColor: "rgba(255, 255, 255, 0.96)",
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.hairline,
    zIndex: 20,
  },
  headerRow: {
    height: 54,
    paddingHorizontal: THEME.spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brandTouch: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logoBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: THEME.colors.forest,
    alignItems: "center",
    justifyContent: "center",
    padding: 5,
    ...THEME.shadows.subtle,
  },
  logoImage: {
    width: 22,
    height: 22,
    tintColor: "#FAF8F5",
  },
  brandText: {
    fontFamily: THEME.fonts.display,
    fontSize: 21,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    letterSpacing: -0.4,
  },
  portalBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: THEME.radii.pill,
    backgroundColor: THEME.colors.surface,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    ...THEME.shadows.subtle,
  },
  portalBtnActive: {
    backgroundColor: THEME.colors.forest,
    borderColor: THEME.colors.forest,
  },
  portalIcon: {
    fontSize: 12,
  },
  portalLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: THEME.colors.inkPrimary,
  },
  portalTextActive: {
    color: THEME.colors.canvas,
  },
  countBadge: {
    backgroundColor: THEME.colors.mutedSand,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: THEME.radii.pill,
  },
  countBadgeActive: {
    backgroundColor: "rgba(255, 255, 255, 0.22)",
  },
  countText: {
    fontSize: 10,
    fontWeight: "700",
    color: THEME.colors.inkSecondary,
    fontVariant: ["tabular-nums"],
  },
  countTextActive: {
    color: THEME.colors.canvas,
  },
  chevron: {
    fontSize: 11,
    color: THEME.colors.inkTertiary,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(28, 26, 23, 0.25)",
    alignItems: "flex-end",
    paddingHorizontal: THEME.spacing.lg,
  },
  dropdownCard: {
    width: 274,
    maxHeight: "72%",
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.xl,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    padding: 10,
    ...THEME.shadows.elevated,
  },
  dropdownHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingBottom: 8,
    marginBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.hairline,
  },
  dropdownEyebrow: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.8,
    color: THEME.colors.inkTertiary,
  },
  dropdownBrand: {
    fontSize: 10.5,
    fontWeight: "700",
    color: THEME.colors.forest,
  },
  portalScroll: {
    flexGrow: 0,
  },
  portalItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderRadius: THEME.radii.md,
    marginBottom: 2,
  },
  portalItemActive: {
    backgroundColor: THEME.colors.forestLight,
    borderWidth: 1,
    borderColor: "rgba(44, 74, 62, 0.16)",
  },
  itemIconBox: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: THEME.colors.mutedSand,
    alignItems: "center",
    justifyContent: "center",
  },
  itemIconBoxActive: {
    backgroundColor: THEME.colors.forest,
  },
  itemIcon: {
    fontSize: 14,
  },
  itemTextCol: {
    flex: 1,
  },
  itemLabel: {
    fontSize: 12.5,
    fontWeight: "600",
    color: THEME.colors.inkPrimary,
  },
  itemLabelActive: {
    color: THEME.colors.forest,
    fontWeight: "700",
  },
  itemSub: {
    fontSize: 10,
    color: THEME.colors.inkTertiary,
  },
  activeCheck: {
    fontSize: 13,
    fontWeight: "800",
    color: THEME.colors.forest,
  },
});
