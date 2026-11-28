import React from "react";
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { THEME } from "../constants/theme";
import { WebPropertyListing } from "../data/ecosystemData";
import { AnimatedModalSheet } from "./AnimatedModalSheet";
import { GlassBadge } from "./BadgePill";
import { EditorialButton } from "./TactileButton";

interface CostBreakdownModalMobileProps {
  listing: WebPropertyListing | null;
  onClose: () => void;
  onBookVisit: (listing: WebPropertyListing) => void;
}

export const CostBreakdownModalMobile: React.FC<CostBreakdownModalMobileProps> = ({
  listing,
  onClose,
  onBookVisit,
}) => {
  return (
    <AnimatedModalSheet visible={Boolean(listing)} onClose={onClose}>
      {listing && (
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.modalHeader}>
            <View style={{ flex: 1, paddingRight: 10 }}>
              <GlassBadge label="Transparent Itemized Breakdown" variant="forest" size="sm" />
              <Text style={styles.modalTitle}>{listing.title}</Text>
              <Text style={styles.modalSubtitle}>
                {listing.unitNumber} • {listing.roadNumber}, {listing.blockSector}
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeBtnText}>✕</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.costTable}>
            <View style={styles.costRow}>
              <Text style={styles.costLabel}>Base Rental (Exclusive)</Text>
              <Text style={styles.costValue}>৳{listing.costBreakdown.baseRent.toLocaleString()}</Text>
            </View>
            <View style={styles.costRow}>
              <Text style={styles.costLabel}>Building Service Charge</Text>
              <Text style={styles.costValue}>৳{listing.costBreakdown.serviceCharge.toLocaleString()}</Text>
            </View>
            <View style={styles.costRow}>
              <Text style={styles.costLabel}>Electricity Billing</Text>
              <Text style={styles.costValue}>{listing.costBreakdown.electricityBilling}</Text>
            </View>
            <View style={styles.costRow}>
              <Text style={styles.costLabel}>Titas Pipeline Gas</Text>
              <Text style={styles.costValue}>৳{listing.costBreakdown.gasFee.toLocaleString()}</Text>
            </View>
            <View style={styles.costRow}>
              <Text style={styles.costLabel}>Dhaka WASA Water & Waste</Text>
              <Text style={styles.costValue}>
                ৳{(listing.costBreakdown.wasaWaterFee + listing.costBreakdown.wasteCollectionFee).toLocaleString()}
              </Text>
            </View>
            <View style={styles.costRow}>
              <Text style={styles.costLabel}>Optical Fiber Broadband</Text>
              <Text style={styles.costValue}>৳{listing.costBreakdown.broadbandInternetFee.toLocaleString()}</Text>
            </View>

            <View style={[styles.costRow, styles.costTotalRow]}>
              <Text style={styles.costTotalLabel}>Estimated Gross Monthly Outlay</Text>
              <Text style={styles.costTotalValue}>
                ৳{listing.costBreakdown.estimatedGrossMonthlyCost.toLocaleString()}
              </Text>
            </View>
          </View>

          <View style={styles.capitalBox}>
            <Text style={styles.capitalLabel}>REQUIRED MOVE-IN CAPITAL (DEPOSIT + ADVANCE)</Text>
            <Text style={styles.capitalValue}>
              ৳
              {(
                listing.costBreakdown.baseRent *
                (listing.costBreakdown.securityDepositMonths +
                  listing.costBreakdown.advanceRentMonths)
              ).toLocaleString()}
            </Text>
            <Text style={styles.capitalMuted}>
              Includes {listing.costBreakdown.securityDepositMonths} mo refundable security deposit +{" "}
              {listing.costBreakdown.advanceRentMonths} mo advance rent.
            </Text>
          </View>

          <View style={styles.modalActions}>
            <EditorialButton
              label="📅 Book Viewing Slot"
              size="md"
              variant="primary"
              onPress={() => {
                const target = listing;
                onClose();
                onBookVisit(target);
              }}
              style={{ flex: 1 }}
            />
            <EditorialButton label="Close" size="md" variant="outline" onPress={onClose} />
          </View>
        </ScrollView>
      )}
    </AnimatedModalSheet>
  );
};

const styles = StyleSheet.create({
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 14,
  },
  modalTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 18,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginTop: 6,
  },
  modalSubtitle: {
    fontSize: 12,
    color: THEME.colors.inkSecondary,
    marginTop: 2,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: THEME.colors.mutedSand,
    alignItems: "center",
    justifyContent: "center",
  },
  closeBtnText: {
    fontSize: 15,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
  },
  costTable: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderRadius: THEME.radii.lg,
    padding: 12,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    marginBottom: 12,
    gap: 8,
  },
  costRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  costLabel: {
    fontSize: 12,
    color: THEME.colors.inkSecondary,
  },
  costValue: {
    fontSize: 12,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    fontVariant: ["tabular-nums"],
  },
  costTotalRow: {
    borderTopWidth: 1,
    borderTopColor: THEME.colors.hairline,
    paddingTop: 8,
    marginTop: 2,
  },
  costTotalLabel: {
    fontSize: 12.5,
    fontWeight: "700",
    color: THEME.colors.forest,
  },
  costTotalValue: {
    fontSize: 14,
    fontWeight: "800",
    color: THEME.colors.forest,
    fontVariant: ["tabular-nums"],
  },
  capitalBox: {
    backgroundColor: THEME.colors.forestLight,
    borderRadius: THEME.radii.lg,
    padding: 12,
    marginBottom: 14,
  },
  capitalLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: THEME.colors.forest,
    letterSpacing: 0.4,
  },
  capitalValue: {
    fontSize: 19,
    fontWeight: "800",
    color: THEME.colors.inkPrimary,
    marginTop: 2,
    fontVariant: ["tabular-nums"],
  },
  capitalMuted: {
    fontSize: 11,
    color: THEME.colors.inkSecondary,
    marginTop: 2,
  },
  modalActions: {
    flexDirection: "row",
    gap: 8,
    paddingBottom: 8,
  },
});
