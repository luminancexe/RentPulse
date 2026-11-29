import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from "react-native";
import { THEME } from "../constants/theme";
import { EditorialCard } from "../components/TactileCard";
import { EditorialButton } from "../components/TactileButton";
import { GlassBadge } from "../components/BadgePill";
import { ScreenHeader } from "../components/ScreenHeader";
import { RadarChartMobile } from "../components/RadarChartMobile";
import {
  MOBILE_ROOMMATE_CANDIDATES,
  DEFAULT_MOBILE_USER_VECTOR,
  CohabitationVector,
  computeLiveSynergy,
} from "../data/ecosystemData";
import { useMobileApp } from "../context/MobileAppContext";

const HUB_FILTERS = [
  { id: "all", label: "All Dhaka Hubs" },
  { id: "bashundhara", label: "Bashundhara (NSU)" },
  { id: "dhanmondi", label: "Dhanmondi (DU/DMC)" },
  { id: "gulshan", label: "Gulshan / Niketan" },
  { id: "banani", label: "Banani DOHS" },
  { id: "uttara", label: "Uttara (MRT-6)" },
  { id: "mirpur", label: "Mirpur DOHS" },
  { id: "aftabnagar", label: "Aftabnagar / BRACU" },
  { id: "green road", label: "Green Rd / Lalmatia" },
];

const QUIZ_AXES: Array<{ key: keyof CohabitationVector; label: string; low: string; high: string }> = [
  { key: "sleepChronotype", label: "Sleep Chronotype", low: "Early Bird", high: "Night Owl" },
  { key: "cleanlinessRigor", label: "Cleanliness Rigor", low: "Relaxed", high: "Spotless" },
  { key: "noiseTolerance", label: "Study & Noise", low: "Silent", high: "Social Audio" },
  { key: "guestRhythm", label: "Guest Rhythm", low: "Private", high: "Open Host" },
  { key: "lifestyleMindset", label: "Lifestyle Mindset", low: "Flexible", high: "Strict Rules" },
];

