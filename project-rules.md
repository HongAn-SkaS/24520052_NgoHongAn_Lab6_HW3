# project-rules.md

## Stack (approved)
React 19 (createRoot), TypeScript strict, Zod, Vite, Vitest, Playwright, Sentry.

## Mandatory checks before every commit
1. npm run typecheck  (0 errors)
2. npm run lint
3. npm run test

## Forbidden
- ReactDOM.render, gridfs-stream, Firebase v8, any *.herokuapp.com URL
- Committing secrets or .env files (use VITE_* vars + .env.example only)
- Clickable <div> instead of <button>; missing key props; console.log in JSX
- `any` types; unvalidated external data (always Zod safeParse at boundaries)

## AI usage rules
- AI output is a draft: every snippet must be read, run, and tested.
- Any wrong/hallucinated AI output is logged in AI_AUDIT.md the same day.

## Git rules
- Conventional Commits, one logical change per commit.