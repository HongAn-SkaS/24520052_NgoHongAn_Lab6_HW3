import { getResult } from './result';
import type { Match } from './schemas';

/**
 * Counts consecutive defeats ending at the most recent match.
 * A win or a draw ends the streak. Input order does not matter:
 * matches are ordered by date, and equal timestamps fall back to
 * insertion order (later insertion = more recent).
 */
export function computeLosingStreak(matches: readonly Match[]): number {
  const newestFirst = matches
    .map((match, index) => ({ match, index, time: Date.parse(match.playedAt) }))
    .sort((a, b) => b.time - a.time || b.index - a.index);

  let streak = 0;
  for (const { match } of newestFirst) {
    if (getResult(match) !== 'L') break;
    streak += 1;
  }
  return streak;
}