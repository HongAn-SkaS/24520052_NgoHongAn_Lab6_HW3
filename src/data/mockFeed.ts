import type { FeedSubscribe } from '../hooks/useLiveMatches';

const DEFAULT_FEED_MS = 30_000;
const SCORE_PATTERN: ReadonlyArray<readonly [number, number]> = [
  [0, 1],
  [1, 1],
  [0, 2],
  [2, 1],
];

export function createMockFeed(intervalMs: number): FeedSubscribe {
  return (onRaw) => {
    let tick = 0;
    const timer = window.setInterval(() => {
      const [goalsFor, goalsAgainst] = SCORE_PATTERN[tick % SCORE_PATTERN.length] ?? [0, 0];
      tick += 1;
      onRaw({
        id: crypto.randomUUID(),
        opponent: `Guest FC ${tick}`,
        playedAt: new Date().toISOString(),
        goalsFor,
        goalsAgainst,
      });
    }, intervalMs);
    return () => window.clearInterval(timer);
  };
}

function readFeedIntervalMs(): number {
  const raw = import.meta.env.VITE_LIVE_FEED_MS;
  if (raw === undefined || raw === '') return DEFAULT_FEED_MS;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : DEFAULT_FEED_MS;
}

const intervalMs = readFeedIntervalMs();

/** Stable module-level reference so the hook's effect does not resubscribe. */
export const liveFeed: FeedSubscribe | undefined =
  intervalMs > 0 ? createMockFeed(intervalMs) : undefined;