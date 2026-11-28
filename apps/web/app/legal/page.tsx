import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ChevronLeft,
  ShieldCheck,
  FileCheck2,
  Scale,
  Lock,
  Building2,
  ArrowRight,
} from "lucide-react";
import { EcosystemNavMenu } from "@/components/navigation";
import { GlassBadge } from "@/components/ui/GlassBadge";

export const metadata: Metadata = {
  title: "Legal, DMP CIMS & Security Architecture | RentPulse",
  description:
    "Bangladesh residential tenancy compliance standards, DMP CIMS Form-2 handling, AES-GCM vault privacy, and dispute arbitration.",
};

const COMPLIANCE_SECTIONS = [
  {
    id: "dmp-cims",
    badge: "Dhaka Metropolitan Police",
    title: "DMP CIMS Form-2 Guidelines",
    icon: Building2,
    summary:
      "Every residential lease executed across Dhaka Metropolitan jurisdictions requires accurate Tenant Information Form-2 registration with the local Thana.",
    points: [
      "Collects tenant legal name, NID / Smart Card identifier, permanent address, guardian phone, and workplace details.",
      "Landlords retain verified tenant records cleanly inside RentPulse before exporting encrypted CIMS-ready PDF/JSON bundles.",
    ],
    ctaHref: "/police-verification",
    ctaLabel: "Open DMP CIMS Form-2 Gateway",
  },
  {
    id: "tenancy-standards",
    badge: "Statutory Agreements",
    title: "Bilingual Tenancy Agreement Standards",
    icon: Scale,
    summary:
      "RentPulse standardizes residential covenants in both Bangla and English with explicit utility unbundling so neither party faces surprise charges.",
    points: [
      "Itemizes base rent, service charge, DESCO/DPDC prepaid vs postpaid electricity rules, Titas/LPG gas, WASA, and notice periods.",
      "Locks mutual digital acknowledgments and move-in condition inspection hashes before security deposits are settled.",
    ],
    ctaHref: "/lease",
    ctaLabel: "Generate Bilingual Lease",
  },
  {
    id: "privacy",
    badge: "Data Protection",
    title: "Data Privacy & Zero-Knowledge Dossier Policy",
    icon: Lock,
    summary:
      "Sensitive identity scans and family references are encrypted directly in your browser using AES-GCM 256-bit keys before any landlord review.",
    points: [
      "Only landlords you share your decryption passphrase with can inspect unlocked dossier records.",
      "Account registration credentials remain isolated from public listing payloads.",
    ],
    ctaHref: "/dossier",
    ctaLabel: "Open Tenancy Dossier Vault",
  },
  {
    id: "terms",
    badge: "Platform Rules",
    title: "Terms of Service & Anti-Broker Charter",
    icon: FileCheck2,
    summary:
      "RentPulse strictly prohibits ghost listings, unverified middleman broker bait-and-switch ads, and hidden utility surcharges.",
    points: [
      "Landlords submitting duplicate or forged holding/deed files are flagged automatically via SHA-256 checksum comparison.",
      "Tenants and roommates agree to respectful noise, hygiene, and scheduled viewing cancellation notice windows.",
    ],
    ctaHref: "/landlord/verify",
    ctaLabel: "Inspect Deed Verification Gate",
  },
  {
    id: "arbitration",
    badge: "Dispute Resolution",
    title: "Security Deposit & Move-In Evidence Arbitration",
    icon: ShieldCheck,
    summary:
      "Move-in camera snapshots carry tamper-proof SHA-256 room hashes so security deposit deductions are resolved against pre-existing wear evidence.",
    points: [
      "Room-by-room move-in inspection captures baseline condition across bedroom, living area, kitchen, and sanitary fixtures.",
      "Rent payment ledger issues chronological bilingual receipts (বাড়ি ভাড়ার রশিদ) for audit trails.",
    ],
    ctaHref: "/ledger",
    ctaLabel: "Open Rent & Receipt Ledger",
  },
  {
    id: "security",
    badge: "Cryptography & Infrastructure",
    title: "Security Architecture Overview",
    icon: Lock,
    summary:
      "Combining Web Crypto SHA-256 document hashing, PostGIS spatial boundary integrity, and explicit HTTP security headers.",
    points: [
      "Client-side cryptographic digest verification detects re-uploaded fraudulent property deeds.",
      "Production deployments enforce X-Frame-Options, Referrer-Policy, and nosniff MIME protections.",
    ],
    ctaHref: "/list-property",
    ctaLabel: "Publish Verified Residence",
  },
];

export default function LegalCompliancePage() {
  return (
    <div className="min-h-screen bg-canvas text-ink-primary flex flex-col font-sans">
      <header className="sticky top-0 z-40 bg-surface/90 backdrop-blur-md border-b border-hairline">
        <div className="w-full max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-16 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 shrink-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-ink-secondary hover:text-ink-primary font-medium transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Home</span>
            </Link>

            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-forest flex items-center justify-center p-1.5 text-canvas shadow-subtle shrink-0">
                <Image src="/logo.png" alt="RentPulse" width={26} height={26} className="brightness-200" />
              </div>
              <span className="font-editorial text-2xl font-bold tracking-tight text-ink-primary">
                RentPulse
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <EcosystemNavMenu currentPath="/legal" />
            <GlassBadge variant="forest">Dhaka Compliance</GlassBadge>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-5 sm:px-8 py-8 sm:py-12">
        <div className="bg-surface border border-hairline rounded-3xl p-7 sm:p-10 shadow-card mb-8">
          <GlassBadge variant="forest" className="mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Dhaka Rental Legal &amp; Security Framework</span>
          </GlassBadge>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-ink-primary tracking-tight">
            Compliance, Privacy &amp; Trust Standards
          </h1>
          <p className="text-sm text-ink-secondary mt-2.5 max-w-3xl leading-relaxed">
            RentPulse pairs transparent Dhaka tenancy agreements with DMP CIMS Form-2 reporting, SHA-256 title deed checks, and client-side vault cryptography.
          </p>

          <nav aria-label="Legal sections" className="flex flex-wrap gap-2 mt-6">
            {COMPLIANCE_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="px-3.5 py-2 rounded-full text-xs font-semibold bg-muted-sand/70 hover:bg-forest hover:text-canvas text-ink-primary transition-colors border border-hairline"
              >
                {sec.title}
              </a>
            ))}
          </nav>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COMPLIANCE_SECTIONS.map((sec) => {
            const Icon = sec.icon;
            return (
              <section
                key={sec.id}
                id={sec.id}
                className="scroll-mt-24 bg-surface border border-hairline rounded-3xl p-6 sm:p-8 shadow-card flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-3">
                    <span className="w-9 h-9 rounded-xl bg-forest-light text-forest flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-forest">
                      {sec.badge}
                    </span>
                  </div>
                  <h2 className="font-display text-xl font-bold text-ink-primary">
                    {sec.title}
                  </h2>
                  <p className="text-sm text-ink-secondary mt-2 leading-relaxed">
                    {sec.summary}
                  </p>
                  <ul className="mt-4 space-y-2 text-xs text-ink-secondary list-disc pl-4 leading-relaxed">
                    {sec.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={sec.ctaHref}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-forest hover:underline"
                >
                  <span>{sec.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}
