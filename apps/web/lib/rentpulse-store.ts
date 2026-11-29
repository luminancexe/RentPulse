import { PropertyListingItem, PersonaType } from "@/components/listings/types";
import { AuditStatus, DeedRecord, SEED_DEED_REGISTRY } from "@/lib/deed-verifier";

export type AccountRole = "renter" | "landlord" | "admin";
export type AccountGender = "male" | "female";

export interface RentPulseSessionUser {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  gender: AccountGender;
  role: AccountRole;
  personaType?: PersonaType;
  institutionOrCompany?: string;
  isVerified?: boolean;
  signedInAt: string;
}

export interface StoredAccountRecord extends RentPulseSessionUser {
  password: string;
}

const SESSION_KEY = "rentpulse_session_v1";
const ACCOUNTS_KEY = "rentpulse_accounts_v1";
const CUSTOM_PROPERTIES_KEY = "rentpulse_custom_properties_v1";
const WISHLIST_KEY = "rentpulse_wishlist_v1";
const DEED_REGISTRY_KEY = "rentpulse_deed_registry_v1";
const VERIFIED_OWNERS_KEY = "rentpulse_verified_accounts_v1";
const SUSPENDED_LISTINGS_KEY = "rentpulse_suspended_listings_v1";

export const SESSION_CHANGE_EVENT = "rentpulse:session-change";
export const PROPERTIES_CHANGE_EVENT = "rentpulse:properties-change";
export const DEEDS_CHANGE_EVENT = "rentpulse:deeds-change";

export const DEMO_ACCOUNTS: StoredAccountRecord[] = [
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
    signedInAt: "2026-11-28T00:00:00.000Z",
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
    signedInAt: "2026-11-28T00:00:00.000Z",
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
    signedInAt: "2026-11-28T00:00:00.000Z",
  },
];

export const DHAKA_CLUSTER_META: Record<
  string,
  { thana: string; lat: number; lng: number; defaultLandmark: string; distanceKm: number; commuteMinutes: number }
> = {
  Dhanmondi: {
    thana: "Dhanmondi",
    lat: 23.7461,
    lng: 90.3752,
    defaultLandmark: "Dhanmondi Lake & Satmasjid Road",
    distanceKm: 0.4,
    commuteMinutes: 5,
  },
  "Bashundhara R/A": {
    thana: "Vatara",
    lat: 23.8164,
    lng: 90.4262,
    defaultLandmark: "NSU & IUB Campuses",
    distanceKm: 0.6,
    commuteMinutes: 7,
  },
  "Gulshan-2": {
    thana: "Gulshan",
    lat: 23.7925,
    lng: 90.4167,
    defaultLandmark: "Gulshan-2 Circle & Diplomatic Zone",
    distanceKm: 0.5,
    commuteMinutes: 6,
  },
  Banani: {
    thana: "Banani",
    lat: 23.7937,
    lng: 90.4066,
    defaultLandmark: "Banani Road 11 & Kemal Ataturk Ave",
    distanceKm: 0.4,
    commuteMinutes: 5,
  },
  "Mirpur DOHS": {
    thana: "Pallabi",
    lat: 23.8358,
    lng: 90.3694,
    defaultLandmark: "Mirpur DOHS Gate & MRT-6 Station",
    distanceKm: 0.7,
    commuteMinutes: 8,
  },
  Uttara: {
    thana: "Uttara East",
    lat: 23.8683,
    lng: 90.3984,
    defaultLandmark: "Uttara North MRT-6 Station",
    distanceKm: 0.8,
    commuteMinutes: 9,
  },
  Mohammadpur: {
    thana: "Mohammadpur",
    lat: 23.7654,
    lng: 90.3584,
    defaultLandmark: "Asad Gate & Lalmatia Corridor",
    distanceKm: 0.6,
    commuteMinutes: 7,
  },
  Baridhara: {
    thana: "Gulshan",
    lat: 23.8036,
    lng: 90.4224,
    defaultLandmark: "Baridhara Park & Madani Avenue",
    distanceKm: 0.5,
    commuteMinutes: 6,
  },
};

