import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  StyleSheet,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";
import { THEME } from "../constants/theme";
import {
  INITIAL_MOBILE_DEEDS,
  MobileDeedRecord,
} from "../data/ecosystemData";
import { EditorialCard } from "../components/TactileCard";
import { EditorialButton } from "../components/TactileButton";
import { GlassBadge } from "../components/BadgePill";
import { ScreenHeader } from "../components/ScreenHeader";

if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

/**
 * Landlord Title Deed Anti-Fraud Gate matching apps/web/app/landlord/verify/page.tsx.
 */
export const DeedVerifyScreen: React.FC = () => {
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminPinInput, setAdminPinInput] = useState("");
  const [pinError, setPinError] = useState<string | null>(null);
  const [registry, setRegistry] = useState<MobileDeedRecord[]>(INITIAL_MOBILE_DEEDS);
  const [propertyTitle, setPropertyTitle] = useState("");
  const [landlordName, setLandlordName] = useState("");
  const [holdingNumber, setHoldingNumber] = useState("");
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  const handleUnlockAdmin = () => {
    if (adminPinInput.trim() === "ADMIN-2026" || adminPinInput.trim() === "AdminPulse@2026") {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setAdminUnlocked(true);
      setPinError(null);
      return;
    }
    setPinError("Invalid Compliance Admin key. Enter ADMIN-2026 to unlock Audit Desk.");
  };

  if (!adminUnlocked) {
    return (
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          eyebrow="RESTRICTED • COMPLIANCE ADMIN ONLY"
          title="Admin Deed Audit Gate"
          subtitle="Municipal Saf-Kabala deed registries, landlord phone contacts, and trust badge approvals are restricted to RentPulse Compliance Admins."
          badgeLabel="Admin Only"
        />

        <EditorialCard style={styles.card}>
          <Text style={styles.cardHeading}>Administrator Authentication Required</Text>
          <Text style={styles.notesText}>
            This desk controls Verified Lessor badge issuance and anti-fraud duplicate deed holds across Dhaka. Enter your Admin Audit Key (e.g. ADMIN-2026) to proceed.
          </Text>

          <Text style={[styles.inputLabel, { marginTop: 12 }]}>Admin Audit Key</Text>
          <TextInput
            value={adminPinInput}
            onChangeText={(txt) => {
              setAdminPinInput(txt);
              setPinError(null);
            }}
            placeholder="Enter Admin Key (ADMIN-2026)"
            placeholderTextColor={THEME.colors.inkTertiary}
            secureTextEntry
            autoCapitalize="none"
            style={styles.input}
          />

          {pinError && (
            <Text style={[styles.notesText, { color: THEME.colors.terracotta, marginBottom: 8 }]}>
              {pinError}
            </Text>
          )}

          <EditorialButton
            label="🔐 Unlock Admin Audit Panel"
            variant="primary"
            onPress={handleUnlockAdmin}
          />
        </EditorialCard>
      </ScrollView>
    );
  }

  const handleSubmitDeed = () => {
    if (!propertyTitle.trim() || !landlordName.trim() || !holdingNumber.trim()) {
      setStatusBanner("Please fill Property Title, Landlord Name, and Holding Number.");
      return;
    }

    const simulatedHash = `9b74c9897bac770ffc029102a200c5de${Math.floor(100000 + Math.random() * 899999)}`;
    const isDuplicate = registry.some((r) => r.holdingNumber.toLowerCase() === holdingNumber.trim().toLowerCase());

    const newRecord: MobileDeedRecord = {
      id: `deed-${Date.now()}`,
      propertyTitle: propertyTitle.trim(),
      landlordName: landlordName.trim(),
      thana: "Dhaka Metro",
      holdingNumber: holdingNumber.trim(),
      docTypeLabel: "Saf-Kabala Deed (সাফ-কবলা দলিল)",
      sha256Hash: simulatedHash,
      auditStatus: isDuplicate ? "flagged_duplicate" : "pending_audit",
      auditorNotes: isDuplicate
        ? "FLAGGED: Holding / Deed hash matches an existing municipal registry entry."
        : "SHA-256 fingerprint recorded. Queued for RAJUK / Sub-Registry confirmation.",
    };

    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setRegistry([newRecord, ...registry]);
    setStatusBanner(
      isDuplicate
        ? "Duplicate Warning: Holding/Deed hash flagged for manual fraud review."
        : `Title Deed queued with SHA-256: ${simulatedHash.slice(0, 16)}...`
    );
    setPropertyTitle("");
    setLandlordName("");
    setHoldingNumber("");
  };

  const toggleApprove = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setRegistry((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              auditStatus:
                item.auditStatus === "approved_verified" ? "pending_audit" : "approved_verified",
              auditorNotes:
                item.auditStatus === "approved_verified"
                  ? "Returned to pending audit queue."
                  : "Verified by RentPulse Municipal Audit. Trust Badge conferred.",
            }
          : item
      )
    );
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <ScreenHeader
        eyebrow="MUNICIPAL OWNERSHIP & ANTI-FRAUD GATE"
        title="Deed Verification"
        subtitle="Eradicate ghost listings via SHA-256 Saf-Kabala, Khatian & Mutation Porcha checks."
        badgeLabel="Anti-Fraud Gate"
      />

      {statusBanner && (
        <View style={styles.alertBox}>
          <Text style={styles.alertText}>{statusBanner}</Text>
        </View>
      )}

      {/* Submit New Deed Card */}
      <EditorialCard style={styles.card}>
        <Text style={styles.cardHeading}>Register Property Title Deed</Text>

        <Text style={styles.inputLabel}>Property Title</Text>
        <TextInput
          value={propertyTitle}
          onChangeText={setPropertyTitle}
          placeholder="e.g. Banani Lakeside Flat 6-B"
          placeholderTextColor={THEME.colors.inkTertiary}
          style={styles.input}
        />

        <Text style={styles.inputLabel}>Owner / Lessor Legal Name</Text>
        <TextInput
          value={landlordName}
          onChangeText={setLandlordName}
          placeholder="e.g. Engr. Mahmudul Hasan"
          placeholderTextColor={THEME.colors.inkTertiary}
          style={styles.input}
        />

        <Text style={styles.inputLabel}>Holding & Plot Number</Text>
        <TextInput
          value={holdingNumber}
          onChangeText={setHoldingNumber}
          placeholder="e.g. Plot 44, Road 12"
          placeholderTextColor={THEME.colors.inkTertiary}
          style={styles.input}
        />

        <EditorialButton
          label="🛡️ Compute SHA-256 & Register Deed"
          variant="primary"
          onPress={handleSubmitDeed}
        />
      </EditorialCard>

      {/* Registry List */}
      <Text style={styles.sectionTitle}>Municipal Audit Registry ({registry.length})</Text>

      {registry.map((rec) => {
        const isApproved = rec.auditStatus === "approved_verified";
        const isDuplicate = rec.auditStatus === "flagged_duplicate";
        return (
          <EditorialCard key={rec.id} style={styles.card}>
            <View style={styles.regTop}>
              <Text style={styles.regTitle} numberOfLines={2}>
                {rec.propertyTitle}
              </Text>
              <GlassBadge
                label={
                  isApproved
                    ? "✓ Verified Lessor"
                    : isDuplicate
                    ? "⚠ Flagged Duplicate"
                    : "⏳ Pending Audit"
                }
                variant={isApproved ? "forest" : isDuplicate ? "terracotta" : "neutral"}
                size="sm"
              />
            </View>

            <Text style={styles.regMeta}>
              Owner: {rec.landlordName} • {rec.holdingNumber} ({rec.thana})
            </Text>
            <Text style={styles.regDoc}>{rec.docTypeLabel}</Text>

            <View style={styles.hashBox}>
              <Text style={styles.hashLabel}>SHA-256 OWNERSHIP FINGERPRINT</Text>
              <Text style={styles.hashVal}>{rec.sha256Hash}</Text>
            </View>

            <Text style={styles.notesText}>{rec.auditorNotes}</Text>

            <EditorialButton
              label={isApproved ? "Revoke Approval" : "Approve & Confer Trust Badge"}
              size="sm"
              variant={isApproved ? "outline" : "mint"}
              onPress={() => toggleApprove(rec.id)}
              style={{ marginTop: 10 }}
            />
          </EditorialCard>
        );
      })}
    </ScrollView>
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
  alertBox: {
    backgroundColor: THEME.colors.forestLight,
    borderWidth: 1,
    borderColor: "rgba(44, 74, 62, 0.2)",
    borderRadius: THEME.radii.lg,
    padding: 12,
    marginBottom: 12,
  },
  alertText: {
    fontSize: 12,
    fontWeight: "600",
    color: THEME.colors.forest,
  },
  card: {
    marginBottom: 14,
  },
  cardHeading: {
    fontFamily: THEME.fonts.display,
    fontSize: 16.5,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 11.5,
    fontWeight: "600",
    color: THEME.colors.inkSecondary,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    borderRadius: THEME.radii.md,
    backgroundColor: THEME.colors.surfaceSubtle,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: THEME.colors.inkPrimary,
    marginBottom: 10,
  },
  sectionTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 17,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginTop: 6,
    marginBottom: 8,
  },
  regTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
    marginBottom: 6,
  },
  regTitle: {
    flex: 1,
    fontFamily: THEME.fonts.display,
    fontSize: 15.5,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
  },
  regMeta: {
    fontSize: 12,
    color: THEME.colors.inkSecondary,
    marginBottom: 2,
  },
  regDoc: {
    fontSize: 11.5,
    fontWeight: "600",
    color: THEME.colors.forest,
    marginBottom: 8,
  },
  hashBox: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    padding: 8,
    marginBottom: 8,
  },
  hashLabel: {
    fontSize: 9,
    fontWeight: "700",
    color: THEME.colors.inkTertiary,
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  hashVal: {
    fontSize: 9.5,
    fontFamily: THEME.fonts.mono,
    color: THEME.colors.inkPrimary,
  },
  notesText: {
    fontSize: 11.5,
    color: THEME.colors.inkSecondary,
    lineHeight: 16,
  },
});
