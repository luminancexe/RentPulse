import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import { THEME } from "../constants/theme";
import { TactileCard, EditorialCard } from "../components/TactileCard";
import { TactileButton, EditorialButton } from "../components/TactileButton";
import { BadgePill, GlassBadge } from "../components/BadgePill";
import { MoveInInspectionItem } from "@rentpulse/types";

// Seed inspection check items
const INITIAL_INSPECTIONS: Array<MoveInInspectionItem & { tamperProofHash?: string; roomCategory?: string }> = [
  {
    id: "insp-1",
    area: "Master Bedroom",
    roomCategory: "BEDROOM",
    itemDescription: "North-facing wall paint & AC wiring conduit",
    preExistingDefects: "Minor hairline paint scratch near socket",
    photoSha256: "b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9",
    tamperProofHash: "b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9",
    timestamp: "2026-11-13T10:15:00+06:00",
    verifiedByBothParties: true,
  },
  {
    id: "insp-2",
    area: "Kitchen & Gas Line",
    roomCategory: "KITCHEN",
    itemDescription: "Titas gas burner connection & prepaid meter seal",
    preExistingDefects: "None — seal intact, pressure tested",
    photoSha256: "4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a",
    tamperProofHash: "4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a",
    timestamp: "2026-11-13T10:22:00+06:00",
    verifiedByBothParties: true,
  },
  {
    id: "insp-3",
    area: "Attached Bathroom",
    itemDescription: "Sanitary geyser valve & tile caulking",
    preExistingDefects: "Water mixer handle has light limescale",
    photoSha256: "ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d",
    timestamp: "2026-11-13T10:28:00+06:00",
    verifiedByBothParties: false,
  },
];

export const InspectionScreen: React.FC = () => {
  const [items, setItems] = useState<MoveInInspectionItem[]>(INITIAL_INSPECTIONS);
  const [capturing, setCapturing] = useState<boolean>(false);

  const handleCapturePhoto = () => {
    setCapturing(true);
    setTimeout(() => {
      setCapturing(false);
      const fakeHash = "a1b2c3d4e5f67890123456789abcdef0123456789abcdef0123456789abcdef0";
      const newItem: MoveInInspectionItem = {
        id: `insp-${Date.now()}`,
        area: "Balcony / Utility Area",
        itemDescription: "Washing machine drainage outlet & iron railing",
        preExistingDefects: "Railing primer intact, no rust found",
        photoSha256: fakeHash,
        timestamp: new Date().toISOString(),
        verifiedByBothParties: true,
      };
      setItems((prev) => [newItem, ...prev]);
      Alert.alert(
        "Move-In Condition Captured",
        `Condition evidence captured and hashed with SHA-256.\n\nHash: ${fakeHash.substring(0, 16)}...`
      );
    }, 700);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Move-In Audit</Text>
          <Text style={styles.subtitle}>
            Photographic Evidence with SHA-256 Deed Hashing
          </Text>
        </View>
        <GlassBadge label="Anti-Dispute" variant="forest" size="sm" />
      </View>

      {/* Trust Notice */}
      <View style={styles.trustBanner}>
        <Text style={styles.trustTitle}>📸 CRYPTOGRAPHIC PROOF OF CONDITION</Text>
        <Text style={styles.trustText}>
          Every inspection photo is cryptographically timestamped and hashed into the rental agreement. Prevents unfair security deposit forfeitures at lease termination.
        </Text>
      </View>

      {/* Camera Capture Card */}
      <EditorialCard style={styles.captureCard}>
        <Text style={styles.captureHeading}>Capture Defect Evidence</Text>
        <Text style={styles.captureSub}>
          Take high-resolution photo of walls, fixtures, or meter readings before taking possession.
        </Text>

        <EditorialButton
          label={capturing ? "Hashing Photo Evidence..." : "📷 Open Camera & Hash Evidence"}
          variant="primary"
          onPress={handleCapturePhoto}
          disabled={capturing}
          style={{ marginTop: 8 }}
        />
      </EditorialCard>

      {/* Audit Trail List */}
      <View style={styles.listHeader}>
        <Text style={styles.listTitle}>
          Documented Condition Items ({items.length})
        </Text>
      </View>

      {items.map((item) => (
        <EditorialCard key={item.id} style={styles.itemCard}>
          <View style={styles.itemTop}>
            <Text style={styles.itemArea}>📍 {item.area}</Text>
            <GlassBadge
              label={item.verifiedByBothParties ? "✓ Dual Confirmed" : "⏳ Pending Lessor"}
              variant={item.verifiedByBothParties ? "forest" : "peach"}
              size="sm"
            />
          </View>

          <Text style={styles.itemDesc}>{item.itemDescription}</Text>

          <View style={styles.defectBox}>
            <Text style={styles.defectLabel}>Noted Pre-Existing Condition:</Text>
            <Text style={styles.defectText}>{item.preExistingDefects}</Text>
          </View>

          {/* SHA-256 Hash Proof */}
          <View style={styles.hashBox}>
            <Text style={styles.hashLabel}>PHOTO SHA-256 DIGITAL PROOF:</Text>
            <Text style={styles.hashValue}>{item.photoSha256}</Text>
          </View>

          <Text style={styles.itemTime}>
            Timestamp: {new Date(item.timestamp).toLocaleString("en-US")}
          </Text>
        </EditorialCard>
      ))}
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
  trustBanner: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    borderRadius: THEME.radii.lg,
    padding: THEME.spacing.md,
    marginBottom: THEME.spacing.md,
  },
  trustTitle: {
    fontSize: 10.5,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  trustText: {
    fontSize: 11.5,
    color: THEME.colors.inkSecondary,
    lineHeight: 16,
  },
  captureCard: {
    marginBottom: 16,
  },
  captureHeading: {
    fontSize: 16,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    letterSpacing: -0.2,
    marginBottom: 4,
  },
  captureSub: {
    fontSize: 12.5,
    color: THEME.colors.inkSecondary,
    lineHeight: 17,
    marginBottom: 12,
  },
  listHeader: {
    marginVertical: 8,
  },
  listTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
  },
  itemCard: {
    marginBottom: 14,
  },
  itemTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  itemArea: {
    fontSize: 14.5,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
  },
  itemDesc: {
    fontSize: 12.5,
    color: THEME.colors.inkSecondary,
    marginBottom: 10,
    lineHeight: 17,
  },
  defectBox: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    padding: 10,
    marginBottom: 10,
  },
  defectLabel: {
    fontSize: 10.5,
    fontWeight: "700",
    color: THEME.colors.inkSecondary,
    marginBottom: 2,
  },
  defectText: {
    fontSize: 12,
    color: THEME.colors.inkPrimary,
    fontWeight: "500",
  },
  hashBox: {
    backgroundColor: THEME.colors.forestLight,
    borderWidth: 1,
    borderColor: "rgba(44, 74, 62, 0.15)",
    borderRadius: THEME.radii.md,
    padding: 8,
    marginBottom: 8,
  },
  hashLabel: {
    fontSize: 9,
    fontWeight: "700",
    color: THEME.colors.forest,
    letterSpacing: 0.5,
    marginBottom: 1,
  },
  hashValue: {
    fontSize: 9,
    fontFamily: "monospace",
    color: THEME.colors.forest,
  },
  itemTime: {
    fontSize: 10.5,
    color: THEME.colors.inkTertiary,
  },
});
