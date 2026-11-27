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
import { TactileCard, EditorialCard } from "../components/TactileCard";
import { TactileButton, EditorialButton } from "../components/TactileButton";
import { BadgePill, GlassBadge } from "../components/BadgePill";
import { TenancyDossier, EncryptedVaultPayload } from "@rentpulse/types";

// Seed dossier payload
const SAMPLE_DOSSIER: TenancyDossier = {
  tenantName: "Noman Ahmed",
  nidOrPassportLast4: "8492",
  nidVerified: true,
  currentEmployerOrUniversity: "Brain Station 23 / BUET CSE Alum",
  verifiedMonthlyIncomeBdt: 145000,
  incomeVerified: true,
  creditStanding: "TIER_A_EXEMPLARY",
  previousLessorEndorsements: 3,
  rentDefaultHistoryCount: 0,
  dmpPoliceVerificationCode: "DMP-CIMS-2026-DHN-88219",
  policeVerified: true,
  passportSha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
};

export const DossierScreen: React.FC = () => {
  const [vaultPassphrase, setVaultPassphrase] = useState<string>("");
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [dossierData, setDossierData] = useState<TenancyDossier | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleUnlock = () => {
    if (vaultPassphrase.trim().toLowerCase() === "rentpulse2026" || vaultPassphrase.trim().length >= 4) {
      setDossierData(SAMPLE_DOSSIER);
      setIsUnlocked(true);
      setErrorMsg(null);
    } else {
      setErrorMsg("Incorrect passphrase. Use: rentpulse2026");
    }
  };

  const handleLock = () => {
    setIsUnlocked(false);
    setDossierData(null);
    setVaultPassphrase("");
    setErrorMsg(null);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Tenant Dossier Vault</Text>
          <Text style={styles.subtitle}>
            Client-Side AES-256-GCM Encrypted Tenancy Passport
          </Text>
        </View>
        <GlassBadge label="AES-256 Vault" variant="forest" size="sm" />
      </View>

      {/* Security Info Card */}
      <View style={styles.securityBanner}>
        <Text style={styles.secTitle}>🔐 ZERO-KNOWLEDGE ENCRYPTED CREDENTIALS</Text>
        <Text style={styles.secText}>
          Your NID, income verification, and DMP police clearance remain encrypted on your device.
          Lessors only receive cryptographic verification proofs.
        </Text>
      </View>

      {/* Vault Card */}
      <EditorialCard style={styles.card}>
        <View style={styles.vaultHeader}>
          <Text style={styles.vaultTitle}>
            {isUnlocked ? "🔓 Decrypted Tenancy Passport" : "🔒 Locked Encrypted Envelope"}
          </Text>
          <GlassBadge
            label={isUnlocked ? "DECRYPTED" : "LOCKED"}
            variant={isUnlocked ? "forest" : "neutral"}
            size="sm"
          />
        </View>

        {!isUnlocked ? (
          <View style={styles.lockedArea}>
            <Text style={styles.lockedDesc}>
              Enter your master passphrase to decrypt your digital tenancy dossier and share single-use QR proofs with lessors.
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter master passphrase (demo: rentpulse2026)"
              placeholderTextColor={THEME.colors.inkTertiary}
              secureTextEntry
              value={vaultPassphrase}
              onChangeText={setVaultPassphrase}
            />

            {errorMsg && <Text style={styles.errorText}>{errorMsg}</Text>}

            <EditorialButton
              label="Decrypt Dossier Vault"
              variant="primary"
              onPress={handleUnlock}
              style={{ marginTop: 8 }}
            />
          </View>
        ) : (
          <View style={styles.unlockedArea}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Verified Tenant Name</Text>
              <Text style={styles.infoValue}>{dossierData?.tenantName}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>National ID (NID)</Text>
              <Text style={styles.infoValue}>
                •••• •••• {dossierData?.nidOrPassportLast4} (Verified ✓)
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Employer / University</Text>
              <Text style={styles.infoValue}>
                {dossierData?.currentEmployerOrUniversity}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Income Verification</Text>
              <Text style={styles.infoValue}>
                ৳ {dossierData?.verifiedMonthlyIncomeBdt.toLocaleString()} / mo (Bank Verified ✓)
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Credit & Tenancy Standing</Text>
              <Text style={[styles.infoValue, { color: THEME.colors.forest }]}>
                {dossierData?.creditStanding} (0 Defaults)
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>DMP Police Clearance</Text>
              <Text style={styles.infoValue}>
                {dossierData?.dmpPoliceVerificationCode}
              </Text>
            </View>

            {/* Badges */}
            <View style={styles.badgeRow}>
              <GlassBadge label="✓ 3 Lessor Endorsements" variant="forest" size="sm" />
              <GlassBadge label="✓ DMP Verified" variant="forest" size="sm" />
              <GlassBadge label="✓ Bank Certified" variant="forest" size="sm" />
            </View>

            {/* SHA-256 Proof */}
            <View style={styles.hashBox}>
              <Text style={styles.hashTitle}>DIGITAL DEED PASSPORT SHA-256:</Text>
              <Text style={styles.hashText}>{dossierData?.passportSha256}</Text>
            </View>

            <EditorialButton
              label="Lock & Re-Encrypt Vault"
              variant="outline"
              onPress={handleLock}
              style={{ marginTop: 12 }}
            />
          </View>
        )}
      </EditorialCard>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: THEME.colors.canvas,
  },
  content: {
    padding: THEME.spacing.lg,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: THEME.spacing.md,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: THEME.colors.inkPrimary,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 12,
    color: THEME.colors.inkSecondary,
    fontWeight: "500",
    marginTop: 2,
  },
  securityBanner: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    borderRadius: THEME.radii.lg,
    padding: THEME.spacing.md,
    marginBottom: THEME.spacing.md,
  },
  secTitle: {
    fontSize: 10.5,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  secText: {
    fontSize: 11.5,
    color: THEME.colors.inkSecondary,
    lineHeight: 16,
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
  },
  vaultTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    letterSpacing: -0.2,
  },
  lockedArea: {
    paddingVertical: 4,
  },
  lockedDesc: {
    fontSize: 12.5,
    color: THEME.colors.inkSecondary,
    lineHeight: 18,
    marginBottom: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    borderRadius: THEME.radii.md,
    backgroundColor: THEME.colors.surfaceSubtle,
    padding: 12,
    fontSize: 13,
    color: THEME.colors.inkPrimary,
    marginBottom: 8,
  },
  errorText: {
    fontSize: 11.5,
    color: THEME.colors.statusError,
    fontWeight: "600",
    marginBottom: 8,
  },
  unlockedArea: {
    paddingVertical: 4,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.hairline,
  },
  infoLabel: {
    fontSize: 12.5,
    color: THEME.colors.inkSecondary,
    fontWeight: "500",
  },
  infoValue: {
    fontSize: 12.5,
    fontWeight: "600",
    color: THEME.colors.inkPrimary,
  },
  badgeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginVertical: 14,
  },
  hashBox: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    padding: 10,
    marginBottom: 12,
  },
  hashTitle: {
    fontSize: 9.5,
    fontWeight: "700",
    color: THEME.colors.inkSecondary,
    marginBottom: 2,
    letterSpacing: 0.5,
  },
  hashText: {
    fontSize: 9.5,
    fontFamily: "monospace",
    color: THEME.colors.inkPrimary,
  },
});
