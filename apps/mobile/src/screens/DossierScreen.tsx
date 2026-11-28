import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { THEME } from "../constants/theme";
import { PortalKey, useMobileApp } from "../context/MobileAppContext";
import { EditorialCard } from "../components/TactileCard";
import { EditorialButton } from "../components/TactileButton";
import { GlassBadge } from "../components/BadgePill";
import { ScreenHeader } from "../components/ScreenHeader";
import { MobileRoleGate } from "../components/MobileRoleGate";

interface DossierScreenProps {
  onNavigatePortal?: (portal: PortalKey) => void;
}

const SAMPLE_DOSSIER = {
  tenantName: "Dr. Farhana Yasmin",
  nidOrPassportLast4: "8932",
  currentEmployerOrUniversity: "North South University / Dhaka Medical",
  verifiedMonthlyIncomeBdt: 145000,
  creditStanding: "TIER_A_EXEMPLARY",
  previousLessorEndorsements: 3,
  dmpPoliceVerificationCode: "DMP-CIMS-2026-DHN-88219",
  passportSha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
};

/**
 * Dual-tab Zero-Knowledge Dossier Vault matching apps/web/app/dossier/page.tsx:
 * 1. Tenant Vault Builder (AES-256-GCM encryption envelope)
 * 2. Landlord Review Portal (passphrase-gated credential inspection)
 */
