import React, { useState } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { THEME } from "../constants/theme";
import { TactileCard, EditorialCard } from "../components/TactileCard";
import { TactileButton, EditorialButton } from "../components/TactileButton";
import { BadgePill, GlassBadge } from "../components/BadgePill";
import { RadarChartMobile } from "../components/RadarChartMobile";
import { RoommateCandidate, RadarVertex } from "@rentpulse/types";

// Seed candidate data matching Phase 4 dataset
const MOCK_CANDIDATES: Array<{
  candidate: RoommateCandidate;
  score: number;
  tier: "EXCELLENT" | "STRONG" | "BALANCED" | "FRICTION";
  strengths: string[];
  watchouts: string[];
  vertices: RadarVertex[];
}> = [
  {
    candidate: {
      id: "cand-1",
      name: "Abrar Fahim",
      occupationOrCampus: "North South University (NSU) CSE",
      area: "Bashundhara R/A (Block C)",
      avatarUrl: "",
      vector: {
        sleepChronotype: 4,
        cleanlinessRigor: 4,
        studyNoiseTolerance: 2,
        guestPolicy: 2,
        dietaryHabits: 2,
        isSmoker: false,
      },
      bio: "Software engineering student focused on backend systems and machine learning research. Clean, quiet study hours.",
      verifiedStudentOrEmployee: true,
    },
    score: 99,
    tier: "EXCELLENT",
    strengths: [
      "Identical night-owl software development schedule",
      "Mutual strict silent study protocol",
      "Shared non-smoking household policy",
    ],
    watchouts: ["None detected"],
    vertices: [
      { axisLabel: "Sleep Chronotype", tenantScore: 4, candidateScore: 4, delta: 0, x: 0, y: 0 },
      { axisLabel: "Cleanliness Rigor", tenantScore: 4, candidateScore: 4, delta: 0, x: 0, y: 0 },
      { axisLabel: "Study Noise", tenantScore: 2, candidateScore: 2, delta: 0, x: 0, y: 0 },
      { axisLabel: "Guest Policy", tenantScore: 2, candidateScore: 2, delta: 0, x: 0, y: 0 },
      { axisLabel: "Dietary / Smoking", tenantScore: 2, candidateScore: 2, delta: 0, x: 0, y: 0 },
    ],
  },
  {
    candidate: {
      id: "cand-2",
      name: "Arifur Rahman",
      occupationOrCampus: "Corporate Banker, Standard Chartered",
      area: "Uttara (Sector 4 / 7)",
      avatarUrl: "",
      vector: {
        sleepChronotype: 2,
        cleanlinessRigor: 5,
        studyNoiseTolerance: 2,
        guestPolicy: 1,
        dietaryHabits: 2,
        isSmoker: false,
      },
      bio: "Finance professional commuting via MRT-6 Metro. Values immaculate cleanliness and disciplined sleeping habits.",
      verifiedStudentOrEmployee: true,
    },
    score: 90,
    tier: "EXCELLENT",
    strengths: [
      "Surgical cleanliness standards",
      "Guaranteed quiet weekend resting periods",
      "Zero conflict on guest restrictions",
    ],
    watchouts: ["Slight sleep schedule variance (Early bird vs Night owl)"],
    vertices: [
      { axisLabel: "Sleep Chronotype", tenantScore: 4, candidateScore: 2, delta: 2, x: 0, y: 0 },
      { axisLabel: "Cleanliness Rigor", tenantScore: 4, candidateScore: 5, delta: 1, x: 0, y: 0 },
      { axisLabel: "Study Noise", tenantScore: 2, candidateScore: 2, delta: 0, x: 0, y: 0 },
      { axisLabel: "Guest Policy", tenantScore: 2, candidateScore: 1, delta: 1, x: 0, y: 0 },
      { axisLabel: "Dietary / Smoking", tenantScore: 2, candidateScore: 2, delta: 0, x: 0, y: 0 },
    ],
  },
  {
    candidate: {
      id: "cand-3",
      name: "Tanvir Ahmed",
      occupationOrCampus: "Digital Marketing Specialist",
      area: "Gulshan-1 / Niketan",
      avatarUrl: "",
      vector: {
        sleepChronotype: 5,
        cleanlinessRigor: 2,
        studyNoiseTolerance: 5,
        guestPolicy: 5,
        dietaryHabits: 4,
        isSmoker: true,
      },
      bio: "Marketing professional working with foreign clients. Late meetings, frequent weekend visitors.",
      verifiedStudentOrEmployee: false,
    },
    score: 48,
    tier: "FRICTION",
    strengths: ["Lively community builder"],
    watchouts: [
      "Incompatible smoking habit vs Non-smoker",
      "Frequent weekend party visitors",
      "Noticeable cleanliness delta (Score 2 vs 4)",
    ],
    vertices: [
      { axisLabel: "Sleep Chronotype", tenantScore: 4, candidateScore: 5, delta: 1, x: 0, y: 0 },
      { axisLabel: "Cleanliness Rigor", tenantScore: 4, candidateScore: 2, delta: 2, x: 0, y: 0 },
      { axisLabel: "Study Noise", tenantScore: 2, candidateScore: 5, delta: 3, x: 0, y: 0 },
      { axisLabel: "Guest Policy", tenantScore: 2, candidateScore: 5, delta: 3, x: 0, y: 0 },
      { axisLabel: "Dietary / Smoking", tenantScore: 2, candidateScore: 4, delta: 2, x: 0, y: 0 },
    ],
  },
];

