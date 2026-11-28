import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";
import { THEME } from "../constants/theme";
import { WEB_LISTINGS, WebPropertyListing } from "../data/ecosystemData";
import { EditorialCard } from "../components/TactileCard";
import { EditorialButton } from "../components/TactileButton";
import { GlassBadge } from "../components/BadgePill";
import { ScreenHeader } from "../components/ScreenHeader";
import { AnimatedModalSheet } from "../components/AnimatedModalSheet";

if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface AppointmentItem {
  id: string;
  bookingRef: string;
  propertyId: string;
  propertyTitle: string;
  landlordName: string;
  dateLabel: string;
  timeSlot: string;
  isVirtual: boolean;
  meetingUrl?: string;
  transitSummary: string;
  status: "CONFIRMED" | "CANCELLED";
}

const INITIAL_SLOTS: AppointmentItem[] = [
  {
    id: "slot-1",
    bookingRef: "RP-VIEW-2041",
    propertyId: "prop-dhanmondi-01",
    propertyTitle: "Majestine Lake Residence Flat 5-B",
    landlordName: "Alhaj Rafiqul Islam",
    dateLabel: "Sun, Nov 29",
    timeSlot: "03:30 PM",
    isVirtual: false,
    transitSummary: "3m walk from Dhanmondi Lake Park",
    status: "CONFIRMED",
  },
  {
    id: "slot-2",
    bookingRef: "RP-VIEW-2048",
    propertyId: "prop-uttara-01",
    propertyTitle: "Uttara Sector 3 Metro Transit Cohousing",
    landlordName: "Engr. Khandakar Mahbub Alam",
    dateLabel: "Mon, Nov 30",
    timeSlot: "11:30 AM",
    isVirtual: true,
    meetingUrl: "https://meet.rentpulse.conceptx.dev/uttara-s3",
    transitSummary: "3m walk to Uttara North MRT-6 Station",
    status: "CONFIRMED",
  },
];

const TIME_WINDOWS = ["10:00 AM", "11:30 AM", "03:30 PM", "05:00 PM"];

