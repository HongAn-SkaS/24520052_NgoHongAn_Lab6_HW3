import { useId } from 'react';
import type { StandingRow } from '../domain/schemas';
import {
  getBottomDelta,
  goalDifference,
  sortStandings,
  type BottomDelta,
} from '../domain/standings';

interface StandingsTableProps {
  rows: readonly StandingRow[];
  highlightTeam: string;
}

function describeDelta(delta: BottomDelta, team: string): string {
  if (delta.isSecondFromBottom) {
    return `${team} are 2nd from bottom (position ${delta.position} of ${delta.totalTeams}).`;
  }
  const gap = Math.abs(delta.pointsDelta);
  if (gap === 0) {
    return `${team} are level on points with 2nd-from-bottom ${delta.referenceTeam}.`;
  }
  const unit = gap === 1 ? 'point' : 'points';
  const direction = delta.pointsDelta < 0 ? 'behind' : 'ahead of';
  return `${team} are ${gap} ${unit} ${direction} 2nd-from-bottom ${delta.referenceTeam}.`;
}

function formatGoalDifference(value: number): string {
  return value > 0 ? `+${value}` : String(value);
}

export function StandingsTable({ rows, highlightTeam }: StandingsTableProps) {
  const headingId = useId();
  const sorted = sortStandings(rows);
  const delta = getBottomDelta(rows, highlightTeam);

  return (
    <section aria-labelledby={headingId} className="card">
      <h2 id={headingId}>League table</h2>
      {delta && (
        <p data-testid="delta-summary" role="status">
          {describeDelta(delta, highlightTeam)}
        </p>
      )}
      <table>
        <caption className="visually-hidden">League standings sorted by points</caption>
        <thead>
          <tr>
            <th scope="col">Pos</th>
            <th scope="col">Team</th>
            <th scope="col">Played</th>
            <th scope="col">GD</th>
            <th scope="col">Pts</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((row, index) => (
            <tr key={row.team} aria-current={row.team === highlightTeam ? 'true' : undefined}>
              <td>{index + 1}</td>
              <th scope="row">{row.team}</th>
              <td>{row.played}</td>
              <td>{formatGoalDifference(goalDifference(row))}</td>
              <td>{row.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}