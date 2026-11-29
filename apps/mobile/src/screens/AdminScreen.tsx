import React, { useMemo, useState } from "react";
import { ScrollView, View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { THEME } from "../constants/theme";
import { PortalKey, useMobileApp } from "../context/MobileAppContext";
import { EditorialCard } from "../components/TactileCard";
import { EditorialButton } from "../components/TactileButton";
import { GlassBadge } from "../components/BadgePill";
import { ScreenHeader } from "../components/ScreenHeader";
import { MobileRoleGate } from "../components/MobileRoleGate";

interface AdminScreenProps {
  onNavigatePortal: (portal: PortalKey) => void;
}

type AdminTab = "deeds" | "listings" | "users" | "compliance";

export const AdminScreen: React.FC<AdminScreenProps> = ({ onNavigatePortal }) => {
  const {
    accounts,
    allRawListings,
    suspendedIds,
    deeds,
    appointments,
    updateDeedStatus,
    toggleListingVerified,
    toggleListingSuspended,
    toggleAccountVerified,
  } = useMobileApp();

  const [tab, setTab] = useState<AdminTab>("deeds");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "pending_audit" | "approved_verified" | "flagged_duplicate">("all");
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const pendingCount = useMemo(
    () => deeds.filter((d) => d.auditStatus === "pending_audit").length,
    [deeds]
  );

  const filteredDeeds = useMemo(() => {
    const q = search.trim().toLowerCase();
    return deeds.filter((d) => {
      if (statusFilter !== "all" && d.auditStatus !== statusFilter) return false;
      if (!q) return true;
      return `${d.propertyTitle} ${d.landlordName} ${d.thana} ${d.holdingNumber} ${d.sha256Hash}`
        .toLowerCase()
        .includes(q);
    });
  }, [deeds, search, statusFilter]);

  const filteredListings = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = q
      ? allRawListings.filter((item) =>
          `${item.title} ${item.blockSector} ${item.thana} ${item.landlordName}`
            .toLowerCase()
            .includes(q)
        )
      : allRawListings;
    return list.slice(0, 30);
  }, [allRawListings, search]);

  return (
    <MobileRoleGate
      allowedRoles={["admin"]}
      title="Admin Authorization Required"
      description="Saf-Kabala deed approvals, listing moderation, and KYC identity toggles are restricted strictly to Compliance Admin accounts."
      badgeText="Admin Only"
      onNavigatePortal={onNavigatePortal}
    >
      <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ScreenHeader
          eyebrow="PLATFORM COMPLIANCE CONSOLE"
          title="Operations & Admin Panel"
          subtitle="Approve SHA-256 title deeds, moderate Discovery listings, and audit owner KYC badges."
          badgeLabel={`${pendingCount} Pending`}
        />

        {toast && (
          <View style={styles.toastBox}>
            <Text style={styles.toastText}>✓ {toast}</Text>
          </View>
        )}

        {/* KPI Grid */}
        <View style={styles.kpiRow}>
          <EditorialCard style={styles.kpiTile} hasShadow={false}>
            <Text style={styles.kpiVal}>{pendingCount}</Text>
            <Text style={styles.kpiLbl}>PENDING DEEDS</Text>
          </EditorialCard>
          <EditorialCard style={styles.kpiTile} hasShadow={false}>
            <Text style={[styles.kpiVal, { color: THEME.colors.forest }]}>{allRawListings.length}</Text>
            <Text style={styles.kpiLbl}>TOTAL UNITS</Text>
          </EditorialCard>
          <EditorialCard style={styles.kpiTile} hasShadow={false}>
            <Text style={[styles.kpiVal, { color: THEME.colors.terracotta }]}>{suspendedIds.length}</Text>
            <Text style={styles.kpiLbl}>SUSPENDED</Text>
          </EditorialCard>
        </View>

        {/* 4-Tab Bar */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabRow}>
          {[
            { id: "deeds", label: "Title Deed Audit" },
            { id: "listings", label: "Listings Moderation" },
            { id: "users", label: "Users & Owners" },
            { id: "compliance", label: "Statutory Compliance" },
          ].map((t) => {
            const active = tab === t.id;
            return (
              <TouchableOpacity
                key={t.id}
                onPress={() => setTab(t.id as AdminTab)}
                style={[styles.tabPill, active && styles.tabPillActive]}
              >
                <Text style={[styles.tabText, active && styles.tabTextActive]}>{t.label}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {(tab === "deeds" || tab === "listings") && (
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder={tab === "deeds" ? "Search deed title, hash, or landlord..." : "Filter listings by area or title..."}
            placeholderTextColor={THEME.colors.inkTertiary}
            style={styles.searchInput}
          />
        )}

        {/* TAB 1: TITLE DEED AUDIT */}
        {tab === "deeds" && (
          <View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
              {[
                { id: "all", label: "All" },
                { id: "pending_audit", label: "Pending" },
                { id: "approved_verified", label: "Approved" },
                { id: "flagged_duplicate", label: "Flagged" },
              ].map((st) => (
                <TouchableOpacity
                  key={st.id}
                  onPress={() => setStatusFilter(st.id as typeof statusFilter)}
                  style={[styles.chip, statusFilter === st.id && styles.chipActive]}
                >
                  <Text style={[styles.chipText, statusFilter === st.id && styles.chipTextActive]}>
                    {st.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <EditorialButton
              label="📜 Open Dedicated Deed Verification Registry"
              size="sm"
              variant="outline"
              onPress={() => onNavigatePortal("DEED_VERIFY")}
              style={{ marginBottom: 10 }}
            />

            {filteredDeeds.map((rec) => (
              <EditorialCard key={rec.id} style={styles.card}>
                <View style={styles.rowBetween}>
                  <Text style={styles.cardTitle}>{rec.propertyTitle}</Text>
                  <GlassBadge
                    label={
                      rec.auditStatus === "approved_verified"
                        ? "✓ Approved"
                        : rec.auditStatus === "flagged_duplicate"
                        ? "⚠ Flagged"
                        : "⏳ Pending"
                    }
                    variant={
                      rec.auditStatus === "approved_verified"
                        ? "forest"
                        : rec.auditStatus === "flagged_duplicate"
                        ? "terracotta"
                        : "neutral"
                    }
                    size="sm"
                  />
                </View>
                <Text style={styles.meta}>
                  {rec.landlordName} • {rec.holdingNumber}, {rec.thana}
                </Text>
                <Text style={styles.hash}>SHA-256: {rec.sha256Hash.slice(0, 24)}...</Text>
                <Text style={styles.notes}>{rec.auditorNotes}</Text>

                <View style={styles.actionRow}>
                  {rec.auditStatus !== "approved_verified" && (
                    <EditorialButton
                      label="Approve Deed"
                      size="sm"
                      variant="primary"
                      onPress={() => {
                        updateDeedStatus(rec.id, "approved_verified");
                        notify(`Approved deed for ${rec.propertyTitle}`);
                      }}
                      style={{ flex: 1 }}
                    />
                  )}
                  {rec.auditStatus !== "pending_audit" && (
                    <EditorialButton
                      label="Revoke"
                      size="sm"
                      variant="outline"
                      onPress={() => {
                        updateDeedStatus(rec.id, "pending_audit");
                        notify(`Returned ${rec.propertyTitle} to pending`);
                      }}
                      style={{ flex: 1 }}
                    />
                  )}
                  {rec.auditStatus !== "flagged_duplicate" && (
                    <EditorialButton
                      label="Flag Fraud"
                      size="sm"
                      variant="terracotta"
                      onPress={() => {
                        updateDeedStatus(rec.id, "flagged_duplicate");
                        notify(`Flagged ${rec.propertyTitle} as duplicate`);
                      }}
                      style={{ flex: 1 }}
                    />
                  )}
                </View>
              </EditorialCard>
            ))}
          </View>
        )}

        {/* TAB 2: LISTINGS MODERATION */}
        {tab === "listings" && (
          <View>
            {filteredListings.map((item) => {
              const isSuspended = suspendedIds.includes(item.id);
              return (
                <EditorialCard key={item.id} style={styles.card}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.cardTitle}>{item.title}</Text>
                    <GlassBadge
                      label={isSuspended ? "Suspended" : item.isVerifiedLessor ? "Verified" : "Unverified"}
                      variant={isSuspended ? "terracotta" : item.isVerifiedLessor ? "forest" : "neutral"}
                      size="sm"
                    />
                  </View>
                  <Text style={styles.meta}>
                    {item.blockSector}, {item.thana} • ৳{item.costBreakdown.baseRent.toLocaleString()}/mo • Owner: {item.landlordName}
                  </Text>
                  <View style={styles.actionRow}>
                    <EditorialButton
                      label={item.isVerifiedLessor ? "Revoke Badge" : "Verify Lessor"}
                      size="sm"
                      variant="mint"
                      onPress={() => {
                        toggleListingVerified(item.id);
                        notify(`Updated Verified status for ${item.title}`);
                      }}
                      style={{ flex: 1 }}
                    />
                    <EditorialButton
                      label={isSuspended ? "Restore Listing" : "Suspend"}
                      size="sm"
                      variant={isSuspended ? "outline" : "terracotta"}
                      onPress={() => {
                        toggleListingSuspended(item.id);
                        notify(isSuspended ? `Restored ${item.title}` : `Suspended ${item.title}`);
                      }}
                      style={{ flex: 1 }}
                    />
                  </View>
                </EditorialCard>
              );
            })}
          </View>
        )}

        {/* TAB 3: USERS & OWNERS */}
        {tab === "users" && (
          <View>
            {accounts.map((acc) => (
              <EditorialCard key={acc.id} style={styles.card}>
                <View style={styles.rowBetween}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.cardTitle}>{acc.fullName}</Text>
                    <Text style={styles.meta}>
                      {acc.email} • {acc.gender === "female" ? "Female" : "Male"} • {acc.role.toUpperCase()}
                    </Text>
                  </View>
                  <GlassBadge
                    label={acc.isVerified ? "KYC Verified" : "Unverified"}
                    variant={acc.isVerified ? "forest" : "neutral"}
                    size="sm"
                  />
                </View>
                {acc.role !== "admin" && (
                  <EditorialButton
                    label={acc.isVerified ? "Revoke KYC Badge" : "Mark KYC Verified"}
                    size="sm"
                    variant="outline"
                    onPress={() => {
                      toggleAccountVerified(acc.id);
                      notify(`Updated KYC status for ${acc.fullName}`);
                    }}
                    style={{ marginTop: 8 }}
                  />
                )}
              </EditorialCard>
            ))}
          </View>
        )}

        {/* TAB 4: STATUTORY COMPLIANCE */}
        {tab === "compliance" && (
          <View>
            <EditorialCard style={styles.card}>
              <Text style={styles.cardTitle}>DMP CIMS & Act 1991 Oversight</Text>
              <Text style={styles.notes}>
                • Active Title Deeds Audited: {deeds.filter((d) => d.auditStatus === "approved_verified").length} / {deeds.length}
              </Text>
              <Text style={styles.notes}>
                • Scheduled Viewing Windows Logged: {appointments.length} (Host contact phones hidden from Renters & Guests)
              </Text>
              <Text style={styles.notes}>
                • Active RBAC Gates: Landlord-only Property Publishing & Viewing Schedule; Admin-only Deed Audit & Moderation; Client AES-GCM Dossier Vault.
              </Text>
            </EditorialCard>
          </View>
        )}
      </ScrollView>
    </MobileRoleGate>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: THEME.colors.canvas },
  content: { paddingHorizontal: THEME.spacing.lg, paddingTop: THEME.spacing.md, paddingBottom: 42 },
  toastBox: { backgroundColor: THEME.colors.forestLight, borderRadius: THEME.radii.md, padding: 10, marginBottom: 10 },
  toastText: { fontSize: 12, fontWeight: "700", color: THEME.colors.forest },
  kpiRow: { flexDirection: "row", gap: 8, marginBottom: 12 },
  kpiTile: { flex: 1, alignItems: "center", paddingVertical: 10, marginVertical: 0 },
  kpiVal: { fontFamily: THEME.fonts.display, fontSize: 20, fontWeight: "800", color: THEME.colors.inkPrimary },
  kpiLbl: { fontSize: 9.5, fontWeight: "700", color: THEME.colors.inkTertiary, marginTop: 2 },
  tabRow: { gap: 8, paddingBottom: 10 },
  tabPill: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: THEME.radii.pill,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    backgroundColor: THEME.colors.surface,
  },
  tabPillActive: { backgroundColor: THEME.colors.forest, borderColor: THEME.colors.forest },
  tabText: { fontSize: 11.5, fontWeight: "600", color: THEME.colors.inkSecondary },
  tabTextActive: { color: THEME.colors.canvas, fontWeight: "700" },
  searchInput: {
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    borderRadius: THEME.radii.md,
    backgroundColor: THEME.colors.surface,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: THEME.colors.inkPrimary,
    marginBottom: 10,
  },
  filterRow: { gap: 6, marginBottom: 10 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: THEME.radii.pill,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    backgroundColor: THEME.colors.surfaceSubtle,
  },
  chipActive: { backgroundColor: THEME.colors.forestLight, borderColor: THEME.colors.forest },
  chipText: { fontSize: 11, fontWeight: "600", color: THEME.colors.inkSecondary },
  chipTextActive: { color: THEME.colors.forest, fontWeight: "700" },
  card: { marginBottom: 12, marginTop: 0 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", gap: 8 },
  cardTitle: { fontFamily: THEME.fonts.display, fontSize: 15.5, fontWeight: "700", color: THEME.colors.inkPrimary, flex: 1 },
  meta: { fontSize: 11.5, color: THEME.colors.inkSecondary, marginTop: 4 },
  hash: { fontFamily: THEME.fonts.mono, fontSize: 10, color: THEME.colors.forest, marginTop: 4 },
  notes: { fontSize: 11.5, color: THEME.colors.inkSecondary, lineHeight: 17, marginTop: 6 },
  actionRow: { flexDirection: "row", gap: 6, marginTop: 10 },
});
