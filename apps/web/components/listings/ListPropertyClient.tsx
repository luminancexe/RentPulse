"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  MapPin,
  Bed,
  Bath,
  Maximize2,
  CheckCircle2,
  UploadCloud,
  Hash,
  Sparkles,
  ArrowRight,
  Building2,
  AlertCircle,
  User,
} from "lucide-react";
import { PortalHeader } from "@/components/navigation";
import { GlassBadge } from "@/components/ui/GlassBadge";
import { RoleAccessGate } from "@/components/auth/RoleAccessGate";
import {
  ListingMode,
  PersonaType,
  PropertyListingItem,
} from "@/components/listings/types";
import { computeFileHash } from "@/lib/deed-verifier";
import {
  CURATED_PROPERTY_PHOTOS,
  DHAKA_CLUSTER_META,
  RentPulseSessionUser,
  SESSION_CHANGE_EVENT,
  addCustomProperty,
  getSessionUser,
  submitDeedRecord,
} from "@/lib/rentpulse-store";

const CLUSTER_NAMES = Object.keys(DHAKA_CLUSTER_META);

function ListPropertyFormContent() {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const [sessionUser, setSessionUser] = useState<RentPulseSessionUser | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [publishedListing, setPublishedListing] = useState<PropertyListingItem | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 1. Mode & Identity
  const [mode, setMode] = useState<ListingMode>("entire_apartment");
  const [preferredPersona, setPreferredPersona] = useState<PersonaType>("family");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [landlordName, setLandlordName] = useState("");
  const [landlordPhone, setLandlordPhone] = useState("");
  const [furnishing, setFurnishing] = useState<"unfurnished" | "semi_furnished" | "fully_furnished">(
    "semi_furnished"
  );

  // 2. Address & Dimensions
  const [cluster, setCluster] = useState<string>("Bashundhara R/A");
  const [roadAddress, setRoadAddress] = useState("");
  const [unitNumber, setUnitNumber] = useState("");
  const [landmarkName, setLandmarkName] = useState(
    DHAKA_CLUSTER_META["Bashundhara R/A"].defaultLandmark
  );
  const [commuteMinutes, setCommuteMinutes] = useState("7");
  const [bedRooms, setBedRooms] = useState("3");
  const [bathRooms, setBathRooms] = useState("3");
  const [balconies, setBalconies] = useState("2");
  const [carpetAreaSqft, setCarpetAreaSqft] = useState("1550");
  const [floorLevel, setFloorLevel] = useState("4");
  const [totalFloors, setTotalFloors] = useState("8");

  // Conditional Shared Room / Synergy fields
  const [sleepChronotype, setSleepChronotype] = useState<"Early Bird" | "Night Owl" | "Flexible">(
    "Night Owl"
  );
  const [dietaryPreference, setDietaryPreference] = useState<"halal" | "vegetarian" | "any">(
    "halal"
  );
  const [currentOccupantsCount, setCurrentOccupantsCount] = useState("2");
  const [totalSeatsCount, setTotalSeatsCount] = useState("3");

  // 3. Cost Breakdown (BDT)
  const [baseRent, setBaseRent] = useState("32000");
  const [serviceCharge, setServiceCharge] = useState("4500");
  const [gasSupplyType, setGasSupplyType] = useState<"government_pipeline" | "lpg_cylinder" | "none">(
    "government_pipeline"
  );
  const [gasFee, setGasFee] = useState("1080");
  const [electricityBilling, setElectricityBilling] = useState<
    "prepaid_card" | "postpaid_meter" | "included_in_rent"
  >("prepaid_card");
  const [wasaWaterFee, setWasaWaterFee] = useState("1000");
  const [wasteCollectionFee, setWasteCollectionFee] = useState("200");
  const [broadbandInternetFee, setBroadbandInternetFee] = useState("1200");
  const [securityDepositMonths, setSecurityDepositMonths] = useState("2");
  const [advanceRentMonths, setAdvanceRentMonths] = useState("1");

  // 4. Amenities, Gallery & Optional Deed Hash
  const [selectedPhotoId, setSelectedPhotoId] = useState(CURATED_PROPERTY_PHOTOS[0].id);
  const [amenities, setAmenities] = useState({
    hasLift: true,
    hasStandbyGenerator: true,
    hasCctvSurveillance: true,
    hasDedicatedSecurityGuard: true,
    hasCarParking: true,
    hasRooftopAccess: true,
    hasWasaWaterSupply: true,
  });

  const [deedFileName, setDeedFileName] = useState("");
  const [deedHash, setDeedHash] = useState("");
  const [isHashingDeed, setIsHashingDeed] = useState(false);

  // Sync session user and pre-populate owner contact if available
  useEffect(() => {
    const syncSession = () => {
      const user = getSessionUser();
      setSessionUser(user);
      if (user) {
        setLandlordName((prev) => prev || user.fullName);
        setLandlordPhone((prev) => prev || user.phoneNumber);
      }
    };
    syncSession();
    window.addEventListener(SESSION_CHANGE_EVENT, syncSession);
    window.addEventListener("storage", syncSession);
    return () => {
      window.removeEventListener(SESSION_CHANGE_EVENT, syncSession);
      window.removeEventListener("storage", syncSession);
    };
  }, []);

  const handleClusterChange = (nextCluster: string) => {
    setCluster(nextCluster);
    const meta = DHAKA_CLUSTER_META[nextCluster];
    if (meta) {
      setLandmarkName(meta.defaultLandmark);
      setCommuteMinutes(String(meta.commuteMinutes));
    }
  };

  const handleModeSwitch = (nextMode: ListingMode) => {
    setMode(nextMode);
    if (nextMode === "shared_room") {
      setPreferredPersona("student");
      setBedRooms("1");
      setBathRooms("1");
      setCarpetAreaSqft("280");
      setBaseRent("9500");
      setServiceCharge("1200");
      setSelectedPhotoId("scholar-studio");
    } else {
      setPreferredPersona("family");
      setBedRooms("3");
      setBathRooms("3");
      setCarpetAreaSqft("1550");
      setBaseRent("32000");
      setServiceCharge("4500");
      setSelectedPhotoId("sunlit-living");
    }
  };

  const num = (val: string, fallback = 0) => {
    const parsed = Number(val);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
  };

  const computedSummary = useMemo(() => {
    const rent = num(baseRent);
    const service = num(serviceCharge);
    const gas = gasSupplyType === "none" ? 0 : num(gasFee);
    const water = num(wasaWaterFee);
    const waste = num(wasteCollectionFee);
    const internet = num(broadbandInternetFee);
    const grossMonthly = rent + service + gas + water + waste + internet;
    const moveInOutlay = rent * (num(securityDepositMonths, 1) + num(advanceRentMonths, 1));
    return { rent, service, gas, water, waste, internet, grossMonthly, moveInOutlay };
  }, [
    baseRent,
    serviceCharge,
    gasSupplyType,
    gasFee,
    wasaWaterFee,
    wasteCollectionFee,
    broadbandInternetFee,
    securityDepositMonths,
    advanceRentMonths,
  ]);

  const activePhotoPreset =
    CURATED_PROPERTY_PHOTOS.find((p) => p.id === selectedPhotoId) || CURATED_PROPERTY_PHOTOS[0];

  const handleDeedFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setDeedFileName(file.name);
    setIsHashingDeed(true);
    try {
      const hash = await computeFileHash(file);
      setDeedHash(hash);
      setAnnouncement(`SHA-256 fingerprint generated for ${file.name}.`);
    } finally {
      setIsHashingDeed(false);
    }
  };

  const handleFieldBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const el = e.currentTarget;
    if (!el.validity.valid && el.value.length > 0) {
      el.classList.add("user-invalid-fallback");
    } else {
      el.classList.remove("user-invalid-fallback");
    }
    el.setAttribute(
      "aria-invalid",
      el.matches(":user-invalid") || el.classList.contains("user-invalid-fallback")
        ? "true"
        : "false"
    );
  };

  const handleFieldInput = (e: React.FormEvent<HTMLInputElement | HTMLSelectElement>) => {
    const el = e.currentTarget;
    if (el.validity.valid) {
      el.classList.remove("user-invalid-fallback");
      el.setAttribute("aria-invalid", "false");
    }
    if (formError) setFormError(null);
  };

  const handlePublish = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    const form = formRef.current;
    if (form && !form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      form.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input, select").forEach((ctrl) => {
        if (!ctrl.validity.valid) {
          ctrl.classList.add("user-invalid-fallback");
          ctrl.setAttribute("aria-invalid", "true");
        }
      });
      firstInvalid?.focus();
      setFormError("Please complete all highlighted required fields before publishing.");
      setAnnouncement("Form validation failed. Focus moved to first incomplete field.");
      return;
    }

    setIsSubmitting(true);
    const meta = DHAKA_CLUSTER_META[cluster] || DHAKA_CLUSTER_META["Bashundhara R/A"];
    const uniqueSlug = `prop-custom-${Date.now().toString(36)}`;

    const newItem: PropertyListingItem = {
      id: uniqueSlug,
      propertyId: uniqueSlug,
      title: title.trim(),
      subtitle:
        subtitle.trim() ||
        `${mode === "shared_room" ? "Curated cohabitation space" : "Residential apartment"} in ${cluster}, Dhaka`,
      mode,
      preferredPersona,
      unitNumber: unitNumber.trim() || undefined,
      holdingNumber: roadAddress.trim(),
      roadNumber: roadAddress.trim(),
      blockSector: cluster,
      thana: meta.thana,
      district: "Dhaka",
      latitude: meta.lat + (Math.random() - 0.5) * 0.004,
      longitude: meta.lng + (Math.random() - 0.5) * 0.004,
      floorLevel: Math.max(1, num(floorLevel, 1)),
      totalFloors: Math.max(1, num(totalFloors, 6)),
      bedRooms: Math.max(1, num(bedRooms, 1)),
      bathRooms: Math.max(1, num(bathRooms, 1)),
      balconies: num(balconies, 1),
      carpetAreaSqft: Math.max(120, num(carpetAreaSqft, 900)),
      furnishing,
      isVerifiedLessor: sessionUser?.role === "admin",
      landlordName: landlordName.trim(),
      landlordTrustScore: deedHash ? 4.95 : 4.85,
      images: [activePhotoPreset.url, ...activePhotoPreset.secondary],
      amenities,
      costBreakdown: {
        baseRent: computedSummary.rent,
        serviceCharge: computedSummary.service,
        electricityBilling,
        gasFee: computedSummary.gas,
        gasSupplyType,
        wasaWaterFee: computedSummary.water,
        wasteCollectionFee: computedSummary.waste,
        broadbandInternetFee: computedSummary.internet,
        securityDepositMonths: Math.max(1, num(securityDepositMonths, 1)),
        advanceRentMonths: Math.max(1, num(advanceRentMonths, 1)),
        estimatedGrossMonthlyCost: computedSummary.grossMonthly,
      },
      ...(mode === "shared_room"
        ? {
            roommateSynergy: {
              compatibilityScore: 92,
              matchedFactors: [
                `${sleepChronotype} Chronotype`,
                dietaryPreference === "halal" ? "Halal Household" : "Flexible Dining",
                "Verified Owner",
              ],
              currentOccupantsCount: Math.max(0, num(currentOccupantsCount, 1)),
              totalSeatsCount: Math.max(1, num(totalSeatsCount, 3)),
              dietaryPreference,
              sleepChronotype,
            },
          }
        : {}),
      nearestLandmark: {
        name: landmarkName.trim() || meta.defaultLandmark,
        distanceKm: meta.distanceKm,
        commuteMinutes: Math.max(1, num(commuteMinutes, meta.commuteMinutes)),
      },
    };

    addCustomProperty(newItem);
    if (deedHash) {
      submitDeedRecord({
        id: `deed-${Date.now().toString().slice(-4)}`,
        propertyId: newItem.id,
        propertyTitle: newItem.title,
        landlordName: newItem.landlordName,
        landlordPhone: landlordPhone.trim() || sessionUser?.phoneNumber || "+880 1700-000000",
        thana: newItem.thana,
        holdingNumber: roadAddress.trim(),
        documentType: "saf_kabala_deed",
        fileName: deedFileName || "ownership-deed.pdf",
        fileSizeBytes: 0,
        sha256Hash: deedHash,
        auditStatus: sessionUser?.role === "admin" ? "approved_verified" : "pending_audit",
        trustBadgeConferred: sessionUser?.role === "admin",
        auditorNotes:
          sessionUser?.role === "admin"
            ? "Auto-approved by Admin publisher."
            : "Submitted via Landlord Property Portal. Queued in Admin Audit Panel.",
        submittedAt: new Date().toISOString(),
      });
    }
    setPublishedListing(newItem);
    setIsSubmitting(false);
    setAnnouncement(`Property ${newItem.title} published to Dhaka discovery feed.`);
    setTimeout(() => {
      successRef.current?.focus();
    }, 50);
  };

  const resetForAnother = () => {
    setPublishedListing(null);
    setTitle("");
    setSubtitle("");
    setRoadAddress("");
    setUnitNumber("");
    setDeedFileName("");
    setDeedHash("");
    setFormError(null);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink-primary flex flex-col font-sans">
      <div aria-live="polite" className="visually-hidden">
        {announcement}
      </div>

      {/* Editorial Sticky Header */}
      <PortalHeader
        currentPath="/list-property"
        rightExtra={
          <Link
            href="/auth?next=/list-property"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-hairline bg-surface hover:bg-muted-sand text-xs font-semibold text-ink-primary transition-colors max-w-[170px]"
          >
            <User className="w-3.5 h-3.5 text-forest shrink-0" />
            <span className="truncate">{sessionUser ? sessionUser.fullName : "Register / Login"}</span>
          </Link>
        }
      />

      <main className="flex-1 max-w-[1440px] mx-auto w-full px-4 sm:px-8 lg:px-12 py-6 sm:py-10">
        {/* Intro Banner */}
        <div className="bg-surface border border-hairline rounded-3xl p-6 sm:p-9 shadow-card mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <GlassBadge variant="forest">
                <Building2 className="w-3.5 h-3.5 shrink-0" />
                <span>Owner Publishing Studio</span>
              </GlassBadge>
              <span className="text-xs text-ink-tertiary">
                Unbundled Utilities • Direct to Dhaka Discovery Feed
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-ink-primary tracking-tight">
              List a Verified Residential Property
            </h1>
            <p className="text-sm text-ink-secondary mt-2 leading-relaxed">
              Publish an entire Dhaka family flat or a cohabitation seat with upfront utility unbundling, PostGIS cluster placement, and optional SHA-256 title deed verification.
            </p>
          </div>

          {!sessionUser && (
            <div className="p-4 rounded-2xl bg-muted-sand/60 border border-hairline shrink-0 flex flex-col sm:flex-row lg:flex-col items-start gap-2.5">
              <p className="text-xs text-ink-secondary">
                Publishing as a verified landlord?
              </p>
              <Link
                href="/auth?mode=register&role=landlord&next=/list-property"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-forest hover:bg-forest-hover text-canvas text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>Sign in / Register Owner</span>
              </Link>
            </div>
          )}
        </div>

        {/* SUCCESS CONFIRMATION VIEW */}
        {publishedListing ? (
          <div
            ref={successRef}
            tabIndex={-1}
            role="status"
            className="bg-surface border border-forest/25 rounded-3xl p-6 sm:p-10 shadow-card space-y-6 focus:outline-none animate-fade-in"
          >
            <div className="flex items-start gap-4">
              <span className="w-12 h-12 rounded-2xl bg-forest-light text-forest flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </span>
              <div className="min-w-0">
                <span className="text-xs font-bold uppercase tracking-wider text-forest block">
                  Published to Dhaka Discovery Matrix
                </span>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink-primary mt-1">
                  {publishedListing.title} is now live!
                </h2>
                <p className="text-sm text-ink-secondary mt-1.5 break-words">
                  All-in monthly total calculated at{" "}
                  <strong className="text-ink-primary tabular-nums">
                    ৳ {publishedListing.costBreakdown.estimatedGrossMonthlyCost.toLocaleString()}
                  </strong>{" "}
                  in <strong className="text-ink-primary">{publishedListing.blockSector}</strong>.
                  {deedHash && ` Pre-attached SHA-256 deed fingerprint: ${deedHash.slice(0, 16)}...`}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={`/properties?mode=${publishedListing.mode}&neighborhood=${encodeURIComponent(
                  publishedListing.blockSector
                )}`}
                className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-forest hover:bg-forest-hover text-canvas text-sm font-semibold shadow-subtle transition-all"
              >
                <span>View Live in Discovery Feed</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/landlord/verify"
                className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-surface border border-hairline hover:border-forest text-sm font-semibold text-ink-primary transition-all"
              >
                <ShieldCheck className="w-4 h-4 text-forest" />
                <span>Complete Title Deed Audit</span>
              </Link>

              <button
                type="button"
                onClick={resetForAnother}
                className="inline-flex items-center gap-2 min-h-[48px] px-5 py-3 rounded-full bg-muted-sand hover:bg-muted-sand/80 text-sm font-semibold text-ink-primary cursor-pointer"
              >
                List Another Property
              </button>
            </div>
          </div>
        ) : (
          /* PUBLISHING FORM + LIVE PREVIEW */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              ref={formRef}
              action="/list-property"
              method="POST"
              noValidate
              onSubmit={handlePublish}
              className="lg:col-span-8 min-w-0 space-y-6"
            >
              {formError && (
                <div
                  role="alert"
                  className="p-4 rounded-2xl bg-terracotta-light border border-terracotta/30 text-terracotta text-sm font-medium flex items-center gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Section 1: Mode & Identity (<section> card wraps borderless inner <fieldset> cleanly) */}
              <section
                aria-labelledby={`${uid}-sec1-heading`}
                className="bg-surface border border-hairline rounded-3xl p-5 sm:p-8 shadow-card min-w-0 space-y-5"
              >
                <h2
                  id={`${uid}-sec1-heading`}
                  className="text-lg sm:text-xl font-display font-bold text-ink-primary pb-3 border-b border-hairline"
                >
                  1. Residence Category &amp; Identity
                </h2>

                <fieldset className="min-w-0 border-0 p-0 m-0">
                  <legend className="block w-full text-sm font-semibold text-ink-primary mb-2">
                    Listing Mode *
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      {
                        value: "entire_apartment" as const,
                        label: "Entire Apartment / Flat",
                        desc: "Full unit lease for families or executives",
                      },
                      {
                        value: "shared_room" as const,
                        label: "Shared Room / Bachelor Seat",
                        desc: "Synergy-matched room or seat for students & young pros",
                      },
                    ].map((opt) => (
                      <label
                        key={opt.value}
                        htmlFor={`${uid}-mode-${opt.value}`}
                        className={`flex items-start gap-3 p-3.5 min-h-[48px] rounded-xl border cursor-pointer transition-all ${
                          mode === opt.value
                            ? "bg-forest-light/50 border-forest shadow-subtle"
                            : "bg-muted-sand/30 border-hairline hover:border-hairline-hover"
                        }`}
                      >
                        <input
                          id={`${uid}-mode-${opt.value}`}
                          type="radio"
                          name="listing_mode"
                          value={opt.value}
                          checked={mode === opt.value}
                          onChange={() => handleModeSwitch(opt.value)}
                          className="mt-0.5 accent-[#2C4A3E] w-4 h-4 shrink-0"
                        />
                        <span className="min-w-0">
                          <span className="block text-sm font-bold text-ink-primary">
                            {opt.label}
                          </span>
                          <span className="block text-xs text-ink-secondary">{opt.desc}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="min-w-0 border-0 p-0 m-0">
                  <legend className="block w-full text-sm font-semibold text-ink-primary mb-2">
                    Preferred Tenant Persona
                  </legend>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {(
                      [
                        { value: "family", label: "Family" },
                        { value: "student", label: "Student" },
                        { value: "young_professional", label: "Young Pro" },
                        { value: "corporate", label: "Corporate" },
                      ] as const
                    ).map((p) => (
                      <label
                        key={p.value}
                        htmlFor={`${uid}-pref-${p.value}`}
                        className={`flex items-center gap-2 px-3.5 py-2.5 min-h-[48px] rounded-xl border cursor-pointer text-xs font-semibold transition-all ${
                          preferredPersona === p.value
                            ? "bg-surface border-forest text-forest shadow-subtle"
                            : "bg-muted-sand/30 border-hairline text-ink-secondary"
                        }`}
                      >
                        <input
                          id={`${uid}-pref-${p.value}`}
                          type="radio"
                          name="preferred_persona"
                          value={p.value}
                          checked={preferredPersona === p.value}
                          onChange={() => setPreferredPersona(p.value)}
                          className="accent-[#2C4A3E] w-4 h-4 shrink-0"
                        />
                        <span>{p.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rp-field-group sm:col-span-2">
                    <label
                      htmlFor={`${uid}-title`}
                      className="block text-sm font-semibold text-ink-primary mb-1"
                    >
                      Property / Residence Title *
                    </label>
                    <p id={`${uid}-title-hint`} className="text-xs text-ink-secondary mb-1.5">
                      Include building name, floor or block highlight (min 5 characters).
                    </p>
                    <input
                      id={`${uid}-title`}
                      name="property_title"
                      type="text"
                      required
                      minLength={5}
                      aria-describedby={`${uid}-title-hint`}
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      onBlur={handleFieldBlur}
                      onInput={handleFieldInput}
                      placeholder="e.g. Sunlit 3BHK — Bashundhara Block D"
                      className="rp-field-input w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-2.5 text-ink-primary"
                    />
                    <div className="rp-error-msg items-center gap-1.5 text-xs text-terracotta font-semibold mt-1">
                      <span role="img" aria-label="Error">
                        ⚠
                      </span>
                      <span>Enter a descriptive residence title (at least 5 characters).</span>
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor={`${uid}-subtitle`}
                      className="block text-sm font-semibold text-ink-primary mb-1"
                    >
                      Short Editorial Summary
                    </label>
                    <input
                      id={`${uid}-subtitle`}
                      name="property_subtitle"
                      type="text"
                      value={subtitle}
                      onChange={(e) => setSubtitle(e.target.value)}
                      placeholder="e.g. Near NSU gate with generator & fiber"
                      className="w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-2.5 text-ink-primary"
                    />
                  </div>

                  <div className="rp-field-group">
                    <label
                      htmlFor={`${uid}-owner-name`}
                      className="block text-sm font-semibold text-ink-primary mb-1"
                    >
                      Owner / Lessor Full Name *
                    </label>
                    <input
                      id={`${uid}-owner-name`}
                      name="landlord_name"
                      type="text"
                      autoComplete="name"
                      required
                      minLength={2}
                      value={landlordName}
                      onChange={(e) => setLandlordName(e.target.value)}
                      onBlur={handleFieldBlur}
                      onInput={handleFieldInput}
                      placeholder="e.g. Engr. Mahmudul Hasan"
                      className="rp-field-input w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-2.5 text-ink-primary"
                    />
                    <div className="rp-error-msg items-center gap-1.5 text-xs text-terracotta font-semibold mt-1">
                      <span role="img" aria-label="Error">
                        ⚠
                      </span>
                      <span>Owner legal name is required.</span>
                    </div>
                  </div>

                  <div className="rp-field-group">
                    <label
                      htmlFor={`${uid}-owner-phone`}
                      className="block text-sm font-semibold text-ink-primary mb-1"
                    >
                      Owner Contact Number *
                    </label>
                    <input
                      id={`${uid}-owner-phone`}
                      name="landlord_phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      required
                      minLength={10}
                      value={landlordPhone}
                      onChange={(e) => setLandlordPhone(e.target.value)}
                      onBlur={handleFieldBlur}
                      onInput={handleFieldInput}
                      placeholder="+880 1711-000000"
                      className="rp-field-input w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-2.5 text-ink-primary"
                    />
                    <div className="rp-error-msg items-center gap-1.5 text-xs text-terracotta font-semibold mt-1">
                      <span role="img" aria-label="Error">
                        ⚠
                      </span>
                      <span>Enter a valid mobile number (at least 10 digits).</span>
                    </div>
                  </div>
                </div>
              </section>

              {/* Section 2: Location, Spatial Anchor & Dimensions */}
              <section
                aria-labelledby={`${uid}-sec2-heading`}
                className="bg-surface border border-hairline rounded-3xl p-5 sm:p-8 shadow-card min-w-0 space-y-5"
              >
                <h2
                  id={`${uid}-sec2-heading`}
                  className="text-lg sm:text-xl font-display font-bold text-ink-primary pb-3 border-b border-hairline"
                >
                  2. Dhaka Location &amp; Floorplan Specs
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor={`${uid}-cluster`}
                      className="block text-sm font-semibold text-ink-primary mb-1"
                    >
                      Dhaka Neighborhood / Cluster *
                    </label>
                    <select
                      id={`${uid}-cluster`}
                      name="cluster"
                      autoComplete="address-level2"
                      value={cluster}
                      onChange={(e) => handleClusterChange(e.target.value)}
                      className="w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-2.5 text-ink-primary cursor-pointer"
                    >
                      {CLUSTER_NAMES.map((name) => (
                        <option key={name} value={name}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor={`${uid}-furnishing`}
                      className="block text-sm font-semibold text-ink-primary mb-1"
                    >
                      Furnishing Status
                    </label>
                    <select
                      id={`${uid}-furnishing`}
                      name="furnishing"
                      value={furnishing}
                      onChange={(e) =>
                        setFurnishing(
                          e.target.value as "unfurnished" | "semi_furnished" | "fully_furnished"
                        )
                      }
                      className="w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-2.5 text-ink-primary cursor-pointer"
                    >
                      <option value="unfurnished">Unfurnished</option>
                      <option value="semi_furnished">Semi-Furnished</option>
                      <option value="fully_furnished">Fully Furnished</option>
                    </select>
                  </div>

                  <div className="rp-field-group">
                    <label
                      htmlFor={`${uid}-road`}
                      className="block text-sm font-semibold text-ink-primary mb-1"
                    >
                      House / Holding &amp; Road *
                    </label>
                    <input
                      id={`${uid}-road`}
                      name="road_address"
                      type="text"
                      autoComplete="address-line1"
                      required
                      value={roadAddress}
                      onChange={(e) => setRoadAddress(e.target.value)}
                      onBlur={handleFieldBlur}
                      onInput={handleFieldInput}
                      placeholder="e.g. House 42, Road 8/A"
                      className="rp-field-input w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-2.5 text-ink-primary"
                    />
                    <div className="rp-error-msg items-center gap-1.5 text-xs text-terracotta font-semibold mt-1">
                      <span role="img" aria-label="Error">
                        ⚠
                      </span>
                      <span>Holding or road address is required for spatial verification.</span>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor={`${uid}-unit`}
                      className="block text-sm font-semibold text-ink-primary mb-1"
                    >
                      Unit / Flat or Seat Label
                    </label>
                    <input
                      id={`${uid}-unit`}
                      name="unit_number"
                      type="text"
                      autoComplete="address-line2"
                      value={unitNumber}
                      onChange={(e) => setUnitNumber(e.target.value)}
                      placeholder={mode === "shared_room" ? "e.g. Flat 3A, Window Seat" : "e.g. Flat 5-B"}
                      className="w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-2.5 text-ink-primary"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${uid}-landmark`}
                      className="block text-sm font-semibold text-ink-primary mb-1"
                    >
                      Nearest Transit / Campus Landmark
                    </label>
                    <input
                      id={`${uid}-landmark`}
                      name="landmark"
                      type="text"
                      value={landmarkName}
                      onChange={(e) => setLandmarkName(e.target.value)}
                      className="w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-2.5 text-ink-primary"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${uid}-commute`}
                      className="block text-sm font-semibold text-ink-primary mb-1"
                    >
                      Walk / Commute Time (mins)
                    </label>
                    <input
                      id={`${uid}-commute`}
                      name="commute_minutes"
                      type="text"
                      inputMode="numeric"
                      value={commuteMinutes}
                      onChange={(e) => setCommuteMinutes(e.target.value)}
                      className="w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-2.5 text-ink-primary tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  <div>
                    <label htmlFor={`${uid}-beds`} className="block text-xs font-semibold text-ink-primary mb-1">
                      {mode === "shared_room" ? "Open Seats *" : "Bedrooms *"}
                    </label>
                    <input
                      id={`${uid}-beds`}
                      type="text"
                      inputMode="numeric"
                      required
                      value={bedRooms}
                      onChange={(e) => setBedRooms(e.target.value)}
                      className="w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-3 py-2 text-ink-primary tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor={`${uid}-baths`} className="block text-xs font-semibold text-ink-primary mb-1">
                      Bathrooms
                    </label>
                    <input
                      id={`${uid}-baths`}
                      type="text"
                      inputMode="numeric"
                      value={bathRooms}
                      onChange={(e) => setBathRooms(e.target.value)}
                      className="w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-3 py-2 text-ink-primary tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor={`${uid}-balc`} className="block text-xs font-semibold text-ink-primary mb-1">
                      Balconies
                    </label>
                    <input
                      id={`${uid}-balc`}
                      type="text"
                      inputMode="numeric"
                      value={balconies}
                      onChange={(e) => setBalconies(e.target.value)}
                      className="w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-3 py-2 text-ink-primary tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor={`${uid}-sqft`} className="block text-xs font-semibold text-ink-primary mb-1">
                      Area (sq ft)
                    </label>
                    <input
                      id={`${uid}-sqft`}
                      type="text"
                      inputMode="numeric"
                      value={carpetAreaSqft}
                      onChange={(e) => setCarpetAreaSqft(e.target.value)}
                      className="w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-3 py-2 text-ink-primary tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor={`${uid}-floor`} className="block text-xs font-semibold text-ink-primary mb-1">
                      Floor Level
                    </label>
                    <input
                      id={`${uid}-floor`}
                      type="text"
                      inputMode="numeric"
                      value={floorLevel}
                      onChange={(e) => setFloorLevel(e.target.value)}
                      className="w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-3 py-2 text-ink-primary tabular-nums"
                    />
                  </div>
                </div>

                {mode === "shared_room" && (
                  <div className="p-4 rounded-2xl bg-terracotta-light/60 border border-terracotta/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div>
                      <label htmlFor={`${uid}-chrono`} className="block text-xs font-semibold text-ink-primary mb-1">
                        Sleep Rhythm
                      </label>
                      <select
                        id={`${uid}-chrono`}
                        value={sleepChronotype}
                        onChange={(e) =>
                          setSleepChronotype(
                            e.target.value as "Early Bird" | "Night Owl" | "Flexible"
                          )
                        }
                        className="w-full min-h-[44px] text-sm bg-surface border border-hairline rounded-xl px-3 py-2"
                      >
                        <option value="Night Owl">Night Owl</option>
                        <option value="Early Bird">Early Bird</option>
                        <option value="Flexible">Flexible</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor={`${uid}-diet`} className="block text-xs font-semibold text-ink-primary mb-1">
                        Dining Preference
                      </label>
                      <select
                        id={`${uid}-diet`}
                        value={dietaryPreference}
                        onChange={(e) =>
                          setDietaryPreference(e.target.value as "halal" | "vegetarian" | "any")
                        }
                        className="w-full min-h-[44px] text-sm bg-surface border border-hairline rounded-xl px-3 py-2"
                      >
                        <option value="halal">Halal Only</option>
                        <option value="vegetarian">Vegetarian</option>
                        <option value="any">Any / Shared Choice</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor={`${uid}-occ`} className="block text-xs font-semibold text-ink-primary mb-1">
                        Current Occupants
                      </label>
                      <input
                        id={`${uid}-occ`}
                        type="text"
                        inputMode="numeric"
                        value={currentOccupantsCount}
                        onChange={(e) => setCurrentOccupantsCount(e.target.value)}
                        className="w-full min-h-[44px] text-sm bg-surface border border-hairline rounded-xl px-3 py-2 tabular-nums"
                      />
                    </div>
                    <div>
                      <label htmlFor={`${uid}-seats`} className="block text-xs font-semibold text-ink-primary mb-1">
                        Total Flat Seats
                      </label>
                      <input
                        id={`${uid}-seats`}
                        type="text"
                        inputMode="numeric"
                        value={totalSeatsCount}
                        onChange={(e) => setTotalSeatsCount(e.target.value)}
                        className="w-full min-h-[44px] text-sm bg-surface border border-hairline rounded-xl px-3 py-2 tabular-nums"
                      />
                    </div>
                  </div>
                )}
              </section>

              {/* Section 3: Transparent Utility Matrix (aligned 2-col on tablet, 3-col on desktop with equal field heights) */}
              <section
                aria-labelledby={`${uid}-sec3-heading`}
                className="bg-surface border border-hairline rounded-3xl p-5 sm:p-8 shadow-card min-w-0 space-y-5"
              >
                <h2
                  id={`${uid}-sec3-heading`}
                  className="text-lg sm:text-xl font-display font-bold text-ink-primary pb-3 border-b border-hairline"
                >
                  3. Transparent Cost &amp; Utility Matrix (৳ BDT)
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-end">
                  <div className="rp-field-group flex flex-col justify-between h-full">
                    <label htmlFor={`${uid}-rent`} className="block text-sm font-semibold text-ink-primary mb-1.5">
                      Monthly Rent (৳) *
                    </label>
                    <input
                      id={`${uid}-rent`}
                      name="base_rent"
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]+"
                      required
                      value={baseRent}
                      onChange={(e) => setBaseRent(e.target.value)}
                      onBlur={handleFieldBlur}
                      onInput={handleFieldInput}
                      className="rp-field-input w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-2.5 text-ink-primary font-semibold tabular-nums"
                    />
                    <div className="rp-error-msg items-center gap-1.5 text-xs text-terracotta font-semibold mt-1">
                      <span role="img" aria-label="Error">
                        ⚠
                      </span>
                      <span>Enter monthly base rent in digits (BDT).</span>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between h-full">
                    <label htmlFor={`${uid}-service`} className="block text-sm font-semibold text-ink-primary mb-1.5">
                      Service Charge (৳)
                    </label>
                    <input
                      id={`${uid}-service`}
                      type="text"
                      inputMode="numeric"
                      value={serviceCharge}
                      onChange={(e) => setServiceCharge(e.target.value)}
                      className="w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-2.5 text-ink-primary tabular-nums"
                    />
                  </div>

                  <div className="flex flex-col justify-between h-full">
                    <label htmlFor={`${uid}-elec`} className="block text-sm font-semibold text-ink-primary mb-1.5">
                      Electricity Metering
                    </label>
                    <select
                      id={`${uid}-elec`}
                      value={electricityBilling}
                      onChange={(e) =>
                        setElectricityBilling(
                          e.target.value as "prepaid_card" | "postpaid_meter" | "included_in_rent"
                        )
                      }
                      className="w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-2.5 text-ink-primary cursor-pointer"
                    >
                      <option value="prepaid_card">DESCO / DPDC Prepaid Card</option>
                      <option value="postpaid_meter">Postpaid Sub-Meter</option>
                      <option value="included_in_rent">Included in Rent</option>
                    </select>
                  </div>

                  <div className="flex flex-col justify-between h-full">
                    <label htmlFor={`${uid}-gas-type`} className="block text-sm font-semibold text-ink-primary mb-1.5">
                      Gas Connection
                    </label>
                    <select
                      id={`${uid}-gas-type`}
                      value={gasSupplyType}
                      onChange={(e) =>
                        setGasSupplyType(
                          e.target.value as "government_pipeline" | "lpg_cylinder" | "none"
                        )
                      }
                      className="w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-2.5 text-ink-primary cursor-pointer"
                    >
                      <option value="government_pipeline">Titas Pipeline Gas</option>
                      <option value="lpg_cylinder">LPG Cylinder</option>
                      <option value="none">Electric / None</option>
                    </select>
                  </div>

                  <div className="flex flex-col justify-between h-full">
                    <label htmlFor={`${uid}-gas-fee`} className="block text-sm font-semibold text-ink-primary mb-1.5">
                      Monthly Gas Fee (৳)
                    </label>
                    <input
                      id={`${uid}-gas-fee`}
                      type="text"
                      inputMode="numeric"
                      value={gasFee}
                      onChange={(e) => setGasFee(e.target.value)}
                      className="w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-2.5 text-ink-primary tabular-nums"
                    />
                  </div>

                  <div className="flex flex-col justify-between h-full">
                    <label htmlFor={`${uid}-wasa`} className="block text-sm font-semibold text-ink-primary mb-1.5">
                      WASA Water (৳)
                    </label>
                    <input
                      id={`${uid}-wasa`}
                      type="text"
                      inputMode="numeric"
                      value={wasaWaterFee}
                      onChange={(e) => setWasaWaterFee(e.target.value)}
                      className="w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-2.5 text-ink-primary tabular-nums"
                    />
                  </div>

                  <div className="flex flex-col justify-between h-full">
                    <label htmlFor={`${uid}-waste`} className="block text-sm font-semibold text-ink-primary mb-1.5">
                      Waste Collection (৳)
                    </label>
                    <input
                      id={`${uid}-waste`}
                      type="text"
                      inputMode="numeric"
                      value={wasteCollectionFee}
                      onChange={(e) => setWasteCollectionFee(e.target.value)}
                      className="w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-2.5 text-ink-primary tabular-nums"
                    />
                  </div>

                  <div className="flex flex-col justify-between h-full">
                    <label htmlFor={`${uid}-net`} className="block text-sm font-semibold text-ink-primary mb-1.5">
                      Broadband (৳)
                    </label>
                    <input
                      id={`${uid}-net`}
                      type="text"
                      inputMode="numeric"
                      value={broadbandInternetFee}
                      onChange={(e) => setBroadbandInternetFee(e.target.value)}
                      className="w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-2.5 text-ink-primary tabular-nums"
                    />
                  </div>

                  <div className="flex flex-col justify-between h-full">
                    <label htmlFor={`${uid}-dep`} className="block text-sm font-semibold text-ink-primary mb-1.5">
                      Deposit (Months)
                    </label>
                    <input
                      id={`${uid}-dep`}
                      type="text"
                      inputMode="numeric"
                      value={securityDepositMonths}
                      onChange={(e) => setSecurityDepositMonths(e.target.value)}
                      className="w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-2.5 text-ink-primary tabular-nums"
                    />
                  </div>

                  <div className="flex flex-col justify-between h-full">
                    <label htmlFor={`${uid}-adv`} className="block text-sm font-semibold text-ink-primary mb-1.5">
                      Advance (Months)
                    </label>
                    <input
                      id={`${uid}-adv`}
                      type="text"
                      inputMode="numeric"
                      value={advanceRentMonths}
                      onChange={(e) => setAdvanceRentMonths(e.target.value)}
                      className="w-full min-h-[48px] text-base bg-muted-sand/40 border border-hairline rounded-xl px-4 py-2.5 text-ink-primary tabular-nums"
                    />
                  </div>
                </div>
              </section>

              {/* Section 4: Amenities, Visuals & Title Deed Hash */}
              <section
                aria-labelledby={`${uid}-sec4-heading`}
                className="bg-surface border border-hairline rounded-3xl p-5 sm:p-8 shadow-card min-w-0 space-y-5 overflow-hidden"
              >
                <h2
                  id={`${uid}-sec4-heading`}
                  className="text-lg sm:text-xl font-display font-bold text-ink-primary pb-3 border-b border-hairline"
                >
                  4. Amenities, Gallery &amp; Deed Verification
                </h2>

                <fieldset className="min-w-0 border-0 p-0 m-0">
                  <legend className="block w-full text-sm font-semibold text-ink-primary mb-2">
                    Building &amp; Utility Facilities
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                    {(
                      [
                        { key: "hasLift", label: "Passenger Lift" },
                        { key: "hasStandbyGenerator", label: "Standby Generator" },
                        { key: "hasCctvSurveillance", label: "24/7 CCTV Camera" },
                        { key: "hasDedicatedSecurityGuard", label: "Security Guard" },
                        { key: "hasCarParking", label: "Dedicated Parking" },
                        { key: "hasRooftopAccess", label: "Rooftop Access" },
                        { key: "hasWasaWaterSupply", label: "WASA Supply" },
                      ] as const
                    ).map((item) => (
                      <label
                        key={item.key}
                        htmlFor={`${uid}-${item.key}`}
                        className="flex items-center gap-2.5 p-3 min-h-[48px] rounded-xl border border-hairline bg-muted-sand/30 hover:bg-muted-sand/60 cursor-pointer text-xs font-semibold text-ink-primary"
                      >
                        <input
                          id={`${uid}-${item.key}`}
                          type="checkbox"
                          checked={amenities[item.key]}
                          onChange={(e) =>
                            setAmenities((prev) => ({ ...prev, [item.key]: e.target.checked }))
                          }
                          className="accent-[#2C4A3E] w-4 h-4 shrink-0"
                        />
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="min-w-0 border-0 p-0 m-0">
                  <legend className="block w-full text-sm font-semibold text-ink-primary mb-2">
                    Architectural Photo Preview Set
                  </legend>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {CURATED_PROPERTY_PHOTOS.map((preset) => (
                      <label
                        key={preset.id}
                        htmlFor={`${uid}-photo-${preset.id}`}
                        className={`rounded-2xl overflow-hidden border cursor-pointer transition-all min-w-0 ${
                          selectedPhotoId === preset.id
                            ? "border-forest ring-2 ring-forest/20"
                            : "border-hairline opacity-85 hover:opacity-100"
                        }`}
                      >
                        <div className="relative h-20 w-full bg-muted-sand">
                          <Image
                            src={preset.url}
                            alt={preset.label}
                            fill
                            sizes="200px"
                            className="object-cover"
                          />
                        </div>
                        <div className="p-2.5 flex items-center gap-1.5 bg-surface text-xs font-medium min-h-[40px]">
                          <input
                            id={`${uid}-photo-${preset.id}`}
                            type="radio"
                            name="photo_preset"
                            value={preset.id}
                            checked={selectedPhotoId === preset.id}
                            onChange={() => setSelectedPhotoId(preset.id)}
                            className="accent-[#2C4A3E] shrink-0"
                          />
                          <span className="leading-tight">{preset.label}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="p-4 rounded-2xl bg-forest-light/50 border border-forest/20 space-y-2.5 min-w-0">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <label htmlFor={`${uid}-deed-upload`} className="text-sm font-bold text-ink-primary">
                      Attach Title Deed / Holding Tax Proof (Optional SHA-256)
                    </label>
                    <Link
                      href="/landlord/verify"
                      className="text-xs font-semibold text-forest hover:underline"
                    >
                      Open full Anti-Fraud Registry →
                    </Link>
                  </div>
                  <p className="text-xs text-ink-secondary">
                    Hashed client-side using Web Crypto SHA-256 to confer your Verified Lessor badge immediately.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 min-w-0">
                    <input
                      id={`${uid}-deed-upload`}
                      type="file"
                      accept=".pdf,.png,.jpg,.jpeg"
                      onChange={handleDeedFile}
                      className="max-w-full w-full sm:w-auto text-xs text-ink-secondary file:mr-3 file:py-2 file:px-4 file:rounded-full file:border file:border-hairline file:text-xs file:font-semibold file:bg-surface file:text-forest hover:file:bg-muted-sand cursor-pointer"
                    />
                    {isHashingDeed && (
                      <span className="text-xs text-forest font-semibold flex items-center gap-1">
                        <UploadCloud className="w-3.5 h-3.5 animate-pulse" />
                        Hashing...
                      </span>
                    )}
                    {deedHash && !isHashingDeed && (
                      <span className="text-[11px] font-mono bg-surface px-2.5 py-1 rounded-full border border-forest/30 text-forest flex items-center gap-1 max-w-full truncate">
                        <Hash className="w-3 h-3 shrink-0" />
                        <span className="truncate">
                          {deedFileName}: {deedHash.slice(0, 14)}...
                        </span>
                      </span>
                    )}
                  </div>
                </div>
              </section>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[54px] px-8 py-3.5 rounded-full bg-forest hover:bg-forest-hover text-canvas text-base font-semibold shadow-card transition-all active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>{isSubmitting ? "Publishing..." : "Publish Property to RentPulse"}</span>
              </button>
            </form>

            {/* Right Sticky Preview Card */}
            <aside aria-label="Live listing preview" className="lg:col-span-4 lg:sticky lg:top-24 min-w-0 space-y-5">
              <div className="bg-surface border border-hairline rounded-3xl overflow-hidden shadow-card">
                <div className="relative aspect-[16/10] bg-muted-sand">
                  <Image
                    src={activePhotoPreset.url}
                    alt={title || activePhotoPreset.label}
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <GlassBadge variant="forest" className="text-[11px] py-0.5">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                      <span>{deedHash ? "Deed SHA-256 Attached" : "Live Card Preview"}</span>
                    </GlassBadge>
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  <div>
                    <h2 className="font-display text-lg font-bold text-ink-primary leading-snug">
                      {title || "Your Residence Title Appears Here"}
                    </h2>
                    <p className="text-xs text-ink-secondary mt-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-forest shrink-0" />
                      <span className="truncate">
                        {roadAddress ? `${roadAddress}, ` : ""}
                        {cluster}, Dhaka
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-ink-secondary pb-3 border-b border-hairline">
                    <span className="inline-flex items-center gap-1">
                      <Bed className="w-3.5 h-3.5" /> {bedRooms || 1}{" "}
                      {mode === "shared_room" ? "Seat" : "Beds"}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Bath className="w-3.5 h-3.5" /> {bathRooms || 1} Bath
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Maximize2 className="w-3.5 h-3.5" /> {carpetAreaSqft || 0} sqft
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between gap-2 text-ink-secondary">
                      <span>Base Monthly Rent</span>
                      <span className="font-semibold text-ink-primary tabular-nums shrink-0">
                        ৳ {computedSummary.rent.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2 text-ink-secondary">
                      <span>Service + Gas + WASA + Internet</span>
                      <span className="tabular-nums shrink-0">
                        ৳ {(computedSummary.grossMonthly - computedSummary.rent).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2 pt-2 border-t border-hairline text-sm font-bold text-ink-primary">
                      <span>Est. All-In Monthly</span>
                      <span className="text-forest tabular-nums shrink-0">
                        ৳ {computedSummary.grossMonthly.toLocaleString()} / mo
                      </span>
                    </div>
                    <div className="flex justify-between gap-2 text-[11px] text-ink-tertiary">
                      <span>Initial Move-In Deposit + Advance</span>
                      <span className="tabular-nums shrink-0">
                        ৳ {computedSummary.moveInOutlay.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}

export function ListPropertyClient() {
  return (
    <RoleAccessGate
      allowedRoles={["landlord", "admin"]}
      currentPath="/list-property"
      badgeText="Property Owner Portal"
      title="Owner or Admin Account Required to Publish"
      description="Publishing residential units, setting transparent utility charges, and submitting SHA-256 title deeds is restricted to verified Property Owner and Admin accounts."
    >
      {() => <ListPropertyFormContent />}
    </RoleAccessGate>
  );
}
