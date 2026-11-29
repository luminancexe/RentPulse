import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import {
  INITIAL_MOBILE_DEEDS,
  MobileDeedRecord,
  WEB_LISTINGS,
  WebPropertyListing,
} from "../data/ecosystemData";

export type AccountRole = "renter" | "landlord" | "admin";
export type AccountGender = "male" | "female";
export type PersonaType = "student" | "young_professional" | "family" | "female_only";

export type PortalKey =
  | "HOME"
  | "DISCOVER"
  | "ROOMMATES"
  | "DOSSIER"
  | "LIST_PROPERTY"
  | "SCHEDULE"
  | "LEASE"
  | "DMP_CIMS"
  | "INSPECTION"
  | "LEDGER"
  | "ADMIN"
  | "DEED_VERIFY"
  | "LEGAL"
  | "AUTH";

export interface MobileAccountRecord {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  gender: AccountGender;
  role: AccountRole;
  personaType?: PersonaType;
  institutionOrCompany?: string;
  isVerified: boolean;
  password: string;
}

export type SafeMobileUser = Omit<MobileAccountRecord, "password">;

export interface MobileDeedItem extends MobileDeedRecord {
  propertyId?: string;
  landlordPhone?: string;
  submittedAt?: string;
}

export interface MobileAppointmentItem {
  id: string;
  bookingRef: string;
  propertyId: string;
  propertyTitle: string;
  landlordName: string;
  visitorName?: string;
  visitorPhone?: string;
  dateLabel: string;
  timeSlot: string;
  isVirtual: boolean;
  meetingUrl?: string;
  transitSummary: string;
  status: "CONFIRMED" | "CANCELLED";
}

export const INITIAL_ACCOUNTS: MobileAccountRecord[] = [
  {
    id: "usr-renter-student-01",
    fullName: "Sadman Sakib",
    email: "sadman.sakib@nsu.edu",
    phoneNumber: "+8801511000011",
    gender: "male",
    role: "renter",
    personaType: "student",
    institutionOrCompany: "North South University (NSU)",
    isVerified: true,
    password: "DemoUser@2026",
  },
  {
    id: "usr-landlord-01",
    fullName: "Alhaj Rafiqul Islam",
    email: "rafiqul.islam@rentpulse.bd",
    phoneNumber: "+8801711000001",
    gender: "male",
    role: "landlord",
    personaType: "family",
    institutionOrCompany: "Dhanmondi & Bashundhara Verified Lessor",
    isVerified: true,
    password: "DemoOwner@2026",
  },
  {
    id: "usr-admin-01",
    fullName: "Nafisa Chowdhury",
    email: "admin@rentpulse.bd",
    phoneNumber: "+8801711000999",
    gender: "female",
    role: "admin",
    institutionOrCompany: "RentPulse Compliance & Anti-Fraud Admin Desk",
    isVerified: true,
    password: "AdminPulse@2026",
  },
];

export const INITIAL_MOBILE_APPOINTMENTS: MobileAppointmentItem[] = [
  {
    id: "slot-1",
    bookingRef: "RP-VIEW-2041",
    propertyId: "prop-dhanmondi-01",
    propertyTitle: "Majestine Lake Residence Flat 5-B",
    landlordName: "Alhaj Rafiqul Islam",
    visitorName: "Tariqul Islam",
    visitorPhone: "+880 1711-234567",
    dateLabel: "Sun, Nov 29",
    timeSlot: "03:30 PM",
    isVirtual: false,
    transitSummary: "3m walk from Dhanmondi Lake Park",
    status: "CONFIRMED",
  },
  {
    id: "slot-2",
    bookingRef: "RP-VIEW-2048",
    propertyId: "prop-uttara-01",
    propertyTitle: "Uttara Sector 3 Metro Transit Cohousing",
    landlordName: "Engr. Khandakar Mahbub Alam",
    visitorName: "Nadia Karim",
    visitorPhone: "+880 1819-452310",
    dateLabel: "Mon, Nov 30",
    timeSlot: "11:30 AM",
    isVirtual: true,
    meetingUrl: "https://meet.rentpulse.conceptx.dev/uttara-s3",
    transitSummary: "3m walk to Uttara North MRT-6 Station",
    status: "CONFIRMED",
  },
];

export const DHAKA_CLUSTER_META: Record<
  string,
  { thana: string; lat: number; lng: number; defaultLandmark: string; distanceKm: number; commuteMinutes: number }
