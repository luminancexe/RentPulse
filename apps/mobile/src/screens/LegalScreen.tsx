import React from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";
import { THEME } from "../constants/theme";
import { EditorialCard } from "../components/TactileCard";
import { GlassBadge } from "../components/BadgePill";
import { ScreenHeader } from "../components/ScreenHeader";

const LEGAL_SECTIONS = [
  {
    badge: "Dhaka Metropolitan Police",
    title: "DMP CIMS Form-2 Guidelines",
    summary: "Mandatory Tenant Information Form-2 registration with the local Thana upon residential lease execution.",
    points: [
      "Collects tenant legal name, NID / Smart Card identifier, permanent address, and guardian phone.",
      "Landlords retain verified records cleanly before exporting CIMS-ready bundles.",
    ],
  },
  {
    badge: "Statutory Agreements",
    title: "Bilingual Tenancy Standards (Act 1991)",
    summary: "Standardized Bangla and English residential covenants under the Premises Rent Control Act, 1991.",
    points: [
      "Itemizes base rent, service charge, DESCO prepaid/postpaid power, Titas/LPG gas, and notice periods.",
      "Locks move-in condition inspection hashes before security deposits are settled.",
    ],
  },
  {
    badge: "Data Protection",
    title: "Zero-Knowledge Dossier Privacy",
    summary: "Identity credentials are encrypted directly on your device with AES-GCM 256-bit keys prior to sharing.",
    points: [
      "Only landlords receiving your passphrase can inspect unlocked dossier records.",
      "Private passwords and NID digests are never exposed in public discovery payloads.",
    ],
  },
  {
    badge: "Platform Charter",
    title: "Terms & Anti-Broker Policy",
    summary: "Zero tolerance for ghost listings, bait-and-switch ads, and undisclosed utility markups.",
    points: [
      "Duplicate or forged holding deeds are automatically flagged via SHA-256 checksum comparison.",
      "Renters and landlords uphold scheduled viewing commitments and quiet hours.",
    ],
  },
  {
    badge: "Dispute Resolution",
    title: "Security Deposit Arbitration",
    summary: "Timestamped move-in photos provide immutable baseline proof preventing wrongful deposit deductions.",
    points: [
      "Room-by-room photographic hashes document fixture condition at handover.",
      "Chronological rent ledger receipts create a shared, verifiable payment audit trail.",
    ],
  },
];

export const LegalScreen: React.FC = () => {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <ScreenHeader
        eyebrow="DHAKA COMPLIANCE & PRIVACY"
        title="Legal & Security Standards"
        subtitle="Bangladesh tenancy law compliance, DMP CIMS Form-2 handling, and cryptographic safety."
        badgeLabel="Verified Charter"
      />

      {LEGAL_SECTIONS.map((sec) => (
        <EditorialCard key={sec.title} style={styles.card}>
          <GlassBadge label={sec.badge} variant="forest" size="sm" />
          <Text style={styles.title}>{sec.title}</Text>
          <Text style={styles.summary}>{sec.summary}</Text>
          <View style={styles.points}>
            {sec.points.map((pt) => (
              <Text key={pt} style={styles.point}>• {pt}</Text>
            ))}
          </View>
        </EditorialCard>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: THEME.colors.canvas },
  content: { paddingHorizontal: THEME.spacing.lg, paddingTop: THEME.spacing.md, paddingBottom: 42 },
  card: { marginBottom: 12 },
  title: { fontFamily: THEME.fonts.display, fontSize: 16.5, fontWeight: "700", color: THEME.colors.inkPrimary, marginTop: 8 },
  summary: { fontSize: 12, color: THEME.colors.inkSecondary, marginTop: 4, lineHeight: 17 },
  points: { marginTop: 8, gap: 4 },
  point: { fontSize: 11.5, color: THEME.colors.inkSecondary, lineHeight: 16 },
});
