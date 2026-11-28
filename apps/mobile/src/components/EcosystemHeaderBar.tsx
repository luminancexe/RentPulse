import React, { useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Modal,
  TouchableWithoutFeedback,
  Animated,
  ScrollView,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { THEME } from "../constants/theme";
import { AccountRole, PortalKey, useMobileApp } from "../context/MobileAppContext";

export type { PortalKey };

interface PortalMenuItem {
  key: PortalKey;
  label: string;
  subtitle: string;
  icon: string;
  access: "public" | AccountRole[];
}

export const ECOSYSTEM_PORTALS: PortalMenuItem[] = [
  { key: "HOME", label: "Home Showcase", subtitle: "Hero Search & Rent Specials", icon: "✨", access: "public" },
  { key: "DISCOVER", label: "Discovery Feed", subtitle: "Dhaka Spatial Map & Filters", icon: "🏠", access: "public" },
  { key: "LIST_PROPERTY", label: "List Property", subtitle: "Landlord Publishing Studio", icon: "➕", access: ["landlord"] },
  { key: "ROOMMATES", label: "Roommate Synergy", subtitle: "5-Axis Compatibility Engine", icon: "👥", access: "public" },
  { key: "DOSSIER", label: "Tenancy Dossier", subtitle: "AES-256-GCM Credential Vault", icon: "🔒", access: ["renter", "landlord", "admin"] },
  { key: "ADMIN", label: "Admin Panel", subtitle: "Moderation, KYC & Deed Audits", icon: "🛡️", access: ["admin"] },
  { key: "DEED_VERIFY", label: "Deed Anti-Fraud", subtitle: "Admin Deed Registry • SHA-256", icon: "📜", access: ["admin"] },
  { key: "SCHEDULE", label: "Viewing Schedule", subtitle: "Landlord Only • Inspection Slots", icon: "📅", access: ["landlord"] },
  { key: "LEASE", label: "Bilingual Lease", subtitle: "বাংলা / EN Act 1991 Contract", icon: "⚖️", access: ["renter", "landlord", "admin"] },
  { key: "DMP_CIMS", label: "DMP CIMS Form-2", subtitle: "Police Tenant Registration", icon: "🪪", access: ["renter", "landlord", "admin"] },
  { key: "INSPECTION", label: "Move-In Audit", subtitle: "SHA-256 Condition Camera", icon: "📸", access: ["renter", "landlord", "admin"] },
  { key: "LEDGER", label: "Rent Ledger", subtitle: "Cards, MFS & Statutory Receipt", icon: "💳", access: ["renter", "landlord", "admin"] },
  { key: "AUTH", label: "Register / Login", subtitle: "Account, Role & Demo Switcher", icon: "👤", access: "public" },
  { key: "LEGAL", label: "Legal & CIMS Info", subtitle: "Act 1991 & Privacy Architecture", icon: "📘", access: "public" },
];

export function getVisiblePortals(role?: AccountRole | null): PortalMenuItem[] {
  return ECOSYSTEM_PORTALS.filter((item) => {
    if (item.access === "public") return true;
    if (!role) return false;
    return item.access.includes(role);
  });
}

interface EcosystemHeaderBarProps {
  activePortal: PortalKey;
  onSelectPortal: (key: PortalKey) => void;
  topOffset: number;
}

export const EcosystemHeaderBar: React.FC<EcosystemHeaderBarProps> = ({
  activePortal,
  onSelectPortal,
  topOffset,
}) => {
  const { sessionUser } = useMobileApp();
  const [open, setOpen] = useState(false);
  const insets = useSafeAreaInsets();
  const popOpacity = useRef(new Animated.Value(0)).current;

  const visiblePortals = useMemo(
    () => getVisiblePortals(sessionUser?.role),
    [sessionUser?.role]
  );

  const openMenu = () => {
    setOpen(true);
    popOpacity.setValue(0);
    Animated.timing(popOpacity, {
      toValue: 1,
      duration: 130,
      useNativeDriver: true,
    }).start();
  };

  const headerTopPad = Math.max(topOffset, insets.top);

  return (
    <>
      <View style={[styles.headerShell, { paddingTop: headerTopPad }]}>
        <View style={styles.headerRow}>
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

          <View style={styles.rightCluster}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => onSelectPortal("AUTH")}
              style={styles.userPill}
            >
              <Text style={styles.userPillText} numberOfLines={1}>
                {sessionUser ? sessionUser.role.toUpperCase() : "Sign In"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={openMenu}
              style={[styles.portalBtn, open && styles.portalBtnActive]}
            >
              <Text style={[styles.portalIcon, open && styles.portalTextActive]}>🧭</Text>
              <Text style={[styles.portalLabel, open && styles.portalTextActive]}>
                Portals
              </Text>
              <View style={[styles.countBadge, open && styles.countBadgeActive]}>
                <Text style={[styles.countText, open && styles.countTextActive]}>
                  {visiblePortals.length}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>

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
                  { marginTop: headerTopPad + 58, opacity: popOpacity },
                ]}
              >
                <View style={styles.dropdownHeader}>
                  <Text style={styles.dropdownEyebrow}>
                    {sessionUser ? `${sessionUser.fullName} • ${sessionUser.role.toUpperCase()}` : "GUEST PREVIEW"}
                  </Text>
                  <Text style={styles.dropdownBrand}>RentPulse Portals</Text>
                </View>

                <ScrollView style={styles.portalScroll} showsVerticalScrollIndicator={false}>
                  {visiblePortals.map((item) => {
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
                        <View style={[styles.itemIconBox, isActive && styles.itemIconBoxActive]}>
                          <Text style={styles.itemIcon}>{item.icon}</Text>
                        </View>
                        <View style={styles.itemTextCol}>
                          <Text style={[styles.itemLabel, isActive && styles.itemLabelActive]}>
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
  brandTouch: { flexDirection: "row", alignItems: "center", gap: 8 },
  logoBox: {
    width: 30,
    height: 30,
    borderRadius: 9,
    overflow: "hidden",
    backgroundColor: THEME.colors.forestLight,
    borderWidth: 1,
    borderColor: "rgba(44, 74, 62, 0.14)",
  },
  logoImage: { width: "100%", height: "100%" },
  brandText: {
    fontFamily: THEME.fonts.display,
    fontSize: 19,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    letterSpacing: -0.3,
  },
  rightCluster: { flexDirection: "row", alignItems: "center", gap: 6 },
  userPill: {
    backgroundColor: THEME.colors.forestLight,
    borderRadius: THEME.radii.pill,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },
  userPillText: { fontSize: 10.5, fontWeight: "700", color: THEME.colors.forest },
  portalBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: THEME.colors.surface,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    borderRadius: THEME.radii.pill,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  portalBtnActive: { backgroundColor: THEME.colors.forest, borderColor: THEME.colors.forest },
  portalIcon: { fontSize: 12 },
  portalLabel: { fontSize: 11.5, fontWeight: "700", color: THEME.colors.inkPrimary },
  portalTextActive: { color: THEME.colors.canvas },
  countBadge: {
    backgroundColor: THEME.colors.mutedSand,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 10,
  },
  countBadgeActive: { backgroundColor: "rgba(255, 255, 255, 0.22)" },
  countText: { fontSize: 10, fontWeight: "700", color: THEME.colors.forest },
  countTextActive: { color: THEME.colors.canvas },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(28, 26, 23, 0.35)",
    alignItems: "flex-end",
    paddingHorizontal: THEME.spacing.lg,
  },
  dropdownCard: {
    width: 315,
    maxHeight: "76%",
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.xxl,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    overflow: "hidden",
    ...THEME.shadows.card,
  },
  dropdownHeader: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.hairline,
    backgroundColor: THEME.colors.surfaceSubtle,
  },
  dropdownEyebrow: {
    fontSize: 9.5,
    fontWeight: "700",
    color: THEME.colors.forest,
    letterSpacing: 0.4,
  },
  dropdownBrand: {
    fontFamily: THEME.fonts.display,
    fontSize: 18,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginTop: 2,
  },
  portalScroll: { padding: 8 },
  portalItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 9,
    borderRadius: THEME.radii.lg,
    marginBottom: 4,
  },
  portalItemActive: { backgroundColor: THEME.colors.forest },
  itemIconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: THEME.colors.mutedSand,
    alignItems: "center",
    justifyContent: "center",
  },
  itemIconBoxActive: { backgroundColor: "rgba(255, 255, 255, 0.2)" },
  itemIcon: { fontSize: 15 },
  itemTextCol: { flex: 1 },
  itemLabel: { fontSize: 13, fontWeight: "700", color: THEME.colors.inkPrimary },
  itemLabelActive: { color: THEME.colors.canvas },
  itemSub: { fontSize: 10.5, color: THEME.colors.inkSecondary, marginTop: 1 },
  activeCheck: { fontSize: 14, fontWeight: "800", color: THEME.colors.canvas },
});
