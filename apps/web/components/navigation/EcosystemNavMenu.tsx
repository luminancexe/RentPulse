"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Compass,
  ChevronDown,
  Home,
  Users,
  ShieldCheck,
  FileText,
  CalendarCheck,
  Scale,
  FileCheck2,
  CreditCard,
  Check,
  PlusCircle,
  UserCheck,
  BookOpen,
  ShieldAlert,
} from "lucide-react";
import {
  AccountRole,
  RentPulseSessionUser,
  SESSION_CHANGE_EVENT,
  getSessionUser,
} from "@/lib/rentpulse-store";

interface NavItem {
  href: string;
  label: string;
  icon: React.ElementType;
  access: "public" | AccountRole[];
}

const ECOSYSTEM_SERVICES: NavItem[] = [
  {
    href: "/properties",
    label: "Discovery Feed",
    icon: Home,
    access: "public",
  },
  {
    href: "/list-property",
    label: "List Property",
    icon: PlusCircle,
    access: ["landlord", "admin"],
  },
  {
    href: "/roommates",
    label: "Roommate Synergy",
    icon: Users,
    access: "public",
  },
  {
    href: "/dossier",
    label: "Tenancy Dossier",
    icon: ShieldCheck,
    access: ["renter", "landlord", "admin"],
  },
  {
    href: "/admin",
    label: "Admin Panel",
    icon: ShieldAlert,
    access: ["admin"],
  },
  {
    href: "/landlord/verify",
    label: "Deed Anti-Fraud",
    icon: FileText,
    access: ["admin"],
  },
  {
    href: "/schedule",
    label: "Viewing Schedule",
    icon: CalendarCheck,
    access: ["renter", "landlord", "admin"],
  },
  {
    href: "/lease",
    label: "Bilingual Lease",
    icon: Scale,
    access: ["renter", "landlord", "admin"],
  },
  {
    href: "/police-verification",
    label: "DMP CIMS Form-2",
    icon: FileCheck2,
    access: ["renter", "landlord", "admin"],
  },
  {
    href: "/ledger",
    label: "Rent Ledger",
    icon: CreditCard,
    access: ["renter", "landlord", "admin"],
  },
  {
    href: "/auth",
    label: "Register / Login",
    icon: UserCheck,
    access: "public",
  },
  {
    href: "/legal",
    label: "Legal & Compliance",
    icon: BookOpen,
    access: "public",
  },
];

interface EcosystemNavMenuProps {
  currentPath?: string;
  className?: string;
}

export function EcosystemNavMenu({ currentPath, className }: EcosystemNavMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [sessionUser, setSessionUser] = useState<RentPulseSessionUser | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sync = () => setSessionUser(getSessionUser());
    sync();
    window.addEventListener(SESSION_CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(SESSION_CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const visibleServices = ECOSYSTEM_SERVICES.filter((item) => {
    if (item.access === "public") return true;
    if (!sessionUser) return false;
    return item.access.includes(sessionUser.role);
  });

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className={`relative ${className || ""}`}>
      {/* Dropdown Toggle Pill */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label="Toggle Tenancy Ecosystem Portals"
        className={`inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border select-none whitespace-nowrap shrink-0 ${
          isOpen
            ? "bg-forest text-canvas border-forest shadow-md"
            : "bg-surface text-ink-primary border-hairline hover:border-hairline-hover hover:bg-muted-sand/50 shadow-subtle"
        }`}
      >
        <Compass className={`w-3.5 h-3.5 shrink-0 ${isOpen ? "text-canvas" : "text-forest"}`} />
        <span className="sm:hidden">Portals</span>
        <span className="hidden sm:inline">Ecosystem Portals</span>
        <span
          className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono leading-none ${
            isOpen ? "bg-white/20 text-canvas" : "bg-muted-sand text-ink-secondary"
          }`}
        >
          {visibleServices.length}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-canvas" : "text-ink-tertiary"
          }`}
        />
      </button>

      {/* Floating Dropdown Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.985 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "top right" }}
            className="absolute right-0 mt-2 w-60 max-w-[calc(100vw-2rem)] max-h-[75vh] overflow-y-auto bg-surface border border-hairline rounded-2xl shadow-hover p-2 z-50 backdrop-blur-xl"
          >
            <div className="px-2.5 py-1.5 border-b border-hairline mb-1 flex items-center justify-between">
              <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-ink-tertiary">
                Portals
              </span>
              <span className="text-[10px] text-forest font-semibold">RentPulse</span>
            </div>

            <div className="space-y-0.5 py-0.5">
              {visibleServices.map((item) => {
                const Icon = item.icon;
                const isActive = currentPath === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-2.5 px-2.5 py-2 rounded-xl transition-all ${
                      isActive
                        ? "bg-forest-light text-forest font-semibold border border-forest/20 shadow-subtle"
                        : "hover:bg-muted-sand/60 text-ink-primary hover:translate-x-0.5"
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? "bg-forest text-canvas"
                          : "bg-muted-sand text-ink-secondary"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </div>

                    <span className="text-xs font-sans flex-1 truncate">
                      {item.label}
                    </span>

                    {isActive && <Check className="w-3.5 h-3.5 text-forest shrink-0" />}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
