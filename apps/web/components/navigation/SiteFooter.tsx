"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  RentPulseSessionUser,
  SESSION_CHANGE_EVENT,
  getSessionUser,
} from "@/lib/rentpulse-store";

/**
 * Global site-wide editorial footer synced reactively with signed-in session roles.
 */
export function SiteFooter() {
  const [sessionUser, setSessionUser] = useState<RentPulseSessionUser | null>(null);
  const [year, setYear] = useState<number>(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
    const sync = () => {
      setSessionUser(getSessionUser());
    };
    sync();
    window.addEventListener(SESSION_CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(SESSION_CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return (
    <footer className="bg-surface pt-14 pb-12 text-ink-secondary border-t border-hairline w-full">
      <div className="w-full max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 text-xs">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 group mb-3 shrink-0">
              <div className="relative w-7 h-7 rounded-lg overflow-hidden shrink-0 flex items-center justify-center">
                <Image
                  src="/logo.png"
                  alt="RentPulse Logo"
                  width={28}
                  height={28}
                  className="object-contain w-7 h-7"
                />
              </div>
              <span className="font-editorial text-2xl font-bold text-ink-primary group-hover:text-forest transition-colors">
                RentPulse
              </span>
            </Link>
            <p className="text-ink-tertiary max-w-sm leading-relaxed mb-4">
              An intelligent multi-persona house rental discovery, cohabitation compatibility, and tenancy lifecycle management platform for urban renters and verified property owners.
            </p>
            <div className="text-[11px] text-ink-tertiary">
              Operating across Dhaka Metropolitan Area, Bangladesh.
            </div>
          </div>

          <div>
            <h4 className="font-bold text-ink-primary uppercase tracking-wider text-[11px] mb-3">
              For Renters
            </h4>
            <ul className="space-y-2 text-ink-secondary">
              <li>
                <Link href="/properties?mode=entire_apartment" className="hover:text-ink-primary">
                  Entire Family Flats
                </Link>
              </li>
              <li>
                <Link href="/properties?mode=shared_room" className="hover:text-ink-primary">
                  Student &amp; Bachelor Seats
                </Link>
              </li>
              <li>
                <Link href="/roommates" className="hover:text-ink-primary">
                  Roommate Compatibility Quiz
                </Link>
              </li>
              <li>
                <Link
                  href={sessionUser ? "/dossier" : "/auth?next=%2Fdossier"}
                  className="hover:text-ink-primary"
                >
                  Digital Tenancy Dossier
                </Link>
              </li>
              <li>
                <Link
                  href={sessionUser ? "/ledger" : "/auth?next=%2Fledger"}
                  className="hover:text-ink-primary"
                >
                  Rent &amp; Receipt Ledger
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-ink-primary uppercase tracking-wider text-[11px] mb-3">
              For Property Owners
            </h4>
            <ul className="space-y-2 text-ink-secondary">
              {sessionUser?.role === "landlord" && (
                <>
                  <li>
                    <Link href="/list-property" className="hover:text-ink-primary">
                      List a Residential Unit
                    </Link>
                  </li>
                  <li>
                    <Link href="/schedule" className="hover:text-ink-primary">
                      Viewing Schedule
                    </Link>
                  </li>
                </>
              )}
              {!sessionUser && (
                <li>
                  <Link
                    href="/auth?mode=register&role=landlord&next=%2Flist-property"
                    className="hover:text-ink-primary"
                  >
                    Owner Onboarding &amp; Publishing
                  </Link>
                </li>
              )}
              {sessionUser?.role === "admin" && (
                <li>
                  <Link href="/admin" className="text-forest font-semibold hover:underline">
                    Admin Deed Audit Panel
                  </Link>
                </li>
              )}
              <li>
                <Link
                  href={sessionUser ? "/lease" : "/auth?next=%2Flease"}
                  className="hover:text-ink-primary"
                >
                  Bilingual Digital Leases
                </Link>
              </li>
              <li>
                <Link
                  href={sessionUser ? "/police-verification" : "/auth?next=%2Fpolice-verification"}
                  className="hover:text-ink-primary"
                >
                  DMP CIMS Police Filing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-ink-primary uppercase tracking-wider text-[11px] mb-3">
              Legal &amp; Compliance
            </h4>
            <ul className="space-y-2 text-ink-secondary">
              <li>
                <Link href="/legal#dmp-cims" className="hover:text-ink-primary">
                  DMP CIMS Guidelines
                </Link>
              </li>
              <li>
                <Link href="/legal#tenancy-standards" className="hover:text-ink-primary">
                  Tenancy Agreement Standards
                </Link>
              </li>
              <li>
                <Link href="/legal#privacy" className="hover:text-ink-primary">
                  Data Privacy &amp; Security
                </Link>
              </li>
              <li>
                <Link href="/legal#terms" className="hover:text-ink-primary">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/legal#arbitration" className="hover:text-ink-primary">
                  Dispute Arbitration
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-hairline flex flex-col sm:flex-row items-center justify-between text-xs text-ink-tertiary gap-4 text-center sm:text-left">
          <p>© {year} RentPulse. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-6 gap-y-2">
            <Link href="/legal#privacy" className="hover:text-ink-primary whitespace-nowrap">
              Privacy Policy
            </Link>
            <Link href="/legal#terms" className="hover:text-ink-primary whitespace-nowrap">
              Terms &amp; Conditions
            </Link>
            <Link href="/legal#security" className="hover:text-ink-primary whitespace-nowrap">
              Security Architecture
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
