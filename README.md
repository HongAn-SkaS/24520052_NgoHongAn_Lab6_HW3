# Man Dan FC Streak Tracker

Live consecutive-losing-streak counter, 2nd-from-bottom points delta and post-match fan reactions.

**Live demo:** https://24520052-ngo-hong-an-lab6-hw-3-w6ki.vercel.app/

## Architecture

```mermaid
flowchart LR
  Feed[Simulated live feed / matchday simulator] -->|unknown payload| Zod{Zod safeParse}
  Zod -->|invalid or duplicate id| Drop[Ignored]
  Zod -->|valid and new| State[React state: matches]
  State --> Streak[computeLosingStreak] --> SC[StreakCounter]
  State --> Table[applyTeamResults + getBottomDelta] --> ST[StandingsTable]
```

- `src/domain`: pure, fully unit-tested logic (streak, standings, merge)
- `src/hooks/useLiveMatches.ts`: subscription with cleanup on unmount
- `src/lib/observability.ts`: Sentry tracing and Core Web Vitals
- `tests/e2e`: Playwright flows and axe WCAG 2.2 AA audit

## Run locally

```bash
npm ci
cp .env.example .env     # fill VITE_SENTRY_DSN (optional)
npm run dev
```

## Quality gates

`npm run typecheck` · `npm run lint` · `npm run test` · `npm run test:e2e` (same steps run in GitHub Actions).

