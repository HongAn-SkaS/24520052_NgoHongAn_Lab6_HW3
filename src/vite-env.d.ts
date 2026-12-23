/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SENTRY_DSN?: string;
  readonly VITE_LIVE_FEED_MS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}