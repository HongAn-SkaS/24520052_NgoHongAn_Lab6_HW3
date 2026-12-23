# TASK_DECOMPOSITION.md — Man Dan FC Streak Tracker (HW3)

**Goal:** Live consecutive-losing-streak counter + "2nd-from-bottom" standings delta
+ post-match fan reaction stories, with CI gates, Sentry RUM and a deployed URL.

**Assumption:** Frontend-only app. Match data comes from a typed, Zod-validated
mock feed (simulated "live" updates). No backend is required by the HW3 spec.

## Work Breakdown Structure

| ID  | Task                          | Deliverable                                   | Verification (Definition of Done)              | Commit prefix |
|-----|-------------------------------|-----------------------------------------------|------------------------------------------------|---------------|
| 1.1 | Repo + Vite/React 19/TS strict| Running scaffold, strict tsconfig             | `npm run typecheck` = 0 errors                 | chore         |
| 1.2 | Governance docs               | project-rules.md, TASK_DECOMPOSITION.md, AI_AUDIT.md | Files exist at repo root                | docs          |
| 1.3 | Tooling + env hygiene         | Vitest, Zod, scripts, .gitignore, .env.example| `npm run test` runs; `.env` is ignored         | chore         |
| 2.1 | Domain types + Zod schemas    | `Match`, `StandingRow` schemas                | Invalid payload rejected by safeParse          | feat          |
| 2.2 | Streak logic (pure function)  | `computeLosingStreak()`                       | Vitest edge cases pass (see 2.3)               | feat          |
| 2.3 | Streak-edge regression tests  | Vitest suite                                  | Empty list, draw resets, win resets, ongoing   | test          |
| 2.4 | Standings delta logic         | `getBottomDelta()` (2nd-from-bottom gap)      | Tests: ties, <3 teams, relegation boundary     | feat          |
| 3.1 | Accessible UI components      | StreakCounter, StandingsTable, ReactionStories| Semantic HTML, `<button>`, aria-pressed, keys  | feat          |
| 3.2 | Live-update hook              | `useLiveMatches` (simulated real-time)        | Cleanup on unmount, dedupe by `id`             | feat          |
| 4.1 | GitHub Actions CI             | `.github/workflows/ci.yml`                    | Green run: tsc, ESLint, Vitest, Playwright     | ci            |
| 4.2 | Playwright E2E                | `tests/e2e/*.spec.ts`                         | Streak counter + table assertions pass         | test          |
| 5.1 | Sentry + Web Vitals           | `src/lib/observability.ts`                    | Test error appears in Sentry; LCP/INP/CLS sent | feat          |
| 6.1 | Lighthouse a11y ≥ 95          | Report screenshot                             | Score ≥ 95 on deployed URL                     | fix/perf      |
| 6.2 | Deploy + README               | Live URL, architecture README                 | URL loads; README has diagram + run steps      | docs          |
| 6.3 | Finalize AI audit             | AI_AUDIT.md (≥ 3 real entries)                | Each entry has the 4-part post-mortem          | docs          |

## Hard constraints (grading)
- No committed secrets, no `*.herokuapp.com`, no GridFS (−20 pts).
- Every task = at least one atomic commit using Conventional Commits.