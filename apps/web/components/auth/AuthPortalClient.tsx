"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ShieldCheck,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  Home,
  Users,
  Lock,
  LogOut,
  ArrowRight,
  KeyRound,
  Building2,
  Sparkles,
  FileCheck2,
  CalendarCheck,
} from "lucide-react";
import { PortalHeader } from "@/components/navigation";
import { GlassBadge } from "@/components/ui/GlassBadge";
import { PersonaType } from "@/components/listings/types";
import {
  AccountGender,
  AccountRole,
  DEMO_ACCOUNTS,
  RentPulseSessionUser,
  clearSessionUser,
  getSessionUser,
  registerAccount,
  saveSessionUser,
  signInWithCredentials,
} from "@/lib/rentpulse-store";

type AuthMode = "signin" | "register" | "forgot";

interface AuthPortalClientProps {
  initialMode?: AuthMode;
}

const PERSONA_OPTIONS: { value: PersonaType; label: string; subtitle: string }[] = [
  { value: "student", label: "University Student", subtitle: "NSU / IUB / DU / BRACU seats & shared flats" },
  { value: "young_professional", label: "Young Professional", subtitle: "Banani / Gulshan / Dhanmondi commute studios" },
  { value: "family", label: "Family Residence", subtitle: "Full 2–4 BHK apartments with deed & utility clarity" },
  { value: "corporate", label: "Corporate / Expats", subtitle: "Executive diplomatic flats & bilingual contracts" },
];

