import { describe, expect, it } from 'vitest';
import type { Match } from './schemas';
import { computeLosingStreak } from './streak';

let counter = 0;
function match(day: number, goalsFor: number, goalsAgainst: number): Match {
  counter += 1;
  return {
    id: `m-${counter}`,
    opponent: 'Test FC',
    playedAt: `2026-11-${String(day).padStart(2, '0')}T15:00:00Z`,
    goalsFor,
    goalsAgainst,
  };
}
const loss = (day: number) => match(day, 0, 1);
const draw = (day: number) => match(day, 1, 1);
const win = (day: number) => match(day, 2, 0);

describe('computeLosingStreak', () => {
  it('returns 0 for an empty list', () => {
    expect(computeLosingStreak([])).toBe(0);
  });

  it('returns 1 for a single defeat', () => {
    expect(computeLosingStreak([loss(1)])).toBe(1);
  });

  it('counts every match when all are defeats', () => {
    expect(computeLosingStreak([loss(1), loss(2), loss(3)])).toBe(3);
  });

  it('resets to 0 when the latest match is a win', () => {
    expect(computeLosingStreak([loss(1), loss(2), win(3)])).toBe(0);
  });

  it('resets to 0 when the latest match is a draw', () => {
    expect(computeLosingStreak([loss(1), loss(2), draw(3)])).toBe(0);
  });

  it('counts only the trailing run of defeats', () => {
    expect(computeLosingStreak([loss(1), loss(2), win(3), loss(4), loss(5)])).toBe(2);
  });

  it('treats a draw as a streak breaker', () => {
    expect(computeLosingStreak([loss(1), loss(2), draw(3), loss(4)])).toBe(1);
  });

  it('orders by date, not by array position', () => {
    expect(computeLosingStreak([loss(3), win(1), loss(2)])).toBe(2);
  });

  it('uses insertion order as tie-breaker for identical timestamps', () => {
    expect(computeLosingStreak([loss(5), win(5)])).toBe(0);
    expect(computeLosingStreak([win(5), loss(5)])).toBe(1);
  });

  it('does not mutate its input', () => {
    const input = Object.freeze([loss(2), loss(1)]);
    expect(() => computeLosingStreak(input)).not.toThrow();
  });
});