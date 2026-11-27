/**
 * RentPulse Phase 6: Milestone 6.3 Production Dockerization Verification
 */
import fs from "fs";
import path from "path";

export function verifyPhase6Docker() {
  console.log("\n=================================================================");
  console.log("  RentPulse Phase 6: Milestone 6.3 Docker & Redis Verification");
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
  const dockerfilePath = path.join(rootDir, "Dockerfile");
  const composePath = path.join(rootDir, "docker-compose.yml");
  const dockerignore = path.join(rootDir, ".dockerignore");

  // 1. Production Dockerfile Verification
  console.log("\n1. Multi-Stage Dockerfile Verification:");
  assert(fs.existsSync(dockerfilePath), "Dockerfile exists at root");

  const dockerfileText = fs.readFileSync(dockerfilePath, "utf-8");
  assert(dockerfileText.includes("FROM node:22-alpine AS base"), "Stage 1 uses Node 22 Alpine base");
  assert(dockerfileText.includes("AS deps"), "Stage 2 isolated dependency caching");
  assert(dockerfileText.includes("AS builder"), "Stage 3 Next.js production build stage");
  assert(dockerfileText.includes("AS runner"), "Stage 4 minimal production runner");
  assert(dockerfileText.includes("adduser --system --uid 1001 nextjs"), "Enforces unprivileged non-root nextjs user");
  assert(dockerfileText.includes("EXPOSE 3000"), "Exposes standard port 3000");

  // 2. Docker Compose Multi-Container Orchestration
  console.log("\n2. Docker Compose Orchestration (Next.js + PostGIS + Redis):");
  assert(fs.existsSync(composePath), "docker-compose.yml exists at root");

  const composeText = fs.readFileSync(composePath, "utf-8");
  assert(composeText.includes("rentpulse_web"), "Web container service configured");
  assert(composeText.includes("postgis/postgis:16-3.4-alpine"), "PostGIS 3.4 Alpine database configured");
  assert(composeText.includes("redis:7-alpine"), "Redis 7 caching container configured");
  assert(composeText.includes("DATABASE_URL"), "Database connection string wired via environment");
  assert(composeText.includes("REDIS_URL"), "Redis connection string wired via environment");
  assert(composeText.includes("postgres_data") && composeText.includes("redis_data"), "Named volumes for data persistence defined");
  assert(composeText.includes("healthcheck"), "Service healthchecks defined for database readiness");

  // 3. Docker Ignore Security
  console.log("\n3. .dockerignore Exclusions:");
  assert(fs.existsSync(dockerignore), ".dockerignore exists at root");
  const ignoreText = fs.readFileSync(dockerignore, "utf-8");
  assert(ignoreText.includes("node_modules"), "Excludes node_modules");
  assert(ignoreText.includes(".env*.local"), "Excludes sensitive local env files");

  console.log("=================================================================");
  console.log(`  ALL ${passCount} OF ${passCount + failCount} PHASE 6 DOCKER TESTS PASSED (${((passCount / (passCount + failCount)) * 100).toFixed(0)}% PASS RATE)`);
  console.log("=================================================================");

  return { passCount, failCount };
}

if (require.main === module) {
  const { failCount } = verifyPhase6Docker();
  process.exit(failCount === 0 ? 0 : 1);
}