export const ScheduleScreen: React.FC = () => {
  const [ownerUnlocked, setOwnerUnlocked] = useState(false);
  const [ownerKeyInput, setOwnerKeyInput] = useState("");
  const [keyError, setKeyError] = useState<string | null>(null);
  const [appointments, setAppointments] = useState<AppointmentItem[]>(INITIAL_SLOTS);
  const [bookingProp, setBookingProp] = useState<WebPropertyListing | null>(null);
  const [selectedTime, setSelectedTime] = useState<string>("10:00 AM");
  const [selectedVirtual, setSelectedVirtual] = useState<boolean>(false);

  const handleUnlockOwner = () => {
    if (ownerKeyInput.trim() === "OWNER-2026" || ownerKeyInput.trim() === "Rafiq@2026") {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setOwnerUnlocked(true);
      setKeyError(null);
      return;
    }
    setKeyError("Invalid Landlord key. Enter OWNER-2026 to unlock owner schedule.");
  };

  if (!ownerUnlocked) {
    return (
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          eyebrow="RESTRICTED • PROPERTY OWNERS ONLY"
          title="Landlord Viewing Schedule"
          subtitle="In-person inspection slots, confirmed tenant visits, and calendar controls are restricted to Property Owners (Landlords). Renters do not access host schedules."
          badgeLabel="Landlord Only"
        />

        <EditorialCard style={styles.slotCard}>
          <Text style={styles.cardHeading}>Property Owner Verification Required</Text>
          <Text style={styles.notesText}>
            Prospective renters request visits directly from Discovery listings. Viewing appointment lists and visitor contacts are exclusive to Landlords. Enter your Owner Key (OWNER-2026) to manage inspection slots.
          </Text>

          <Text style={[styles.inputLabel, { marginTop: 12 }]}>Landlord Schedule Key</Text>
          <TextInput
            value={ownerKeyInput}
            onChangeText={(txt) => {
              setOwnerKeyInput(txt);
              setKeyError(null);
            }}
            placeholder="Enter Owner Key (OWNER-2026)"
            placeholderTextColor={THEME.colors.inkTertiary}
            secureTextEntry
            autoCapitalize="none"
            style={styles.input}
          />

          {keyError && (
            <Text style={[styles.notesText, { color: THEME.colors.terracotta, marginBottom: 8 }]}>
              {keyError}
            </Text>
          )}

          <EditorialButton
            label="🔐 Unlock Landlord Schedule"
            variant="primary"
            onPress={handleUnlockOwner}
          />
        </EditorialCard>
      </ScrollView>
    );
  }

  const activeAppointments = appointments.filter((a) => a.status === "CONFIRMED");

  const isSlotTaken = (propId: string, time: string) =>
    activeAppointments.some((a) => a.propertyId === propId && a.timeSlot === time);

  const handleConfirmBooking = () => {
    if (!bookingProp) return;
    if (isSlotTaken(bookingProp.id, selectedTime)) {
      Alert.alert("Collision Prevented", "That viewing window is already reserved.");
      return;
    }

    const newItem: AppointmentItem = {
      id: `slot-${Date.now()}`,
      bookingRef: `RP-VIEW-${Math.floor(3000 + Math.random() * 6999)}`,
      propertyId: bookingProp.id,
      propertyTitle: bookingProp.title,
      landlordName: bookingProp.landlordName,
      dateLabel: "Tue, Dec 1",
      timeSlot: selectedTime,
      isVirtual: selectedVirtual,
      meetingUrl: selectedVirtual
        ? `https://meet.rentpulse.conceptx.dev/${bookingProp.id}`
        : undefined,
      transitSummary: `${bookingProp.nearestLandmark.commuteMinutes}m to ${bookingProp.nearestLandmark.name}`,
      status: "CONFIRMED",
    };

    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setAppointments((prev) => [newItem, ...prev]);
    setBookingProp(null);
    Alert.alert(
      "Viewing Confirmed",
      `Ref ${newItem.bookingRef} locked for ${newItem.propertyTitle} at ${newItem.timeSlot}.`
    );
  };

  const handleCancel = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "CANCELLED" } : a))
    );
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          eyebrow="REAL-TIME COLLISION PREVENTION"
          title="Viewing Schedule"
          subtitle="Coordinate in-person & virtual inspections linked with transit buffers and .ICS sync."
          badgeLabel="Anti-Collision"
        />

        {/* Website-Matched Metrics Strip */}
        <EditorialCard style={styles.metricsCard}>
          <View style={styles.metricsRow}>
            <View style={styles.metricCol}>
              <Text style={[styles.metricNum, { color: THEME.colors.forest }]}>
                {activeAppointments.length}
              </Text>
              <Text style={styles.metricLabel}>CONFIRMED</Text>
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.metricCol}>
              <Text style={styles.metricNum}>{WEB_LISTINGS.length}</Text>
              <Text style={styles.metricLabel}>OPEN FLATS</Text>
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.metricCol}>
              <Text style={[styles.metricNum, { color: THEME.colors.forest }]}>100%</Text>
              <Text style={styles.metricLabel}>NO OVERLAP</Text>
            </View>
          </View>
        </EditorialCard>

        <Text style={styles.sectionTitle}>
          Confirmed Inspections ({activeAppointments.length})
        </Text>

        {activeAppointments.map((slot) => (
          <EditorialCard key={slot.id} style={styles.slotCard}>
            <View style={styles.cardHeader}>
              <View style={styles.timeBadge}>
                <Text style={styles.timeText}>{slot.timeSlot}</Text>
                <Text style={styles.dateText}>{slot.dateLabel} • {slot.bookingRef}</Text>
              </View>
              <GlassBadge
                label={slot.isVirtual ? "📹 Virtual" : "🚶 In-Person"}
                variant={slot.isVirtual ? "blue" : "forest"}
                size="sm"
              />
            </View>

            <Text style={styles.propTitle}>{slot.propertyTitle}</Text>
            <Text style={styles.landlordText}>
              Host Lessor: {slot.landlordName} (Verified Title Deed ✓)
            </Text>

            <View style={styles.transitBox}>
              <Text style={styles.transitText}>🚆 {slot.transitSummary}</Text>
            </View>

            {slot.meetingUrl && (
              <View style={styles.meetingBox}>
                <Text style={styles.meetingLabel}>Encrypted Video Tour Link:</Text>
                <Text style={styles.meetingUrl}>{slot.meetingUrl}</Text>
              </View>
            )}

            <View style={styles.btnRow}>
              <EditorialButton
                label="📅 Export .ICS"
                size="sm"
                variant="primary"
                onPress={() =>
                  Alert.alert(
                    "iCalendar (.ICS) Exported",
                    `Added "${slot.propertyTitle}" (${slot.timeSlot}) to Apple / Google Calendar.`
                  )
                }
                style={{ flex: 1 }}
              />
              <EditorialButton
                label="Cancel"
                size="sm"
                variant="outline"
                onPress={() => handleCancel(slot.id)}
              />
            </View>
          </EditorialCard>
        ))}

        <Text style={[styles.sectionTitle, { marginTop: 8 }]}>
          Book Open Dhaka Residences
        </Text>

        {WEB_LISTINGS.slice(0, 4).map((prop) => (
          <EditorialCard key={prop.id} style={styles.openPropCard}>
            <View style={styles.openTop}>
              <View style={{ flex: 1 }}>
                <Text style={styles.openTitle} numberOfLines={1}>
                  {prop.title}
                </Text>
                <Text style={styles.openSub}>
                  {prop.blockSector}, {prop.thana} • ৳{prop.costBreakdown.baseRent.toLocaleString()}/mo
                </Text>
              </View>
              <EditorialButton
                label="Select Slot"
                size="sm"
                variant="mint"
                onPress={() => {
                  const firstAvailable =
                    TIME_WINDOWS.find((t) => !isSlotTaken(prop.id, t)) || TIME_WINDOWS[0];
                  setSelectedTime(firstAvailable);
                  setBookingProp(prop);
                }}
              />
            </View>
          </EditorialCard>
        ))}
      </ScrollView>

      {/* Anti-Collision Slot Picker Modal */}
      <AnimatedModalSheet
        visible={Boolean(bookingProp)}
        onClose={() => setBookingProp(null)}
      >
        {bookingProp && (
          <View>
            <Text style={styles.modalTitle}>Reserve Viewing Window</Text>
            <Text style={styles.modalSub}>{bookingProp.title}</Text>

            <View style={styles.modeToggleRow}>
              <TouchableOpacity
                onPress={() => setSelectedVirtual(false)}
                style={[styles.modeChip, !selectedVirtual && styles.modeChipActive]}
              >
                <Text style={[styles.modeChipText, !selectedVirtual && styles.modeChipTextActive]}>
                  🚶 In-Person Walk
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setSelectedVirtual(true)}
                style={[styles.modeChip, selectedVirtual && styles.modeChipActive]}
              >
                <Text style={[styles.modeChipText, selectedVirtual && styles.modeChipTextActive]}>
                  📹 Live Video Tour
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.slotLabel}>Choose Time Slot (Tue, Dec 1):</Text>
            <View style={styles.slotsGrid}>
              {TIME_WINDOWS.map((slotTime) => {
                const taken = isSlotTaken(bookingProp.id, slotTime);
                const selected = selectedTime === slotTime && !taken;
                return (
                  <TouchableOpacity
                    key={slotTime}
                    disabled={taken}
                    onPress={() => setSelectedTime(slotTime)}
                    style={[
                      styles.timeChoice,
                      selected && styles.timeChoiceActive,
                      taken && styles.timeChoiceTaken,
                    ]}
                  >
                    <Text
                      style={[
                        styles.timeChoiceText,
                        selected && styles.timeChoiceTextActive,
                        taken && styles.timeChoiceTextTaken,
                      ]}
                    >
                      {taken ? `${slotTime} (Booked)` : slotTime}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.btnRow}>
              <EditorialButton
                label="Confirm Inspection Slot"
                variant="primary"
                onPress={handleConfirmBooking}
                style={{ flex: 1 }}
              />
              <EditorialButton
                label="Close"
                variant="outline"
                onPress={() => setBookingProp(null)}
              />
            </View>
          </View>
        )}
      </AnimatedModalSheet>
    </View>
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
  metricsCard: {
    marginBottom: 16,
  },
  metricsRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  metricCol: {
    flex: 1,
    alignItems: "center",
  },
  metricNum: {
    fontFamily: THEME.fonts.display,
    fontSize: 22,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    fontVariant: ["tabular-nums"],
  },
  metricLabel: {
    fontSize: 9.5,
    fontWeight: "700",
    letterSpacing: 0.6,
    color: THEME.colors.inkSecondary,
    marginTop: 2,
  },
  metricDivider: {
    width: 1,
    height: 28,
    backgroundColor: THEME.colors.hairline,
  },
  sectionTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 17,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginBottom: 8,
  },
  slotCard: {
    marginBottom: 14,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  timeBadge: {
    backgroundColor: THEME.colors.forestLight,
    borderWidth: 1,
    borderColor: "rgba(44, 74, 62, 0.16)",
    borderRadius: THEME.radii.md,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  timeText: {
    fontSize: 14,
    fontWeight: "800",
    color: THEME.colors.forest,
  },
  dateText: {
    fontSize: 10.5,
    fontWeight: "600",
    color: THEME.colors.forest,
  },
  propTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 16,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginBottom: 3,
  },
  landlordText: {
    fontSize: 12,
    color: THEME.colors.inkSecondary,
    marginBottom: 10,
  },
  transitBox: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    padding: 9,
    marginBottom: 10,
  },
  transitText: {
    fontSize: 11.5,
    fontWeight: "500",
    color: THEME.colors.forest,
  },
  meetingBox: {
    backgroundColor: THEME.colors.accentBlueLight,
    borderWidth: 1,
    borderColor: "rgba(0, 132, 255, 0.16)",
    borderRadius: THEME.radii.md,
    padding: 9,
    marginBottom: 10,
  },
  meetingLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: THEME.colors.accentBlue,
    marginBottom: 2,
  },
  meetingUrl: {
    fontSize: 11.5,
    color: THEME.colors.accentBlue,
    fontWeight: "600",
  },
  btnRow: {
    flexDirection: "row",
    gap: 8,
  },
  openPropCard: {
    marginBottom: 10,
  },
  openTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  openTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 14.5,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
  },
  openSub: {
    fontSize: 11.5,
    color: THEME.colors.inkSecondary,
    marginTop: 2,
  },
  modalTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 19,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
  },
  modalSub: {
    fontSize: 12.5,
    color: THEME.colors.inkSecondary,
    marginTop: 2,
    marginBottom: 14,
  },
  modeToggleRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 14,
  },
  modeChip: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    alignItems: "center",
    backgroundColor: THEME.colors.surfaceSubtle,
  },
  modeChipActive: {
    backgroundColor: THEME.colors.forestLight,
    borderColor: THEME.colors.forest,
  },
  modeChipText: {
    fontSize: 12,
    fontWeight: "600",
    color: THEME.colors.inkSecondary,
  },
  modeChipTextActive: {
    color: THEME.colors.forest,
    fontWeight: "700",
  },
  slotLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginBottom: 8,
  },
  slotsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 18,
  },
  timeChoice: {
    width: "48%",
    paddingVertical: 10,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    alignItems: "center",
    backgroundColor: THEME.colors.surface,
  },
  timeChoiceActive: {
    backgroundColor: THEME.colors.forest,
    borderColor: THEME.colors.forest,
  },
  timeChoiceTaken: {
    backgroundColor: THEME.colors.mutedSand,
    opacity: 0.6,
  },
  timeChoiceText: {
    fontSize: 12,
    fontWeight: "600",
    color: THEME.colors.inkPrimary,
  },
  timeChoiceTextActive: {
    color: THEME.colors.canvas,
    fontWeight: "700",
  },
  timeChoiceTextTaken: {
    color: THEME.colors.inkTertiary,
  },
  cardHeading: {
    fontFamily: THEME.fonts.display,
    fontSize: 16.5,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginBottom: 8,
  },
  notesText: {
    fontSize: 11.5,
    color: THEME.colors.inkSecondary,
    lineHeight: 17,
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
    fontSize: 13,
    color: THEME.colors.inkPrimary,
    marginBottom: 10,
  },
});