export const RoommatesScreen: React.FC = () => {
  const { sessionUser } = useMobileApp();
  const [userVector, setUserVector] = useState<CohabitationVector>(DEFAULT_MOBILE_USER_VECTOR);
  const [genderFilter, setGenderFilter] = useState<"all" | "male" | "female">("all");

  useEffect(() => {
    if (sessionUser?.role === "renter" && (sessionUser.gender === "male" || sessionUser.gender === "female")) {
      setGenderFilter(sessionUser.gender);
    } else {
      setGenderFilter("all");
    }
  }, [sessionUser?.id, sessionUser?.role, sessionUser?.gender]);
  const [smokeFreeOnly, setSmokeFreeOnly] = useState(false);
  const [hubFilter, setHubFilter] = useState("all");
  const [quizOpen, setQuizOpen] = useState(false);
  const [activeCandidateId, setActiveCandidateId] = useState("cand-1");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const rankedMatches = useMemo(() => {
    return MOBILE_ROOMMATE_CANDIDATES.map((candidate) => ({
      candidate,
      ...computeLiveSynergy(userVector, true, candidate),
    }))
      .filter((m) => {
        if (genderFilter !== "all" && m.candidate.gender !== genderFilter) {
          return false;
        }
        if (hubFilter !== "all" && !m.candidate.preferredNeighborhood.toLowerCase().includes(hubFilter)) {
          return false;
        }
        if (smokeFreeOnly && m.candidate.smokingPolicy !== "strictly_non_smoking") {
          return false;
        }
        return true;
      })
      .sort((a, b) => b.score - a.score);
  }, [userVector, genderFilter, hubFilter, smokeFreeOnly]);

  const adjustAxis = (key: keyof CohabitationVector, val: number) => {
    setUserVector((prev) => ({ ...prev, [key]: val }));
  };

  const handleConnect = (name: string, campus: string) => {
    setToastMsg(`Introductory connection invite sent to ${name} (${campus}).`);
    setTimeout(() => setToastMsg(null), 4000);
  };

  const listHeader = (
    <View>
      <ScreenHeader
        eyebrow="VECTOR SPACE COHABITATION ENGINE"
        title="Roommate Synergy"
        subtitle="Real-time 5-Axis Cosine Similarity & Euclidean compatibility for male & female seekers across Dhaka."
        badgeLabel={`${rankedMatches.length} Candidates`}
      />

      {toastMsg && (
        <View style={styles.toastBanner}>
          <Text style={styles.toastText}>✓ {toastMsg}</Text>
        </View>
      )}

      {/* Interactive Habit Quiz Toggle Card */}
      <EditorialCard style={styles.quizCard}>
        <View style={styles.quizTop}>
          <View style={{ flex: 1 }}>
            <Text style={styles.formulaTitle}>YOUR 5-HABIT COMPATIBILITY VECTOR</Text>
            <Text style={styles.formulaText}>
              Sleep {userVector.sleepChronotype}/5 • Clean {userVector.cleanlinessRigor}/5 • Noise{" "}
              {userVector.noiseTolerance}/5 • Guest {userVector.guestRhythm}/5 • Rules{" "}
              {userVector.lifestyleMindset}/5
            </Text>
          </View>
          <EditorialButton
            label={quizOpen ? "Done" : "Edit Habits"}
            size="sm"
            variant={quizOpen ? "primary" : "outline"}
            onPress={() => setQuizOpen(!quizOpen)}
          />
        </View>

        {quizOpen && (
          <View style={styles.quizBody}>
            {QUIZ_AXES.map((axis) => (
              <View key={axis.key} style={styles.axisControl}>
                <View style={styles.axisHeader}>
                  <Text style={styles.axisLabel}>{axis.label}</Text>
                  <Text style={styles.axisScale}>
                    {axis.low} ↔ {axis.high}
                  </Text>
                </View>
                <View style={styles.stepperRow}>
                  {[1, 2, 3, 4, 5].map((num) => {
                    const selected = userVector[axis.key] === num;
                    return (
                      <TouchableOpacity
                        key={num}
                        activeOpacity={0.8}
                        onPress={() => adjustAxis(axis.key, num)}
                        style={[styles.stepPill, selected && styles.stepPillActive]}
                      >
                        <Text style={[styles.stepText, selected && styles.stepTextActive]}>
                          {num}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            ))}
          </View>
        )}
      </EditorialCard>

      {/* Gender Filter Pills */}
      <View style={styles.genderRow}>
        {(["all", "male", "female"] as const).map((g) => (
          <TouchableOpacity
            key={g}
            activeOpacity={0.85}
            onPress={() => setGenderFilter(g)}
            style={[styles.genderPill, genderFilter === g && styles.genderPillActive]}
          >
            <Text style={[styles.genderText, genderFilter === g && styles.genderTextActive]}>
              {g === "all" ? "All Seekers" : g === "male" ? "Male" : "Female"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Neighborhood & Smoke-Free Filter Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterScroll}
        contentContainerStyle={styles.filterRow}
      >
        <TouchableOpacity activeOpacity={0.85} onPress={() => setSmokeFreeOnly(!smokeFreeOnly)}>
          <GlassBadge
            label={smokeFreeOnly ? "✓ Smoke-Free Only" : "🚭 Smoke-Free Filter"}
            variant={smokeFreeOnly ? "forest" : "outline"}
          />
        </TouchableOpacity>
        {HUB_FILTERS.map((hub) => {
          const active = hubFilter === hub.id;
          return (
            <TouchableOpacity key={hub.id} activeOpacity={0.85} onPress={() => setHubFilter(hub.id)}>
              <GlassBadge label={hub.label} variant={active ? "forest" : "neutral"} />
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );

  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      data={rankedMatches}
      keyExtractor={(item) => item.candidate.id}
      ListHeaderComponent={listHeader}
      initialNumToRender={4}
      maxToRenderPerBatch={3}
      windowSize={5}
      removeClippedSubviews={Platform.OS === "android"}
      renderItem={({
        item: { candidate, score, tier, cosine, euclidean, strengths, watchouts, vertices },
      }) => {
        const isSelected = activeCandidateId === candidate.id;
        const isExcellent = tier === "EXCELLENT";
        const isFriction = tier === "FRICTION";

        return (
          <EditorialCard style={[styles.candidateCard, isSelected && styles.selectedCandidateCard]}>
            <View style={styles.cardTop}>
              <View style={styles.candidateMeta}>
                <View style={styles.nameRow}>
                  <Text style={styles.candidateName}>{candidate.name}</Text>
                  <GlassBadge
                    label={candidate.gender === "female" ? "Female" : "Male"}
                    variant={candidate.gender === "female" ? "terracotta" : "forest"}
                    size="sm"
                  />
                  {candidate.verifiedStudentOrEmployee && (
                    <GlassBadge label="✓ Verified" variant="forest" size="sm" />
                  )}
                </View>
                <Text style={styles.candidateCampus}>
                  🎓 {candidate.occupation} • {candidate.institutionOrCompany}
                </Text>
                <Text style={styles.candidateArea}>
                  📍 {candidate.preferredNeighborhood} • Budget ৳{candidate.budgetMonthlyBdt.toLocaleString()}/mo
                </Text>
              </View>

              <View
                style={[
                  styles.scoreBadge,
                  {
                    backgroundColor: isExcellent
                      ? THEME.colors.forestLight
                      : isFriction
                      ? THEME.colors.terracottaLight
                      : THEME.colors.surfaceSubtle,
                    borderColor: isExcellent
                      ? "rgba(44, 74, 62, 0.22)"
                      : isFriction
                      ? "rgba(189, 83, 56, 0.22)"
                      : THEME.colors.hairline,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.scoreNumber,
                    {
                      color: isExcellent
                        ? THEME.colors.forest
                        : isFriction
                        ? THEME.colors.terracotta
                        : THEME.colors.inkPrimary,
                    },
                  ]}
                >
                  {score}%
                </Text>
                <Text
                  style={[
                    styles.scoreTier,
                    {
                      color: isExcellent
                        ? THEME.colors.forest
                        : isFriction
                        ? THEME.colors.terracotta
                        : THEME.colors.inkSecondary,
                    },
                  ]}
                >
                  {tier}
                </Text>
              </View>
            </View>

            <Text style={styles.bioText}>"{candidate.bio}"</Text>

            <View style={styles.metricsLine}>
              <Text style={styles.metricTag}>Cosine: {cosine}</Text>
              <Text style={styles.metricTag}>Euclidean Closeness: {euclidean}</Text>
            </View>

            <View style={styles.harmonyBox}>
              <Text style={styles.harmonyHeading}>✨ Synergy Highlights:</Text>
              {strengths.map((str, idx) => (
                <Text key={idx} style={styles.strengthItem}>
                  • {str}
                </Text>
              ))}
              {watchouts.length > 0 && (
                <>
                  <Text style={[styles.harmonyHeading, { color: THEME.colors.terracotta, marginTop: 6 }]}>
                    ⚠️ Alignment Watchouts:
                  </Text>
                  {watchouts.map((wo, idx) => (
                    <Text key={idx} style={styles.watchoutItem}>
                      • {wo}
                    </Text>
                  ))}
                </>
              )}
            </View>

            <RadarChartMobile
              vertices={vertices}
              candidateName={candidate.name.split(" ")[0]}
            />

            <View style={styles.actionPair}>
              <EditorialButton
                label={isSelected ? "Active Comparison" : "Compare Axis"}
                size="sm"
                variant={isSelected ? "mint" : "outline"}
                onPress={() => setActiveCandidateId(candidate.id)}
                style={{ flex: 1 }}
              />
              <EditorialButton
                label="Connect"
                size="sm"
                variant="primary"
                onPress={() => handleConnect(candidate.name, candidate.institutionOrCompany)}
                style={{ flex: 1 }}
              />
            </View>
          </EditorialCard>
        );
      }}
    />
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: THEME.colors.canvas },
  content: { paddingHorizontal: THEME.spacing.lg, paddingTop: THEME.spacing.md, paddingBottom: 40 },
  toastBanner: {
    backgroundColor: THEME.colors.forestLight,
    borderWidth: 1,
    borderColor: "rgba(44, 74, 62, 0.25)",
    borderRadius: THEME.radii.lg,
    padding: THEME.spacing.md,
    marginBottom: 10,
  },
  toastText: { color: THEME.colors.forest, fontSize: 12, fontWeight: "600" },
  quizCard: { marginBottom: 10 },
  quizTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 10 },
  formulaTitle: { fontSize: 10, fontWeight: "700", color: THEME.colors.inkPrimary, marginBottom: 3, letterSpacing: 0.4 },
  formulaText: { fontSize: 11.5, fontWeight: "600", color: THEME.colors.forest },
  quizBody: { marginTop: 14, paddingTop: 12, borderTopWidth: 1, borderTopColor: THEME.colors.hairline, gap: 10 },
  axisControl: { gap: 5 },
  axisHeader: { flexDirection: "row", justifyContent: "space-between" },
  axisLabel: { fontSize: 12, fontWeight: "700", color: THEME.colors.inkPrimary },
  axisScale: { fontSize: 10.5, color: THEME.colors.inkTertiary },
  stepperRow: { flexDirection: "row", gap: 6 },
  stepPill: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    backgroundColor: THEME.colors.surfaceSubtle,
    alignItems: "center",
  },
  stepPillActive: { backgroundColor: THEME.colors.forest, borderColor: THEME.colors.forest },
  stepText: { fontSize: 12, fontWeight: "700", color: THEME.colors.inkSecondary },
  stepTextActive: { color: THEME.colors.canvas },
  genderRow: { flexDirection: "row", gap: 8, marginBottom: 8 },
  genderPill: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: THEME.radii.pill,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    backgroundColor: THEME.colors.surface,
    alignItems: "center",
  },
  genderPillActive: { backgroundColor: THEME.colors.forest, borderColor: THEME.colors.forest },
  genderText: { fontSize: 11.5, fontWeight: "600", color: THEME.colors.inkSecondary },
  genderTextActive: { color: THEME.colors.canvas, fontWeight: "700" },
  filterScroll: { marginBottom: 12 },
  filterRow: { gap: 8, paddingVertical: 4 },
  candidateCard: { marginBottom: 14 },
  selectedCandidateCard: { borderColor: "rgba(44, 74, 62, 0.35)" },
  cardTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 },
  candidateMeta: { flex: 1, marginRight: 10 },
  nameRow: { flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: 6 },
  candidateName: { fontFamily: THEME.fonts.display, fontSize: 17, fontWeight: "700", color: THEME.colors.inkPrimary },
  candidateCampus: { fontSize: 11.5, color: THEME.colors.inkSecondary, marginVertical: 2 },
  candidateArea: { fontSize: 11.5, color: THEME.colors.forest, fontWeight: "600" },
  scoreBadge: { borderWidth: 1, borderRadius: THEME.radii.lg, paddingHorizontal: 11, paddingVertical: 6, alignItems: "center" },
  scoreNumber: { fontSize: 18, fontWeight: "800", fontVariant: ["tabular-nums"] },
  scoreTier: { fontSize: 8.5, fontWeight: "700", letterSpacing: 0.5 },
  bioText: { fontSize: 12.5, color: THEME.colors.inkSecondary, fontStyle: "italic", lineHeight: 18, marginBottom: 8 },
  metricsLine: { flexDirection: "row", gap: 12, marginBottom: 10 },
  metricTag: { fontSize: 10.5, fontFamily: THEME.fonts.mono, color: THEME.colors.inkTertiary },
  harmonyBox: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    padding: THEME.spacing.md,
    marginBottom: 10,
  },
  harmonyHeading: { fontSize: 11, fontWeight: "700", color: THEME.colors.inkPrimary, marginBottom: 4 },
  strengthItem: { fontSize: 11.5, color: THEME.colors.forest, fontWeight: "600", lineHeight: 16 },
  watchoutItem: { fontSize: 11.5, color: THEME.colors.terracotta, fontWeight: "600", lineHeight: 16 },
  actionPair: { flexDirection: "row", gap: 8, marginTop: 8 },
});
