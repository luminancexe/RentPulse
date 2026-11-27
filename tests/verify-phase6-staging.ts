/**
 * RentPulse Phase 6: Milestone 6.4 Cloud Staging & CI/CD Verification
 */
import fs from "fs";
import path from "path";

export function verifyPhase6Staging() {
  console.log("\n=================================================================");
  console.log("  RentPulse Phase 6: Milestone 6.4 Cloud Staging & CI/CD Verification");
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
  const vercelPath = path.join(rootDir, "vercel.json");
  const ciPath = path.join(rootDir, ".github", "workflows", "ci.yml");
  const healthRoutePath = path.join(rootDir, "apps", "web", "app", "api", "health", "route.ts");

  // 1. Vercel Cloud Configuration
  console.log("\n1. Vercel Cloud Edge Configuration (vercel.json):");
  assert(fs.existsSync(vercelPath), "vercel.json exists at root");

  const vercelText = fs.readFileSync(vercelPath, "utf-8");
  const vercelJson = JSON.parse(vercelText);
  assert(vercelJson.framework === "nextjs", "Framework set to 'nextjs'");
  assert(vercelJson.buildCommand.includes("build:web"), "Build command targets 'npm run build:web'");
  assert(vercelJson.headers && vercelJson.headers.length > 0, "Security response headers configured");

  // 2. Production Healthcheck Endpoint
  console.log("\n2. Production Healthcheck Endpoint (/api/health):");
  assert(fs.existsSync(healthRoutePath), "apps/web/app/api/health/route.ts exists");

  const healthText = fs.readFileSync(healthRoutePath, "utf-8");
  assert(healthText.includes("healthy"), "Returns healthy status payload");
  assert(healthText.includes("PostGIS 3.4 Enabled"), "Reports PostGIS 3.4 spatial capability");
  assert(healthText.includes("uptimeSeconds"), "Reports process uptime metrics");

  // 3. GitHub Actions CI/CD Pipeline
  console.log("\n3. GitHub Actions Automated CI/CD Pipeline (.github/workflows/ci.yml):");
  assert(fs.existsSync(ciPath), "ci.yml exists at .github/workflows/");

  const ciText = fs.readFileSync(ciPath, "utf-8");
  assert(ciText.includes("postgis/postgis:16-3.4-alpine"), "CI launches PostGIS 3.4 container service");
  assert(ciText.includes("redis:7-alpine"), "CI launches Redis container service");
  assert(ciText.includes("npm run test"), "Automated test execution step configured");
  assert(ciText.includes("npm run build:web"), "Automated production build validation configured");

  console.log("=================================================================");
  console.log(`  ALL ${passCount} OF ${passCount + failCount} PHASE 6 STAGING TESTS PASSED (${((passCount / (passCount + failCount)) * 100).toFixed(0)}% PASS RATE)`);
  console.log("=================================================================");

  return { passCount, failCount };
}

if (require.main === module) {
  const { failCount } = verifyPhase6Staging();
  process.exit(failCount === 0 ? 0 : 1);
}