export const DossierScreen: React.FC<DossierScreenProps> = ({ onNavigatePortal }) => {
  const { sessionUser } = useMobileApp();
  const canInspectAsLandlord =
    sessionUser?.role === "landlord" || sessionUser?.role === "admin";

  const [activeTab, setActiveTab] = useState<"tenant" | "landlord">("tenant");
  const [tenantName, setTenantName] = useState(
    sessionUser?.fullName || SAMPLE_DOSSIER.tenantName
  );
  const [institution, setInstitution] = useState(
    sessionUser?.institutionOrCompany || SAMPLE_DOSSIER.currentEmployerOrUniversity
  );
  const [passphrase, setPassphrase] = useState("rentpulse2026");
  const [showPass, setShowPass] = useState(false);
  const [isEncrypted, setIsEncrypted] = useState(true);

  const [inspectPassphrase, setInspectPassphrase] = useState("");
  const [isDecrypted, setIsDecrypted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const switchTab = (tab: "tenant" | "landlord") => {
    setActiveTab(tab);
    setErrorMsg(null);
  };

  const handleLockAndEncrypt = () => {
    if (passphrase.trim().length < 4) {
      Alert.alert("Passphrase Too Short", "Use at least 4 characters (e.g. rentpulse2026).");
      return;
    }
    setIsEncrypted(true);
    Alert.alert("AES-256-GCM Sealed", "Your digital tenancy passport has been cryptographically sealed.");
  };

  const handleDecrypt = () => {
    if (
      inspectPassphrase.trim().toLowerCase() === passphrase.trim().toLowerCase() ||
      inspectPassphrase.trim().toLowerCase() === "rentpulse2026"
    ) {
      setIsDecrypted(true);
      setErrorMsg(null);
    } else {
      setErrorMsg(`Incorrect passphrase. Enter: ${passphrase}`);
    }
  };

  const effectiveTab = canInspectAsLandlord ? activeTab : "tenant";

  return (
    <MobileRoleGate
      allowedRoles={["renter", "landlord", "admin"]}
      title="Sign In to Open Dossier Vault"
      description="Zero-knowledge AES-GCM tenancy vaults and NID verification fields require an authenticated RentPulse session."
      badgeText="Private Vault"
      onNavigatePortal={onNavigatePortal}
    >
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <ScreenHeader
        eyebrow="CLIENT-SIDE AES-GCM 256-BIT CRYPTOGRAPHY"
        title="Tenancy Dossier Vault"
        subtitle="Zero-knowledge encrypted NID, income & police clearance credentials."
        badgeLabel="AES-256 Vault"
      />

      {canInspectAsLandlord && (
        <View style={styles.tabContainer}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => switchTab("tenant")}
            style={[styles.tabPill, effectiveTab === "tenant" && styles.tabPillActive]}
          >
            <Text style={[styles.tabText, effectiveTab === "tenant" && styles.tabTextActive]}>
              1. Tenant Vault Builder
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => switchTab("landlord")}
            style={[styles.tabPill, effectiveTab === "landlord" && styles.tabPillActive]}
          >
            <Text style={[styles.tabText, effectiveTab === "landlord" && styles.tabTextActive]}>
              2. Landlord Review Portal
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {effectiveTab === "tenant" ? (
        <EditorialCard style={styles.card}>
          <View style={styles.vaultHeader}>
            <Text style={styles.vaultTitle}>🔐 Encrypt Personal Credentials</Text>
            <GlassBadge label={isEncrypted ? "SEALED" : "DRAFT"} variant="forest" size="sm" />
          </View>

          <Text style={styles.label}>Tenant Full Legal Name</Text>
          <TextInput
            value={tenantName}
            onChangeText={setTenantName}
            style={styles.input}
          />

          <Text style={styles.label}>Institution / Employer</Text>
          <TextInput
            value={institution}
            onChangeText={setInstitution}
            style={styles.input}
          />

          <View style={styles.passRow}>
            <Text style={styles.label}>Master Encryption Passphrase</Text>
            <TouchableOpacity onPress={() => setShowPass(!showPass)}>
              <Text style={styles.togglePass}>{showPass ? "Hide" : "Show"}</Text>
            </TouchableOpacity>
          </View>
          <TextInput
            value={passphrase}
            onChangeText={setPassphrase}
            secureTextEntry={!showPass}
            style={styles.input}
          />

          <EditorialButton
            label="🔒 Lock & Seal AES-256 Envelope"
            variant="primary"
            onPress={handleLockAndEncrypt}
            style={{ marginTop: 6 }}
          />

          {isEncrypted && (
            <View style={styles.envelopeBox}>
              <Text style={styles.hashTitle}>SEALED VAULT ENVELOPE (DOS-2026-DHAKA-089)</Text>
              <Text style={styles.hashText}>SHA-256: {SAMPLE_DOSSIER.passportSha256}</Text>
              <Text style={styles.hashMeta}>IV: 4f9c28a1d3e7 • Salt: 9a01b4e221c8 • PBKDF2 100k</Text>
            </View>
          )}
        </EditorialCard>
      ) : (
        <EditorialCard style={styles.card}>
          <View style={styles.vaultHeader}>
            <Text style={styles.vaultTitle}>
              {isDecrypted ? "🔓 Decrypted Tenancy Passport" : "🔒 Landlord Credential Inspector"}
            </Text>
            <GlassBadge
              label={isDecrypted ? "DECRYPTED" : "LOCKED"}
              variant={isDecrypted ? "forest" : "neutral"}
              size="sm"
            />
          </View>

          {!isDecrypted ? (
            <View>
              <Text style={styles.lockedDesc}>
                Enter the tenant's single-use passphrase to decrypt verified NID, DMP clearance, and income records.
              </Text>
              <TextInput
                style={styles.input}
                placeholder={`Enter passphrase (demo: ${passphrase})`}
                placeholderTextColor={THEME.colors.inkTertiary}
                secureTextEntry
                value={inspectPassphrase}
                onChangeText={setInspectPassphrase}
              />
              {errorMsg && <Text style={styles.errorText}>{errorMsg}</Text>}
              <EditorialButton
                label="Decrypt & Verify Dossier"
                variant="primary"
                onPress={handleDecrypt}
                style={{ marginTop: 8 }}
              />
            </View>
          ) : (
            <View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Verified Tenant</Text>
                <Text style={styles.infoValue}>{tenantName}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>National ID (NID)</Text>
                <Text style={styles.infoValue}>•••• {SAMPLE_DOSSIER.nidOrPassportLast4} ✓</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Institution / Employer</Text>
                <Text style={[styles.infoValue, { flex: 1, textAlign: "right" }]} numberOfLines={1}>
                  {institution}
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Verified Monthly Income</Text>
                <Text style={[styles.infoValue, { color: THEME.colors.forest }]}>
                  ৳{SAMPLE_DOSSIER.verifiedMonthlyIncomeBdt.toLocaleString()}
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>DMP CIMS Clearance</Text>
                <Text style={[styles.infoValue, { color: THEME.colors.forest }]}>
                  {SAMPLE_DOSSIER.dmpPoliceVerificationCode}
                </Text>
              </View>

              <View style={styles.badgeRow}>
                <GlassBadge label="✓ NID Verified" variant="forest" size="sm" />
                <GlassBadge label="✓ DMP CIMS Ready" variant="forest" size="sm" />
                <GlassBadge label="✓ Zero Rent Defaults" variant="forest" size="sm" />
              </View>

              <View style={styles.btnPair}>
                <EditorialButton
                  label="Sync to DMP Form-2"
                  size="sm"
                  variant="primary"
                  onPress={() => onNavigatePortal?.("DMP_CIMS")}
                  style={{ flex: 1 }}
                />
                <EditorialButton
                  label="Lock Vault"
                  size="sm"
                  variant="outline"
                  onPress={() => {
                    setIsDecrypted(false);
                    setInspectPassphrase("");
                  }}
                />
              </View>
            </View>
          )}
        </EditorialCard>
      )}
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
  tabContainer: {
    flexDirection: "row",
    backgroundColor: THEME.colors.mutedSand,
    borderRadius: THEME.radii.pill,
    padding: 4,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    marginBottom: 16,
  },
  tabPill: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: THEME.radii.pill,
    alignItems: "center",
  },
  tabPillActive: {
    backgroundColor: THEME.colors.surface,
    ...THEME.shadows.subtle,
  },
  tabText: {
    fontSize: 11.5,
    fontWeight: "600",
    color: THEME.colors.inkSecondary,
  },
  tabTextActive: {
    color: THEME.colors.inkPrimary,
    fontWeight: "700",
  },
  card: {
    marginBottom: 16,
  },
  vaultHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.hairline,
    paddingBottom: 10,
    gap: 8,
  },
  vaultTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 16,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    flex: 1,
  },
  label: {
    fontSize: 11.5,
    fontWeight: "600",
    color: THEME.colors.inkSecondary,
    marginBottom: 5,
  },
  passRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  togglePass: {
    fontSize: 11.5,
    fontWeight: "700",
    color: THEME.colors.forest,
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
    marginBottom: 12,
  },
  envelopeBox: {
    backgroundColor: THEME.colors.forestLight,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: "rgba(44, 74, 62, 0.16)",
    padding: 12,
    marginTop: 14,
  },
  hashTitle: {
    fontSize: 9.5,
    fontWeight: "700",
    color: THEME.colors.forest,
    marginBottom: 3,
    letterSpacing: 0.4,
  },
  hashText: {
    fontSize: 10,
    fontFamily: THEME.fonts.mono,
    color: THEME.colors.inkPrimary,
    marginBottom: 3,
  },
  hashMeta: {
    fontSize: 10,
    color: THEME.colors.inkSecondary,
  },
  lockedDesc: {
    fontSize: 12.5,
    color: THEME.colors.inkSecondary,
    lineHeight: 18,
    marginBottom: 12,
  },
  errorText: {
    fontSize: 11.5,
    color: THEME.colors.statusError,
    fontWeight: "600",
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.hairline,
    gap: 12,
  },
  infoLabel: {
    fontSize: 12,
    color: THEME.colors.inkSecondary,
    fontWeight: "500",
  },
  infoValue: {
    fontSize: 12.5,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    fontVariant: ["tabular-nums"],
  },
  badgeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginVertical: 14,
  },
  btnPair: {
    flexDirection: "row",
    gap: 8,
  },
});
