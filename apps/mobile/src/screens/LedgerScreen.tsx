import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import { THEME } from "../constants/theme";
import { PortalKey } from "../context/MobileAppContext";
import { EditorialCard } from "../components/TactileCard";
import { EditorialButton } from "../components/TactileButton";
import { GlassBadge } from "../components/BadgePill";
import { ScreenHeader } from "../components/ScreenHeader";
import { AnimatedModalSheet } from "../components/AnimatedModalSheet";
import { MobileRoleGate } from "../components/MobileRoleGate";

interface LedgerScreenProps {
  onNavigatePortal?: (portal: PortalKey) => void;
}

interface MobileLedgerItem {
  id: string;
  monthLabel: string;
  dueDate: string;
  baseRentBdt: number;
  serviceChargeBdt: number;
  descoElectricityBdt: number;
  titasGasBdt: number;
  wasaWaterBdt: number;
  fiberInternetBdt: number;
  totalPayableBdt: number;
  status: "PAID" | "PENDING";
  paymentMethod?: string;
  transactionId?: string;
  receiptNumber?: string;
  paidAt?: string;
}

// Seed ledger entries matching web & Phase 5 dataset (BKASH & VISA rails with বাড়ি ভাড়ার রশিদ)
const INITIAL_LEDGER_ITEMS: MobileLedgerItem[] = [
  {
    id: "led-1",
    monthLabel: "November 2026",
    dueDate: "2026-11-05",
    baseRentBdt: 48000,
    serviceChargeBdt: 6500,
    descoElectricityBdt: 3240,
    titasGasBdt: 1080,
    wasaWaterBdt: 1200,
    fiberInternetBdt: 1500,
    totalPayableBdt: 61520,
    status: "PAID",
    paymentMethod: "BKASH_ESCROW (BKASH / VISA)",
    transactionId: "TXN-BKS-8839210",
    receiptNumber: "RP-RCPT-814902",
    paidAt: "2026-11-03T16:20:00+06:00",
  },
  {
    id: "led-2",
    monthLabel: "December 2026",
    dueDate: "2026-12-05",
    baseRentBdt: 48000,
    serviceChargeBdt: 6500,
    descoElectricityBdt: 2980,
    titasGasBdt: 1080,
    wasaWaterBdt: 1200,
    fiberInternetBdt: 1500,
    totalPayableBdt: 61260,
    status: "PENDING",
  },
];

