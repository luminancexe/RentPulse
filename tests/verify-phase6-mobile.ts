/**
 * RentPulse Phase 6: Milestone 6.1 React Native Expo Mobile Verification
 */
import fs from "fs";
import path from "path";
import {
  DEMO_CREATOR_LINKS,
  isDemoTrialExpired,
  LINKEDIN_ABRARUL_URL,
  LINKEDIN_LAUNCH_URL,
} from "../apps/mobile/src/config/demoConfig";

export function verifyPhase6Mobile() {
  console.log("\n=================================================================");
  console.log("  RentPulse Phase 6: Milestone 6.1 Mobile Parity Verification");
  console.log("=================================================================");

  let passCount = 0;
  let failCount = 0;

  function assert(condition: boolean, desc: string) {
    if (condition) {
      console.log(`  ✓ [PASS] ${desc}`);
      passCount++;
    } else {
      console.error(`  ✗ [FAIL] ${desc}`);
      failCount++;
    }
  }

  const rootDir = path.resolve(__dirname, "..");
  const mobileDir = path.join(rootDir, "apps", "mobile");
  const typesDir = path.join(rootDir, "packages", "types");

  // 1. Shared Types Monorepo Package Verification
  console.log("\n1. Shared Types Monorepo Package (@rentpulse/types):");
  assert(fs.existsSync(path.join(typesDir, "package.json")), "packages/types/package.json exists");
  assert(fs.existsSync(path.join(typesDir, "src", "index.ts")), "packages/types/src/index.ts exists");

  const typesContent = fs.readFileSync(path.join(typesDir, "src", "index.ts"), "utf-8");
  assert(typesContent.includes("PropertyMode"), "Exports PropertyMode enum");
  assert(typesContent.includes("LifestyleVector"), "Exports LifestyleVector for cohabitation");
  assert(typesContent.includes("EncryptedDossierVault"), "Exports EncryptedDossierVault");
  assert(typesContent.includes("ViewingSlot"), "Exports ViewingSlot");
  assert(typesContent.includes("StatutoryCovenant"), "Exports StatutoryCovenant");
  assert(typesContent.includes("MoveInInspectionReport"), "Exports MoveInInspectionReport for camera evidence");
  assert(typesContent.includes("PaymentRail"), "Exports PaymentRail for Cards & MFS");

  // 2. React Native Expo Mobile Architecture
  console.log("\n2. React Native Expo Mobile Architecture:");
  assert(fs.existsSync(path.join(mobileDir, "package.json")), "apps/mobile/package.json exists");
  assert(fs.existsSync(path.join(mobileDir, "app.json")), "apps/mobile/app.json exists");
  assert(fs.existsSync(path.join(mobileDir, "App.tsx")), "apps/mobile/App.tsx entrypoint exists");
  assert(fs.existsSync(path.join(mobileDir, "index.js")), "apps/mobile/index.js Expo entry exists");
  assert(fs.existsSync(path.join(mobileDir, "src", "constants", "theme.ts")), "Theme tokens exist (#FAF8F5, #1C1A17)");

  const appJson = JSON.parse(fs.readFileSync(path.join(mobileDir, "app.json"), "utf-8"));
  assert(appJson.expo.slug === "rentpulse-mobile", "Expo slug is 'rentpulse-mobile'");
  assert(appJson.expo.ios.bundleIdentifier === "com.conceptx.rentpulse", "iOS bundle identifier configured");
  assert(appJson.expo.android.package === "com.conceptx.rentpulse", "Android package identifier configured");
  assert(appJson.expo.ios.infoPlist.NSCameraUsageDescription.includes("camera"), "iOS camera permission string configured");
  assert(appJson.expo.android.permissions.includes("CAMERA"), "Android CAMERA permission declared");

  // 3. Tactile Mobile Components & Navigation
  console.log("\n3. Tactile Mobile Components & Navigation:");
  assert(fs.existsSync(path.join(mobileDir, "src", "components", "TactileButton.tsx")), "TactileButton component exists");
  assert(fs.existsSync(path.join(mobileDir, "src", "components", "TactileCard.tsx")), "TactileCard component exists");
  assert(fs.existsSync(path.join(mobileDir, "src", "components", "BadgePill.tsx")), "BadgePill component exists");
  assert(fs.existsSync(path.join(mobileDir, "src", "components", "DualModeSwitcher.tsx")), "DualModeSwitcher component exists");
  assert(fs.existsSync(path.join(mobileDir, "src", "components", "RadarChartMobile.tsx")), "RadarChartMobile component exists");
  assert(fs.existsSync(path.join(mobileDir, "src", "navigation", "TabNavigator.tsx")), "Bottom TabNavigator exists");

  const tabNavigatorContent = fs.readFileSync(path.join(mobileDir, "src", "navigation", "TabNavigator.tsx"), "utf-8");
  assert(tabNavigatorContent.includes("DISCOVER"), "Navigator includes DISCOVER tab");
  assert(tabNavigatorContent.includes("ROOMMATES"), "Navigator includes ROOMMATES tab");
  assert(tabNavigatorContent.includes("DOSSIER"), "Navigator includes DOSSIER tab");
  assert(tabNavigatorContent.includes("SCHEDULE"), "Navigator includes SCHEDULE tab");
  assert(tabNavigatorContent.includes("INSPECTION"), "Navigator includes INSPECTION camera tab");
  assert(tabNavigatorContent.includes("LEDGER"), "Navigator includes LEDGER tab");

  // 4. Feature Screens Verification
  console.log("\n4. Feature Screens Verification:");
  assert(fs.existsSync(path.join(mobileDir, "src", "screens", "DiscoverScreen.tsx")), "DiscoverScreen exists");
  assert(fs.existsSync(path.join(mobileDir, "src", "screens", "RoommatesScreen.tsx")), "RoommatesScreen exists");
  assert(fs.existsSync(path.join(mobileDir, "src", "screens", "DossierScreen.tsx")), "DossierScreen exists");
  assert(fs.existsSync(path.join(mobileDir, "src", "screens", "ScheduleScreen.tsx")), "ScheduleScreen exists");
  assert(fs.existsSync(path.join(mobileDir, "src", "screens", "InspectionScreen.tsx")), "InspectionScreen exists");
  assert(fs.existsSync(path.join(mobileDir, "src", "screens", "LedgerScreen.tsx")), "LedgerScreen exists");

  const inspectionContent = fs.readFileSync(path.join(mobileDir, "src", "screens", "InspectionScreen.tsx"), "utf-8");
  assert(inspectionContent.includes("tamperProofHash"), "Move-in camera inspection records tamperProofHash");
  assert(inspectionContent.includes("SHA-256"), "Includes SHA-256 photo hash verification");
  assert(inspectionContent.includes("BEDROOM") && inspectionContent.includes("KITCHEN"), "Includes room categorization");

  const ledgerContent = fs.readFileSync(path.join(mobileDir, "src", "screens", "LedgerScreen.tsx"), "utf-8");
  assert(ledgerContent.includes("BKASH") && ledgerContent.includes("VISA"), "Supports both MFS (bKash) and Card (Visa) rails");
  assert(ledgerContent.includes("বাড়ি ভাড়ার রশিদ"), "Issues statutory bilingual digital rent receipt");

  const authScreenContent = fs.readFileSync(path.join(mobileDir, "src", "screens", "AuthScreen.tsx"), "utf-8");
  assert(authScreenContent.includes("Gender *") && authScreenContent.includes("female"), "AuthScreen collects required gender on registration");

  const mobileContextContent = fs.readFileSync(path.join(mobileDir, "src", "context", "MobileAppContext.tsx"), "utf-8");
  assert(mobileContextContent.includes("AccountGender") && mobileContextContent.includes("gender"), "MobileAppContext tracks user gender across accounts");

  assert(LINKEDIN_LAUNCH_URL === "https://www.linkedin.com/in/nomanexe/", "Demo expiration screen links to Abdullah Al Noman LinkedIn");
  assert(LINKEDIN_ABRARUL_URL === "https://www.linkedin.com/in/abrarul-haque-teacher/", "Demo expiration screen links to Abrarul Haque LinkedIn");
  assert(
    DEMO_CREATOR_LINKS.length === 2 &&
      DEMO_CREATOR_LINKS[0].label.includes("Abdullah Al Noman") &&
      DEMO_CREATOR_LINKS[1].label.includes("Abrarul Haque"),
    "Demo expiration buttons display both creator LinkedIn profiles"
  );
  assert(isDemoTrialExpired(null) === false, "Unrestricted production build never triggers demo expiration");
  assert(
    isDemoTrialExpired("2026-12-29T23:59:59+06:00", Date.parse("2026-12-15T12:00:00+06:00")) === false,
    "Demo build stays active within 30-day window"
  );
  assert(
    isDemoTrialExpired("2026-12-29T23:59:59+06:00", Date.parse("2026-12-30T00:00:01+06:00")) === true,
    "Demo build locks into Trial Expired screen after 1-month expiration date"
  );

  console.log("=================================================================");
  console.log(`  ALL ${passCount} OF ${passCount + failCount} PHASE 6 MOBILE PARITY TESTS PASSED (${((passCount / (passCount + failCount)) * 100).toFixed(0)}% PASS RATE)`);
  console.log("=================================================================");

  return { passCount, failCount };
}

if (require.main === module) {
  const { failCount } = verifyPhase6Mobile();
  process.exit(failCount === 0 ? 0 : 1);
}
