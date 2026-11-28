"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import { EcosystemNavMenu } from "./EcosystemNavMenu";
import { GlassBadge } from "@/components/ui/GlassBadge";

interface PortalHeaderProps {
  currentPath: string;
  badgeText?: string;
  badgeIcon?: React.ReactNode;
  badgeVariant?: "neutral" | "forest" | "terracotta";
  centerContent?: React.ReactNode;
  mobileSubBar?: React.ReactNode;
  rightExtra?: React.ReactNode;
  hideOnPrint?: boolean;
}

export function PortalHeader({
  currentPath,
  badgeText,
  badgeIcon,
  badgeVariant = "forest",
  centerContent,
  mobileSubBar,
  rightExtra,
  hideOnPrint = false,
}: PortalHeaderProps) {
  return (
    <header
      className={`sticky top-0 z-40 bg-surface/90 backdrop-blur-md border-b border-hairline ${
        hideOnPrint ? "print:hidden" : ""
      }`}
    >
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-14 py-3 min-h-[4.25rem] sm:min-h-[5rem] flex flex-wrap items-center justify-between gap-2.5 sm:gap-4">
        {/* Left: Back to Home + Brand Logo */}
        <div className="flex items-center gap-2.5 sm:gap-4 shrink-0 min-w-0">
          <Link
            href="/"
            aria-label="Back to Home"
            className="inline-flex items-center gap-1 text-xs text-ink-secondary hover:text-ink-primary font-medium transition-colors py-1.5 px-2 -ml-2 rounded-lg hover:bg-muted-sand/60"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Home</span>
          </Link>

          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-forest flex items-center justify-center p-1.5 text-canvas shadow-subtle shrink-0">
              <Image
                src="/logo.png"
                alt="RentPulse"
                width={26}
                height={26}
                className="brightness-200 w-full h-full object-contain"
              />
            </div>
            <span className="font-editorial text-xl sm:text-2xl font-bold tracking-tight text-ink-primary">
              RentPulse
            </span>
          </Link>
        </div>

        {/* Optional Center Content (visible on xl desktop) */}
        {centerContent && (
          <div className="hidden xl:flex items-center justify-center min-w-0 shrink-0">
            {centerContent}
          </div>
        )}

        {/* Right: Extra Actions + Ecosystem Portals + Optional Desktop Badge */}
        <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-2.5 min-w-0">
          <EcosystemNavMenu currentPath={currentPath} />

          {rightExtra}

          {badgeText && (
            <GlassBadge variant={badgeVariant} className="hidden lg:inline-flex">
              {badgeIcon}
              <span>{badgeText}</span>
            </GlassBadge>
          )}
        </div>
      </div>

      {/* Optional Mobile/Tablet Sub-bar when centerContent exists */}
      {mobileSubBar && (
        <div className="xl:hidden px-3 sm:px-6 py-2.5 border-t border-hairline/60 bg-surface/50 flex justify-center">
          {mobileSubBar}
        </div>
      )}
    </header>
  );
}
