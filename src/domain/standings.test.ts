import { describe, expect, it } from 'vitest';
import type { Match, StandingRow } from './schemas';
import { applyTeamResults, getBottomDelta, sortStandings } from './standings';

function row(team: string, points: number, goalsFor = 10, goalsAgainst = 10): StandingRow {
  return { team, played: 10, points, goalsFor, goalsAgainst };
}

const table = [row('A', 30), row('B', 25), row('C', 20), row('D', 15), row('E', 10)];

describe('sortStandings', () => {
  it('orders by points descending', () => {
    expect(sortStandings([row('X', 5), row('Y', 9)]).map((r) => r.team)).toEqual(['Y', 'X']);
  });

  it('breaks point ties by goal difference', () => {
    const sorted = sortStandings([row('Low', 10, 8, 10), row('High', 10, 12, 10)]);
    expect(sorted.map((r) => r.team)).toEqual(['High', 'Low']);
  });

  it('falls back to alphabetical order when everything is equal', () => {
    expect(sortStandings([row('Beta', 5), row('Alpha', 5)]).map((r) => r.team)).toEqual([
      'Alpha',
      'Beta',
    ]);
  });
});

describe('getBottomDelta', () => {
  it('reports a negative delta for the bottom team', () => {
    expect(getBottomDelta(table, 'E')).toEqual({
      position: 5,
      totalTeams: 5,
      referenceTeam: 'D',
      pointsDelta: -5,
      isSecondFromBottom: false,
    });
  });

  it('flags the team that is itself 2nd from bottom', () => {
    const delta = getBottomDelta(table, 'D');
    expect(delta?.isSecondFromBottom).toBe(true);
    expect(delta?.pointsDelta).toBe(0);
    expect(delta?.position).toBe(4);
  });

  it('reports a positive delta for a team above the line', () => {
    const delta = getBottomDelta(table, 'C');
    expect(delta?.pointsDelta).toBe(5);
    expect(delta?.referenceTeam).toBe('D');
  });

  it('shows level points when only goal difference separates the teams', () => {
    const level = [row('A', 30), row('D', 15, 12, 10), row('E', 15, 8, 10)];
    const delta = getBottomDelta(level, 'E');
    expect(delta?.pointsDelta).toBe(0);
    expect(delta?.isSecondFromBottom).toBe(false);
  });

  it('returns null with fewer than two teams or an unknown team', () => {
    expect(getBottomDelta([row('A', 1)], 'A')).toBeNull();
    expect(getBottomDelta(table, 'Nobody')).toBeNull();
  });
});

describe('applyTeamResults', () => {
  const result = (goalsFor: number, goalsAgainst: number, id: string): Match => ({
    id,
    opponent: 'Test FC',
    playedAt: '2026-12-01T15:00:00Z',
    goalsFor,
    goalsAgainst,
  });

  it('awards 3/1/0 points and updates played and goals for the target team only', () => {
    const updated = applyTeamResults(table, 'E', [result(2, 0, 'w'), result(1, 1, 'd'), result(0, 3, 'l')]);
    const e = updated.find((r) => r.team === 'E');
    expect(e).toMatchObject({ played: 13, points: 14, goalsFor: 13, goalsAgainst: 14 });
    expect(updated.find((r) => r.team === 'A')).toBe(table[0]);
  });

  it('does not mutate the base table', () => {
    applyTeamResults(table, 'E', [result(2, 0, 'w')]);
    expect(table[4]?.points).toBe(10);
  });
});