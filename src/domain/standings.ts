import { getResult, POINTS_BY_RESULT } from './result';
import type { Match, StandingRow } from './schemas';

export function goalDifference(row: StandingRow): number {
  return row.goalsFor - row.goalsAgainst;
}

/** Points, then goal difference, then goals scored, then team name. */
export function sortStandings(rows: readonly StandingRow[]): StandingRow[] {
  return [...rows].sort(
    (a, b) =>
      b.points - a.points ||
      goalDifference(b) - goalDifference(a) ||
      b.goalsFor - a.goalsFor ||
      a.team.localeCompare(b.team),
  );
}

export interface BottomDelta {
  position: number;
  totalTeams: number;
  referenceTeam: string;
  /** Team points minus the 2nd-from-bottom team's points. */
  pointsDelta: number;
  isSecondFromBottom: boolean;
}

export function getBottomDelta(rows: readonly StandingRow[], team: string): BottomDelta | null {
  if (rows.length < 2) return null;
  const sorted = sortStandings(rows);
  const index = sorted.findIndex((row) => row.team === team);
  const self = sorted[index];
  const reference = sorted[sorted.length - 2];
  if (!self || !reference) return null;

  return {
    position: index + 1,
    totalTeams: sorted.length,
    referenceTeam: reference.team,
    pointsDelta: self.points - reference.points,
    isSecondFromBottom: index === sorted.length - 2,
  };
}

/** Applies new results to one team's row. Other rows are returned unchanged. */
export function applyTeamResults(
  rows: readonly StandingRow[],
  team: string,
  results: readonly Match[],
): StandingRow[] {
  return rows.map((row) => {
    if (row.team !== team) return row;
    return results.reduce<StandingRow>(
      (acc, match) => ({
        ...acc,
        played: acc.played + 1,
        points: acc.points + POINTS_BY_RESULT[getResult(match)],
        goalsFor: acc.goalsFor + match.goalsFor,
        goalsAgainst: acc.goalsAgainst + match.goalsAgainst,
      }),
      row,
    );
  });
}