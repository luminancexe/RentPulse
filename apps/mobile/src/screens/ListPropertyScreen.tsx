import React, { useMemo, useState } from "react";
import { ScrollView, View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from "react-native";
import { THEME } from "../constants/theme";
import { WebPropertyListing, WebPropertyMode } from "../data/ecosystemData";
import {
  DHAKA_CLUSTER_META,
  MOBILE_PHOTO_PRESETS,
  PortalKey,
  useMobileApp,
} from "../context/MobileAppContext";
import { EditorialCard } from "../components/TactileCard";
import { EditorialButton } from "../components/TactileButton";
import { GlassBadge } from "../components/BadgePill";
import { ScreenHeader } from "../components/ScreenHeader";
import { MobileRoleGate } from "../components/MobileRoleGate";

interface ListPropertyScreenProps {
  onNavigatePortal: (portal: PortalKey) => void;
}

const CLUSTERS = Object.keys(DHAKA_CLUSTER_META);

export const ListPropertyScreen: React.FC<ListPropertyScreenProps> = ({ onNavigatePortal }) => {
  const { sessionUser, addProperty } = useMobileApp();

  const [mode, setMode] = useState<WebPropertyMode>("entire_apartment");
  const [cluster, setCluster] = useState("Bashundhara R/A");
  const [title, setTitle] = useState("");
  const [roadAddress, setRoadAddress] = useState("");
  const [unitNumber, setUnitNumber] = useState("");
  const [bedRooms, setBedRooms] = useState("3");
  const [bathRooms, setBathRooms] = useState("3");
  const [sqft, setSqft] = useState("1550");
  const [baseRent, setBaseRent] = useState("32000");
  const [serviceCharge, setServiceCharge] = useState("4500");
  const [gasFee, setGasFee] = useState("1080");
  const [waterFee, setWaterFee] = useState("1000");
  const [internetFee, setInternetFee] = useState("1200");
  const [photoIdx, setPhotoIdx] = useState(0);
  const [deedRef, setDeedRef] = useState("");
  const [publishedTitle, setPublishedTitle] = useState<string | null>(null);

  const num = (val: string, fallback: number) => {
    const parsed = parseInt(val.replace(/\D/g, ""), 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
  };

  const monthlySummary = useMemo(() => {
    const b = num(baseRent, 0);
    const s = num(serviceCharge, 0);
    const g = num(gasFee, 0);
    const w = num(waterFee, 0);
    const i = num(internetFee, 0);
    return {
      gross: b + s + g + w + i + 200,
      moveIn: b * 3,
    };
  }, [baseRent, serviceCharge, gasFee, waterFee, internetFee]);

  const handlePublish = () => {
    if (title.trim().length < 5 || roadAddress.trim().length < 4) {
      Alert.alert("Incomplete Listing", "Enter property title (5+ chars) and road/holding address.");
      return;
    }

    const meta = DHAKA_CLUSTER_META[cluster] || DHAKA_CLUSTER_META["Bashundhara R/A"];
    const preset = MOBILE_PHOTO_PRESETS[photoIdx] || MOBILE_PHOTO_PRESETS[0];
    const id = `prop-mobile-${Date.now().toString(36)}`;

    const newItem: WebPropertyListing = {
      id,
      title: title.trim(),
      subtitle: `${mode === "shared_room" ? "Cohabitation Seat" : "Family Flat"} in ${cluster}`,
      mode,
      category: mode === "shared_room" ? "shared" : "apartment",
      unitNumber: unitNumber.trim() || "Unit A-1",
      holdingNumber: roadAddress.trim(),
      roadNumber: roadAddress.trim(),
      blockSector: cluster,
      thana: meta.thana,
      latitude: meta.lat,
      longitude: meta.lng,
      floorLevel: 4,
      bedRooms: num(bedRooms, 2),
      bathRooms: num(bathRooms, 2),
      balconies: 2,
      carpetAreaSqft: num(sqft, 1200),
      isVerifiedLessor: false,
      landlordName: sessionUser?.fullName || "Verified Landlord",
      landlordTrustScore: 4.9,
      images: [preset.url, ...preset.secondary],
      rating: 4.9,
      reviewsCount: 1,
      amenities: ["24/7 Security", "CCTV", "Standby Generator", "WASA Supply"],
      costBreakdown: {
        baseRent: num(baseRent, 25000),
        serviceCharge: num(serviceCharge, 3500),
        electricityBilling: "DESCO Prepaid",
        gasFee: num(gasFee, 1080),
        gasSupplyType: "government_pipeline",
        wasaWaterFee: num(waterFee, 1000),
        wasteCollectionFee: 200,
        broadbandInternetFee: num(internetFee, 1200),
        securityDepositMonths: 2,
        advanceRentMonths: 1,
        estimatedGrossMonthlyCost: monthlySummary.gross,
      },
      ...(mode === "shared_room"
        ? {
            roommateSynergy: {
              compatibilityScore: 91,
              matchedFactors: ["Quiet Focus", "Verified Landlord"],
              currentOccupantsCount: 1,
              totalSeatsCount: 3,
            },
          }
        : {}),
      nearestLandmark: {
        name: meta.defaultLandmark,
        distanceKm: meta.distanceKm,
        commuteMinutes: meta.commuteMinutes,
      },
    };

    const res = addProperty(
      newItem,
      deedRef.trim()
        ? {
            id: `deed-${Date.now().toString().slice(-4)}`,
            propertyId: id,
            propertyTitle: newItem.title,
            landlordName: newItem.landlordName,
            landlordPhone: sessionUser?.phoneNumber || "+8801711000001",
            thana: meta.thana,
            holdingNumber: roadAddress.trim(),
            docTypeLabel: "Saf-Kabala Deed (Mobile Studio)",
            sha256Hash: `8d9f41ab${Date.now().toString(16)}c2e940b18f33aa9012`,
            auditStatus: "pending_audit",
            auditorNotes: `Queued via Mobile Landlord Portal (Deed Ref: ${deedRef.trim()}).`,
          }
        : undefined
    );

    if (!res.ok) {
      Alert.alert("Restricted", res.error || "Only Landlords can publish properties.");
      return;
    }

    setPublishedTitle(newItem.title);
    setTitle("");
    setRoadAddress("");
    setDeedRef("");
  };

  return (
    <MobileRoleGate
      allowedRoles={["landlord"]}
      title="Landlord Account Required"
      description="Only Property Owner (Landlord) accounts can publish residential listings and queue deeds. Renters and Admins cannot publish properties."
      badgeText="Landlords Only"
      onNavigatePortal={onNavigatePortal}
    >
      <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ScreenHeader
          eyebrow="OWNER PUBLISHING STUDIO"
          title="List Verified Property"
          subtitle="Publish directly to Dhaka Discovery with transparent utilities and optional deed submission."
          badgeLabel="Landlord Studio"
        />

        {publishedTitle && (
          <EditorialCard style={[styles.card, { borderColor: THEME.colors.forest }]}>
            <GlassBadge label="✓ Live in Discovery Feed" variant="forest" size="sm" />
            <Text style={styles.successTitle}>{publishedTitle} published!</Text>
            <Text style={styles.successSub}>
              Listings start unverified until Compliance Admins approve the deed inside Admin Panel.
            </Text>
            <EditorialButton
              label="View Live in Discover Feed"
              size="sm"
              variant="primary"
              onPress={() => onNavigatePortal("DISCOVER")}
              style={{ marginTop: 10 }}
            />
          </EditorialCard>
        )}

        <EditorialCard style={styles.card}>
          <Text style={styles.sectionHeading}>1. Category & Dhaka Hub</Text>
          <View style={styles.rowGap}>
            <TouchableOpacity
              onPress={() => setMode("entire_apartment")}
              style={[styles.pillBtn, mode === "entire_apartment" && styles.pillBtnActive]}
            >
              <Text style={[styles.pillText, mode === "entire_apartment" && styles.pillTextActive]}>
                Entire Flat
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setMode("shared_room")}
              style={[styles.pillBtn, mode === "shared_room" && styles.pillBtnActive]}
            >
              <Text style={[styles.pillText, mode === "shared_room" && styles.pillTextActive]}>
                Shared Room / Seat
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.clusterRow}>
            {CLUSTERS.map((c) => (
              <TouchableOpacity
                key={c}
                onPress={() => setCluster(c)}
                style={[styles.clusterChip, cluster === c && styles.pillBtnActive]}
              >
                <Text style={[styles.clusterText, cluster === c && styles.pillTextActive]}>{c}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={styles.label}>Property Headline *</Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="e.g. Bashundhara Block D South-Facing 3-Bed"
            placeholderTextColor={THEME.colors.inkTertiary}
            style={styles.input}
          />

          <Text style={styles.label}>Holding & Road Address *</Text>
          <TextInput
            value={roadAddress}
            onChangeText={setRoadAddress}
            placeholder="e.g. Plot 142, Road 8"
            placeholderTextColor={THEME.colors.inkTertiary}
            style={styles.input}
          />

          <View style={styles.row3}>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>Unit</Text>
              <TextInput value={unitNumber} onChangeText={setUnitNumber} placeholder="4-B" style={styles.input} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>Beds</Text>
              <TextInput value={bedRooms} onChangeText={setBedRooms} keyboardType="number-pad" style={styles.input} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>Sqft</Text>
              <TextInput value={sqft} onChangeText={setSqft} keyboardType="number-pad" style={styles.input} />
            </View>
          </View>
        </EditorialCard>

        <EditorialCard style={styles.card}>
          <Text style={styles.sectionHeading}>2. Transparent Utility Unbundling (BDT)</Text>
          <View style={styles.row2}>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>Base Rent</Text>
              <TextInput value={baseRent} onChangeText={setBaseRent} keyboardType="number-pad" style={styles.input} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>Service Charge</Text>
              <TextInput value={serviceCharge} onChangeText={setServiceCharge} keyboardType="number-pad" style={styles.input} />
            </View>
          </View>
          <View style={styles.row3}>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>Gas</Text>
              <TextInput value={gasFee} onChangeText={setGasFee} keyboardType="number-pad" style={styles.input} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>WASA</Text>
              <TextInput value={waterFee} onChangeText={setWaterFee} keyboardType="number-pad" style={styles.input} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>Fiber</Text>
              <TextInput value={internetFee} onChangeText={setInternetFee} keyboardType="number-pad" style={styles.input} />
            </View>
          </View>

          <View style={styles.previewBox}>
            <Text style={styles.previewLbl}>ESTIMATED MONTHLY OUTLAY</Text>
            <Text style={styles.previewVal}>৳{monthlySummary.gross.toLocaleString()} / mo</Text>
          </View>

          <Text style={styles.label}>Gallery Preset</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.clusterRow}>
            {MOBILE_PHOTO_PRESETS.map((p, idx) => (
              <TouchableOpacity
                key={p.id}
                onPress={() => setPhotoIdx(idx)}
                style={[styles.clusterChip, photoIdx === idx && styles.pillBtnActive]}
              >
                <Text style={[styles.clusterText, photoIdx === idx && styles.pillTextActive]}>{p.label}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={styles.label}>Saf-Kabala / Holding Deed Ref (Queued for Admin Audit)</Text>
          <TextInput
            value={deedRef}
            onChangeText={setDeedRef}
            placeholder="e.g. Sub-Registry Vol 512 / Porcha #44"
            placeholderTextColor={THEME.colors.inkTertiary}
            style={styles.input}
          />

          <EditorialButton label="Publish Verified Residence" variant="primary" onPress={handlePublish} />
        </EditorialCard>
      </ScrollView>
    </MobileRoleGate>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: THEME.colors.canvas },
  content: { paddingHorizontal: THEME.spacing.lg, paddingTop: THEME.spacing.md, paddingBottom: 42 },
  card: { marginBottom: 14 },
  successTitle: { fontFamily: THEME.fonts.display, fontSize: 17, fontWeight: "700", color: THEME.colors.inkPrimary, marginTop: 6 },
  successSub: { fontSize: 11.5, color: THEME.colors.inkSecondary, marginTop: 2 },
  sectionHeading: { fontFamily: THEME.fonts.display, fontSize: 16, fontWeight: "700", color: THEME.colors.inkPrimary, marginBottom: 10 },
  rowGap: { flexDirection: "row", gap: 8, marginBottom: 10 },
  row2: { flexDirection: "row", gap: 8 },
  row3: { flexDirection: "row", gap: 8 },
  pillBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    alignItems: "center",
    backgroundColor: THEME.colors.surfaceSubtle,
  },
  pillBtnActive: { backgroundColor: THEME.colors.forestLight, borderColor: THEME.colors.forest },
  pillText: { fontSize: 12, fontWeight: "600", color: THEME.colors.inkSecondary },
  pillTextActive: { color: THEME.colors.forest, fontWeight: "700" },
  clusterRow: { gap: 6, marginBottom: 10 },
  clusterChip: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: THEME.radii.pill,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    backgroundColor: THEME.colors.surfaceSubtle,
  },
  clusterText: { fontSize: 11, fontWeight: "600", color: THEME.colors.inkSecondary },
  label: { fontSize: 11, fontWeight: "700", color: THEME.colors.inkSecondary, marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    borderRadius: THEME.radii.md,
    backgroundColor: THEME.colors.surfaceSubtle,
    paddingHorizontal: 10,
    paddingVertical: 9,
    fontSize: 12.5,
    color: THEME.colors.inkPrimary,
    marginBottom: 8,
  },
  previewBox: {
    backgroundColor: THEME.colors.forestLight,
    borderRadius: THEME.radii.md,
    padding: 10,
    marginBottom: 10,
  },
  previewLbl: { fontSize: 9.5, fontWeight: "700", color: THEME.colors.forest },
  previewVal: { fontSize: 17, fontWeight: "800", color: THEME.colors.inkPrimary, marginTop: 2 },
});
