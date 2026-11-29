"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  FileCheck2,
  AlertTriangle,
  Building2,
  Users,
  Search,
  CheckCircle2,
  Clock,
  Copy,
  Check,
  Ban,
  Eye,
  Scale,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";
import { PortalHeader } from "@/components/navigation";
import { GlassBadge } from "@/components/ui/GlassBadge";
import { EditorialButton } from "@/components/ui/EditorialButton";
import { PropertyListingItem } from "@/components/listings/types";
import { MOCK_PROPERTIES } from "@/lib/property-data";
import {
  AuditStatus,
  DeedRecord,
  DOCUMENT_TYPE_LABELS,
} from "@/lib/deed-verifier";
import {
  DEEDS_CHANGE_EVENT,
  PROPERTIES_CHANGE_EVENT,
  RentPulseSessionUser,
  SESSION_CHANGE_EVENT,
  getCustomProperties,
  getDeedRegistry,
  getSanitizedRegisteredAccounts,
  getSuspendedListingIds,
  toggleAccountVerificationStatus,
  toggleCustomPropertyVerification,
  toggleListingSuspension,
  updateDeedAuditStatus,
} from "@/lib/rentpulse-store";
import { INITIAL_VIEWING_APPOINTMENTS } from "@/lib/viewing-calendar";

type AdminTab = "deeds" | "listings" | "accounts" | "compliance";

interface AdminDashboardClientProps {
  adminUser: RentPulseSessionUser;
}

