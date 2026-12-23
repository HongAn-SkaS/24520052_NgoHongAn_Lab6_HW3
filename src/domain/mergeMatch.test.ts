import { describe, expect, it } from 'vitest';
import { mergeMatch } from './mergeMatch';
import type { Match } from './schemas';

const base: Match = {
  id: 'a',
  opponent: 'Alpha FC',
  playedAt: '2026-11-01T15:00:00Z',
  goalsFor: 0,
  goalsAgainst: 1,
};
const incoming = { ...base, id: 'b', opponent: 'Beta FC' };

describe('mergeMatch', () => {
  it('appends a valid new match without mutating the previous list', () => {
    const prev = [base];
    const next = mergeMatch(prev, incoming);
    expect(next).toHaveLength(2);
    expect(prev).toHaveLength(1);
  });

  it('ignores duplicate ids and returns the same reference', () => {
    const prev = [base];
    expect(mergeMatch(prev, { ...base })).toBe(prev);
  });

  it('drops invalid payloads', () => {
    const prev = [base];
    expect(mergeMatch(prev, { ...incoming, goalsFor: -1 })).toBe(prev);
    expect(mergeMatch(prev, { nope: true })).toBe(prev);
    expect(mergeMatch(prev, null)).toBe(prev);
  });
});