> = {
  "Dhanmondi": { thana: "Dhanmondi", lat: 23.7461, lng: 90.3752, defaultLandmark: "Dhanmondi Lake & Road 8A", distanceKm: 0.4, commuteMinutes: 5 },
  "Bashundhara R/A": { thana: "Vatara", lat: 23.8164, lng: 90.4262, defaultLandmark: "NSU & IUB Campuses", distanceKm: 0.6, commuteMinutes: 7 },
  "Gulshan-2": { thana: "Gulshan", lat: 23.7925, lng: 90.4167, defaultLandmark: "Gulshan-2 Circle", distanceKm: 0.5, commuteMinutes: 6 },
  "Banani": { thana: "Banani", lat: 23.7937, lng: 90.4066, defaultLandmark: "Banani Road 11 & MRT Link", distanceKm: 0.5, commuteMinutes: 6 },
  "Mirpur DOHS": { thana: "Pallabi", lat: 23.8358, lng: 90.3694, defaultLandmark: "Mirpur DOHS Cultural Gate", distanceKm: 0.8, commuteMinutes: 9 },
  "Uttara": { thana: "Uttara East", lat: 23.8682, lng: 90.3999, defaultLandmark: "Uttara Center MRT-6 Station", distanceKm: 0.7, commuteMinutes: 8 },
  "Baridhara": { thana: "Gulshan", lat: 23.8033, lng: 90.4198, defaultLandmark: "Baridhara Diplomatic Gate", distanceKm: 0.4, commuteMinutes: 5 },
  "Lalmatia": { thana: "Mohammadpur", lat: 23.7574, lng: 90.3691, defaultLandmark: "Asad Gate Bus & Lake", distanceKm: 0.5, commuteMinutes: 6 },
  "Niketan": { thana: "Gulshan", lat: 23.7764, lng: 90.4119, defaultLandmark: "Hatirjheel Water Taxi Dock", distanceKm: 0.6, commuteMinutes: 7 },
  "Mohakhali DOHS": { thana: "Kafrul", lat: 23.7819, lng: 90.3982, defaultLandmark: "Mohakhali Flyover & SKS", distanceKm: 0.7, commuteMinutes: 8 },
  "Aftabnagar": { thana: "Badda", lat: 23.7654, lng: 90.4368, defaultLandmark: "East West University Campus", distanceKm: 0.5, commuteMinutes: 6 },
  "Green Road": { thana: "Kalabagan", lat: 23.7495, lng: 90.3863, defaultLandmark: "Farmgate MRT-6 & UAP", distanceKm: 0.6, commuteMinutes: 7 },
};

export const MOBILE_PHOTO_PRESETS = [
  {
    id: "modern_flat",
    label: "Modern Bright Living",
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=75&w=640&auto=format&fit=crop",
    secondary: [
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=75&w=640&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=75&w=640&auto=format&fit=crop",
    ],
  },
  {
    id: "lakefront",
    label: "Lakefront Terrace Suite",
    url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=75&w=640&auto=format&fit=crop",
    secondary: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=75&w=640&auto=format&fit=crop",
    ],
  },
  {
    id: "student_loft",
    label: "Warm Study Co-Living",
    url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=75&w=640&auto=format&fit=crop",
    secondary: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=75&w=640&auto=format&fit=crop",
    ],
  },
  {
    id: "brick_heritage",
    label: "Dhaka Brick Minimalist",
    url: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?q=75&w=640&auto=format&fit=crop",
    secondary: [
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?q=75&w=640&auto=format&fit=crop",
    ],
  },
];

interface MobileAppContextValue {
  sessionUser: SafeMobileUser | null;
  accounts: SafeMobileUser[];
  allListings: WebPropertyListing[];
  allRawListings: WebPropertyListing[];
  suspendedIds: string[];
  shortlistedIds: string[];
  deeds: MobileDeedItem[];
  appointments: MobileAppointmentItem[];
  signIn: (email: string, password: string) => { ok: boolean; error?: string; user?: SafeMobileUser };
  quickSignIn: (accountId: string) => { ok: boolean; user?: SafeMobileUser };
  registerAccount: (input: {
    fullName: string;
    email: string;
    phoneNumber: string;
    gender: AccountGender;
    password: string;
    role: Exclude<AccountRole, "admin">;
    personaType?: PersonaType;
    institutionOrCompany?: string;
  }) => { ok: boolean; error?: string; user?: SafeMobileUser };
  signOut: () => void;
  toggleShortlist: (id: string) => void;
  addProperty: (item: WebPropertyListing, deed?: MobileDeedItem) => { ok: boolean; error?: string };
  updateDeedStatus: (
    deedId: string,
    status: MobileDeedItem["auditStatus"],
    notes?: string
  ) => void;
  submitDeed: (record: MobileDeedItem) => void;
  toggleListingVerified: (listingId: string) => void;
  toggleListingSuspended: (listingId: string) => void;
  toggleAccountVerified: (accountId: string) => void;
  bookAppointment: (appointment: MobileAppointmentItem) => { ok: boolean; error?: string };
  cancelAppointment: (id: string) => void;
}

