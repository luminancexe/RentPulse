"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  DHAKA_ROOMMATE_CANDIDATES,
  DEFAULT_USER_PROFILE,
  CohabitationProfile,
  computeSynergyMatch,
  SynergyMatchResult,
} from "@/lib/matching";
import { getSessionUser, SESSION_CHANGE_EVENT } from "@/lib/rentpulse-store";
import {
  CohabitationQuiz,
  RoommateCandidateCard,
} from "@/components/matching";
import { PillChip } from "@/components/ui/PillChip";
import { GlassBadge } from "@/components/ui/GlassBadge";
import { EditorialButton } from "@/components/ui/EditorialButton";
import { PortalHeader } from "@/components/navigation";
import {
  Sparkles,
  SlidersHorizontal,
  CheckCircle2,
  X,
} from "lucide-react";

export default function RoommatesPage() {
  const [userProfile, setUserProfile] = useState<CohabitationProfile>(DEFAULT_USER_PROFILE);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>("all");
  const [selectedGender, setSelectedGender] = useState<"all" | "male" | "female">("all");
  const [minSynergy, setMinSynergy] = useState<number>(0);
  const [smokeFreeOnly, setSmokeFreeOnly] = useState<boolean>(false);
  const [connectionNotifs, setConnectionNotifs] = useState<string[]>([]);

  useEffect(() => {
    const syncGenderFromSession = () => {
      const user = getSessionUser();
      if (user?.role === "renter" && (user.gender === "male" || user.gender === "female")) {
        setSelectedGender(user.gender);
      } else {
        setSelectedGender("all");
      }
    };
    syncGenderFromSession();
    window.addEventListener(SESSION_CHANGE_EVENT, syncGenderFromSession);
    return () => window.removeEventListener(SESSION_CHANGE_EVENT, syncGenderFromSession);
  }, []);

  // Compute live synergy matches against all candidates
  const matches: SynergyMatchResult[] = useMemo(() => {
    return DHAKA_ROOMMATE_CANDIDATES.map((cand) =>
      computeSynergyMatch(userProfile, cand)
    ).sort((a, b) => b.overallSynergyScore - a.overallSynergyScore);
  }, [userProfile]);

  // Filter candidates
  const filteredMatches = useMemo(() => {
    return matches.filter((m) => {
      if (selectedGender !== "all" && m.candidate.gender !== selectedGender) {
        return false;
      }
      if (selectedNeighborhood !== "all") {
        if (!m.candidate.preferredNeighborhood.toLowerCase().includes(selectedNeighborhood.toLowerCase())) {
          return false;
        }
      }
      if (m.overallSynergyScore < minSynergy) {
        return false;
      }
      if (smokeFreeOnly && m.candidate.smokingPolicy !== "strictly_non_smoking") {
        return false;
      }
      return true;
    });
  }, [matches, selectedGender, selectedNeighborhood, minSynergy, smokeFreeOnly]);

  const handleConnectRequest = (candidateId: string) => {
    const cand = DHAKA_ROOMMATE_CANDIDATES.find((c) => c.id === candidateId);
    if (cand) {
      setConnectionNotifs((prev) => [
        `Introductory connection invitation dispatched to ${cand.name} (${cand.institutionOrCompany})`,
        ...prev,
      ]);
    }
  };

  const neighborhoods = [
    { id: "all", label: "All Dhaka Hubs" },
    { id: "bashundhara", label: "Bashundhara R/A (NSU/IUB)" },
    { id: "dhanmondi", label: "Dhanmondi (DU/DMC)" },
    { id: "gulshan", label: "Gulshan / Niketan" },
    { id: "banani", label: "Banani DOHS" },
    { id: "uttara", label: "Uttara (MRT-6)" },
    { id: "mirpur", label: "Mirpur DOHS" },
    { id: "aftabnagar", label: "Aftabnagar / BRACU" },
    { id: "green road", label: "Green Rd / Lalmatia" },
  ];

  return (
    <div className="min-h-screen bg-canvas text-ink-primary flex flex-col font-sans">
      {/* Editorial Boutique Navigation Bar */}
      <PortalHeader
        currentPath="/roommates"
        rightExtra={
          <EditorialButton
            variant={isQuizOpen ? "outline" : "primary"}
            size="sm"
            onClick={() => setIsQuizOpen(!isQuizOpen)}
            className="whitespace-nowrap"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">{isQuizOpen ? "Close Assessment" : "Edit My 5 Habits"}</span>
            <span className="sm:hidden">{isQuizOpen ? "Close" : "Habits"}</span>
          </EditorialButton>
        }
      />

      {/* Main Container */}
      <main className="flex-1 max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-14 py-6 sm:py-10 w-full">
        {/* Notifications Toast */}
        {connectionNotifs.length > 0 && (
          <div className="mb-6 space-y-2">
            {connectionNotifs.map((msg, idx) => (
              <div
                key={`notif-${idx}`}
                className="flex items-center justify-between p-4 rounded-2xl bg-forest-light border border-forest/20 text-forest text-xs font-medium shadow-card animate-fade-in"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-forest shrink-0" />
                  <span>{msg}</span>
                </div>
                <button
                  onClick={() => setConnectionNotifs((prev) => prev.filter((_, i) => i !== idx))}
                  className="text-forest/60 hover:text-forest font-bold ml-2 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Hero Header Card */}
        <div className="mb-8 bg-surface border border-hairline rounded-3xl p-8 sm:p-10 shadow-card">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-3">
                <GlassBadge variant="forest">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Roommate Synergy Engine</span>
                </GlassBadge>
                <span className="text-xs text-ink-tertiary">Vector Space Model</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-ink-primary tracking-tight">
                Cohabitation Matching via 5-Axis Vectors
              </h1>
              <p className="text-sm text-ink-secondary mt-2.5 leading-relaxed">
                Replace informal, unvetted social media searches with mathematical cohabitation compatibility. RentPulse models sleep chronotypes, cleaning standards, study noise boundaries, guest rhythms, and dietary culture using vector cosine similarity.
              </p>
            </div>

            {/* User Vector Profile Summary */}
            <div className="p-4 sm:p-5 rounded-2xl bg-muted-sand/40 border border-hairline flex flex-col gap-3 shrink-0 min-w-0">
              <div className="text-xs font-sans text-ink-secondary font-semibold uppercase tracking-wider">
                Your Current Habit Vector
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 text-center">
                <div className="px-2 sm:px-3 py-2 bg-surface rounded-xl border border-hairline shadow-subtle min-w-0">
                  <div className="text-[10px] text-ink-tertiary uppercase font-medium truncate">Sleep</div>
                  <div className="text-sm font-bold text-ink-primary mt-0.5 tabular-nums">{userProfile.vector.sleepChronotype}/5</div>
                </div>
                <div className="px-2 sm:px-3 py-2 bg-surface rounded-xl border border-hairline shadow-subtle min-w-0">
                  <div className="text-[10px] text-ink-tertiary uppercase font-medium truncate">Clean</div>
                  <div className="text-sm font-bold text-ink-primary mt-0.5 tabular-nums">{userProfile.vector.cleanlinessRigor}/5</div>
                </div>
                <div className="px-2 sm:px-3 py-2 bg-surface rounded-xl border border-hairline shadow-subtle min-w-0">
                  <div className="text-[10px] text-ink-tertiary uppercase font-medium truncate">Noise</div>
                  <div className="text-sm font-bold text-ink-primary mt-0.5 tabular-nums">{userProfile.vector.noiseTolerance}/5</div>
                </div>
                <div className="px-2 sm:px-3 py-2 bg-surface rounded-xl border border-hairline shadow-subtle min-w-0">
                  <div className="text-[10px] text-ink-tertiary uppercase font-medium truncate">Guest</div>
                  <div className="text-sm font-bold text-ink-primary mt-0.5 tabular-nums">{userProfile.vector.guestRhythm}/5</div>
                </div>
                <div className="px-2 sm:px-3 py-2 bg-surface rounded-xl border border-hairline shadow-subtle min-w-0">
                  <div className="text-[10px] text-ink-tertiary uppercase font-medium truncate">Habit</div>
                  <div className="text-sm font-bold text-ink-primary mt-0.5 tabular-nums">{userProfile.vector.lifestyleMindset}/5</div>
                </div>
              </div>
              <button
                onClick={() => setIsQuizOpen(true)}
                className="mt-1 text-center text-xs font-semibold text-forest hover:text-forest-hover transition-colors"
              >
                Adjust My Habit Questionnaire →
              </button>
            </div>
          </div>
        </div>

        {/* Collapsible Questionnaire Section */}
        {isQuizOpen && (
          <div className="mb-8 animate-fade-in">
            <CohabitationQuiz
              initialProfile={userProfile}
              onProfileChange={(updated) => {
                setUserProfile(updated);
              }}
              onClose={() => setIsQuizOpen(false)}
            />
          </div>
        )}

        {/* Filter Toolbar */}
        <div className="bg-surface border border-hairline rounded-3xl p-5 mb-8 shadow-card flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-ink-secondary mr-2">
              Neighborhood:
            </span>
            {neighborhoods.map((nb) => (
              <PillChip
                key={nb.id}
                active={selectedNeighborhood === nb.id}
                variant="forest"
                onClick={() => setSelectedNeighborhood(nb.id)}
              >
                {nb.label}
              </PillChip>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-ink-secondary">
            <div className="flex items-center gap-1.5">
              <span>Gender:</span>
              {(["all", "male", "female"] as const).map((g) => (
                <PillChip
                  key={g}
                  active={selectedGender === g}
                  variant="forest"
                  onClick={() => setSelectedGender(g)}
                >
                  {g === "all" ? "All" : g === "male" ? "Male" : "Female"}
                </PillChip>
              ))}
            </div>

            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={smokeFreeOnly}
                onChange={(e) => setSmokeFreeOnly(e.target.checked)}
                className="rounded border border-hairline text-forest focus:ring-forest"
              />
              <span className="text-ink-primary">100% Smoke-Free</span>
            </label>

            <div className="flex items-center gap-2">
              <span>Min Score:</span>
              <select
                value={minSynergy}
                onChange={(e) => setMinSynergy(Number(e.target.value))}
                className="bg-muted-sand/50 border border-hairline rounded-xl px-3 py-1.5 text-xs font-semibold text-ink-primary focus:outline-none focus:border-forest"
              >
                <option value={0}>All Scores</option>
                <option value={70}>70%+ (Balanced)</option>
                <option value={80}>80%+ (Strong Harmony)</option>
                <option value={90}>90%+ (Top Synergy)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Header */}
        <div className="mb-6 flex items-center justify-between text-xs text-ink-tertiary font-sans">
          <span>
            SHOWING <strong className="text-ink-primary">{filteredMatches.length}</strong> COMPATIBLE DHAKA ROOMMATE CANDIDATES
          </span>
          <span>SORTED BY HIGHEST VECTOR SYNERGY</span>
        </div>

        {/* Candidate Results Grid (items-start prevents expanding 1 radar from stretching neighbor cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
          {filteredMatches.map((m) => (
            <RoommateCandidateCard
              key={m.candidate.id}
              match={m}
              userName="Your Habits"
              onConnectRequest={handleConnectRequest}
            />
          ))}
        </div>

        {filteredMatches.length === 0 && (
          <div className="p-16 text-center bg-surface border border-dashed border-hairline rounded-3xl shadow-card">
            <p className="text-base font-display font-bold text-ink-primary">No roommate candidates match this filter threshold.</p>
            <p className="text-xs text-ink-secondary mt-1.5">Try lowering the minimum synergy score or selecting 'All Dhaka Hubs'.</p>
            <div className="mt-5">
              <EditorialButton
                variant="primary"
                size="sm"
                onClick={() => {
                  setSelectedNeighborhood("all");
                  setSelectedGender("all");
                  setMinSynergy(0);
                  setSmokeFreeOnly(false);
                }}
              >
                Reset Filters
              </EditorialButton>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