export function AdminDashboardClient({ adminUser }: AdminDashboardClientProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>("deeds");
  const [deeds, setDeeds] = useState<DeedRecord[]>([]);
  const [customListings, setCustomListings] = useState<PropertyListingItem[]>([]);
  const [suspendedIds, setSuspendedIds] = useState<string[]>([]);
  const [accounts, setAccounts] = useState<RentPulseSessionUser[]>([]);
  const [deedFilter, setDeedFilter] = useState<"all" | AuditStatus>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    const syncAll = () => {
      setDeeds(getDeedRegistry());
      setCustomListings(getCustomProperties());
      setSuspendedIds(getSuspendedListingIds());
      setAccounts(getSanitizedRegisteredAccounts());
    };
    syncAll();
    window.addEventListener(DEEDS_CHANGE_EVENT, syncAll);
    window.addEventListener(PROPERTIES_CHANGE_EVENT, syncAll);
    window.addEventListener(SESSION_CHANGE_EVENT, syncAll);
    window.addEventListener("storage", syncAll);
    return () => {
      window.removeEventListener(DEEDS_CHANGE_EVENT, syncAll);
      window.removeEventListener(PROPERTIES_CHANGE_EVENT, syncAll);
      window.removeEventListener(SESSION_CHANGE_EVENT, syncAll);
      window.removeEventListener("storage", syncAll);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const handleDeedStatus = (id: string, status: AuditStatus) => {
    const updated = updateDeedAuditStatus(id, status);
    setDeeds(updated);
    const label =
      status === "approved_verified"
        ? "Approved & conferred Verified Lessor badge."
        : status === "flagged_duplicate"
        ? "Flagged record for duplicate/fraud hold."
        : "Reset deed status to Pending Audit.";
    showToast(`${id}: ${label}`);
  };

  const handleCopyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 1500);
  };

  const filteredDeeds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return deeds.filter((d) => {
      if (deedFilter !== "all" && d.auditStatus !== deedFilter) return false;
      if (q) {
        const hay = `${d.propertyTitle} ${d.landlordName} ${d.thana} ${d.holdingNumber} ${d.sha256Hash}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [deeds, deedFilter, searchQuery]);

  const allModerationListings = useMemo(
    () => [
      ...customListings.map((p) => ({ ...p, isCustom: true })),
      ...MOCK_PROPERTIES.slice(0, 12).map((p) => ({ ...p, isCustom: false })),
    ],
    [customListings]
  );

  const pendingDeedCount = deeds.filter((d) => d.auditStatus === "pending_audit").length;
  const flaggedDeedCount = deeds.filter((d) => d.auditStatus === "flagged_duplicate").length;
  const approvedDeedCount = deeds.filter((d) => d.auditStatus === "approved_verified").length;
  const totalCatalogCount = customListings.length + MOCK_PROPERTIES.length;

  return (
    <div className="min-h-screen bg-canvas text-ink-primary flex flex-col font-sans">
      <PortalHeader
        currentPath="/admin"
        badgeText="Admin Console"
        badgeIcon={<ShieldCheck className="w-3.5 h-3.5 shrink-0" />}
        rightExtra={
          <Link
            href="/landlord/verify"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-forest hover:bg-forest-hover text-canvas text-xs font-semibold transition-all shadow-subtle whitespace-nowrap"
          >
            <FileCheck2 className="w-3.5 h-3.5 shrink-0" />
            <span>Deed Intake & Audit</span>
          </Link>
        }
      />

      <main className="flex-1 max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-14 py-6 sm:py-10 w-full space-y-8">
        {/* Admin Overview Hero */}
        <section className="bg-surface border border-hairline rounded-3xl p-6 sm:p-10 shadow-card">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <GlassBadge variant="forest">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>Operations &amp; Compliance Admin Panel</span>
                </GlassBadge>
                <span className="text-xs text-ink-tertiary">
                  Signed in as {adminUser.fullName}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-ink-primary tracking-tight">
                Title Deed Verification &amp; Platform Oversight
              </h1>
              <p className="text-sm text-ink-secondary mt-2 leading-relaxed">
                Private administrative desk for auditing landlord ownership records (SHA-256 Saf-Kabala &amp; Khatian deeds), moderating property submissions, verifying owner KYC status, and monitoring DMP CIMS Form-2 readiness.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0">
              <div className="p-4 rounded-2xl bg-muted-sand/50 border border-hairline text-center">
                <div className="text-2xl font-display font-bold text-forest">{approvedDeedCount}</div>
                <div className="text-[11px] font-semibold text-ink-secondary uppercase tracking-wider mt-0.5">
                  Verified Deeds
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-center">
                <div className="text-2xl font-display font-bold text-amber-800">{pendingDeedCount}</div>
                <div className="text-[11px] font-semibold text-amber-900 uppercase tracking-wider mt-0.5">
                  Pending Audit
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-terracotta-light/40 border border-terracotta/25 text-center">
                <div className="text-2xl font-display font-bold text-terracotta">{flaggedDeedCount}</div>
                <div className="text-[11px] font-semibold text-terracotta uppercase tracking-wider mt-0.5">
                  Flagged Fraud
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-muted-sand/50 border border-hairline text-center">
                <div className="text-2xl font-display font-bold text-ink-primary">{totalCatalogCount}</div>
                <div className="text-[11px] font-semibold text-ink-secondary uppercase tracking-wider mt-0.5">
                  Live Units
                </div>
              </div>
            </div>
          </div>
        </section>

        {toastMsg && (
          <div
            role="status"
            className="p-4 rounded-2xl bg-forest-light border border-forest/20 text-forest text-xs font-semibold flex items-center justify-between shadow-card"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{toastMsg}</span>
            </div>
          </div>
        )}

        {/* Admin Section Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Admin sections"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-muted-sand/70 border border-hairline"
          >
            {[
              { id: "deeds" as const, label: `Title Deed Audit (${deeds.length})`, icon: FileCheck2 },
              { id: "listings" as const, label: `Listings Moderation (${totalCatalogCount})`, icon: Building2 },
              { id: "accounts" as const, label: `Users & Owners (${accounts.length})`, icon: Users },
              { id: "compliance" as const, label: "Statutory Compliance", icon: Scale },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "bg-surface text-ink-primary shadow-sm border border-hairline"
                      : "text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <Link
            href="/landlord/verify"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:underline"
          >
            <span>Open Full-Screen Deed Verifier (/landlord/verify)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* TAB 1: TITLE DEED AUDIT */}
        {activeTab === "deeds" && (
          <section className="bg-surface border border-hairline rounded-3xl p-6 sm:p-8 shadow-card space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-hairline">
              <div className="flex flex-wrap items-center gap-2">
                {(["all", "pending_audit", "flagged_duplicate", "approved_verified"] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setDeedFilter(status)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                      deedFilter === status
                        ? "bg-ink-primary text-canvas border-ink-primary"
                        : "bg-muted-sand/50 text-ink-secondary border-hairline hover:text-ink-primary"
                    }`}
                  >
                    {status === "all"
                      ? "All Submissions"
                      : status.replace("_", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-ink-tertiary absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search owner, plot, thana, or hash..."
                  className="w-full pl-9 pr-4 py-2 rounded-full bg-muted-sand/50 border border-hairline text-xs text-ink-primary focus:outline-none focus:border-forest"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              {filteredDeeds.map((record) => {
                const isApproved = record.auditStatus === "approved_verified";
                const isFlagged = record.auditStatus === "flagged_duplicate";
                return (
                  <div
                    key={record.id}
                    className={`p-5 rounded-2xl border space-y-3 ${
                      isApproved
                        ? "bg-forest-light/25 border-forest/20"
                        : isFlagged
                        ? "bg-terracotta-light/30 border-terracotta/25"
                        : "bg-surface border-hairline"
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display font-bold text-base text-ink-primary">
                            {record.propertyTitle}
                          </h3>
                          {record.trustBadgeConferred && (
                            <GlassBadge variant="forest">
                              <ShieldCheck className="w-3 h-3 shrink-0" />
                              <span>Verified Lessor</span>
                            </GlassBadge>
                          )}
                        </div>
                        <p className="text-xs text-ink-secondary mt-1">
                          Owner: <strong className="text-ink-primary">{record.landlordName}</strong> ({record.landlordPhone}) • {record.holdingNumber}, {record.thana}
                        </p>
                      </div>

                      <GlassBadge variant={isApproved ? "forest" : isFlagged ? "terracotta" : "neutral"}>
                        {record.auditStatus.replace("_", " ")}
                      </GlassBadge>
                    </div>

                    <div className="text-[11px] bg-muted-sand/40 p-3 rounded-xl border border-hairline space-y-1.5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-ink-secondary">Category:</span>
                        <span className="font-semibold text-ink-primary text-right">
                          {DOCUMENT_TYPE_LABELS[record.documentType]}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-ink-secondary">File:</span>
                        <span className="text-ink-primary truncate">{record.fileName}</span>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-ink-secondary">SHA-256 Digest:</span>
                        <button
                          type="button"
                          onClick={() => handleCopyHash(record.sha256Hash)}
                          className="inline-flex items-center gap-1 font-mono text-forest font-semibold cursor-pointer"
                        >
                          <span>{record.sha256Hash.slice(0, 16)}...</span>
                          {copiedHash === record.sha256Hash ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        </button>
                      </div>
                    </div>

                    {record.auditorNotes && (
                      <p className="text-[11px] text-ink-secondary italic">{record.auditorNotes}</p>
                    )}

                    <div className="pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] font-mono text-ink-tertiary">
                        Ref: {record.id}
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        {!isApproved && (
                          <EditorialButton
                            variant="primary"
                            size="sm"
                            onClick={() => handleDeedStatus(record.id, "approved_verified")}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Approve Deed</span>
                          </EditorialButton>
                        )}
                        {isApproved && (
                          <EditorialButton
                            variant="outline"
                            size="sm"
                            onClick={() => handleDeedStatus(record.id, "pending_audit")}
                          >
                            <Clock className="w-3.5 h-3.5" />
                            <span>Revoke to Pending</span>
                          </EditorialButton>
                        )}
                        {!isFlagged && (
                          <EditorialButton
                            variant="outline"
                            size="sm"
                            onClick={() => handleDeedStatus(record.id, "flagged_duplicate")}
                            className="border-terracotta/40 text-terracotta hover:bg-terracotta-light/30"
                          >
                            <AlertTriangle className="w-3.5 h-3.5" />
                            <span>Flag Fraud</span>
                          </EditorialButton>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB 2: LISTINGS MODERATION */}
        {activeTab === "listings" && (
          <section className="bg-surface border border-hairline rounded-3xl p-6 sm:p-8 shadow-card space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-hairline">
              <div>
                <h2 className="font-display text-xl font-bold text-ink-primary">
                  Published Property Inventory Oversight
                </h2>
                <p className="text-xs text-ink-secondary mt-0.5">
                  Showing {customListings.length} custom owner submissions &amp; audited Dhaka listings ({suspendedIds.length} suspended)
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {allModerationListings.map((item) => {
                const isSuspended = suspendedIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      isSuspended ? "bg-terracotta-light/20 border-terracotta/30" : "bg-muted-sand/30 border-hairline"
                    }`}
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-sm text-ink-primary">{item.title}</span>
                        <GlassBadge variant={item.isCustom ? "terracotta" : "neutral"}>
                          {item.isCustom ? "Owner Submission" : "Audited Catalog"}
                        </GlassBadge>
                        {item.isVerifiedLessor && (
                          <GlassBadge variant="forest">Verified Lessor</GlassBadge>
                        )}
                        {isSuspended && (
                          <GlassBadge variant="terracotta">Suspended</GlassBadge>
                        )}
                      </div>
                      <p className="text-xs text-ink-secondary">
                        {item.blockSector}, {item.thana} • Landlord: {item.landlordName} • Base Rent: ৳{item.costBreakdown.baseRent.toLocaleString()}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {item.isCustom && (
                        <EditorialButton
                          variant={item.isVerifiedLessor ? "outline" : "primary"}
                          size="sm"
                          onClick={() => {
                            setCustomListings(toggleCustomPropertyVerification(item.id));
                            showToast(`Updated lessor verification badge for ${item.title}`);
                          }}
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>{item.isVerifiedLessor ? "Revoke Badge" : "Verify Lessor"}</span>
                        </EditorialButton>
                      )}
                      <EditorialButton
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSuspendedIds(toggleListingSuspension(item.id));
                          showToast(`${isSuspended ? "Restored" : "Suspended"} listing ${item.title}`);
                        }}
                      >
                        {isSuspended ? <Eye className="w-3.5 h-3.5" /> : <Ban className="w-3.5 h-3.5 text-terracotta" />}
                        <span>{isSuspended ? "Restore" : "Suspend"}</span>
                      </EditorialButton>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB 3: ACCOUNTS & KYC OVERSIGHT */}
        {activeTab === "accounts" && (
          <section className="bg-surface border border-hairline rounded-3xl p-6 sm:p-8 shadow-card space-y-5">
            <div className="pb-4 border-b border-hairline">
              <h2 className="font-display text-xl font-bold text-ink-primary">
                Registered Accounts &amp; Role Verification
              </h2>
              <p className="text-xs text-ink-secondary mt-0.5">
                Sanitized user directory (passwords redacted). Toggle KYC verification badges for owners and renters.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {accounts.map((acc) => (
                <div
                  key={acc.id}
                  className="p-5 rounded-2xl bg-muted-sand/30 border border-hairline flex flex-col justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-sm text-ink-primary">{acc.fullName}</span>
                      <div className="flex items-center gap-1.5">
                        <GlassBadge variant={acc.gender === "female" ? "terracotta" : "neutral"}>
                          {acc.gender === "female" ? "Female" : "Male"}
                        </GlassBadge>
                        <GlassBadge variant={acc.role === "admin" ? "terracotta" : acc.role === "landlord" ? "forest" : "neutral"}>
                          {acc.role.toUpperCase()}
                        </GlassBadge>
                      </div>
                    </div>
                    <p className="text-xs text-ink-secondary break-all">{acc.email}</p>
                    <p className="text-xs text-ink-tertiary">{acc.phoneNumber}</p>
                    {acc.institutionOrCompany && (
                      <p className="text-[11px] text-ink-secondary">{acc.institutionOrCompany}</p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-hairline flex items-center justify-between">
                    <span className={`text-xs font-semibold ${acc.isVerified ? "text-forest" : "text-terracotta"}`}>
                      {acc.isVerified ? "✓ KYC Verified" : "Pending KYC"}
                    </span>
                    {acc.role !== "admin" && (
                      <EditorialButton
                        variant={acc.isVerified ? "outline" : "primary"}
                        size="sm"
                        onClick={() => {
                          setAccounts(toggleAccountVerificationStatus(acc.id));
                          showToast(`Toggled KYC status for ${acc.fullName}`);
                        }}
                      >
                        {acc.isVerified ? "Mark Pending" : "Verify User"}
                      </EditorialButton>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 4: STATUTORY COMPLIANCE SUMMARY */}
        {activeTab === "compliance" && (
          <section className="bg-surface border border-hairline rounded-3xl p-6 sm:p-8 shadow-card space-y-6">
            <div className="pb-4 border-b border-hairline">
              <h2 className="font-display text-xl font-bold text-ink-primary">
                Dhaka Compliance &amp; Audit Readiness
              </h2>
              <p className="text-xs text-ink-secondary mt-0.5">
                Platform-wide guardrails enforcing Act 1991 tenancy clauses, encrypted dossier access, and DMP CIMS reporting.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
              <div className="p-5 rounded-2xl bg-forest-light/30 border border-forest/20 space-y-2">
                <div className="font-bold text-forest uppercase tracking-wider text-[11px]">
                  Anti-Fraud Title Deeds
                </div>
                <p className="text-lg font-display font-bold text-ink-primary">
                  {approvedDeedCount} / {deeds.length} Verified
                </p>
                <p className="text-ink-secondary">
                  SHA-256 duplicate collision detection blocks double-listed Saf-Kabala deeds automatically.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-muted-sand/50 border border-hairline space-y-2">
                <div className="font-bold text-ink-primary uppercase tracking-wider text-[11px]">
                  Viewing Slot Audit
                </div>
                <p className="text-lg font-display font-bold text-ink-primary">
                  {INITIAL_VIEWING_APPOINTMENTS.length} Active Slots Logged
                </p>
                <p className="text-ink-secondary">
                  Viewing schedules and host contact numbers are restricted exclusively to Property Owner (Landlord) accounts.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-muted-sand/50 border border-hairline space-y-2">
                <div className="font-bold text-ink-primary uppercase tracking-wider text-[11px]">
                  Access Boundaries Enforced
                </div>
                <p className="text-lg font-display font-bold text-ink-primary flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-forest" /> RBAC Active
                </p>
                <p className="text-ink-secondary">
                  Dossier Vault, DMP CIMS Form-2, Leases, and Ledger require sign-in; Property Publishing and Viewing Schedule require Landlord; Deed Audit requires Admin.
                </p>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
