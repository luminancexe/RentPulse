/**
 * RentPulse Master Test Runner - Complete 6-Phase Engineering Suite
 * Executes all subsystem test suites across the monorepo:
 * 1. Phase 2: Relational Database & PostGIS Spatial Layer
 * 2. Phase 4: Roommate Synergy Engine & Tenancy Dossier Vault
 * 3. Phase 5: Tenancy Lifecycle, Viewing Booking & Multi-Rail Rent Ledger
 * 4. Phase 6 (M6.1): React Native Expo Mobile Application Parity
 * 5. Phase 6 (M6.3): Production Dockerization, Alpine Multi-Stage & Redis
 * 6. Phase 6 (M6.4): Cloud Staging Deployment, Healthcheck & CI/CD Pipeline
 */

import { runDatabaseVerification } from "./verify-database";
import { runPhase4Verification } from "./verify-phase4";
import { runPhase5Verification } from "./verify-phase5";
import { verifyPhase6Mobile } from "./verify-phase6-mobile";
import { verifyPhase6Docker } from "./verify-phase6-docker";
import { verifyPhase6Staging } from "./verify-phase6-staging";

async function main() {
  const startTime = Date.now();

  console.log("\n╔═══════════════════════════════════════════════════════════════╗");
  console.log("║     RentPulse Master Automated Test Runner (Phases 1-6)       ║");
  console.log("║             100% Engineering Milestone Defense                ║");
  console.log("╚═══════════════════════════════════════════════════════════════╝\n");

  let totalPassed = 0;
  let totalFailed = 0;

  // Run Suite 1: Database & PostGIS
  console.log("\n▶ RUNNING SUITE 1/6: Database & PostGIS Spatial Layer");
  const dbRes = runDatabaseVerification();
  totalPassed += dbRes.passed;
  totalFailed += dbRes.failed;

  // Run Suite 2: Roommate Synergy & Dossier Vault
  console.log("\n▶ RUNNING SUITE 2/6: Roommate Synergy & Encrypted Dossier");
  const p4Res = await runPhase4Verification();
  totalPassed += p4Res.passed;
  totalFailed += p4Res.failed;

  // Run Suite 3: Tenancy Lifecycle, Viewing & Multi-Rail Ledger
  console.log("\n▶ RUNNING SUITE 3/6: Tenancy Lifecycle, Viewing & Multi-Rail Ledger");
  const p5Res = runPhase5Verification();
  totalPassed += p5Res.passed;
  totalFailed += p5Res.failed;

  // Run Suite 4: React Native Expo Mobile Parity
  console.log("\n▶ RUNNING SUITE 4/6: React Native Expo Mobile Parity");
  const m61Res = verifyPhase6Mobile();
  totalPassed += m61Res.passCount;
  totalFailed += m61Res.failCount;

  // Run Suite 5: Production Dockerization & Redis
  console.log("\n▶ RUNNING SUITE 5/6: Production Dockerization & Redis Caching");
  const m63Res = verifyPhase6Docker();
  totalPassed += m63Res.passCount;
  totalFailed += m63Res.failCount;

  // Run Suite 6: Cloud Staging & CI/CD
  console.log("\n▶ RUNNING SUITE 6/6: Cloud Staging Deployment & CI/CD Pipeline");
  const m64Res = verifyPhase6Staging();
  totalPassed += m64Res.passCount;
  totalFailed += m64Res.failCount;

  const durationSec = ((Date.now() - startTime) / 1000).toFixed(2);

  console.log("\n=================================================================");
  console.log("  RENTPULSE COMPLETE PLATFORM VERIFICATION SUMMARY (PHASES 1-6)");
  console.log("=================================================================");
  console.log(`  • Phase 2 (Database & Spatial Layer):   ${dbRes.passed} Passed, ${dbRes.failed} Failed`);
  console.log(`  • Phase 4 (Synergy & Encrypted Vault):  ${p4Res.passed} Passed, ${p4Res.failed} Failed`);
  console.log(`  • Phase 5 (Lifecycle & Multi-Rail):     ${p5Res.passed} Passed, ${p5Res.failed} Failed`);
  console.log(`  • Phase 6 (M6.1 Mobile Client Parity):  ${m61Res.passCount} Passed, ${m61Res.failCount} Failed`);
  console.log(`  • Phase 6 (M6.3 Docker & Redis Cache):  ${m63Res.passCount} Passed, ${m63Res.failCount} Failed`);
  console.log(`  • Phase 6 (M6.4 Cloud Staging & CI/CD): ${m64Res.passCount} Passed, ${m64Res.failCount} Failed`);
  console.log("-----------------------------------------------------------------");
  console.log(`  TOTAL: ${totalPassed} Passed, ${totalFailed} Failed (${durationSec}s)`);
  console.log("=================================================================\n");

  if (totalFailed > 0) {
    console.error("❌ Test run failed with errors.");
    process.exit(1);
  } else {
    console.log("✅ All test suites passed successfully (100% pass rate)!\n");
  }
}

main().catch((err) => {
  console.error("Unhandled error during test run:", err);
  process.exit(1);
});
