"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SynergyMatchResult } from "@/lib/matching";
import { SynergyRadarChart } from "./SynergyRadarChart";
import { GlassBadge } from "@/components/ui/GlassBadge";
import { EditorialButton } from "@/components/ui/EditorialButton";
import {
  Sparkles,
  CheckCircle,
  AlertTriangle,
  Building2,
  MapPin,
  MessageCircle,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";

interface RoommateCandidateCardProps {
  match: SynergyMatchResult;
  userName?: string;
  onConnectRequest?: (candidateId: string) => void;
}

export function RoommateCandidateCard({
  match,
  userName = "You",
  onConnectRequest,
}: RoommateCandidateCardProps) {
  const [showRadarModal, setShowRadarModal] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const { candidate, overallSynergyScore, tier, strengths, watchOuts, radarPoints } = match;

  const handleConnect = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsConnected(true);
    if (onConnectRequest) onConnectRequest(candidate.id);
  };

  const isHighSynergy = overallSynergyScore >= 85;

  return (
    <article className="group flex flex-col bg-surface rounded-3xl border border-hairline overflow-hidden shadow-card hover:shadow-hover hover:-translate-y-1 transition-all duration-300">
      {/* Top Header Row with Avatar & Synergy Badge */}
      <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-3 p-5 sm:p-6 pb-4 border-b border-hairline">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-forest-light text-forest flex items-center justify-center font-display font-bold text-lg shadow-sm border border-forest/15 shrink-0">
            {candidate.name.charAt(0)}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <h3 className="font-display font-bold text-ink-primary text-base sm:text-lg leading-tight group-hover:text-forest transition-colors truncate">
                {candidate.name}
              </h3>
              {candidate.verifiedStudentOrEmployee && (
                <span title="Verified Student or Corporate NID" className="shrink-0">
                  <ShieldCheck className="w-4 h-4 text-forest" />
                </span>
              )}
            </div>
            <p className="text-xs text-ink-secondary mt-0.5 font-medium truncate">
              {candidate.occupation}
            </p>
            <div className="flex flex-wrap items-center gap-1.5 mt-1">
              <span
                className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                  candidate.gender === "female"
                    ? "bg-terracotta-light text-terracotta border-terracotta/20"
                    : "bg-forest-light text-forest border-forest/20"
                }`}
              >
                {candidate.gender === "female" ? "Female" : "Male"}
              </span>
            </div>
          </div>
        </div>

        {/* Dynamic Synergy Badge */}
        <div className="flex flex-col items-start sm:items-end shrink-0">
          <GlassBadge variant={isHighSynergy ? "forest" : overallSynergyScore >= 70 ? "neutral" : "terracotta"}>
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>{overallSynergyScore}% SYNERGY</span>
          </GlassBadge>
          <span className="text-[10px] font-sans text-ink-tertiary mt-1 font-medium">
            {tier}
          </span>
        </div>
      </div>

      {/* Main Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between min-w-0">
        <div className="min-w-0">
          {/* Institutional & Neighborhood Details */}
          <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs text-ink-secondary mb-4 pb-3 border-b border-hairline">
            <div className="flex items-center gap-1.5 min-w-0">
              <Building2 className="w-3.5 h-3.5 text-ink-tertiary shrink-0" />
              <span className="font-medium text-ink-primary break-words">{candidate.institutionOrCompany}</span>
            </div>
            <div className="flex items-center gap-1.5 min-w-0">
              <MapPin className="w-3.5 h-3.5 text-terracotta shrink-0" />
              <span>{candidate.preferredNeighborhood}</span>
            </div>
            <div className="flex items-center gap-1 sm:ml-auto shrink-0">
              <span className="text-ink-tertiary">Budget:</span>
              <span className="font-sans font-bold text-ink-primary tabular-nums">
                ৳{candidate.budgetMonthlyBdt.toLocaleString()}
              </span>
              <span className="text-[10px] text-ink-tertiary">/mo</span>
            </div>
          </div>

          {/* Bio statement */}
          <p className="text-xs text-ink-secondary leading-relaxed mb-5 italic bg-muted-sand/40 p-3.5 rounded-2xl border border-hairline">
            "{candidate.bio}"
          </p>

          {/* Behavioral Compatibility Highlights */}
          <div className="space-y-2 mb-5">
            {strengths.slice(0, 2).map((str, idx) => (
              <div
                key={`str-${idx}`}
                className="flex items-start gap-2 text-xs text-forest bg-forest-light/60 px-3 py-2 rounded-xl border border-forest/15"
              >
                <CheckCircle className="w-3.5 h-3.5 text-forest shrink-0 mt-0.5" />
                <span className="leading-tight">{str}</span>
              </div>
            ))}
            {watchOuts.slice(0, 1).map((wo, idx) => (
              <div
                key={`wo-${idx}`}
                className="flex items-start gap-2 text-xs text-terracotta bg-terracotta-light/60 px-3 py-2 rounded-xl border border-terracotta/15"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-terracotta shrink-0 mt-0.5" />
                <span className="leading-tight">{wo}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Collapsible 5-Axis Radar Chart */}
        <div className="pt-3 border-t border-hairline">
          <button
            type="button"
            aria-expanded={showRadarModal}
            onClick={() => setShowRadarModal(!showRadarModal)}
            className="flex items-center justify-between w-full py-1 text-xs font-semibold text-ink-primary hover:text-forest transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <span>5-Axis Cohabitation Radar Visualizer</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted-sand text-ink-secondary font-medium border border-hairline">
                Interactive SVG
              </span>
            </span>
            <ChevronDown
              className={`w-4 h-4 text-ink-tertiary transition-transform duration-200 ${
                showRadarModal ? "rotate-180 text-forest" : ""
              }`}
            />
          </button>

          <AnimatePresence initial={false}>
            {showRadarModal && (
              <motion.div
                key="radar-drawer"
                initial={{ opacity: 0, y: -8, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.985 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 p-4 bg-muted-sand/30 rounded-2xl border border-hairline"
              >
                <SynergyRadarChart
                  radarPoints={radarPoints}
                  userName={userName}
                  candidateName={candidate.name.split(" ")[0]}
                  size={280}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Card Actions Footer */}
      <div className="flex items-center justify-between px-6 py-4 bg-muted-sand/30 border-t border-hairline">
        <div className="flex items-center gap-2 text-[11px] text-ink-tertiary font-sans">
          <span>Diet: <strong className="text-ink-primary uppercase">{candidate.dietaryPreference}</strong></span>
          <span>•</span>
          <span>{candidate.smokingPolicy === "strictly_non_smoking" ? "100% Smoke-Free" : "Balcony OK"}</span>
        </div>

        <EditorialButton
          variant={isConnected ? "outline" : "primary"}
          size="sm"
          onClick={handleConnect}
          disabled={isConnected}
        >
          {isConnected ? (
            <>
              <CheckCircle className="w-3.5 h-3.5 text-forest" />
              <span className="text-forest font-semibold">Intro Sent</span>
            </>
          ) : (
            <>
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Connect</span>
            </>
          )}
        </EditorialButton>
      </div>
    </article>
  );
}