export const LedgerScreen: React.FC<LedgerScreenProps> = ({ onNavigatePortal }) => {
  const [entries, setEntries] = useState<MobileLedgerItem[]>(INITIAL_LEDGER_ITEMS);
  const [payingEntry, setPayingEntry] = useState<MobileLedgerItem | null>(null);
  const [receiptEntry, setReceiptEntry] = useState<MobileLedgerItem | null>(null);
  const [rail, setRail] = useState<"card" | "mfs">("card");
  const [mfsMethod, setMfsMethod] = useState<"bKash" | "Nagad">("bKash");
  const [walletNo, setWalletNo] = useState("01711234567");
  const [cardNumber, setCardNumber] = useState("4242 4242 4242 4242");

  const totals = useMemo(() => {
    const settled = entries.filter((e) => e.status === "PAID").reduce((s, e) => s + e.totalPayableBdt, 0);
    const due = entries.filter((e) => e.status === "PENDING").reduce((s, e) => s + e.totalPayableBdt, 0);
    return { escrowDeposit: 84000, settled, due };
  }, [entries]);

  const handlePayNow = () => {
    if (!payingEntry) return;
    if (rail === "mfs" && (!walletNo.startsWith("01") || walletNo.replace(/\D/g, "").length !== 11)) {
      Alert.alert("Invalid Wallet Number", "Enter an 11-digit BD mobile number starting with 01.");
      return;
    }

    const cleanCard = cardNumber.replace(/\D/g, "");
    const methodLabel =
      rail === "card"
        ? `VISA •••• ${cleanCard.slice(-4) || "4242"}`
        : `${mfsMethod.toUpperCase()} (${walletNo})`;
    const trxId =
      rail === "card"
        ? `TX-VISA-${Math.floor(1000000 + Math.random() * 8999999)}`
        : `BK-${Math.floor(1000000 + Math.random() * 8999999)}`;
    const receiptNumber = `RP-RCPT-${Math.floor(100000 + Math.random() * 899999)}`;
    const paidAt = new Date().toISOString();

    const updated = entries.map((e) =>
      e.id === payingEntry.id
        ? {
            ...e,
            status: "PAID" as const,
            paymentMethod: methodLabel,
            transactionId: trxId,
            receiptNumber,
            paidAt,
          }
        : e
    );

    setEntries(updated);
    const completed = updated.find((e) => e.id === payingEntry.id) || null;
    setPayingEntry(null);
    setReceiptEntry(completed);
  };

  return (
    <MobileRoleGate
      allowedRoles={["renter", "landlord", "admin"]}
      title="Sign In to Access Rent Ledger"
      description="Monthly utility statements, escrow deposits, MFS/card receipts, and transaction IDs require an authenticated account."
      badgeText="Private Ledger"
      onNavigatePortal={onNavigatePortal}
    >
    <View style={styles.screen}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          eyebrow="DOUBLE-ENTRY LEDGER • CARDS & MFS GATEWAY"
          title="Rent & Utility Ledger"
          subtitle="Pay rent & utilities via Visa/Mastercard or bKash/Nagad with instant statutory receipts."
          badgeLabel="Verified Escrow"
        />

        {/* Website-Matched Financial KPI Summary */}
        <EditorialCard style={styles.kpiCard}>
          <View style={styles.kpiRow}>
            <View style={styles.kpiCol}>
              <Text style={styles.kpiLabel}>ESCROW DEPOSIT</Text>
              <Text style={styles.kpiVal}>৳{totals.escrowDeposit.toLocaleString()}</Text>
            </View>
            <View style={styles.kpiDiv} />
            <View style={styles.kpiCol}>
              <Text style={styles.kpiLabel}>SETTLED PAID</Text>
              <Text style={[styles.kpiVal, { color: THEME.colors.forest }]}>
                ৳{totals.settled.toLocaleString()}
              </Text>
            </View>
            <View style={styles.kpiDiv} />
            <View style={styles.kpiCol}>
              <Text style={styles.kpiLabel}>DUE BALANCE</Text>
              <Text
                style={[
                  styles.kpiVal,
                  { color: totals.due > 0 ? THEME.colors.terracotta : THEME.colors.forest },
                ]}
              >
                ৳{totals.due.toLocaleString()}
              </Text>
            </View>
          </View>
        </EditorialCard>

        {entries.map((item) => {
          const isPaid = item.status === "PAID";
          return (
            <EditorialCard key={item.id} style={styles.ledgerCard}>
              <View style={styles.cardTop}>
                <Text style={styles.monthName}>{item.monthLabel}</Text>
                <GlassBadge
                  label={isPaid ? "✓ PAID & SETTLED" : "⏳ DUE FOR PAYMENT"}
                  variant={isPaid ? "forest" : "peach"}
                  size="sm"
                />
              </View>

              <Text style={styles.dueText}>Payment Due: {item.dueDate}</Text>

              <View style={styles.costTable}>
                <View style={styles.costRow}>
                  <Text style={styles.costLabel}>Base Rent (Lessor Net)</Text>
                  <Text style={styles.costValue}>৳{item.baseRentBdt.toLocaleString()}</Text>
                </View>
                <View style={styles.costRow}>
                  <Text style={styles.costLabel}>Building Service Charge</Text>
                  <Text style={styles.costValue}>৳{item.serviceChargeBdt.toLocaleString()}</Text>
                </View>
                <View style={styles.costRow}>
                  <Text style={styles.costLabel}>DESCO Electricity (Prepaid)</Text>
                  <Text style={styles.costValue}>৳{item.descoElectricityBdt.toLocaleString()}</Text>
                </View>
                <View style={styles.costRow}>
                  <Text style={styles.costLabel}>Titas Gas Supply</Text>
                  <Text style={styles.costValue}>৳{item.titasGasBdt.toLocaleString()}</Text>
                </View>
                <View style={styles.costRow}>
                  <Text style={styles.costLabel}>WASA Water & Fiber</Text>
                  <Text style={styles.costValue}>
                    ৳{(item.wasaWaterBdt + item.fiberInternetBdt).toLocaleString()}
                  </Text>
                </View>

                <View style={[styles.costRow, styles.costTotalRow]}>
                  <Text style={styles.costTotalLabel}>Total Monthly Liability</Text>
                  <Text style={styles.costTotalValue}>৳{item.totalPayableBdt.toLocaleString()}</Text>
                </View>
              </View>

              {isPaid ? (
                <View style={styles.paidBox}>
                  <Text style={styles.paidMethod}>
                    Settled via {item.paymentMethod} • TrxID: {item.transactionId}
                  </Text>
                  <EditorialButton
                    label="🧾 View Statutory Rent Receipt (বাড়ি ভাড়ার রশিদ)"
                    size="sm"
                    variant="outline"
                    onPress={() => setReceiptEntry(item)}
                    style={{ marginTop: 8 }}
                  />
                </View>
              ) : (
                <EditorialButton
                  label="💳 Authorize Payment (Card / MFS)"
                  variant="primary"
                  onPress={() => setPayingEntry(item)}
                  style={{ marginTop: 12 }}
                />
              )}
            </EditorialCard>
          );
        })}
      </ScrollView>

      {/* Animated Multi-Rail Checkout Bottom Sheet */}
      <AnimatedModalSheet
        visible={Boolean(payingEntry)}
        onClose={() => setPayingEntry(null)}
      >
        {payingEntry && (
          <View>
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalTitle}>Checkout Escrow</Text>
                <Text style={styles.modalSubtitle}>{payingEntry.monthLabel} Liability</Text>
              </View>
              <TouchableOpacity onPress={() => setPayingEntry(null)}>
                <Text style={styles.closeBtnText}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.amountBox}>
              <Text style={styles.amountLabel}>Total Payable Amount</Text>
              <Text style={styles.amountValue}>৳{payingEntry.totalPayableBdt.toLocaleString()}</Text>
            </View>

            {/* Card vs MFS Switcher */}
            <View style={styles.railTabs}>
              <TouchableOpacity
                onPress={() => setRail("card")}
                style={[styles.railBtn, rail === "card" && styles.railBtnActive]}
              >
                <Text style={[styles.railText, rail === "card" && styles.railTextActive]}>
                  💳 Card (Visa / MC)
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setRail("mfs")}
                style={[styles.railBtn, rail === "mfs" && styles.railBtnActive]}
              >
                <Text style={[styles.railText, rail === "mfs" && styles.railTextActive]}>
                  📱 MFS (bKash / Nagad)
                </Text>
              </TouchableOpacity>
            </View>

            {rail === "card" ? (
              <View>
                <Text style={styles.inputLabel}>Card Number (Visa / Mastercard / AMEX)</Text>
                <TextInput
                  value={cardNumber}
                  onChangeText={setCardNumber}
                  keyboardType="numeric"
                  style={styles.input}
                />
              </View>
            ) : (
              <View>
                <View style={styles.mfsChips}>
                  {(["bKash", "Nagad"] as const).map((m) => (
                    <TouchableOpacity
                      key={m}
                      onPress={() => setMfsMethod(m)}
                      style={[styles.mfsChip, mfsMethod === m && styles.mfsChipActive]}
                    >
                      <Text
                        style={[styles.mfsChipText, mfsMethod === m && styles.mfsChipTextActive]}
                      >
                        {m}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
                <Text style={styles.inputLabel}>{mfsMethod} Wallet Number</Text>
                <TextInput
                  value={walletNo}
                  onChangeText={setWalletNo}
                  keyboardType="phone-pad"
                  style={styles.input}
                />
              </View>
            )}

            <View style={styles.modalActions}>
              <EditorialButton
                label={`Authorize ৳${payingEntry.totalPayableBdt.toLocaleString()}`}
                variant="primary"
                onPress={handlePayNow}
                style={{ flex: 1 }}
              />
              <EditorialButton
                label="Cancel"
                variant="outline"
                onPress={() => setPayingEntry(null)}
              />
            </View>
          </View>
        )}
      </AnimatedModalSheet>

      {/* Animated Statutory Money Receipt Modal */}
      <AnimatedModalSheet
        visible={Boolean(receiptEntry)}
        onClose={() => setReceiptEntry(null)}
      >
        {receiptEntry && (
          <View>
            <View style={styles.receiptHead}>
              <Text style={styles.receiptBangla}>বাড়ি ভাড়ার মানি রিসিট (বাড়ি ভাড়ার রশিদ)</Text>
              <Text style={styles.receiptSub}>Official Residential Tenancy Money Receipt</Text>
              <Text style={styles.receiptNo}>
                {receiptEntry.receiptNumber || "RP-RCPT-814902"} • {receiptEntry.transactionId}
              </Text>
            </View>

            <View style={styles.receiptGrid}>
              <View style={styles.rRow}>
                <Text style={styles.rKey}>Tenant (ভাড়াটিয়া)</Text>
                <Text style={styles.rVal}>Dr. Farhana Yasmin</Text>
              </View>
              <View style={styles.rRow}>
                <Text style={styles.rKey}>Lessor (বাড়িওয়ালা)</Text>
                <Text style={styles.rVal}>Alhaj Rafiqul Islam</Text>
              </View>
              <View style={styles.rRow}>
                <Text style={styles.rKey}>Cycle</Text>
                <Text style={styles.rVal}>{receiptEntry.monthLabel}</Text>
              </View>
              <View style={styles.rRow}>
                <Text style={styles.rKey}>Amount Settled</Text>
                <Text style={[styles.rVal, { color: THEME.colors.forest, fontWeight: "800" }]}>
                  ৳{receiptEntry.totalPayableBdt.toLocaleString()}
                </Text>
              </View>
              <View style={styles.rRow}>
                <Text style={styles.rKey}>Gateway</Text>
                <Text style={styles.rVal}>{receiptEntry.paymentMethod}</Text>
              </View>
            </View>

            <EditorialButton
              label="Done & Close Receipt"
              variant="primary"
              onPress={() => setReceiptEntry(null)}
            />
          </View>
        )}
      </AnimatedModalSheet>
    </View>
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
  kpiCard: {
    marginBottom: 14,
  },
  kpiRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  kpiCol: {
    flex: 1,
    alignItems: "center",
  },
  kpiLabel: {
    fontSize: 9.5,
    fontWeight: "700",
    color: THEME.colors.inkTertiary,
    letterSpacing: 0.5,
  },
  kpiVal: {
    fontFamily: THEME.fonts.display,
    fontSize: 16,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginTop: 2,
    fontVariant: ["tabular-nums"],
  },
  kpiDiv: {
    width: 1,
    height: 28,
    backgroundColor: THEME.colors.hairline,
  },
  ledgerCard: {
    marginBottom: 16,
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  monthName: {
    fontFamily: THEME.fonts.display,
    fontSize: 17,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
  },
  dueText: {
    fontSize: 12,
    color: THEME.colors.inkSecondary,
    marginBottom: 12,
  },
  costTable: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderRadius: THEME.radii.lg,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    padding: THEME.spacing.md,
  },
  costRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 5,
  },
  costLabel: {
    fontSize: 12,
    color: THEME.colors.inkSecondary,
    fontWeight: "500",
  },
  costValue: {
    fontSize: 12,
    fontWeight: "600",
    color: THEME.colors.inkPrimary,
    fontVariant: ["tabular-nums"],
  },
  costTotalRow: {
    borderTopWidth: 1,
    borderTopColor: THEME.colors.hairline,
    marginTop: 8,
    paddingTop: 10,
  },
  costTotalLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
  },
  costTotalValue: {
    fontSize: 15,
    fontWeight: "800",
    color: THEME.colors.forest,
    fontVariant: ["tabular-nums"],
  },
  paidBox: {
    backgroundColor: THEME.colors.forestLight,
    borderWidth: 1,
    borderColor: "rgba(44, 74, 62, 0.16)",
    borderRadius: THEME.radii.lg,
    padding: 10,
    marginTop: 12,
  },
  paidMethod: {
    fontSize: 11.5,
    fontWeight: "700",
    color: THEME.colors.forest,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  modalTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 18.5,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
  },
  modalSubtitle: {
    fontSize: 12,
    color: THEME.colors.inkSecondary,
  },
  closeBtnText: {
    fontSize: 17,
    fontWeight: "600",
    color: THEME.colors.inkSecondary,
    padding: 4,
  },
  amountBox: {
    backgroundColor: THEME.colors.forestLight,
    borderWidth: 1,
    borderColor: "rgba(44, 74, 62, 0.16)",
    borderRadius: THEME.radii.lg,
    padding: 12,
    marginBottom: 14,
  },
  amountLabel: {
    fontSize: 11,
    color: THEME.colors.forest,
    fontWeight: "600",
  },
  amountValue: {
    fontSize: 22,
    fontWeight: "800",
    color: THEME.colors.forest,
    marginTop: 2,
    fontVariant: ["tabular-nums"],
  },
  railTabs: {
    flexDirection: "row",
    backgroundColor: THEME.colors.mutedSand,
    padding: 4,
    borderRadius: THEME.radii.pill,
    marginBottom: 12,
  },
  railBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: THEME.radii.pill,
    alignItems: "center",
  },
  railBtnActive: {
    backgroundColor: THEME.colors.surface,
    ...THEME.shadows.subtle,
  },
  railText: {
    fontSize: 12,
    fontWeight: "600",
    color: THEME.colors.inkSecondary,
  },
  railTextActive: {
    color: THEME.colors.inkPrimary,
    fontWeight: "700",
  },
  mfsChips: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 10,
  },
  mfsChip: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    alignItems: "center",
    backgroundColor: THEME.colors.surfaceSubtle,
  },
  mfsChipActive: {
    borderColor: THEME.colors.forest,
    backgroundColor: THEME.colors.forestLight,
  },
  mfsChipText: {
    fontSize: 12.5,
    fontWeight: "600",
    color: THEME.colors.inkSecondary,
  },
  mfsChipTextActive: {
    color: THEME.colors.forest,
    fontWeight: "700",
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
    fontSize: 13.5,
    fontFamily: THEME.fonts.mono,
    color: THEME.colors.inkPrimary,
    marginBottom: 14,
  },
  modalActions: {
    flexDirection: "row",
    gap: 8,
  },
  receiptHead: {
    alignItems: "center",
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.hairline,
    marginBottom: 12,
  },
  receiptBangla: {
    fontFamily: THEME.fonts.display,
    fontSize: 16,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
  },
  receiptSub: {
    fontSize: 10.5,
    fontWeight: "700",
    color: THEME.colors.forest,
    letterSpacing: 0.6,
    textTransform: "uppercase",
    marginTop: 2,
  },
  receiptNo: {
    fontSize: 11,
    fontFamily: THEME.fonts.mono,
    color: THEME.colors.inkSecondary,
    marginTop: 4,
  },
  receiptGrid: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderRadius: THEME.radii.lg,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    padding: 12,
    gap: 8,
    marginBottom: 16,
  },
  rRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  rKey: {
    fontSize: 12,
    color: THEME.colors.inkSecondary,
  },
  rVal: {
    fontSize: 12.5,
    fontWeight: "600",
    color: THEME.colors.inkPrimary,
  },
});