const MobileAppContext = createContext<MobileAppContextValue | null>(null);

function sanitizeAccount(acc: MobileAccountRecord): SafeMobileUser {
  const { password: _ignored, ...safe } = acc;
  return safe;
}

export const MobileAppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [accountRecords, setAccountRecords] = useState<MobileAccountRecord[]>(INITIAL_ACCOUNTS);
  const [sessionUser, setSessionUser] = useState<SafeMobileUser | null>(null);
  const [customListings, setCustomListings] = useState<WebPropertyListing[]>([]);
  const [verifiedOverrides, setVerifiedOverrides] = useState<Record<string, boolean>>({});
  const [suspendedIds, setSuspendedIds] = useState<string[]>([]);
  const [shortlistedIds, setShortlistedIds] = useState<string[]>([]);
  const [deeds, setDeeds] = useState<MobileDeedItem[]>(INITIAL_MOBILE_DEEDS);
  const [appointments, setAppointments] = useState<MobileAppointmentItem[]>(
    INITIAL_MOBILE_APPOINTMENTS
  );

  const accounts = useMemo(() => accountRecords.map(sanitizeAccount), [accountRecords]);

  const allRawListings = useMemo(() => {
    const combined = [...customListings, ...WEB_LISTINGS];
    return combined.map((item) => {
      if (verifiedOverrides[item.id] !== undefined) {
        return { ...item, isVerifiedLessor: verifiedOverrides[item.id] };
      }
      return item;
    });
  }, [customListings, verifiedOverrides]);

  const allListings = useMemo(
    () => allRawListings.filter((item) => !suspendedIds.includes(item.id)),
    [allRawListings, suspendedIds]
  );

  const signIn = useCallback(
    (email: string, password: string) => {
      const normalized = email.trim().toLowerCase();
      const match = accountRecords.find((a) => a.email.toLowerCase() === normalized);
      if (!match) {
        return { ok: false, error: "No RentPulse account found with that email." };
      }
      if (match.password !== password) {
        return { ok: false, error: "Incorrect password. Try one of the Demo Personas below." };
      }
      const safe = sanitizeAccount(match);
      setSessionUser(safe);
      return { ok: true, user: safe };
    },
    [accountRecords]
  );

  const quickSignIn = useCallback(
    (accountId: string) => {
      const match = accountRecords.find((a) => a.id === accountId);
      if (!match) return { ok: false };
      const safe = sanitizeAccount(match);
      setSessionUser(safe);
      return { ok: true, user: safe };
    },
    [accountRecords]
  );

  const registerAccount = useCallback(
    (input: {
      fullName: string;
      email: string;
      phoneNumber: string;
      gender: AccountGender;
      password: string;
      role: Exclude<AccountRole, "admin">;
      personaType?: PersonaType;
      institutionOrCompany?: string;
    }) => {
      const normalized = input.email.trim().toLowerCase();
      if (accountRecords.some((a) => a.email.toLowerCase() === normalized)) {
        return { ok: false, error: "An account with this email already exists." };
      }
      // Never permit self-registration as admin
      const role: AccountRole = input.role === "landlord" ? "landlord" : "renter";
      const gender: AccountGender = input.gender === "female" ? "female" : "male";
      const newAcc: MobileAccountRecord = {
        id: `usr-${Date.now().toString(36)}`,
        fullName: input.fullName.trim(),
        email: normalized,
        phoneNumber: input.phoneNumber.trim(),
        gender,
        password: input.password,
        role,
        personaType: input.personaType,
        institutionOrCompany: input.institutionOrCompany?.trim() || undefined,
        isVerified: role === "renter",
      };
      setAccountRecords((prev) => [newAcc, ...prev]);
      const safe = sanitizeAccount(newAcc);
      setSessionUser(safe);
      return { ok: true, user: safe };
    },
    [accountRecords]
  );

  const signOut = useCallback(() => {
    setSessionUser(null);
  }, []);

  const toggleShortlist = useCallback((id: string) => {
    setShortlistedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  const addProperty = useCallback(
    (item: WebPropertyListing, deed?: MobileDeedItem) => {
      if (!sessionUser || sessionUser.role !== "landlord") {
        return { ok: false, error: "Only Property Owner (Landlord) accounts can list units." };
      }
      setCustomListings((prev) => [item, ...prev.filter((p) => p.id !== item.id)]);
      if (deed) {
        setDeeds((prev) => [deed, ...prev]);
      }
      return { ok: true };
    },
    [sessionUser]
  );

  const submitDeed = useCallback((record: MobileDeedItem) => {
    setDeeds((prev) => [record, ...prev]);
  }, []);

  const updateDeedStatus = useCallback(
    (deedId: string, status: MobileDeedItem["auditStatus"], notes?: string) => {
      let targetPropId: string | undefined;
      setDeeds((prev) =>
        prev.map((d) => {
          if (d.id === deedId) {
            targetPropId = d.propertyId;
            return {
              ...d,
              auditStatus: status,
              auditorNotes:
                notes ||
                (status === "approved_verified"
                  ? "Verified by RentPulse Compliance Admin. Trust badge conferred."
                  : status === "flagged_duplicate"
                  ? "Flagged by Admin audit for suspicious holding/deed hash."
                  : "Returned to pending audit queue."),
            };
          }
          return d;
        })
      );
      if (targetPropId) {
        setVerifiedOverrides((prev) => ({
          ...prev,
          [targetPropId!]: status === "approved_verified",
        }));
      }
    },
    []
  );

  const toggleListingVerified = useCallback(
    (listingId: string) => {
      const target = allRawListings.find((x) => x.id === listingId);
      const nextVal = !(target?.isVerifiedLessor ?? false);
      setVerifiedOverrides((prev) => ({ ...prev, [listingId]: nextVal }));
    },
    [allRawListings]
  );

  const toggleListingSuspended = useCallback((listingId: string) => {
    setSuspendedIds((prev) =>
      prev.includes(listingId) ? prev.filter((id) => id !== listingId) : [...prev, listingId]
    );
  }, []);

  const toggleAccountVerified = useCallback((accountId: string) => {
    setAccountRecords((prev) =>
      prev.map((acc) =>
        acc.id === accountId ? { ...acc, isVerified: !acc.isVerified } : acc
      )
    );
    setSessionUser((curr) =>
      curr && curr.id === accountId ? { ...curr, isVerified: !curr.isVerified } : curr
    );
  }, []);

  const bookAppointment = useCallback(
    (appointment: MobileAppointmentItem) => {
      const conflict = appointments.some(
        (a) =>
          a.status === "CONFIRMED" &&
          a.propertyId === appointment.propertyId &&
          a.dateLabel === appointment.dateLabel &&
          a.timeSlot === appointment.timeSlot
      );
      if (conflict) {
        return {
          ok: false,
          error: "This viewing slot is already reserved. Please pick another window.",
        };
      }
      setAppointments((prev) => [appointment, ...prev]);
      return { ok: true };
    },
    [appointments]
  );

  const cancelAppointment = useCallback((id: string) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "CANCELLED" } : a))
    );
  }, []);

  const value = useMemo<MobileAppContextValue>(
    () => ({
      sessionUser,
      accounts,
      allListings,
      allRawListings,
      suspendedIds,
      shortlistedIds,
      deeds,
      appointments,
      signIn,
      quickSignIn,
      registerAccount,
      signOut,
      toggleShortlist,
      addProperty,
      updateDeedStatus,
      submitDeed,
      toggleListingVerified,
      toggleListingSuspended,
      toggleAccountVerified,
      bookAppointment,
      cancelAppointment,
    }),
    [
      sessionUser,
      accounts,
      allListings,
      allRawListings,
      suspendedIds,
      shortlistedIds,
      deeds,
      appointments,
      signIn,
      quickSignIn,
      registerAccount,
      signOut,
      toggleShortlist,
      addProperty,
      updateDeedStatus,
      submitDeed,
      toggleListingVerified,
      toggleListingSuspended,
      toggleAccountVerified,
      bookAppointment,
      cancelAppointment,
    ]
  );

  return <MobileAppContext.Provider value={value}>{children}</MobileAppContext.Provider>;
};

export function useMobileApp(): MobileAppContextValue {
  const ctx = useContext(MobileAppContext);
  if (!ctx) {
    throw new Error("useMobileApp must be used inside MobileAppProvider");
  }
  return ctx;
}
