import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { THEME } from "../constants/theme";
import { buildMobileLeaseClauses } from "../data/ecosystemData";
import { PortalKey } from "../context/MobileAppContext";
import { EditorialCard } from "../components/TactileCard";
import { EditorialButton } from "../components/TactileButton";
import { GlassBadge } from "../components/BadgePill";
import { ScreenHeader } from "../components/ScreenHeader";
import { MobileRoleGate } from "../components/MobileRoleGate";

interface LeaseScreenProps {
  onNavigatePortal?: (portal: PortalKey) => void;
}

/**
 * Bilingual Statutory Tenancy Lease Generator matching apps/web/app/lease/page.tsx.
 */
export const LeaseScreen: React.FC<LeaseScreenProps> = ({ onNavigatePortal }) => {
  const [language, setLanguage] = useState<"bn" | "en">("bn");
  const [monthlyRent, setMonthlyRent] = useState(42000);
  const [securityDeposit, setSecurityDeposit] = useState(84000);
  const [serviceCharge, setServiceCharge] = useState(6000);
  const [noticeDays, setNoticeDays] = useState(60);

  const clauses = useMemo(
    () => buildMobileLeaseClauses(monthlyRent, securityDeposit, serviceCharge, noticeDays),
    [monthlyRent, securityDeposit, serviceCharge, noticeDays]
  );

  const exceedsStatutoryAdvance = securityDeposit > monthlyRent * 2;

  const switchLang = (lang: "bn" | "en") => {
    setLanguage(lang);
  };

  return (
    <MobileRoleGate
      allowedRoles={["renter", "landlord", "admin"]}
      title="Sign In to View Lease Agreements"
      description="Bilingual tenancy deeds and NID/signature fields are restricted to signed-in RentPulse accounts."
      badgeText="Private Lease"
      onNavigatePortal={onNavigatePortal}
    >
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <ScreenHeader
        eyebrow="PREMISES RENT CONTROL ACT, 1991 • TRANSFER OF PROPERTY ACT, 1882"
        title="Bilingual Lease Contract"
        subtitle="Generate legally enforceable Dhaka residential covenants in Bangla (বাংলা) or English."
        badgeLabel="Act 1991"
      />

      {/* Language Toggle Capsule */}
      <View style={styles.langBar}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => switchLang("bn")}
          style={[styles.langBtn, language === "bn" && styles.langBtnActive]}
        >
          <Text style={[styles.langText, language === "bn" && styles.langTextActive]}>
            বাংলা (Statutory)
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => switchLang("en")}
          style={[styles.langBtn, language === "en" && styles.langBtnActive]}
        >
          <Text style={[styles.langText, language === "en" && styles.langTextActive]}>
            English (Standard)
          </Text>
        </TouchableOpacity>
      </View>

      {/* Live Financial Tuner */}
      <EditorialCard style={styles.card}>
        <View style={styles.cardHead}>
          <Text style={styles.cardTitle}>Live Reactive Financial Tuner</Text>
          <GlassBadge label="Reactive" variant="forest" size="sm" />
        </View>

        <View style={styles.tunerRow}>
          <Text style={styles.tunerLabel}>Monthly Base Rent</Text>
          <View style={styles.stepper}>
            <TouchableOpacity
              onPress={() => setMonthlyRent((r) => Math.max(8000, r - 2000))}
              style={styles.stepBtn}
            >
              <Text style={styles.stepBtnText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.tunerValue}>৳{monthlyRent.toLocaleString()}</Text>
            <TouchableOpacity
              onPress={() => setMonthlyRent((r) => r + 2000)}
              style={styles.stepBtn}
            >
              <Text style={styles.stepBtnText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.tunerRow}>
          <Text style={styles.tunerLabel}>Security Deposit</Text>
          <View style={styles.stepper}>
            <TouchableOpacity
              onPress={() => setSecurityDeposit((d) => Math.max(10000, d - 10000))}
              style={styles.stepBtn}
            >
              <Text style={styles.stepBtnText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.tunerValue}>৳{securityDeposit.toLocaleString()}</Text>
            <TouchableOpacity
              onPress={() => setSecurityDeposit((d) => d + 10000)}
              style={styles.stepBtn}
            >
              <Text style={styles.stepBtnText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.tunerRow}>
          <Text style={styles.tunerLabel}>Service Charge</Text>
          <View style={styles.stepper}>
            <TouchableOpacity
              onPress={() => setServiceCharge((s) => Math.max(1000, s - 500))}
              style={styles.stepBtn}
            >
              <Text style={styles.stepBtnText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.tunerValue}>৳{serviceCharge.toLocaleString()}</Text>
            <TouchableOpacity
              onPress={() => setServiceCharge((s) => s + 500)}
              style={styles.stepBtn}
            >
              <Text style={styles.stepBtnText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.tunerRow}>
          <Text style={styles.tunerLabel}>Termination Notice</Text>
          <View style={styles.noticeRow}>
            {[30, 60].map((d) => (
              <TouchableOpacity
                key={d}
                onPress={() => setNoticeDays(d)}
                style={[styles.noticeChip, noticeDays === d && styles.noticeChipActive]}
              >
                <Text
                  style={[styles.noticeText, noticeDays === d && styles.noticeTextActive]}
                >
                  {d} Days
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {exceedsStatutoryAdvance && (
          <View style={styles.warnBox}>
            <Text style={styles.warnText}>
              ⚠️ Deposit exceeds 2 months base rent. Act 1991 advises keeping refundable advance ≤ 2 months.
            </Text>
          </View>
        )}
      </EditorialCard>

      {/* Bilingual Lease Deed Paper */}
      <EditorialCard style={styles.deedCard}>
        <View style={styles.deedTop}>
          <Text style={styles.deedHeaderTitle}>
            {language === "bn"
              ? "গণপ্রজাতন্ত্রী বাংলাদেশ — বাড়ি ভাড়ার চুক্তিপত্র"
              : "RESIDENTIAL TENANCY LEASE AGREEMENT — DHAKA"}
          </Text>
          <Text style={styles.deedMeta}>Contract ID: RP-LEASE-2026-042 • Dhanmondi R/A Flat 5-B</Text>
        </View>

        <View style={styles.partiesBox}>
          <Text style={styles.partyLine}>
            <Text style={{ fontWeight: "700" }}>
              {language === "bn" ? "১ম পক্ষ (মালিক): " : "Lessor: "}
            </Text>
            Alhaj Rafiqul Islam • NID: 19582692014000318
          </Text>
          <Text style={styles.partyLine}>
            <Text style={{ fontWeight: "700" }}>
              {language === "bn" ? "২য় পক্ষ (ভাড়াটিয়া): " : "Lessee: "}
            </Text>
            Dr. Farhana Yasmin • NID: 19882692019000842
          </Text>
        </View>

        {clauses.map((c) => (
          <View key={c.number} style={styles.clauseBlock}>
            <Text style={styles.clauseHeading}>
              {c.number}. {language === "bn" ? c.headingBn : c.headingEn}
            </Text>
            <Text style={styles.clauseBody}>
              {language === "bn" ? c.contentBn : c.contentEn}
            </Text>
          </View>
        ))}

        <View style={styles.sigRow}>
          <View style={styles.sigBox}>
            <View style={styles.sigLine} />
            <Text style={styles.sigLabel}>
              {language === "bn" ? "১ম পক্ষের স্বাক্ষর" : "Lessor Signature"}
            </Text>
          </View>
          <View style={styles.sigBox}>
            <View style={styles.sigLine} />
            <Text style={styles.sigLabel}>
              {language === "bn" ? "২য় পক্ষের স্বাক্ষর" : "Lessee Signature"}
            </Text>
          </View>
        </View>

        <EditorialButton
          label={language === "bn" ? "📄 Export Statutory Deed PDF" : "📄 Export Lease PDF"}
          variant="primary"
          onPress={() =>
            Alert.alert(
              "Statutory Deed Ready",
              `RP-LEASE-2026-042 prepared in ${language === "bn" ? "Bengali (বাংলা)" : "English"} for Non-Judicial Stamp Paper.`
            )
          }
          style={{ marginTop: 14 }}
        />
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
  langBar: {
    flexDirection: "row",
    backgroundColor: THEME.colors.mutedSand,
    borderRadius: THEME.radii.pill,
    padding: 4,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    marginBottom: 14,
  },
  langBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: THEME.radii.pill,
    alignItems: "center",
  },
  langBtnActive: {
    backgroundColor: THEME.colors.forest,
    ...THEME.shadows.subtle,
  },
  langText: {
    fontSize: 12,
    fontWeight: "600",
    color: THEME.colors.inkSecondary,
  },
  langTextActive: {
    color: THEME.colors.canvas,
    fontWeight: "700",
  },
  card: {
    marginBottom: 14,
  },
  cardHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.hairline,
    paddingBottom: 10,
    marginBottom: 10,
  },
  cardTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 15.5,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
  },
  tunerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 7,
  },
  tunerLabel: {
    fontSize: 12.5,
    fontWeight: "600",
    color: THEME.colors.inkSecondary,
  },
  stepper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  stepBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: THEME.colors.mutedSand,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    alignItems: "center",
    justifyContent: "center",
  },
  stepBtnText: {
    fontSize: 15,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
  },
  tunerValue: {
    fontSize: 13.5,
    fontWeight: "800",
    color: THEME.colors.inkPrimary,
    minWidth: 74,
    textAlign: "center",
    fontVariant: ["tabular-nums"],
  },
  noticeRow: {
    flexDirection: "row",
    gap: 6,
  },
  noticeChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: THEME.radii.pill,
    backgroundColor: THEME.colors.mutedSand,
  },
  noticeChipActive: {
    backgroundColor: THEME.colors.forest,
  },
  noticeText: {
    fontSize: 11.5,
    fontWeight: "600",
    color: THEME.colors.inkSecondary,
  },
  noticeTextActive: {
    color: THEME.colors.canvas,
  },
  warnBox: {
    marginTop: 10,
    backgroundColor: THEME.colors.terracottaLight,
    borderWidth: 1,
    borderColor: "rgba(189, 83, 56, 0.2)",
    borderRadius: THEME.radii.md,
    padding: 10,
  },
  warnText: {
    fontSize: 11,
    fontWeight: "600",
    color: THEME.colors.terracotta,
    lineHeight: 16,
  },
  deedCard: {
    marginBottom: 16,
  },
  deedTop: {
    alignItems: "center",
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.hairline,
    marginBottom: 12,
  },
  deedHeaderTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 15.5,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    textAlign: "center",
  },
  deedMeta: {
    fontSize: 11,
    fontFamily: THEME.fonts.mono,
    color: THEME.colors.forest,
    marginTop: 3,
  },
  partiesBox: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    padding: 10,
    marginBottom: 12,
    gap: 4,
  },
  partyLine: {
    fontSize: 11.5,
    color: THEME.colors.inkPrimary,
  },
  clauseBlock: {
    marginBottom: 11,
  },
  clauseHeading: {
    fontSize: 12.5,
    fontWeight: "700",
    color: THEME.colors.forest,
    marginBottom: 2,
  },
  clauseBody: {
    fontSize: 12,
    color: THEME.colors.inkSecondary,
    lineHeight: 18,
  },
  sigRow: {
    flexDirection: "row",
    gap: 20,
    marginTop: 16,
  },
  sigBox: {
    flex: 1,
    alignItems: "center",
  },
  sigLine: {
    width: "100%",
    height: 1,
    backgroundColor: THEME.colors.hairlineHover,
    marginBottom: 4,
    marginTop: 18,
  },
  sigLabel: {
    fontSize: 10.5,
    color: THEME.colors.inkSecondary,
    fontWeight: "600",
  },
});
