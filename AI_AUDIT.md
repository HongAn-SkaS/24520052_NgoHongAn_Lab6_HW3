# AI_AUDIT.md

Each entry uses the 4-part post-mortem.

## Entry template
- **Date:**
- **1. Prompt issued:**
- **2. Faulty AI output:** (exact snippet)
- **3. Root cause:** (why the model got it wrong)
- **4. Verified fix:** (commit hash + test name)

## Entries
## Entry 1 — Missing RTL cleanup with Vitest (no globals)
- **Date:** 2026-12-DD
- **1. Prompt issued:** "<your exact prompt asking for the HW3 code, including the Vitest + Testing Library setup>"
- **2. Faulty AI output:** `src/test/setup.ts` contained only
  `import '@testing-library/jest-dom/vitest';` while `vite.config.ts` did not enable `globals: true`.
- **3. Root cause:** Testing Library only auto-registers `cleanup` when a global `afterEach` exists.
  Without Vitest globals, rendered trees leaked between tests. The model assumed Jest-style globals.
- **4. Verified fix:** Added `afterEach(() => cleanup())` in `src/test/setup.ts`.
  Before: 2 of 29 tests failed with "Found multiple elements" errors. After: `npm run check` passes (commit `<hash>`).