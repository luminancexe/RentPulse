export const LINKEDIN_LAUNCH_URL = "https://www.linkedin.com/in/nomanexe/";

// Inlined at bundle time by Expo Metro when EXPO_PUBLIC_DEMO_EXPIRES_AT is set.
export const DEMO_EXPIRES_AT_ISO: string | null =
  process.env.EXPO_PUBLIC_DEMO_EXPIRES_AT?.trim() || null;

export function parseDemoExpiryMs(expiresAtIso: string | null | undefined): number | null {
  if (!expiresAtIso) return null;
  const parsed = Date.parse(expiresAtIso);
  return Number.isFinite(parsed) ? parsed : null;
}

export function isDemoTrialExpired(
  expiresAtIso: string | null | undefined = DEMO_EXPIRES_AT_ISO,
  nowMs: number = Date.now()
): boolean {
  const expiryMs = parseDemoExpiryMs(expiresAtIso);
  if (expiryMs === null) return false;
  return nowMs > expiryMs;
}