export const CURATED_PROPERTY_PHOTOS = [
  {
    id: "sunlit-living",
    label: "Family Living",
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    secondary: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  {
    id: "scholar-studio",
    label: "Student Suite",
    url: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=1200&auto=format&fit=crop",
    secondary: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  {
    id: "executive-penthouse",
    label: "Executive Flat",
    url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop",
    secondary: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  {
    id: "minimalist-loft",
    label: "Urban Loft",
    url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop",
    secondary: [
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  {
    id: "heritage-terrace",
    label: "Brick Terrace",
    url: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?q=80&w=1200&auto=format&fit=crop",
    secondary: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  {
    id: "waterfront-villa",
    label: "Lakefront Sanctuary",
    url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop",
    secondary: [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200&auto=format&fit=crop",
    ],
  },
];

function safeReadJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function getSessionUser(): RentPulseSessionUser | null {
  return safeReadJson<RentPulseSessionUser | null>(SESSION_KEY, null);
}

export function saveSessionUser(user: RentPulseSessionUser): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    window.dispatchEvent(new CustomEvent(SESSION_CHANGE_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearSessionUser(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(SESSION_KEY);
    window.dispatchEvent(new CustomEvent(SESSION_CHANGE_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

export function getRegisteredAccounts(): StoredAccountRecord[] {
  const custom = safeReadJson<StoredAccountRecord[]>(ACCOUNTS_KEY, []);
  const byEmail = new Map<string, StoredAccountRecord>();
  for (const acc of DEMO_ACCOUNTS) {
    byEmail.set(acc.email.toLowerCase(), acc);
  }
  for (const acc of custom) {
    byEmail.set(acc.email.toLowerCase(), acc);
  }
  return Array.from(byEmail.values());
}

export function registerAccount(input: {
  fullName: string;
  email: string;
  phoneNumber: string;
  gender: AccountGender;
  role: AccountRole;
  personaType?: PersonaType;
  institutionOrCompany?: string;
  password: string;
}): { ok: true; user: RentPulseSessionUser } | { ok: false; error: string } {
  const normalizedEmail = input.email.trim().toLowerCase();
  const existing = getRegisteredAccounts().find(
    (a) => a.email.toLowerCase() === normalizedEmail
  );
  if (existing) {
    return {
      ok: false,
      error: "An account with this email already exists. Please sign in instead.",
    };
  }

  // Prevent self-registration as admin via public signup
  const safeRole: "renter" | "landlord" = input.role === "landlord" ? "landlord" : "renter";
  const safeGender: AccountGender = input.gender === "female" ? "female" : "male";

  const record: StoredAccountRecord = {
    id: `usr-${Date.now().toString(36)}`,
    fullName: input.fullName.trim(),
    email: normalizedEmail,
    phoneNumber: input.phoneNumber.trim(),
    gender: safeGender,
    role: safeRole,
    personaType: safeRole === "renter" ? input.personaType || "student" : "family",
    institutionOrCompany: input.institutionOrCompany?.trim() || undefined,
    isVerified: safeRole === "landlord" ? false : true,
    password: input.password,
    signedInAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    const custom = safeReadJson<StoredAccountRecord[]>(ACCOUNTS_KEY, []);
    window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify([...custom, record]));
  }

  const sessionUser: RentPulseSessionUser = {
    id: record.id,
    fullName: record.fullName,
    email: record.email,
    phoneNumber: record.phoneNumber,
    gender: record.gender,
    role: record.role,
    personaType: record.personaType,
    institutionOrCompany: record.institutionOrCompany,
    isVerified: record.isVerified,
    signedInAt: record.signedInAt,
  };
  saveSessionUser(sessionUser);
  return { ok: true, user: sessionUser };
}

export function signInWithCredentials(
  email: string,
  password: string
): { ok: true; user: RentPulseSessionUser } | { ok: false; error: string } {
  const normalizedEmail = email.trim().toLowerCase();
  const match = getRegisteredAccounts().find(
    (a) => a.email.toLowerCase() === normalizedEmail
  );
  if (!match || match.password !== password) {
    return {
      ok: false,
      error: "Email or password did not match any RentPulse account on this device.",
    };
  }

  const sessionUser: RentPulseSessionUser = {
    id: match.id,
    fullName: match.fullName,
    email: match.email,
    phoneNumber: match.phoneNumber,
    gender: match.gender || "male",
    role: match.role,
    personaType: match.personaType,
    institutionOrCompany: match.institutionOrCompany,
    isVerified: match.isVerified,
    signedInAt: new Date().toISOString(),
  };
  saveSessionUser(sessionUser);
  return { ok: true, user: sessionUser };
}

export function getCustomProperties(): PropertyListingItem[] {
  return safeReadJson<PropertyListingItem[]>(CUSTOM_PROPERTIES_KEY, []);
}

export function addCustomProperty(item: PropertyListingItem): boolean {
  if (typeof window === "undefined") return false;
  const activeUser = getSessionUser();
  if (!activeUser || activeUser.role !== "landlord") return false;
  const existing = getCustomProperties();
  const next = [item, ...existing.filter((p) => p.id !== item.id)];
  try {
    window.localStorage.setItem(CUSTOM_PROPERTIES_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(PROPERTIES_CHANGE_EVENT));
    return true;
  } catch {
    // Ignore storage quota errors
    return false;
  }
}

export function getDeedRegistry(): DeedRecord[] {
  const stored = safeReadJson<DeedRecord[] | null>(DEED_REGISTRY_KEY, null);
  return stored && Array.isArray(stored) && stored.length > 0 ? stored : SEED_DEED_REGISTRY;
}

export function saveDeedRegistry(records: DeedRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(DEED_REGISTRY_KEY, JSON.stringify(records));
    window.dispatchEvent(new CustomEvent(DEEDS_CHANGE_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

export function submitDeedRecord(record: DeedRecord): DeedRecord[] {
  const existing = getDeedRegistry();
  const next = [record, ...existing.filter((r) => r.id !== record.id)];
  saveDeedRegistry(next);
  return next;
}

export function updateDeedAuditStatus(
  id: string,
  auditStatus: AuditStatus,
  auditorNotes?: string
): DeedRecord[] {
  const existing = getDeedRegistry();
  const next = existing.map((item) => {
    if (item.id !== id) return item;
    const isApproved = auditStatus === "approved_verified";
    return {
      ...item,
      auditStatus,
      trustBadgeConferred: isApproved,
      auditedAt: isApproved ? new Date().toISOString() : undefined,
      auditorNotes:
        auditorNotes ||
        (isApproved
          ? "Manually audited and approved by Compliance Admin. Verified Lessor badge conferred."
          : auditStatus === "flagged_duplicate"
          ? "Flagged by Admin: Ownership record requires manual municipal verification."
          : "Returned to pending audit queue."),
    };
  });
  saveDeedRegistry(next);
  return next;
}

export function getSanitizedRegisteredAccounts(): RentPulseSessionUser[] {
  const verifiedOverrides = safeReadJson<Record<string, boolean>>(VERIFIED_OWNERS_KEY, {});
  return getRegisteredAccounts().map(({ password: _pw, ...user }) => ({
    ...user,
    gender: user.gender || "male",
    isVerified:
      verifiedOverrides[user.id] !== undefined ? verifiedOverrides[user.id] : user.isVerified,
  }));
}

export function toggleAccountVerificationStatus(userId: string): RentPulseSessionUser[] {
  const overrides = safeReadJson<Record<string, boolean>>(VERIFIED_OWNERS_KEY, {});
  const current = getSanitizedRegisteredAccounts().find((a) => a.id === userId);
  if (typeof window !== "undefined" && current) {
    const nextOverrides = { ...overrides, [userId]: !current.isVerified };
    try {
      window.localStorage.setItem(VERIFIED_OWNERS_KEY, JSON.stringify(nextOverrides));
      window.dispatchEvent(new CustomEvent(SESSION_CHANGE_EVENT));
    } catch {
      // Ignore storage quota errors
    }
  }
  return getSanitizedRegisteredAccounts();
}

export function getSuspendedListingIds(): string[] {
  return safeReadJson<string[]>(SUSPENDED_LISTINGS_KEY, []);
}

export function toggleCustomPropertyVerification(listingId: string): PropertyListingItem[] {
  if (typeof window === "undefined") return [];
  const existing = getCustomProperties();
  const next = existing.map((item) =>
    item.id === listingId ? { ...item, isVerifiedLessor: !item.isVerifiedLessor } : item
  );
  try {
    window.localStorage.setItem(CUSTOM_PROPERTIES_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(PROPERTIES_CHANGE_EVENT));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}

export function toggleListingSuspension(listingId: string): string[] {
  const existing = getSuspendedListingIds();
  const next = existing.includes(listingId)
    ? existing.filter((id) => id !== listingId)
    : [...existing, listingId];
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(SUSPENDED_LISTINGS_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent(PROPERTIES_CHANGE_EVENT));
    } catch {
      // Ignore storage quota errors
    }
  }
  return next;
}

export function getSavedWishlistIds(): string[] {
  return safeReadJson<string[]>(WISHLIST_KEY, []);
}

export function toggleSavedWishlistId(id: string): string[] {
  const current = getSavedWishlistIds();
  const next = current.includes(id)
    ? current.filter((item) => item !== id)
    : [...current, id];
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
  return next;
}