export const RoommatesScreen: React.FC = () => {
  const [activeCandidateId, setActiveCandidateId] = useState<string>("cand-1");

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {/* Editorial Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Roommate Synergy</Text>
          <Text style={styles.subtitle}>
            Dhaka Cohabitation Compatibility Matching
          </Text>
        </View>
        <GlassBadge label="Phase 4 Matched" variant="forest" size="sm" />
      </View>

      {/* Verified Algorithm Info Banner */}
      <View style={styles.formulaCard}>
        <Text style={styles.formulaTitle}>
          📐 5-DIMENSIONAL COHABITATION COMPATIBILITY FORMULA
        </Text>
        <Text style={styles.formulaText}>
          Weighted L1 Manhattan Distance across Sleep, Cleanliness, Noise, Guests, and Smoking policy.
        </Text>
      </View>

      {/* Candidate Cards */}
      {MOCK_CANDIDATES.map(({ candidate, score, tier, strengths, watchouts, vertices }) => {
        const isSelected = activeCandidateId === candidate.id;
        const isExcellent = tier === "EXCELLENT";
        const isFriction = tier === "FRICTION";

        return (
          <EditorialCard
            key={candidate.id}
            style={[
              styles.candidateCard,
              isSelected && styles.selectedCandidateCard,
            ]}
          >
            {/* Top Row: Info + Score */}
            <View style={styles.cardTop}>
              <View style={styles.candidateMeta}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                  <Text style={styles.candidateName}>{candidate.name}</Text>
                  {candidate.verifiedStudentOrEmployee && (
                    <GlassBadge label="✓ Verified" variant="forest" size="sm" />
                  )}
                </View>
                <Text style={styles.candidateCampus}>
                  🎓 {candidate.occupationOrCampus}
                </Text>
                <Text style={styles.candidateArea}>📍 {candidate.area}</Text>
              </View>

              {/* Compatibility Score Badge */}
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
                      ? "rgba(44, 74, 62, 0.2)"
                      : isFriction
                      ? "rgba(189, 83, 56, 0.2)"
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

            {/* Candidate Bio */}
            <Text style={styles.bioText}>"{candidate.bio}"</Text>

            {/* Compatibility Highlights */}
            <View style={styles.harmonyBox}>
              <Text style={styles.harmonyHeading}>✨ Synergy Highlights:</Text>
              {strengths.map((str, idx) => (
                <Text key={idx} style={styles.strengthItem}>
                  • {str}
                </Text>
              ))}

              {isFriction && (
                <>
                  <Text style={[styles.harmonyHeading, { color: THEME.colors.terracotta, marginTop: 6 }]}>
                    ⚠️ Friction Flags:
                  </Text>
                  {watchouts.map((wo, idx) => (
                    <Text key={idx} style={styles.watchoutItem}>
                      • {wo}
                    </Text>
                  ))}
                </>
              )}
            </View>

            {/* 5-Axis Radar Alignment */}
            <RadarChartMobile
              vertices={vertices}
              candidateName={candidate.name.split(" ")[0]}
            />

            {/* Action Button */}
            <EditorialButton
              label={isSelected ? "Active Match Selected" : "Select & Compare"}
              size="sm"
              variant={isSelected ? "primary" : "outline"}
              onPress={() => setActiveCandidateId(candidate.id)}
              style={{ marginTop: 8 }}
            />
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
  formulaCard: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    borderRadius: THEME.radii.lg,
    padding: THEME.spacing.md,
    marginBottom: THEME.spacing.md,
  },
  formulaTitle: {
    fontSize: 10.5,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginBottom: 3,
    letterSpacing: 0.3,
  },
  formulaText: {
    fontSize: 11.5,
    fontWeight: "500",
    color: THEME.colors.forest,
    lineHeight: 16,
  },
  candidateCard: {
    marginBottom: 16,
  },
  selectedCandidateCard: {
    borderColor: "rgba(44, 74, 62, 0.3)",
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  candidateMeta: {
    flex: 1,
    marginRight: 10,
  },
  candidateName: {
    fontSize: 17,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    letterSpacing: -0.3,
  },
  candidateCampus: {
    fontSize: 12,
    color: THEME.colors.inkSecondary,
    marginVertical: 2,
  },
  candidateArea: {
    fontSize: 11.5,
    color: THEME.colors.forest,
    fontWeight: "600",
  },
  scoreBadge: {
    borderWidth: 1,
    borderRadius: THEME.radii.lg,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignItems: "center",
  },
  scoreNumber: {
    fontSize: 18,
    fontWeight: "800",
  },
  scoreTier: {
    fontSize: 8.5,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  bioText: {
    fontSize: 12.5,
    color: THEME.colors.inkSecondary,
    fontStyle: "italic",
    lineHeight: 18,
    marginBottom: 12,
  },
  harmonyBox: {
    backgroundColor: THEME.colors.surfaceSubtle,
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: THEME.colors.hairline,
    padding: THEME.spacing.md,
    marginBottom: 10,
  },
  harmonyHeading: {
    fontSize: 11,
    fontWeight: "700",
    color: THEME.colors.inkPrimary,
    marginBottom: 4,
  },
  strengthItem: {
    fontSize: 11.5,
    color: THEME.colors.forest,
    fontWeight: "600",
    lineHeight: 16,
  },
  watchoutItem: {
    fontSize: 11.5,
    color: THEME.colors.terracotta,
    fontWeight: "600",
    lineHeight: 16,
  },
});
