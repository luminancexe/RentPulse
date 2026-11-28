"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldAlert, Lock, ArrowRight, UserCheck, ShieldCheck } from "lucide-react";
import { PortalHeader } from "@/components/navigation";
import { GlassBadge } from "@/components/ui/GlassBadge";
import {
  AccountRole,
  RentPulseSessionUser,
  SESSION_CHANGE_EVENT,
  getSessionUser,
} from "@/lib/rentpulse-store";

interface RoleAccessGateProps {
  allowedRoles: AccountRole[];
  currentPath: string;
  title: string;
  description: string;
  badgeText?: string;
  children: (sessionUser: RentPulseSessionUser) => React.ReactNode;
}

const ROLE_LABELS: Record<AccountRole, string> = {
  admin: "Compliance Administrator",
  landlord: "Verified Property Owner",
  renter: "Registered Renter",
};

/**
 * Enforces client-side session and RBAC role boundaries before rendering
 * any sensitive portal or admin registry UI, preventing unauthenticated or
 * unauthorized SSR/initial-mount leaks of private PII or admin controls.
 */
export function RoleAccessGate({
  allowedRoles,
  currentPath,
  title,
  description,
  badgeText = "Restricted Access",
  children,
}: RoleAccessGateProps) {
  const [checked, setChecked] = useState(false);
  const [sessionUser, setSessionUser] = useState<RentPulseSessionUser | null>(null);

  useEffect(() => {
    const sync = () => {
      setSessionUser(getSessionUser());
      setChecked(true);
    };
    sync();
    window.addEventListener(SESSION_CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(SESSION_CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const isAdminOnly = allowedRoles.length === 1 && allowedRoles[0] === "admin";
  const isLandlordOnly = allowedRoles.length === 1 && allowedRoles[0] === "landlord";
  const isOwnerOrAdmin =
    !isAdminOnly &&
    allowedRoles.includes("landlord") &&
    !allowedRoles.includes("renter");

  // Keep SSR / pre-hydration output strictly locked so restricted data never flashes
  if (!checked) {
    return (
      <div className="min-h-screen bg-canvas text-ink-primary flex flex-col font-sans">
        <PortalHeader currentPath={currentPath} badgeText={badgeText} />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-surface border border-hairline rounded-3xl p-8 text-center shadow-card space-y-3">
            <Lock className="w-8 h-8 text-forest mx-auto" />
            <h1 className="font-display text-xl font-bold text-ink-primary">
              Verifying Session Access...
            </h1>
            <p className="text-xs text-ink-secondary">
              Checking your RentPulse permissions before loading protected records.
            </p>
          </div>
        </main>
      </div>
    );
  }

  if (!sessionUser) {
    const nextUrl = encodeURIComponent(currentPath);
    const registerHint = isOwnerOrAdmin ? "&mode=register&role=landlord" : "";
    return (
      <div className="min-h-screen bg-canvas text-ink-primary flex flex-col font-sans">
        <PortalHeader currentPath={currentPath} badgeText={badgeText} />
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="max-w-xl w-full bg-surface border border-hairline rounded-3xl p-7 sm:p-10 shadow-card space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <GlassBadge variant={isAdminOnly ? "terracotta" : "forest"}>
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {isAdminOnly
                    ? "Admin Only Portal"
                    : isLandlordOnly
                    ? "Landlords Only Portal"
                    : "Authentication Required"}
                </span>
              </GlassBadge>
              <span className="text-xs text-ink-tertiary font-mono">{currentPath}</span>
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink-primary tracking-tight">
                {title}
              </h1>
              <p className="text-sm text-ink-secondary leading-relaxed">{description}</p>
            </div>

            <div className="p-4 rounded-2xl bg-muted-sand/50 border border-hairline text-xs text-ink-secondary space-y-1.5">
              <p className="font-semibold text-ink-primary">Required Permission Level:</p>
              <p>{allowedRoles.map((r) => ROLE_LABELS[r]).join(" • ")}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={`/auth?mode=signin&next=${nextUrl}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-full bg-forest hover:bg-forest-hover text-canvas text-xs sm:text-sm font-semibold shadow-subtle transition-all"
              >
                <UserCheck className="w-4 h-4 shrink-0" />
                <span>{isAdminOnly ? "Sign In as Admin" : "Sign In to Continue"}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>

              {!isAdminOnly && (
                <Link
                  href={`/auth?next=${nextUrl}${registerHint || "&mode=register"}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-full bg-muted-sand hover:bg-hairline text-ink-primary text-xs sm:text-sm font-semibold transition-all"
                >
                  <span>
                    {isOwnerOrAdmin ? "Register Property Owner" : "Create Account"}
                  </span>
                </Link>
              )}

              <Link
                href="/"
                className="inline-flex items-center justify-center px-4 py-3 min-h-[46px] text-xs font-semibold text-ink-secondary hover:text-ink-primary transition-colors"
              >
                Return Home
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!allowedRoles.includes(sessionUser.role)) {
    return (
      <div className="min-h-screen bg-canvas text-ink-primary flex flex-col font-sans">
        <PortalHeader currentPath={currentPath} badgeText="403 • Access Restricted" badgeVariant="terracotta" />
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="max-w-xl w-full bg-surface border border-terracotta/25 rounded-3xl p-7 sm:p-10 shadow-card space-y-6">
            <div className="flex items-center gap-2">
              <GlassBadge variant="terracotta">
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                <span>Restricted Role ({ROLE_LABELS[sessionUser.role]})</span>
              </GlassBadge>
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink-primary tracking-tight">
                {title}
              </h1>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Signed in as <strong className="text-ink-primary">{sessionUser.fullName}</strong> (
                {ROLE_LABELS[sessionUser.role]}). {description}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-terracotta-light/40 border border-terracotta/20 text-xs text-terracotta space-y-1">
              <p className="font-semibold">
                Allowed Roles: {allowedRoles.map((r) => ROLE_LABELS[r]).join(" or ")}
              </p>
              <p>Switch to an authorized account to inspect this portal.</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={`/auth?next=${encodeURIComponent(currentPath)}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-full bg-ink-primary hover:bg-forest text-canvas text-xs sm:text-sm font-semibold transition-all"
              >
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Switch Account</span>
              </Link>
              <Link
                href="/properties"
                className="inline-flex items-center justify-center px-5 py-3 min-h-[46px] rounded-full bg-muted-sand hover:bg-hairline text-ink-primary text-xs sm:text-sm font-semibold transition-all"
              >
                Browse Public Properties
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return <>{children(sessionUser)}</>;
}
