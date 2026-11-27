import React, { useState } from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { THEME } from "../constants/theme";
import { TactileCard, EditorialCard } from "../components/TactileCard";
import { TactileButton, EditorialButton } from "../components/TactileButton";
import { BadgePill, GlassBadge } from "../components/BadgePill";
import { ViewingSlot } from "@rentpulse/types";

// Seed appointments matching Phase 5 dataset
const MOCK_SLOTS: ViewingSlot[] = [
  {
    id: "slot-1",
    propertyId: "prop-1",
    propertyTitle: "Bashundhara R/A Block C — Sunlit 3BHK",
    landlordName: "Rafiqul Islam",
    startTime: "2026-11-15T15:30:00+06:00",
    endTime: "2026-11-15T16:15:00+06:00",
    status: "CONFIRMED",
    isVirtualViewing: false,
    transitSummary: "500m buffer from NSU / IUB campus hub",
  },
  {
    id: "slot-2",
    propertyId: "prop-3",
    propertyTitle: "Uttara Sector 4 — Modern Metro-Adjacent 2BHK",
    landlordName: "Begum Rokeya Chowdhury",
    startTime: "2026-11-16T11:00:00+06:00",
    endTime: "2026-11-16T11:45:00+06:00",
    status: "CONFIRMED",
    isVirtualViewing: true,
    meetingUrl: "https://meet.rentpulse.conceptx.dev/viewing-uttara-s4",
    transitSummary: "320m walking distance to Uttara North MRT-6",
  },
];

export const ScheduleScreen: React.FC = () => {
  const [appointments, setAppointments] = useState<ViewingSlot[]>(MOCK_SLOTS);

  const handleExportIcs = (slot: ViewingSlot) => {
    Alert.alert(
      "iCalendar (.ics) Exported",
      `Viewing appointment for "${slot.propertyTitle}" exported. Sync with Google Calendar or Apple Calendar.`
    );
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Viewing Schedule</Text>
          <Text style={styles.subtitle}>
            In-Person & Virtual Tenancy Inspection Coordinator
          </Text>
        </View>
        <GlassBadge label="Sync Calendar" variant="forest" size="sm" />
      </View>

      {/* Intro Card */}
      <View style={styles.introCard}>
        <Text style={styles.introTitle}>📅 CALENDAR COORDINATOR & TRANSIT ALIGNMENT</Text>
        <Text style={styles.introText}>
          Synchronized viewing schedule with MRT-6 transit commute buffers. Export appointments directly to your phone calendar.
        </Text>
      </View>

      {/* Appointment Cards */}
      {appointments.map((slot) => {
        const dateObj = new Date(slot.startTime);
        const dateStr = dateObj.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
        });
        const timeStr = `${dateObj.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        })}`;

        return (
          <EditorialCard key={slot.id} style={styles.slotCard}>
            {/* Top row */}
            <View style={styles.cardHeader}>
              <View style={styles.timeBadge}>
                <Text style={styles.timeText}>{timeStr}</Text>
                <Text style={styles.dateText}>{dateStr}</Text>
              </View>

              <GlassBadge
                label={slot.isVirtualViewing ? "📹 Virtual Viewing" : "🚶 In-Person"}
                variant={slot.isVirtualViewing ? "blue" : "forest"}
                size="sm"
              />
            </View>

            {/* Property title */}
            <Text style={styles.propTitle}>{slot.propertyTitle}</Text>
            <Text style={styles.landlordText}>
              Host Lessor: {slot.landlordName} (Verified Title Deed ✓)
            </Text>

            {/* Transit Buffer Pill */}
            <View style={styles.transitBox}>
              <Text style={styles.transitText}>
                🚆 {slot.transitSummary}
              </Text>
            </View>

            {slot.meetingUrl && (
              <View style={styles.meetingBox}>
                <Text style={styles.meetingLabel}>Virtual Room Link:</Text>
                <Text style={styles.meetingUrl}>{slot.meetingUrl}</Text>
              </View>
            )}

            {/* Action Buttons */}
            <View style={styles.btnRow}>
              <EditorialButton
                label="Sync to Calendar (.ics)"
                size="sm"
                variant="primary"
                onPress={() => handleExportIcs(slot)}
                style={{ flex: 1 }}
              />
              <EditorialButton
                label="Directions"
                size="sm"
                variant="outline"
                onPress={() =>
                  Alert.alert("Transit Route", `Calculating walking route to ${slot.propertyTitle} via MRT-6.`)
                }
              />
            </View>
          </EditorialCard>
        );
      })}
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
  introCard: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    borderRadius: THEME.radii.lg,
    padding: THEME.spacing.md,
    marginBottom: THEME.spacing.md,
  },
  introTitle: {
    fontSize: 10.5,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  introText: {
    fontSize: 11.5,
    color: THEME.colors.inkSecondary,
    lineHeight: 16,
  },
  slotCard: {
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  timeBadge: {
    backgroundColor: THEME.colors.forestLight,
    borderWidth: 1,
    borderColor: "rgba(44, 74, 62, 0.15)",
    borderRadius: THEME.radii.md,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  timeText: {
    fontSize: 14,
    fontWeight: "800",
    color: THEME.colors.forest,
  },
  dateText: {
    fontSize: 11,
    fontWeight: "600",
    color: THEME.colors.forest,
  },
  propTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    letterSpacing: -0.3,
    marginBottom: 4,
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
    padding: 10,
    marginBottom: 12,
  },
  transitText: {
    fontSize: 11.5,
    fontWeight: "500",
    color: THEME.colors.forest,
  },
  meetingBox: {
    backgroundColor: THEME.colors.accentBlueLight,
    borderWidth: 1,
    borderColor: "rgba(0, 132, 255, 0.15)",
    borderRadius: THEME.radii.md,
    padding: 10,
    marginBottom: 12,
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
});
