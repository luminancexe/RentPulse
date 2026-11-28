import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { THEME } from "../constants/theme";
import { DHAKA_THANAS } from "../data/ecosystemData";
import { PortalKey, useMobileApp } from "../context/MobileAppContext";
import { EditorialCard } from "../components/TactileCard";
import { EditorialButton } from "../components/TactileButton";
import { GlassBadge } from "../components/BadgePill";
import { ScreenHeader } from "../components/ScreenHeader";
import { MobileRoleGate } from "../components/MobileRoleGate";

interface DmpCimsScreenProps {
  onNavigatePortal?: (portal: PortalKey) => void;
}

/**
 * DMP Citizen Information Management System (CIMS Form-2)
 * matching apps/web/app/police-verification/page.tsx.
 */
export const DmpCimsScreen: React.FC<DmpCimsScreenProps> = ({ onNavigatePortal }) => {
  const { sessionUser } = useMobileApp();
  const [selectedThana, setSelectedThana] = useState(DHAKA_THANAS[0]);
  const [trackingId, setTrackingId] = useState("DMP-CIMS-2026-882190");

  const handleSyncDossier = () => {
    setTrackingId(`DMP-CIMS-2026-${Math.floor(100000 + Math.random() * 899999)}`);
    Alert.alert(
      "Dossier Synced",
      `Tenant credentials pulled from Encrypted Dossier Vault for ${selectedThana.name}.`
    );
  };

  return (
    <MobileRoleGate
      allowedRoles={["renter", "landlord", "admin"]}
      title="Sign In to Open DMP CIMS Gateway"
      description="Form-2 citizen police verification fields contain private NID and guardian records restricted to signed-in RentPulse accounts."
      badgeText="Private Form-2"
      onNavigatePortal={onNavigatePortal}
    >
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <ScreenHeader
        eyebrow="DHAKA METROPOLITAN POLICE (ডিএমপি) STATUTORY COMPLIANCE"
        title="DMP CIMS Form-2"
        subtitle="Autofill mandatory Form-2 citizen registration directly from your Dossier Vault."
        badgeLabel="100% Complete"
      />

      {/* Jurisdiction Selector */}
      <Text style={styles.label}>Select Jurisdiction Thana ({selectedThana.zone}):</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.thanaScroll}
        contentContainerStyle={styles.thanaRow}
      >
        {DHAKA_THANAS.map((th) => {
          const active = th.id === selectedThana.id;
          return (
            <TouchableOpacity
              key={th.id}
              activeOpacity={0.85}
              onPress={() => setSelectedThana(th)}
            >
              <GlassBadge
                label={th.name}
                variant={active ? "forest" : "neutral"}
              />
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Official DMP Form-2 Card */}
      <EditorialCard style={styles.formCard}>
        <View style={styles.formHeader}>
          <Text style={styles.dmpTitle}>ঢাকা মেট্রোপলিটন পুলিশ (DMP)</Text>
          <Text style={styles.formTitle}>নাগরিক তথ্য সংগ্রহ ফরম (ভাড়াটিয়া নিবন্ধন)</Text>
          <Text style={styles.formCode}>ফরম নং-২ • Tracking ID: {trackingId}</Text>
          <Text style={styles.thanaLine}>থানা: {selectedThana.name}</Text>
        </View>

        <View style={styles.sectionBlock}>
          <Text style={styles.secHeading}>১. ভাড়াটিয়ার ব্যক্তিগত বিবরণ (Tenant Profile)</Text>
          <View style={styles.row}>
            <Text style={styles.k}>পূর্ণ নাম:</Text>
            <Text style={styles.v}>
              {sessionUser?.role === "renter" ? sessionUser.fullName : "Dr. Farhana Yasmin"}
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.k}>জাতীয় পরিচয়পত্র (NID):</Text>
            <Text style={styles.vMono}>5912384920418932</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.k}>জন্ম তারিখ ও মোবাইল:</Text>
            <Text style={styles.v}>1996-05-14 • +880 1711-234567</Text>
          </View>
        </View>

        <View style={styles.sectionBlock}>
          <Text style={styles.secHeading}>২. কর্মক্ষেত্র ও স্থায়ী ঠিকানা (Occupation & Home)</Text>
          <View style={styles.row}>
            <Text style={styles.k}>প্রতিষ্ঠান:</Text>
            <Text style={styles.v}>North South University / Medical</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.k}>স্থায়ী ঠিকানা:</Text>
            <Text style={styles.v}>Madhupur, Tangail-1996</Text>
          </View>
        </View>

        <View style={styles.sectionBlock}>
          <Text style={styles.secHeading}>৩. বর্তমান ভাড়াকৃত বাসা ও মালিক (Residence)</Text>
          <View style={styles.row}>
            <Text style={styles.k}>ঠিকানা:</Text>
            <Text style={styles.v}>Flat 5-B, House 42, Road 8A, Dhanmondi</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.k}>বাড়িওয়ালা:</Text>
            <Text style={styles.v}>Alhaj Rafiqul Islam (+880 1711-892341)</Text>
          </View>
        </View>

        <View style={styles.btnRow}>
          <EditorialButton
            label="✦ Sync From Dossier"
            size="sm"
            variant="outline"
            onPress={handleSyncDossier}
            style={{ flex: 1 }}
          />
          <EditorialButton
            label="🖨️ Print Form-2"
            size="sm"
            variant="primary"
            onPress={() =>
              Alert.alert(
                "Form-2 Ready for Thana",
                `DMP CIMS Form-2 (${trackingId}) prepared for submission at ${selectedThana.name}.`
              )
            }
            style={{ flex: 1 }}
          />
        </View>
      </EditorialCard>
    </ScrollView>
    </MobileRoleGate>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: THEME.colors.canvas,
  },
  content: {
    paddingHorizontal: THEME.spacing.lg,
    paddingTop: THEME.spacing.md,
    paddingBottom: 42,
  },
  label: {
    fontSize: 11.5,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginBottom: 8,
  },
  thanaScroll: {
    marginBottom: 14,
  },
  thanaRow: {
    gap: 8,
    paddingVertical: 2,
  },
  formCard: {
    marginBottom: 16,
  },
  formHeader: {
    alignItems: "center",
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.hairline,
    marginBottom: 12,
  },
  dmpTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: THEME.colors.inkSecondary,
  },
  formTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 17,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    textAlign: "center",
    marginTop: 2,
  },
  formCode: {
    fontSize: 11,
    fontFamily: THEME.fonts.mono,
    fontWeight: "700",
    color: THEME.colors.forest,
    marginTop: 3,
  },
  thanaLine: {
    fontSize: 11.5,
    color: THEME.colors.inkSecondary,
    marginTop: 2,
  },
  sectionBlock: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    borderRadius: THEME.radii.md,
    padding: 10,
    marginBottom: 10,
    gap: 4,
  },
  secHeading: {
    fontSize: 11,
    fontWeight: "700",
    color: THEME.colors.forest,
    marginBottom: 4,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  k: {
    fontSize: 11,
    color: THEME.colors.inkTertiary,
  },
  v: {
    fontSize: 11.5,
    fontWeight: "600",
    color: THEME.colors.inkPrimary,
    flex: 1,
    textAlign: "right",
  },
  vMono: {
    fontSize: 11.5,
    fontFamily: THEME.fonts.mono,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
  },
  btnRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 6,
  },
});
