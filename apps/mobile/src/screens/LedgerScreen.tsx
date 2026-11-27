import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Alert,
} from "react-native";
import { THEME } from "../constants/theme";
import { TactileCard, EditorialCard } from "../components/TactileCard";
import { TactileButton, EditorialButton } from "../components/TactileButton";
import { BadgePill, GlassBadge } from "../components/BadgePill";
import { MonthlyRentLedgerItem } from "@rentpulse/types";

// Seed ledger entries matching Phase 5 dataset (BKASH & VISA rails with বাড়ি ভাড়ার রশিদ)
const MOCK_LEDGER_ITEMS: MonthlyRentLedgerItem[] = [
  {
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
    paidAt: "2026-11-03T16:20:00+06:00",
  },
  {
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

export const LedgerScreen: React.FC = () => {
  const [entries, setEntries] = useState<MonthlyRentLedgerItem[]>(MOCK_LEDGER_ITEMS);
  const [payingEntry, setPayingEntry] = useState<MonthlyRentLedgerItem | null>(null);

  const handlePaySuccess = (method: string) => {
    if (!payingEntry) return;

    const updated = entries.map((e) => {
      if (e.monthLabel === payingEntry.monthLabel) {
        return {
          ...e,
          status: "PAID" as const,
          paymentMethod: method,
          transactionId: `TXN-${method.toUpperCase()}-${Math.floor(1000000 + Math.random() * 9000000)}`,
          paidAt: new Date().toISOString(),
        };
      }
      return e;
    });

    setEntries(updated);
    setPayingEntry(null);
    Alert.alert(
      "Payment Confirmed",
      `৳ ${payingEntry.totalPayableBdt.toLocaleString()} successfully paid via ${method} with unbundled utility escrow receipt generated.`
    );
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Rent & Utility Ledger</Text>
          <Text style={styles.subtitle}>
            Unbundled Monthly Liability & Escrow Payments
          </Text>
        </View>
        <GlassBadge label="Verified Escrow" variant="forest" size="sm" />
      </View>

      {/* Summary Banner */}
      <View style={styles.summaryCard}>
        <Text style={styles.sumTitle}>💳 TENANCY PAYMENT INTEGRITY</Text>
        <Text style={styles.sumText}>
          Itemized tracking for Base Rent, DESCO Electricity, Titas Gas, WASA Water, Internet, and Building Service Charge.
        </Text>
      </View>

      {/* Ledger Cards */}
      {entries.map((item, idx) => {
        const isPaid = item.status === "PAID";

        return (
          <EditorialCard key={idx} style={styles.ledgerCard}>
            <View style={styles.cardTop}>
              <Text style={styles.monthName}>{item.monthLabel}</Text>
              <GlassBadge
                label={isPaid ? "✓ PAID & SETTLED" : "⏳ DUE FOR PAYMENT"}
                variant={isPaid ? "forest" : "peach"}
                size="sm"
              />
            </View>

            <Text style={styles.dueText}>
              Payment Due: {item.dueDate}
            </Text>

            {/* Utility Table */}
            <View style={styles.costTable}>
              <View style={styles.costRow}>
                <Text style={styles.costLabel}>Base Rent (Lessor Net)</Text>
                <Text style={styles.costValue}>৳ {item.baseRentBdt.toLocaleString()}</Text>
              </View>
              <View style={styles.costRow}>
                <Text style={styles.costLabel}>Building Service Charge</Text>
                <Text style={styles.costValue}>৳ {item.serviceChargeBdt.toLocaleString()}</Text>
              </View>
              <View style={styles.costRow}>
                <Text style={styles.costLabel}>DESCO Electricity (Prepaid)</Text>
                <Text style={styles.costValue}>৳ {item.descoElectricityBdt.toLocaleString()}</Text>
              </View>
              <View style={styles.costRow}>
                <Text style={styles.costLabel}>Titas Gas Supply</Text>
                <Text style={styles.costValue}>৳ {item.titasGasBdt.toLocaleString()}</Text>
              </View>
              <View style={styles.costRow}>
                <Text style={styles.costLabel}>WASA Water & Sewerage</Text>
                <Text style={styles.costValue}>৳ {item.wasaWaterBdt.toLocaleString()}</Text>
              </View>
              <View style={styles.costRow}>
                <Text style={styles.costLabel}>High-Speed Optical Fiber</Text>
                <Text style={styles.costValue}>৳ {item.fiberInternetBdt.toLocaleString()}</Text>
              </View>

              <View style={[styles.costRow, styles.costTotalRow]}>
                <Text style={styles.costTotalLabel}>Total Monthly Liability</Text>
                <Text style={styles.costTotalValue}>
                  ৳ {item.totalPayableBdt.toLocaleString()}
                </Text>
              </View>
            </View>

            {/* Status Footer */}
            {isPaid ? (
              <View style={styles.paidInfo}>
                <Text style={styles.paidMethod}>
                  Settled via {item.paymentMethod} • Txn: {item.transactionId}
                </Text>
                <Text style={styles.paidTime}>
                  Paid: {item.paidAt ? new Date(item.paidAt).toLocaleString("en-US") : ""}
                </Text>
              </View>
            ) : (
              <EditorialButton
                label="Pay Rent & Utilities Now"
                variant="primary"
                onPress={() => setPayingEntry(item)}
                style={{ marginTop: 12 }}
              />
            )}
          </EditorialCard>
        );
      })}

      {/* Payment Checkout Modal */}
      <Modal
        visible={!!payingEntry}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setPayingEntry(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {payingEntry && (
              <>
                <View style={styles.modalHeader}>
                  <View>
                    <Text style={styles.modalTitle}>Checkout Escrow</Text>
                    <Text style={styles.modalSubtitle}>
                      {payingEntry.monthLabel} Liability
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => setPayingEntry(null)}
                    style={styles.closeBtn}
                  >
                    <Text style={styles.closeBtnText}>✕</Text>
                  </TouchableOpacity>
                </View>

                {/* Amount Box */}
                <View style={styles.amountBox}>
                  <Text style={styles.amountLabel}>Total Payable Amount:</Text>
                  <Text style={styles.amountValue}>
                    ৳ {payingEntry.totalPayableBdt.toLocaleString()}
                  </Text>
                </View>

                {/* Payment Option Buttons */}
                <Text style={styles.selectText}>Choose Payment Rail:</Text>

                <TouchableOpacity
                  activeOpacity={0.88}
                  style={[styles.payOption, { borderColor: "#E2136E" }]}
                  onPress={() => handlePaySuccess("bKash Escrow")}
                >
                  <Text style={[styles.payOptionText, { color: "#E2136E" }]}>
                    🌸 bKash Digital Escrow
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.88}
                  style={[styles.payOption, { borderColor: "#F7941D" }]}
                  onPress={() => handlePaySuccess("Nagad Escrow")}
                >
                  <Text style={[styles.payOptionText, { color: "#F7941D" }]}>
                    🟠 Nagad Digital Escrow
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.88}
                  style={[styles.payOption, { borderColor: THEME.colors.forest }]}
                  onPress={() => handlePaySuccess("Visa / Mastercard")}
                >
                  <Text style={[styles.payOptionText, { color: THEME.colors.forest }]}>
                    💳 Visa / Mastercard / Amex
                  </Text>
                </TouchableOpacity>

                <EditorialButton
                  label="Cancel"
                  variant="outline"
                  onPress={() => setPayingEntry(null)}
                  style={{ marginTop: 12 }}
                />
              </>
            )}
          </View>
        </View>
      </Modal>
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
  summaryCard: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    borderRadius: THEME.radii.lg,
    padding: THEME.spacing.md,
    marginBottom: THEME.spacing.md,
  },
  sumTitle: {
    fontSize: 10.5,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  sumText: {
    fontSize: 11.5,
    color: THEME.colors.inkSecondary,
    lineHeight: 16,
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
    fontSize: 17,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    letterSpacing: -0.3,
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
    fontSize: 14.5,
    fontWeight: "800",
    color: THEME.colors.forest,
  },
  paidInfo: {
    backgroundColor: THEME.colors.forestLight,
    borderWidth: 1,
    borderColor: "rgba(44, 74, 62, 0.15)",
    borderRadius: THEME.radii.lg,
    padding: 10,
    marginTop: 12,
  },
  paidMethod: {
    fontSize: 11.5,
    fontWeight: "700",
    color: THEME.colors.forest,
    marginBottom: 2,
  },
  paidTime: {
    fontSize: 10.5,
    color: THEME.colors.forest,
    opacity: 0.8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(28, 26, 23, 0.45)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: THEME.colors.surface,
    borderTopLeftRadius: THEME.radii.xxl,
    borderTopRightRadius: THEME.radii.xxl,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    padding: THEME.spacing.xl,
    ...THEME.shadows.drawer,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    letterSpacing: -0.3,
  },
  modalSubtitle: {
    fontSize: 12,
    color: THEME.colors.inkSecondary,
    marginTop: 2,
  },
  closeBtn: {
    padding: 6,
  },
  closeBtnText: {
    fontSize: 16,
    fontWeight: "600",
    color: THEME.colors.inkSecondary,
  },
  amountBox: {
    backgroundColor: THEME.colors.forestLight,
    borderWidth: 1,
    borderColor: "rgba(44, 74, 62, 0.15)",
    borderRadius: THEME.radii.lg,
    padding: THEME.spacing.md,
    marginBottom: 16,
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
    marginTop: 4,
  },
  selectText: {
    fontSize: 12,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginBottom: 10,
  },
  payOption: {
    borderWidth: 1,
    borderRadius: THEME.radii.lg,
    padding: 14,
    alignItems: "center",
    marginBottom: 10,
    backgroundColor: THEME.colors.surface,
  },
  payOptionText: {
    fontSize: 13.5,
    fontWeight: "700",
  },
});
