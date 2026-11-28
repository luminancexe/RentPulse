# RentPulse Test Suites

This directory contains automated verification and end-to-end test suites for the **RentPulse** monorepo.

---

## 📁 Test Suite Structure

```text
tests/
├── README.md                      # Documentation & command reference
├── run-all.ts                     # Unified master test runner executing all 6 suites
├── verify-database.ts             # Phase 2: Relational schema, seed data, & PostGIS spatial calculations
├── verify-phase4.ts               # Phase 4: Roommate synergy cosine engine, radar geometry & AES-256 vault
├── verify-phase5.ts               # Phase 5: Anti-collision viewing calendar, bilingual lease & multi-rail ledger
├── verify-phase6-mobile.ts        # Phase 6: React Native Expo mobile architecture & feature parity
├── verify-phase6-docker.ts        # Phase 6: Multi-stage Dockerfile & Compose/Redis verification
├── verify-phase6-staging.ts       # Phase 6: Vercel config, /api/health & CI/CD pipeline checks
└── e2e/test_user_journeys.py      # Playwright end-to-end browser verification journeys
```

---

## 🚀 Running Test Suites

You can run individual test suites or execute all suites at once using npm scripts configured at the root `package.json`:

### Run All Suites
```bash
npm run test:all
# or
npm test
```

### Run Subsystem-Specific Suites
```bash
# Phase 2: Database & PostGIS Spatial Layer
npm run test:db

# Phase 4: Roommate Synergy & Encrypted Tenancy Dossier
npm run test:phase4

# Phase 5: Viewing Calendar, Bilingual Leases & Multi-Rail Rent Ledger
npm run test:phase5

# Phase 6: Mobile Parity, Docker/Redis & Cloud Staging
npm run test:phase6:mobile
npm run test:phase6:docker
npm run test:phase6:staging

# Playwright End-to-End Browser Journeys
npm run test:e2e
```

---

## 🧪 Test Coverage Breakdown

| Test Suite | Subsystems Verified | Test Count | Pass Rate |
| :--- | :--- | :---: | :---: |
| **`verify-database.ts`** | PostGIS distance, commute estimations, seed inventories, spatial radius SQL | 8 | 100% |
| **`verify-phase4.ts`** | Cosine similarity, Euclidean distance, 5-axis SVG radar math, AES-GCM 256 vault, deed anti-fraud | 53 | 100% |
| **`verify-phase5.ts`** | Anti-collision calendar, RFC 5545 .ics, Act 1991 leases, DMP Form-2, Card brand detection, MFS | 49 | 100% |
| **`verify-phase6-mobile.ts`** | Expo React Native mobile parity, navigation tabs, camera hash & MFS ledger | 42 | 100% |
| **`verify-phase6-docker.ts`** | Multi-stage Dockerfile, PostGIS 3.4 + Redis 7 orchestration & `.dockerignore` | 18 | 100% |
| **`verify-phase6-staging.ts`** | Vercel edge headers, `/api/health` readiness & GitHub Actions CI | 13 | 100% |
| **Total** | **Unified Full-Stack Verification (`npm run test:all`)** | **183 Tests** | **100%** |
