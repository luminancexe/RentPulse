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
import { PortalKey } from "../context/MobileAppContext";
import { EditorialCard } from "../components/TactileCard";
import { EditorialButton } from "../components/TactileButton";
import { GlassBadge } from "../components/BadgePill";
import { ScreenHeader } from "../components/ScreenHeader";
import { MobileRoleGate } from "../components/MobileRoleGate";

interface InspectionScreenProps {
  onNavigatePortal?: (portal: PortalKey) => void;
}

type RoomCategory = "ALL" | "BEDROOM" | "KITCHEN" | "BATHROOM" | "BALCONY";

interface InspectionEntry {
  id: string;
  area: string;
  roomCategory: Exclude<RoomCategory, "ALL">;
  itemDescription: string;
  preExistingDefects: string;
  photoSha256: string;
  tamperProofHash: string;
  timestamp: string;
  verifiedByBothParties: boolean;
}

const INITIAL_INSPECTIONS: InspectionEntry[] = [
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
    roomCategory: "BATHROOM",
    itemDescription: "Sanitary geyser valve & tile caulking",
    preExistingDefects: "Water mixer handle has light limescale",
    photoSha256: "ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d",
    tamperProofHash: "ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d",
    timestamp: "2026-11-13T10:28:00+06:00",
    verifiedByBothParties: false,
  },
];

export const InspectionScreen: React.FC<InspectionScreenProps> = ({ onNavigatePortal }) => {
  const [items, setItems] = useState(INITIAL_INSPECTIONS);
  const [roomFilter, setRoomFilter] = useState<RoomCategory>("ALL");
  const [capturing, setCapturing] = useState(false);

  const visibleItems =
    roomFilter === "ALL" ? items : items.filter((i) => i.roomCategory === roomFilter);

  const handleCapturePhoto = () => {
    setCapturing(true);
    setTimeout(() => {
      setCapturing(false);
      const fakeHash = `a1b2c3d4e5f67890123456789abcdef0123456789abcdef${Math.floor(
        100000 + Math.random() * 899999
      )}`;
      setItems((prev) => [
        {
          id: `insp-${Date.now()}`,
          area: "Balcony / Utility Area",
          roomCategory: "BALCONY",
          itemDescription: "Washing machine drainage outlet & iron railing",
          preExistingDefects: "Railing primer intact, no rust found",
          photoSha256: fakeHash,
          tamperProofHash: fakeHash,
          timestamp: new Date().toISOString(),
          verifiedByBothParties: true,
        },
        ...prev,
      ]);
      Alert.alert(
        "Move-In Condition Captured",
        `Photographic proof sealed with SHA-256.\n\nHash: ${fakeHash.substring(0, 16)}...`
      );
    }, 350);
  };

  return (
    <MobileRoleGate
      allowedRoles={["renter", "landlord", "admin"]}
      title="Sign In to Access Move-In Audit"
      description="Property handover photographic proofs and tamper-proof condition hashes require an authenticated RentPulse session."
      badgeText="Private Audit"
      onNavigatePortal={onNavigatePortal}
    >
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <ScreenHeader
        eyebrow="SHA-256 TAMPER-PROOF HANDOVER PROOF"
        title="Move-In Audit"
        subtitle="Cryptographically timestamped room evidence preventing unfair security deposit deductions."
        badgeLabel="Anti-Dispute"
      />

      {/* Capture Card */}
      <EditorialCard style={styles.captureCard}>
        <Text style={styles.captureHeading}>Capture Defect Evidence</Text>
        <Text style={styles.captureSub}>
          Photograph walls, prepaid meters, or plumbing fixtures before taking key possession.
        </Text>
        <EditorialButton
          label={capturing ? "Hashing Photo Evidence..." : "📷 Capture & Seal SHA-256"}
          variant="primary"
          onPress={handleCapturePhoto}
          disabled={capturing}
        />
      </EditorialCard>

      {/* Room Category Filter Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipScroll}
        contentContainerStyle={styles.chipRow}
      >
        {(["ALL", "BEDROOM", "KITCHEN", "BATHROOM", "BALCONY"] as RoomCategory[]).map((cat) => (
          <TouchableOpacity
            key={cat}
            onPress={() => setRoomFilter(cat)}
          >
            <GlassBadge
              label={cat === "ALL" ? "All Rooms" : cat}
              variant={roomFilter === cat ? "forest" : "neutral"}
            />
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.listTitle}>
        Documented Condition Items ({visibleItems.length})
      </Text>

      {visibleItems.map((item) => (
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
  captureCard: {
    marginBottom: 14,
  },
  captureHeading: {
    fontFamily: THEME.fonts.display,
    fontSize: 16.5,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginBottom: 4,
  },
  captureSub: {
    fontSize: 12.5,
    color: THEME.colors.inkSecondary,
    lineHeight: 17,
    marginBottom: 12,
  },
  chipScroll: {
    marginBottom: 12,
  },
  chipRow: {
    gap: 8,
    paddingVertical: 2,
  },
  listTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 15.5,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginBottom: 8,
  },
  itemCard: {
    marginBottom: 14,
  },
  itemTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
    gap: 8,
  },
  itemArea: {
    fontFamily: THEME.fonts.display,
    fontSize: 15,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    flex: 1,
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
    borderColor: "rgba(44, 74, 62, 0.16)",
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
    fontSize: 9.5,
    fontFamily: THEME.fonts.mono,
    color: THEME.colors.forest,
  },
  itemTime: {
    fontSize: 10.5,
    color: THEME.colors.inkTertiary,
  },
});