export function AuthPortalClient({ initialMode = "signin" }: AuthPortalClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const paramMode = searchParams.get("mode");
  const paramRole = searchParams.get("role");
  const nextPath = searchParams.get("next") || "";

  const resolvedInitialMode: AuthMode =
    paramMode === "register" ? "register" : paramMode === "signin" ? "signin" : initialMode;

  const [mode, setMode] = useState<AuthMode>(resolvedInitialMode);
  const [sessionUser, setSessionUser] = useState<RentPulseSessionUser | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [announcement, setAnnouncement] = useState<string>("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sign-in form states
  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");
  const [showSignInPassword, setShowSignInPassword] = useState(false);

  // Register form states
  const [role, setRole] = useState<AccountRole>(paramRole === "landlord" ? "landlord" : "renter");
  const [personaType, setPersonaType] = useState<PersonaType>("student");
  const [gender, setGender] = useState<AccountGender | "">("");
  const [fullName, setFullName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [institutionOrCompany, setInstitutionOrCompany] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [showRegPassword, setShowRegPassword] = useState(false);

  // Forgot password states
  const [resetEmail, setResetEmail] = useState("");
  const [resetSent, setResetSent] = useState(false);

  // Refs for focus management on step/mode switches and invalid submissions
  const headingRef = useRef<HTMLHeadingElement>(null);
  const signInFormRef = useRef<HTMLFormElement>(null);
  const signUpFormRef = useRef<HTMLFormElement>(null);
  const announceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const formUid = useId();

  useEffect(() => {
    setSessionUser(getSessionUser());
  }, []);

  useEffect(() => {
    if (paramMode === "register") setMode("register");
    else if (paramMode === "signin") setMode("signin");
    if (paramRole === "landlord") setRole("landlord");
  }, [paramMode, paramRole]);

  // Update document title dynamically when switching SPA tabs (accessibility best practice)
  useEffect(() => {
    if (sessionUser) {
      document.title = `${sessionUser.fullName} Account | RentPulse`;
    } else if (mode === "register") {
      document.title = "Create Account | RentPulse";
    } else if (mode === "forgot") {
      document.title = "Reset Password | RentPulse";
    } else {
      document.title = "Sign In | RentPulse";
    }
  }, [mode, sessionUser]);

  const scheduleAnnouncement = (text: string) => {
    if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    setAnnouncement("");
    announceTimerRef.current = setTimeout(() => {
      setAnnouncement(text);
    }, 350);
  };

  // Sync aria-invalid and aria-describedby on blur / input / invalid only after user interaction
  const syncControlAria = (
    el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
    announceIfInvalid = false
  ) => {
    const errorId = el.dataset.error;
    let isDeferredInvalid = false;
    try {
      isDeferredInvalid = el.matches(":user-invalid");
    } catch {
      isDeferredInvalid = el.classList.contains("user-invalid-fallback");
    }

    if (isDeferredInvalid) {
      el.setAttribute("aria-invalid", "true");
      if (errorId) {
        const ids = (el.getAttribute("aria-describedby") || "")
          .split(/\s+/)
          .filter((id) => id && id !== errorId);
        ids.push(errorId);
        el.setAttribute("aria-describedby", ids.join(" "));
        if (announceIfInvalid) {
          const errorNode = document.getElementById(errorId);
          if (errorNode?.textContent) {
            scheduleAnnouncement(errorNode.textContent.trim());
          }
        }
      }
    } else {
      el.setAttribute("aria-invalid", "false");
      if (errorId) {
        const ids = (el.getAttribute("aria-describedby") || "")
          .split(/\s+/)
          .filter((id) => id && id !== errorId);
        if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
        else el.removeAttribute("aria-describedby");
      }
    }
  };

  const handleFieldBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const el = e.currentTarget;
    if (el.value.length > 0 && !el.validity.valid) {
      el.classList.add("user-invalid-fallback");
    } else {
      el.classList.remove("user-invalid-fallback");
    }
    syncControlAria(el, true);
  };

  const handleFieldInput = (e: React.FormEvent<HTMLInputElement>) => {
    const el = e.currentTarget;
    if (el.validity.valid) {
      el.classList.remove("user-invalid-fallback");
      el.setAttribute("aria-invalid", "false");
      const errorId = el.dataset.error;
      if (errorId) {
        const ids = (el.getAttribute("aria-describedby") || "")
          .split(/\s+/)
          .filter((id) => id && id !== errorId);
        if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
        else el.removeAttribute("aria-describedby");
      }
    }
    if (authError) setAuthError(null);
  };

  const switchMode = (target: AuthMode) => {
    setMode(target);
    setAuthError(null);
    setResetSent(false);
    setTimeout(() => {
      headingRef.current?.focus();
    }, 30);
  };

  const handleSignInSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAuthError(null);
    const form = signInFormRef.current;
    if (form && !form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLInputElement>(":invalid");
      form.querySelectorAll<HTMLInputElement>("input").forEach((inp) => {
        if (!inp.validity.valid) inp.classList.add("user-invalid-fallback");
        syncControlAria(inp, false);
      });
      firstInvalid?.focus();
      scheduleAnnouncement("Please correct the highlighted sign-in fields.");
      return;
    }

    setIsSubmitting(true);
    const result = signInWithCredentials(signInEmail, signInPassword);
    setIsSubmitting(false);

    if (!result.ok) {
      setAuthError(result.error);
      scheduleAnnouncement(result.error);
      return;
    }

    setSessionUser(result.user);
    setStatusMessage(`Signed in as ${result.user.fullName}.`);
    scheduleAnnouncement(`Signed in successfully as ${result.user.fullName}.`);

    if (nextPath && nextPath.startsWith("/")) {
      router.push(nextPath);
    }
  };

  const handleSignUpSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAuthError(null);
    const form = signUpFormRef.current;
    if (form && !form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLInputElement>(":invalid");
      form.querySelectorAll<HTMLInputElement>("input").forEach((inp) => {
        if (!inp.validity.valid) inp.classList.add("user-invalid-fallback");
        syncControlAria(inp, false);
      });
      firstInvalid?.focus();
      scheduleAnnouncement("Please complete all required registration fields.");
      return;
    }

    if (!gender) {
      setAuthError("Please select your gender (Male or Female) to complete registration.");
      scheduleAnnouncement("Please select your gender.");
      return;
    }

    setIsSubmitting(true);
    const result = registerAccount({
      fullName,
      email: regEmail,
      phoneNumber,
      gender,
      role,
      personaType,
      institutionOrCompany,
      password: regPassword,
    });
    setIsSubmitting(false);

    if (!result.ok) {
      setAuthError(result.error);
      scheduleAnnouncement(result.error);
      return;
    }

    setSessionUser(result.user);
    setStatusMessage(`Welcome to RentPulse, ${result.user.fullName}. Your account is ready.`);
    scheduleAnnouncement(`Account created for ${result.user.fullName}.`);

    if (nextPath && nextPath.startsWith("/")) {
      router.push(nextPath);
    }
  };

  const handleQuickDemoSignIn = (demoAccount: (typeof DEMO_ACCOUNTS)[number]) => {
    const user: RentPulseSessionUser = {
      id: demoAccount.id,
      fullName: demoAccount.fullName,
      email: demoAccount.email,
      phoneNumber: demoAccount.phoneNumber,
      gender: demoAccount.gender,
      role: demoAccount.role,
      personaType: demoAccount.personaType,
      institutionOrCompany: demoAccount.institutionOrCompany,
      isVerified: demoAccount.isVerified,
      signedInAt: new Date().toISOString(),
    };
    saveSessionUser(user);
    setSessionUser(user);
    setAuthError(null);
    setStatusMessage(`Signed in with demo identity: ${user.fullName}.`);
    scheduleAnnouncement(`Signed in as ${user.fullName}`);
    if (nextPath && nextPath.startsWith("/")) {
      router.push(nextPath);
    }
  };

  const handleSignOut = () => {
    clearSessionUser();
    setSessionUser(null);
    setStatusMessage("You have signed out cleanly.");
    scheduleAnnouncement("Signed out of RentPulse.");
  };

  return (
    <div className="min-h-screen bg-canvas text-ink-primary flex flex-col font-sans">
      <a
        href="#auth-main-heading"
        className="visually-hidden fixed top-3 left-3 z-50 px-4 py-2 rounded-full bg-forest text-canvas text-xs font-semibold shadow-hover"
      >
        Skip to account form
      </a>

      {/* Centralized Live Announcer */}
      <div aria-live="polite" className="visually-hidden">
        {announcement}
      </div>

      {/* Editorial Sticky Header */}
      <PortalHeader
        currentPath="/auth"
        rightExtra={
          sessionUser?.role === "landlord" ? (
            <Link
              href="/list-property"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-forest hover:bg-forest-hover text-canvas text-xs font-semibold transition-all shadow-subtle whitespace-nowrap"
            >
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span>List Property</span>
            </Link>
          ) : sessionUser?.role === "admin" ? (
            <Link
              href="/admin"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-forest hover:bg-forest-hover text-canvas text-xs font-semibold transition-all shadow-subtle whitespace-nowrap"
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Admin Panel</span>
            </Link>
          ) : (
            <Link
              href="/properties"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-forest hover:bg-forest-hover text-canvas text-xs font-semibold transition-all shadow-subtle whitespace-nowrap"
            >
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span>Browse Flats</span>
            </Link>
          )
        }
      />

      <main className="flex-1 max-w-6xl mx-auto w-full px-5 sm:px-8 py-8 sm:py-12">
        {statusMessage && (
          <div
            role="status"
            className="mb-6 p-4 rounded-2xl bg-forest-light border border-forest/20 text-forest text-sm font-medium flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{statusMessage}</span>
            </div>
            {nextPath && nextPath.startsWith("/") && (
              <Link
                href={nextPath}
                className="inline-flex items-center gap-1 text-xs font-bold underline shrink-0"
              >
                Continue <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        )}

        {/* SIGNED-IN DASHBOARD STATE */}
        {sessionUser ? (
          <section className="bg-surface border border-hairline rounded-3xl p-6 sm:p-10 shadow-card animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-8 border-b border-hairline">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <GlassBadge
                    variant={
                      sessionUser.role === "admin"
                        ? "forest"
                        : sessionUser.role === "landlord"
                        ? "forest"
                        : "terracotta"
                    }
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>
                      {sessionUser.role === "admin"
                        ? "Compliance Administrator"
                        : sessionUser.role === "landlord"
                        ? "Property Owner Account"
                        : "Verified Renter Account"}
                    </span>
                  </GlassBadge>
                  {sessionUser.personaType && (
                    <span className="text-xs px-3 py-1 rounded-full bg-muted-sand text-ink-secondary font-medium capitalize">
                      {sessionUser.personaType.replace("_", " ")} Persona
                    </span>
                  )}
                  <span className="text-xs px-3 py-1 rounded-full bg-muted-sand text-ink-secondary font-medium capitalize">
                    {sessionUser.gender === "female" ? "Female" : "Male"}
                  </span>
                </div>

                <h1
                  id="auth-main-heading"
                  ref={headingRef}
                  tabIndex={-1}
                  className="text-3xl sm:text-4xl font-display font-bold text-ink-primary focus:outline-none"
                >
                  Welcome back, {sessionUser.fullName}
                </h1>
                <p className="text-sm text-ink-secondary mt-2">
                  {sessionUser.email} • {sessionUser.phoneNumber}
                  {sessionUser.institutionOrCompany ? ` • ${sessionUser.institutionOrCompany}` : ""}
                </p>
              </div>

              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-full border border-hairline hover:border-hairline-hover bg-muted-sand/60 hover:bg-muted-sand text-sm font-semibold text-ink-primary transition-all cursor-pointer self-start"
              >
                <LogOut className="w-4 h-4 text-terracotta" />
                <span>Sign Out</span>
              </button>
            </div>

            <h2 className="font-display text-xl font-bold text-ink-primary mt-8 mb-4">
              Your RentPulse Workspace Shortcuts
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {sessionUser.role === "landlord" ? (
                <Link
                  href="/list-property"
                  className="group p-5 rounded-2xl bg-forest-light/60 hover:bg-forest-light border border-forest/20 transition-all flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-xl bg-forest text-canvas flex items-center justify-center">
                      <Building2 className="w-5 h-5" />
                    </span>
                    <ArrowRight className="w-4 h-4 text-forest group-hover:translate-x-1 transition-transform" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-ink-primary">List a Property</h3>
                    <p className="text-xs text-ink-secondary mt-1">
                      Publish a Dhaka flat or shared seat with full utility transparency &amp; deed hash.
                    </p>
                  </div>
                </Link>
              ) : sessionUser.role === "admin" ? (
                <Link
                  href="/admin"
                  className="group p-5 rounded-2xl bg-forest-light/60 hover:bg-forest-light border border-forest/20 transition-all flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-xl bg-forest text-canvas flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5" />
                    </span>
                    <ArrowRight className="w-4 h-4 text-forest group-hover:translate-x-1 transition-transform" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-ink-primary">Admin Audit Panel</h3>
                    <p className="text-xs text-ink-secondary mt-1">
                      Review pending landlord title deeds, moderate listings, and manage KYC verification.
                    </p>
                  </div>
                </Link>
              ) : (
                <Link
                  href="/roommates"
                  className="group p-5 rounded-2xl bg-forest-light/60 hover:bg-forest-light border border-forest/20 transition-all flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-xl bg-forest text-canvas flex items-center justify-center">
                      <Users className="w-5 h-5" />
                    </span>
                    <ArrowRight className="w-4 h-4 text-forest group-hover:translate-x-1 transition-transform" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-ink-primary">Roommate Synergy Match</h3>
                    <p className="text-xs text-ink-secondary mt-1">
                      Match with compatible students &amp; young professionals across 5 lifestyle axes.
                    </p>
                  </div>
                </Link>
              )}

              <Link
                href={sessionUser.role === "landlord" ? "/schedule" : "/properties"}
                className="group p-5 rounded-2xl bg-muted-sand/50 hover:bg-muted-sand border border-hairline transition-all flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl bg-surface text-forest border border-hairline flex items-center justify-center">
                    {sessionUser.role === "landlord" ? (
                      <CalendarCheck className="w-5 h-5" />
                    ) : (
                      <Home className="w-5 h-5" />
                    )}
                  </span>
                  <ArrowRight className="w-4 h-4 text-ink-secondary group-hover:translate-x-1 transition-transform" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-ink-primary">
                    {sessionUser.role === "landlord" ? "Viewing Schedule" : "Discovery & Map Feed"}
                  </h3>
                  <p className="text-xs text-ink-secondary mt-1">
                    {sessionUser.role === "landlord"
                      ? "Manage confirmed tenant inspection windows, visitor slots, and .ICS exports."
                      : "Browse family apartments and student seats across Dhaka clusters."}
                  </p>
                </div>
              </Link>

              <Link
                href={
                  sessionUser.role === "admin"
                    ? "/landlord/verify"
                    : sessionUser.role === "landlord"
                    ? "/dossier?tab=landlord_inspector"
                    : "/dossier"
                }
                className="group p-5 rounded-2xl bg-muted-sand/50 hover:bg-muted-sand border border-hairline transition-all flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl bg-surface text-terracotta border border-hairline flex items-center justify-center">
                    {sessionUser.role === "admin" ? (
                      <FileCheck2 className="w-5 h-5" />
                    ) : (
                      <Lock className="w-5 h-5" />
                    )}
                  </span>
                  <ArrowRight className="w-4 h-4 text-ink-secondary group-hover:translate-x-1 transition-transform" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-ink-primary">
                    {sessionUser.role === "admin"
                      ? "Deed Anti-Fraud Registry"
                      : sessionUser.role === "landlord"
                      ? "Tenant Dossier Pipeline"
                      : "AES-256 Tenancy Dossier"}
                  </h3>
                  <p className="text-xs text-ink-secondary mt-1">
                    {sessionUser.role === "admin"
                      ? "Inspect cryptographic SHA-256 deed digests and run standalone municipal registry audits."
                      : sessionUser.role === "landlord"
                      ? "Inspect applicant encrypted dossier keys safely before signing."
                      : "Encrypt your NID and guardian verification for 1-click lease applications."}
                  </p>
                </div>
              </Link>
            </div>
          </section>
        ) : (
          /* GUEST SIGN-IN / REGISTER PORTAL */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Primary Auth Column (7 Cols) */}
            <section className="lg:col-span-7 bg-surface border border-hairline rounded-3xl p-6 sm:p-9 shadow-card">
              {/* Mode Switcher */}
              <div
                role="tablist"
                aria-label="Account access mode"
                className="inline-flex p-1.5 rounded-full bg-muted-sand/70 border border-hairline mb-6"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "signin"}
                  onClick={() => switchMode("signin")}
                  className={`px-5 py-2.5 min-h-[44px] rounded-full text-sm font-semibold transition-all cursor-pointer ${
                    mode === "signin"
                      ? "bg-surface text-ink-primary shadow-subtle border border-hairline"
                      : "text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "register"}
                  onClick={() => switchMode("register")}
                  className={`px-5 py-2.5 min-h-[44px] rounded-full text-sm font-semibold transition-all cursor-pointer ${
                    mode === "register"
                      ? "bg-surface text-ink-primary shadow-subtle border border-hairline"
                      : "text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  Register
                </button>
              </div>

              <h1
                id="auth-main-heading"
                ref={headingRef}
                tabIndex={-1}
                className="text-3xl sm:text-4xl font-display font-bold text-ink-primary tracking-tight focus:outline-none"
              >
                {mode === "register"
                  ? "Create your RentPulse account"
                  : mode === "forgot"
                  ? "Reset your password"
                  : "Sign in to RentPulse"}
              </h1>
              <p className="text-sm text-ink-secondary mt-2 mb-6 leading-relaxed">
                {mode === "register"
                  ? "One verified account unlocks cohabitation matching, encrypted tenancy dossiers, and anti-fraud property publishing across Dhaka."
                  : mode === "forgot"
                  ? "Enter your registered email address and we will issue verification instructions to regain access."
                  : "Access your saved Dhaka listings, encrypted tenancy dossier, roommate matches, or owner publishing dashboard."}
              </p>

              {authError && (
                <div
                  role="alert"
                  className="mb-6 p-3.5 rounded-2xl bg-terracotta-light border border-terracotta/30 text-terracotta text-sm font-medium flex items-start gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{authError}</span>
                </div>
              )}

              {/* 1. SIGN IN FORM */}
              {mode === "signin" && (
                <form
                  ref={signInFormRef}
                  action="/auth"
                  method="POST"
                  noValidate
                  onSubmit={handleSignInSubmit}
                  aria-labelledby="auth-main-heading"
                  className="space-y-5"
                >
                  <div className="rp-field-group">
                    <label
                      htmlFor={`${formUid}-signin-email`}
                      className="block text-sm font-semibold text-ink-primary mb-1"
                    >
                      Email address <span aria-hidden="true">*</span>
                    </label>
                    <p id={`${formUid}-signin-email-hint`} className="text-xs text-ink-secondary mb-1.5">
                      Format: you@example.com
                    </p>
                    <input
                      id={`${formUid}-signin-email`}
                      name="email"
                      type="email"
                      autoComplete="username"
                      spellCheck={false}
                      autoCapitalize="none"
                      autoCorrect="off"
                      enterKeyHint="next"
                      required
                      aria-invalid="false"
                      aria-describedby={`${formUid}-signin-email-hint`}
                      data-error={`${formUid}-signin-email-error`}
                      value={signInEmail}
                      onChange={(e) => setSignInEmail(e.target.value)}
                      onBlur={handleFieldBlur}
                      onInput={handleFieldInput}
                      placeholder="sadman.sakib@nsu.edu"
                      className="rp-field-input w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-3 text-ink-primary placeholder:text-ink-tertiary focus:bg-surface transition-all"
                    />
                    <div
                      id={`${formUid}-signin-email-error`}
                      className="rp-error-msg items-center gap-1.5 text-xs text-terracotta font-semibold mt-1.5"
                    >
                      <span role="img" aria-label="Error">
                        ⚠
                      </span>
                      <span>Enter an email address in the format you@example.com.</span>
                    </div>
                  </div>

                  <div className="rp-field-group">
                    <div className="flex items-center justify-between mb-1">
                      <label
                        htmlFor={`${formUid}-signin-password`}
                        className="block text-sm font-semibold text-ink-primary"
                      >
                        Password <span aria-hidden="true">*</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => switchMode("forgot")}
                        className="text-xs font-semibold text-forest hover:underline cursor-pointer py-1"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <p id={`${formUid}-signin-password-hint`} className="text-xs text-ink-secondary mb-1.5">
                      Minimum 8 characters (paste from password manager supported).
                    </p>
                    <div className="relative">
                      <input
                        id={`${formUid}-signin-password`}
                        name="password"
                        type={showSignInPassword ? "text" : "password"}
                        autoComplete="current-password"
                        minLength={8}
                        enterKeyHint="done"
                        required
                        aria-invalid="false"
                        aria-describedby={`${formUid}-signin-password-hint`}
                        data-error={`${formUid}-signin-password-error`}
                        value={signInPassword}
                        onChange={(e) => setSignInPassword(e.target.value)}
                        onBlur={handleFieldBlur}
                        onInput={handleFieldInput}
                        className="rp-field-input w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl pl-4 pr-24 py-3 text-ink-primary focus:bg-surface transition-all"
                      />
                      <button
                        type="button"
                        aria-pressed={showSignInPassword}
                        aria-label={showSignInPassword ? "Hide password" : "Show password"}
                        aria-describedby={`${formUid}-signin-toggle-warning`}
                        onClick={() => setShowSignInPassword((v) => !v)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] rounded-lg text-xs font-semibold text-ink-secondary hover:text-ink-primary hover:bg-muted-sand cursor-pointer"
                      >
                        {showSignInPassword ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Hide</span>
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Show</span>
                          </>
                        )}
                      </button>
                      <span id={`${formUid}-signin-toggle-warning`} className="visually-hidden">
                        Warning: displaying your password shows it on screen.
                      </span>
                    </div>
                    <div
                      id={`${formUid}-signin-password-error`}
                      className="rp-error-msg items-center gap-1.5 text-xs text-terracotta font-semibold mt-1.5"
                    >
                      <span role="img" aria-label="Error">
                        ⚠
                      </span>
                      <span>Enter your password (at least 8 characters).</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full min-h-[50px] px-6 py-3 rounded-full bg-forest hover:bg-forest-hover text-canvas text-sm font-semibold shadow-card transition-all active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2"
                  >
                    <KeyRound className="w-4 h-4" aria-hidden="true" />
                    <span>{isSubmitting ? "Signing in..." : "Sign In"}</span>
                  </button>
                </form>
              )}

              {/* 2. CREATE ACCOUNT FORM */}
              {mode === "register" && (
                <form
                  ref={signUpFormRef}
                  action="/auth"
                  method="POST"
                  noValidate
                  onSubmit={handleSignUpSubmit}
                  aria-labelledby="auth-main-heading"
                  className="space-y-5"
                >
                  {/* Account Role Radios (borderless fieldset inside card wrapper avoids border-legend overlap) */}
                  <div className="border border-hairline rounded-2xl p-4 bg-muted-sand/30 min-w-0">
                    <fieldset className="min-w-0 border-0 p-0 m-0">
                      <legend className="block w-full text-xs font-bold uppercase tracking-wider text-ink-primary mb-2.5">
                        I am joining RentPulse as *
                      </legend>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <label
                          htmlFor={`${formUid}-role-renter`}
                          className={`flex items-start gap-3 p-3.5 min-h-[48px] rounded-xl border cursor-pointer transition-all ${
                            role === "renter"
                              ? "bg-surface border-forest shadow-subtle"
                              : "bg-surface/60 border-hairline hover:border-hairline-hover"
                          }`}
                        >
                          <input
                            id={`${formUid}-role-renter`}
                            type="radio"
                            name="account_role"
                            value="renter"
                            checked={role === "renter"}
                            onChange={() => setRole("renter")}
                            className="mt-0.5 accent-[#2C4A3E] w-4 h-4 shrink-0"
                          />
                          <span className="min-w-0">
                            <span className="block text-sm font-bold text-ink-primary">
                              Renter / Roommate
                            </span>
                            <span className="block text-xs text-ink-secondary">
                              Find flats, match roommates &amp; build dossier
                            </span>
                          </span>
                        </label>

                        <label
                          htmlFor={`${formUid}-role-landlord`}
                          className={`flex items-start gap-3 p-3.5 min-h-[48px] rounded-xl border cursor-pointer transition-all ${
                            role === "landlord"
                              ? "bg-surface border-forest shadow-subtle"
                              : "bg-surface/60 border-hairline hover:border-hairline-hover"
                          }`}
                        >
                          <input
                            id={`${formUid}-role-landlord`}
                            type="radio"
                            name="account_role"
                            value="landlord"
                            checked={role === "landlord"}
                            onChange={() => setRole("landlord")}
                            className="mt-0.5 accent-[#2C4A3E] w-4 h-4 shrink-0"
                          />
                          <span className="min-w-0">
                            <span className="block text-sm font-bold text-ink-primary">
                              Property Owner / Landlord
                            </span>
                            <span className="block text-xs text-ink-secondary">
                              Publish verified residences &amp; manage leases
                            </span>
                          </span>
                        </label>
                      </div>
                    </fieldset>
                  </div>

                  {/* Persona Selector for Renters (4 options -> native radio group) */}
                  {role === "renter" && (
                    <div className="border border-hairline rounded-2xl p-4 bg-muted-sand/30 min-w-0">
                      <fieldset className="min-w-0 border-0 p-0 m-0">
                        <legend className="block w-full text-xs font-bold uppercase tracking-wider text-ink-primary mb-2.5">
                          Primary living persona
                        </legend>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {PERSONA_OPTIONS.map((opt) => (
                            <label
                              key={opt.value}
                              htmlFor={`${formUid}-persona-${opt.value}`}
                              className={`flex items-start gap-2.5 p-3 min-h-[48px] rounded-xl border cursor-pointer transition-all ${
                                personaType === opt.value
                                  ? "bg-surface border-forest shadow-subtle"
                                  : "bg-surface/60 border-hairline hover:border-hairline-hover"
                              }`}
                            >
                              <input
                                id={`${formUid}-persona-${opt.value}`}
                                type="radio"
                                name="persona_type"
                                value={opt.value}
                                checked={personaType === opt.value}
                                onChange={() => setPersonaType(opt.value)}
                                className="mt-0.5 accent-[#2C4A3E] w-4 h-4 shrink-0"
                              />
                              <span className="min-w-0">
                                <span className="block text-xs font-bold text-ink-primary">
                                  {opt.label}
                                </span>
                                <span className="block text-[11px] text-ink-secondary">
                                  {opt.subtitle}
                                </span>
                              </span>
                            </label>
                          ))}
                        </div>
                      </fieldset>
                    </div>
                  )}

                  {/* Single Full Name Input (Unicode friendly, no First/Last split) */}
                  <div className="rp-field-group">
                    <label
                      htmlFor={`${formUid}-signup-name`}
                      className="block text-sm font-semibold text-ink-primary mb-1"
                    >
                      Full legal name <span aria-hidden="true">*</span>
                    </label>
                    <p id={`${formUid}-signup-name-hint`} className="text-xs text-ink-secondary mb-1.5">
                      As shown on your NID, passport, or student card.
                    </p>
                    <input
                      id={`${formUid}-signup-name`}
                      name="fullname"
                      type="text"
                      autoComplete="name"
                      enterKeyHint="next"
                      required
                      minLength={2}
                      aria-invalid="false"
                      aria-describedby={`${formUid}-signup-name-hint`}
                      data-error={`${formUid}-signup-name-error`}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      onBlur={handleFieldBlur}
                      onInput={handleFieldInput}
                      placeholder="e.g. Tariqul Islam"
                      className="rp-field-input w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-3 text-ink-primary placeholder:text-ink-tertiary focus:bg-surface transition-all"
                    />
                    <div
                      id={`${formUid}-signup-name-error`}
                      className="rp-error-msg items-center gap-1.5 text-xs text-terracotta font-semibold mt-1.5"
                    >
                      <span role="img" aria-label="Error">
                        ⚠
                      </span>
                      <span>Please enter your full name (at least 2 characters).</span>
                    </div>
                  </div>

                  {/* Gender Selector (Required for Roommate Synergy & Police CIMS Records) */}
                  <div className="border border-hairline rounded-2xl p-4 bg-muted-sand/30 min-w-0">
                    <fieldset className="min-w-0 border-0 p-0 m-0">
                      <legend className="block w-full text-xs font-bold uppercase tracking-wider text-ink-primary mb-2.5">
                        Gender <span aria-hidden="true">*</span>
                      </legend>
                      <div className="grid grid-cols-2 gap-3">
                        {(
                          [
                            { value: "male", label: "Male" },
                            { value: "female", label: "Female" },
                          ] as const
                        ).map((opt) => (
                          <label
                            key={opt.value}
                            htmlFor={`${formUid}-gender-${opt.value}`}
                            className={`flex items-center gap-2.5 p-3 min-h-[48px] rounded-xl border cursor-pointer transition-all ${
                              gender === opt.value
                                ? "bg-surface border-forest shadow-subtle"
                                : "bg-surface/60 border-hairline hover:border-hairline-hover"
                            }`}
                          >
                            <input
                              id={`${formUid}-gender-${opt.value}`}
                              type="radio"
                              name="gender"
                              value={opt.value}
                              required
                              checked={gender === opt.value}
                              onChange={() => {
                                setGender(opt.value);
                                if (authError) setAuthError(null);
                              }}
                              className="accent-[#2C4A3E] w-4 h-4 shrink-0"
                            />
                            <span className="text-sm font-bold text-ink-primary">
                              {opt.label}
                            </span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  </div>

                  {/* Email */}
                  <div className="rp-field-group">
                    <label
                      htmlFor={`${formUid}-signup-email`}
                      className="block text-sm font-semibold text-ink-primary mb-1"
                    >
                      Email address <span aria-hidden="true">*</span>
                    </label>
                    <p id={`${formUid}-signup-email-hint`} className="text-xs text-ink-secondary mb-1.5">
                      Used for lease receipts and sign-in. Format: you@example.com
                    </p>
                    <input
                      id={`${formUid}-signup-email`}
                      name="email"
                      type="email"
                      autoComplete="username"
                      spellCheck={false}
                      autoCapitalize="none"
                      autoCorrect="off"
                      enterKeyHint="next"
                      required
                      aria-invalid="false"
                      aria-describedby={`${formUid}-signup-email-hint`}
                      data-error={`${formUid}-signup-email-error`}
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      onBlur={handleFieldBlur}
                      onInput={handleFieldInput}
                      placeholder="you@example.com"
                      className="rp-field-input w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-3 text-ink-primary placeholder:text-ink-tertiary focus:bg-surface transition-all"
                    />
                    <div
                      id={`${formUid}-signup-email-error`}
                      className="rp-error-msg items-center gap-1.5 text-xs text-terracotta font-semibold mt-1.5"
                    >
                      <span role="img" aria-label="Error">
                        ⚠
                      </span>
                      <span>Enter a valid email address such as you@example.com.</span>
                    </div>
                  </div>

                  {/* Bangladesh Mobile Phone */}
                  <div className="rp-field-group">
                    <label
                      htmlFor={`${formUid}-signup-phone`}
                      className="block text-sm font-semibold text-ink-primary mb-1"
                    >
                      Mobile phone number <span aria-hidden="true">*</span>
                    </label>
                    <p id={`${formUid}-signup-phone-hint`} className="text-xs text-ink-secondary mb-1.5">
                      Bangladesh format: +880 17XX-XXXXXX (for viewing reminders & DMP Form-2).
                    </p>
                    <input
                      id={`${formUid}-signup-phone`}
                      name="tel"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      enterKeyHint="next"
                      required
                      minLength={10}
                      aria-invalid="false"
                      aria-describedby={`${formUid}-signup-phone-hint`}
                      data-error={`${formUid}-signup-phone-error`}
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      onBlur={handleFieldBlur}
                      onInput={handleFieldInput}
                      placeholder="+880 1711-000000"
                      className="rp-field-input w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-3 text-ink-primary placeholder:text-ink-tertiary focus:bg-surface transition-all"
                    />
                    <div
                      id={`${formUid}-signup-phone-error`}
                      className="rp-error-msg items-center gap-1.5 text-xs text-terracotta font-semibold mt-1.5"
                    >
                      <span role="img" aria-label="Error">
                        ⚠
                      </span>
                      <span>Enter a valid phone number (at least 10 digits).</span>
                    </div>
                  </div>

                  {/* Institution / Organization */}
                  <div>
                    <label
                      htmlFor={`${formUid}-signup-org`}
                      className="block text-sm font-semibold text-ink-primary mb-1"
                    >
                      {role === "landlord"
                        ? "Portfolio / Building Name (optional)"
                        : "University or Workplace (optional)"}
                    </label>
                    <input
                      id={`${formUid}-signup-org`}
                      name="organization"
                      type="text"
                      autoComplete="organization"
                      enterKeyHint="next"
                      value={institutionOrCompany}
                      onChange={(e) => setInstitutionOrCompany(e.target.value)}
                      placeholder={
                        role === "landlord"
                          ? "e.g. Bashundhara Block C Residences"
                          : "e.g. North South University / BRAC Bank"
                      }
                      className="w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-3 text-ink-primary placeholder:text-ink-tertiary focus:bg-surface transition-all"
                    />
                  </div>

                  {/* New Password with Rules Placed Above Input */}
                  <div className="rp-field-group">
                    <label
                      htmlFor={`${formUid}-signup-password`}
                      className="block text-sm font-semibold text-ink-primary mb-1"
                    >
                      Create password <span aria-hidden="true">*</span>
                    </label>
                    <ul
                      id={`${formUid}-signup-password-rules`}
                      className="rp-rules-list text-xs text-ink-secondary space-y-0.5 mb-2 pl-4 list-disc"
                    >
                      <li>At least 8 characters</li>
                      <li>Include an uppercase letter, lowercase letter, number, and symbol</li>
                    </ul>
                    <div className="relative">
                      <input
                        id={`${formUid}-signup-password`}
                        name="new-password"
                        type={showRegPassword ? "text" : "password"}
                        autoComplete="new-password"
                        minLength={8}
                        pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}"
                        enterKeyHint="done"
                        required
                        aria-invalid="false"
                        aria-describedby={`${formUid}-signup-password-rules`}
                        data-error={`${formUid}-signup-password-error`}
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        onBlur={handleFieldBlur}
                        onInput={handleFieldInput}
                        className="rp-field-input w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl pl-4 pr-24 py-3 text-ink-primary focus:bg-surface transition-all"
                      />
                      <button
                        type="button"
                        aria-pressed={showRegPassword}
                        aria-label={showRegPassword ? "Hide password" : "Show password"}
                        aria-describedby={`${formUid}-signup-toggle-warning`}
                        onClick={() => setShowRegPassword((v) => !v)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] rounded-lg text-xs font-semibold text-ink-secondary hover:text-ink-primary hover:bg-muted-sand cursor-pointer"
                      >
                        {showRegPassword ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Hide</span>
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Show</span>
                          </>
                        )}
                      </button>
                      <span id={`${formUid}-signup-toggle-warning`} className="visually-hidden">
                        Warning: displaying your password shows it on screen.
                      </span>
                    </div>
                    <div
                      id={`${formUid}-signup-password-error`}
                      className="rp-error-msg items-center gap-1.5 text-xs text-terracotta font-semibold mt-1.5"
                    >
                      <span role="img" aria-label="Error">
                        ⚠
                      </span>
                      <span>
                        Use 8+ characters combining uppercase, lowercase, numbers, and a symbol.
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full min-h-[50px] px-6 py-3 rounded-full bg-forest hover:bg-forest-hover text-canvas text-sm font-semibold shadow-card transition-all active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>{isSubmitting ? "Creating account..." : "Create Account"}</span>
                  </button>
                </form>
              )}

              {/* 3. PASSWORD RECOVERY FORM */}
              {mode === "forgot" && (
                <form
                  action="/auth"
                  method="POST"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setResetSent(true);
                    scheduleAnnouncement(
                      `Password reset instructions prepared for ${resetEmail || "your email"}.`
                    );
                  }}
                  aria-labelledby="auth-main-heading"
                  className="space-y-5"
                >
                  {resetSent ? (
                    <div
                      role="status"
                      className="p-4 rounded-2xl bg-forest-light border border-forest/20 text-forest text-sm space-y-2"
                    >
                      <p className="font-semibold">
                        Reset verification queued for {resetEmail}.
                      </p>
                      <p className="text-xs text-ink-secondary">
                        In this preview build you can also sign back in immediately using one of the Dhaka demo personas on the right or register a fresh account.
                      </p>
                    </div>
                  ) : (
                    <div className="rp-field-group">
                      <label
                        htmlFor={`${formUid}-reset-email`}
                        className="block text-sm font-semibold text-ink-primary mb-1"
                      >
                        Registered email address <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id={`${formUid}-reset-email`}
                        name="email"
                        type="email"
                        autoComplete="username"
                        spellCheck={false}
                        required
                        value={resetEmail}
                        onChange={(e) => setResetEmail(e.target.value)}
                        onBlur={handleFieldBlur}
                        onInput={handleFieldInput}
                        placeholder="you@example.com"
                        className="rp-field-input w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-3 text-ink-primary"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3">
                    {!resetSent && (
                      <button
                        type="submit"
                        className="min-h-[48px] px-6 py-3 rounded-full bg-forest hover:bg-forest-hover text-canvas text-sm font-semibold cursor-pointer"
                      >
                        Send Reset Instructions
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => switchMode("signin")}
                      className="min-h-[48px] px-5 py-3 rounded-full border border-hairline hover:bg-muted-sand text-sm font-semibold text-ink-primary cursor-pointer"
                    >
                      Back to Sign In
                    </button>
                  </div>
                </form>
              )}
            </section>

            {/* Right Sidebar: Instant Dhaka Personas & Trust Architecture (5 Cols) */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="bg-surface border border-hairline rounded-3xl p-6 sm:p-8 shadow-card">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-terracotta" />
                  <h2 className="font-display text-lg font-bold text-ink-primary">
                    Instant Verified Demo Personas
                  </h2>
                </div>
                <p className="text-xs text-ink-secondary mb-5 leading-relaxed">
                  Explore RentPulse as a pre-verified Dhaka renter or title-verified landlord without typing credentials manually.
                </p>

                <div className="space-y-3">
                  {DEMO_ACCOUNTS.map((demo) => (
                    <div
                      key={demo.id}
                      className="p-4 rounded-2xl border border-hairline bg-muted-sand/40 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-ink-primary">
                            {demo.fullName}
                          </span>
                          <span
                            className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full shrink-0 ${
                              demo.role === "admin"
                                ? "bg-amber-100 text-amber-900"
                                : demo.role === "landlord"
                                ? "bg-forest-light text-forest"
                                : "bg-terracotta-light text-terracotta"
                            }`}
                          >
                            {demo.role}
                          </span>
                        </div>
                        <p className="text-xs text-ink-secondary break-all mt-0.5">{demo.email}</p>
                        <p className="text-[11px] text-ink-tertiary leading-snug mt-0.5">
                          {demo.institutionOrCompany}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleQuickDemoSignIn(demo)}
                        className="shrink-0 min-h-[44px] px-4 py-2 rounded-full bg-surface border border-hairline hover:border-forest text-xs font-semibold text-forest hover:bg-forest hover:text-canvas transition-all cursor-pointer"
                      >
                        Use Account
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-forest text-canvas rounded-3xl p-6 sm:p-7 shadow-card space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-200">
                  <Users className="w-4 h-4" />
                  <span>Zero-Brokerage Dhaka Standard</span>
                </div>
                <h2 className="font-display text-xl font-bold leading-snug">
                  Why RentPulse verifies both owners and tenants
                </h2>
                <ul className="text-xs text-canvas/85 space-y-2 leading-relaxed list-disc pl-4">
                  <li>Owners verify holding numbers and SHA-256 title deeds before receiving leads.</li>
                  <li>Renters encrypt NID &amp; academic credentials client-side inside their Dossier Vault.</li>
                  <li>DMP CIMS Form-2 exports and bilingual receipts stay tied to real verified identities.</li>
                </ul>
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
