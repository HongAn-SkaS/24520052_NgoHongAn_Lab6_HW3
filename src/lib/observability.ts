import * as Sentry from '@sentry/react';
import { onCLS, onINP, onLCP, type Metric } from 'web-vitals';

export function initObservability(): void {
  const dsn = import.meta.env.VITE_SENTRY_DSN;
  if (!dsn) return; // no-op in CI and local runs without a DSN

  Sentry.init({
    dsn,
    environment: import.meta.env.MODE,
    integrations: [Sentry.browserTracingIntegration()],
    tracesSampleRate: 1.0,
  });

  const report = (metric: Metric) => {
    // CLS is unitless; LCP and INP are in milliseconds.
    Sentry.setMeasurement(metric.name, metric.value, metric.name === 'CLS' ? 'none' : 'millisecond');
  };
  onLCP(report);
  onINP(report);
  onCLS(report);
}