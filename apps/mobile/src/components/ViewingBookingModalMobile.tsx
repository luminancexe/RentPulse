import React, { useMemo, useState } from "react";
import { ScrollView, View, Text, TouchableOpacity, TextInput, StyleSheet } from "react-native";
import { THEME } from "../constants/theme";
import { WebPropertyListing } from "../data/ecosystemData";
import { useMobileApp } from "../context/MobileAppContext";
import { AnimatedModalSheet } from "./AnimatedModalSheet";
import { GlassBadge } from "./BadgePill";
import { EditorialButton } from "./TactileButton";

interface ViewingBookingModalMobileProps {
  listing: WebPropertyListing | null;
  onClose: () => void;
}

const SLOTS = ["10:00 AM", "11:30 AM", "03:30 PM", "05:00 PM"];

export const ViewingBookingModalMobile: React.FC<ViewingBookingModalMobileProps> = ({
  listing,
  onClose,
}) => {
  const { sessionUser, appointments, bookAppointment } = useMobileApp();

  const days = useMemo(() => {
    const out = [];
    const now = new Date();
    for (let i = 0; i < 5; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() + i);
      const label = d.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
      out.push(label);
    }
    return out;
  }, []);

  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [visitorName, setVisitorName] = useState(sessionUser?.fullName || "");
  const [visitorPhone, setVisitorPhone] = useState(sessionUser?.phoneNumber || "");
  const [isVirtual, setIsVirtual] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const dayLabel = days[selectedDay] || days[0];

  const isSlotTaken = (slot: string) =>
    Boolean(
      listing &&
        appointments.some(
          (a) =>
            a.status === "CONFIRMED" &&
            a.propertyId === listing.id &&
            a.dateLabel === dayLabel &&
            a.timeSlot === slot
        )
    );

  const handleClose = () => {
    setConfirmedRef(null);
    setSelectedSlot(null);
    setErrorMsg(null);
    onClose();
  };

  const handleConfirm = () => {
    if (!listing) return;
    if (!selectedSlot) {
      setErrorMsg("Please select an available viewing window.");
      return;
    }
    if (visitorName.trim().length < 2 || visitorPhone.trim().length < 8) {
      setErrorMsg("Enter your full name and valid +880 contact number.");
      return;
    }
    const bookingRef = `RP-VIEW-${Math.floor(3000 + Math.random() * 6999)}`;
    const res = bookAppointment({
      id: `slot-${Date.now()}`,
      bookingRef,
      propertyId: listing.id,
      propertyTitle: listing.title,
      landlordName: listing.landlordName,
      visitorName: visitorName.trim(),
      visitorPhone: visitorPhone.trim(),
      dateLabel: dayLabel,
      timeSlot: selectedSlot,
      isVirtual,
      meetingUrl: isVirtual ? `https://meet.rentpulse.conceptx.dev/${listing.id}` : undefined,
      transitSummary: `${listing.nearestLandmark.commuteMinutes}m to ${listing.nearestLandmark.name}`,
      status: "CONFIRMED",
    });

    if (!res.ok) {
      setErrorMsg(res.error || "Slot conflict occurred.");
      return;
    }
    setErrorMsg(null);
    setConfirmedRef(bookingRef);
  };

  return (
    <AnimatedModalSheet visible={Boolean(listing)} onClose={handleClose}>
      {listing && (
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <View style={{ flex: 1 }}>
              <GlassBadge label="Anti-Collision Viewing Calendar" variant="forest" size="sm" />
              <Text style={styles.title}>{listing.title}</Text>
              <Text style={styles.sub}>
                {listing.blockSector}, {listing.thana} • Host: {listing.landlordName}
              </Text>
            </View>
            <TouchableOpacity onPress={handleClose} style={styles.closeBtn}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
          </View>

          {confirmedRef ? (
            <View style={styles.successBox}>
              <Text style={styles.successTitle}>Viewing Window Reserved</Text>
              <Text style={styles.successRef}>{confirmedRef}</Text>
              <Text style={styles.successMeta}>
                {dayLabel} • {selectedSlot} • {isVirtual ? "Virtual Walkthrough" : "In-Person Inspection"}
              </Text>
              <Text style={styles.successNote}>
                Your reservation has been queued for the Property Owner with anti-collision lock.
              </Text>
              <EditorialButton
                label="Done"
                variant="primary"
                onPress={handleClose}
                style={{ marginTop: 12, width: "100%" }}
              />
            </View>
          ) : (
            <View>
              {errorMsg && (
                <View style={styles.errorBox}>
                  <Text style={styles.errorText}>⚠ {errorMsg}</Text>
                </View>
              )}

              <Text style={styles.sectionLabel}>1. SELECT DATE</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.daysRow}
              >
                {days.map((d, i) => {
                  const active = selectedDay === i;
                  return (
                    <TouchableOpacity
                      key={d}
                      onPress={() => {
                        setSelectedDay(i);
                        setSelectedSlot(null);
                        setErrorMsg(null);
                      }}
                      style={[styles.dayPill, active && styles.dayPillActive]}
                    >
                      <Text style={[styles.dayText, active && styles.dayTextActive]}>{d}</Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>

              <Text style={styles.sectionLabel}>2. AVAILABLE TIME WINDOWS</Text>
              <View style={styles.slotsGrid}>
                {SLOTS.map((slot) => {
                  const taken = isSlotTaken(slot);
                  const active = selectedSlot === slot;
                  return (
                    <TouchableOpacity
                      key={slot}
                      disabled={taken}
                      onPress={() => {
                        setSelectedSlot(slot);
                        setErrorMsg(null);
                      }}
                      style={[
                        styles.slotPill,
                        taken && styles.slotTaken,
                        active && styles.slotActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.slotText,
                          taken && styles.slotTextTaken,
                          active && styles.slotTextActive,
                        ]}
                      >
                        {slot} {taken ? "(Booked)" : ""}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={styles.sectionLabel}>3. VISIT FORMAT & CONTACT</Text>
              <View style={styles.modeRow}>
                <TouchableOpacity
                  onPress={() => setIsVirtual(false)}
                  style={[styles.modeBtn, !isVirtual && styles.modeBtnActive]}
                >
                  <Text style={[styles.modeText, !isVirtual && styles.modeTextActive]}>
                    🏠 In-Person
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setIsVirtual(true)}
                  style={[styles.modeBtn, isVirtual && styles.modeBtnActive]}
                >
                  <Text style={[styles.modeText, isVirtual && styles.modeTextActive]}>
                    📹 Virtual Call
                  </Text>
                </TouchableOpacity>
              </View>

              <TextInput
                value={visitorName}
                onChangeText={setVisitorName}
                placeholder="Your Full Legal Name"
                placeholderTextColor={THEME.colors.inkTertiary}
                style={styles.input}
              />
              <TextInput
                value={visitorPhone}
                onChangeText={setVisitorPhone}
                placeholder="Mobile Phone (+880 17XX-XXXXXX)"
                placeholderTextColor={THEME.colors.inkTertiary}
                keyboardType="phone-pad"
                style={styles.input}
              />

              <EditorialButton
                label="Lock & Reserve Viewing Slot"
                variant="primary"
                onPress={handleConfirm}
                style={{ marginTop: 4, marginBottom: 8 }}
              />
            </View>
          )}
        </ScrollView>
      )}
    </AnimatedModalSheet>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
    marginBottom: 14,
  },
  title: {
    fontFamily: THEME.fonts.display,
    fontSize: 18,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginTop: 6,
  },
  sub: {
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
  closeText: {
    fontSize: 15,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
  },
  sectionLabel: {
    fontSize: 10.5,
    fontWeight: "700",
    color: THEME.colors.inkSecondary,
    letterSpacing: 0.4,
    marginBottom: 8,
    marginTop: 6,
  },
  daysRow: {
    gap: 8,
    paddingBottom: 6,
  },
  dayPill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    backgroundColor: THEME.colors.surfaceSubtle,
  },
  dayPillActive: {
    backgroundColor: THEME.colors.forest,
    borderColor: THEME.colors.forest,
  },
  dayText: {
    fontSize: 11.5,
    fontWeight: "600",
    color: THEME.colors.inkPrimary,
  },
  dayTextActive: {
    color: THEME.colors.canvas,
  },
  slotsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 10,
  },
  slotPill: {
    width: "48%",
    paddingVertical: 10,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    alignItems: "center",
    backgroundColor: THEME.colors.surface,
  },
  slotTaken: {
    backgroundColor: THEME.colors.mutedSand,
    opacity: 0.55,
  },
  slotActive: {
    backgroundColor: THEME.colors.forestLight,
    borderColor: THEME.colors.forest,
  },
  slotText: {
    fontSize: 12,
    fontWeight: "600",
    color: THEME.colors.inkPrimary,
  },
  slotTextTaken: {
    color: THEME.colors.inkTertiary,
  },
  slotTextActive: {
    color: THEME.colors.forest,
    fontWeight: "700",
  },
  modeRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 10,
  },
  modeBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    alignItems: "center",
    backgroundColor: THEME.colors.surfaceSubtle,
  },
  modeBtnActive: {
    backgroundColor: THEME.colors.forestLight,
    borderColor: THEME.colors.forest,
  },
  modeText: {
    fontSize: 12,
    fontWeight: "600",
    color: THEME.colors.inkSecondary,
  },
  modeTextActive: {
    color: THEME.colors.forest,
    fontWeight: "700",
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
    marginBottom: 8,
  },
  errorBox: {
    backgroundColor: THEME.colors.terracottaLight,
    borderWidth: 1,
    borderColor: THEME.colors.terracotta,
    borderRadius: THEME.radii.md,
    padding: 10,
    marginBottom: 8,
  },
  errorText: {
    fontSize: 12,
    fontWeight: "600",
    color: THEME.colors.terracotta,
  },
  successBox: {
    backgroundColor: THEME.colors.forestLight,
    borderRadius: THEME.radii.lg,
    padding: 18,
    alignItems: "center",
  },
  successTitle: {
    fontFamily: THEME.fonts.display,
    fontSize: 18,
    fontWeight: "700",
    color: THEME.colors.forest,
  },
  successRef: {
    fontFamily: THEME.fonts.mono,
    fontSize: 15,
    fontWeight: "800",
    color: THEME.colors.inkPrimary,
    marginTop: 6,
  },
  successMeta: {
    fontSize: 12,
    fontWeight: "600",
    color: THEME.colors.forest,
    marginTop: 4,
  },
  successNote: {
    fontSize: 11.5,
    color: THEME.colors.inkSecondary,
    textAlign: "center",
    marginTop: 6,
    lineHeight: 16,
  },
});
