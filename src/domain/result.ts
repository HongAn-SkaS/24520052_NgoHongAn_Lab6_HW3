import type { Match } from './schemas';

export type MatchResult = 'W' | 'D' | 'L';

export const POINTS_BY_RESULT: Readonly<Record<MatchResult, number>> = {
  W: 3,
  D: 1,
  L: 0,
};

export function getResult(match: Match): MatchResult {
  if (match.goalsFor > match.goalsAgainst) return 'W';
  if (match.goalsFor < match.goalsAgainst) return 'L';
  return 'D';
}