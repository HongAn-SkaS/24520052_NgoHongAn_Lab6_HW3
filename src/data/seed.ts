import { z } from 'zod';
import { MatchSchema, ReactionSchema, StandingRowSchema } from '../domain/schemas';

export const TEAM_NAME = 'Man Dan FC';

// Parsed at module load: the app refuses to boot on malformed seed data.
export const initialMatches = z.array(MatchSchema).parse([
  { id: 'm1', opponent: 'Harbour City', playedAt: '2026-10-17T15:00:00Z', goalsFor: 2, goalsAgainst: 1 },
  { id: 'm2', opponent: 'Riverside Town', playedAt: '2026-10-24T15:00:00Z', goalsFor: 0, goalsAgainst: 1 },
  { id: 'm3', opponent: 'Northgate United', playedAt: '2026-11-07T15:00:00Z', goalsFor: 1, goalsAgainst: 3 },
  { id: 'm4', opponent: 'Eastfield Rovers', playedAt: '2026-11-21T15:00:00Z', goalsFor: 0, goalsAgainst: 2 },
  { id: 'm5', opponent: 'Westbrook Athletic', playedAt: '2026-12-05T15:00:00Z', goalsFor: 1, goalsAgainst: 2 },
]);

// Table state AFTER the seed matches above.
export const baseStandings = z.array(StandingRowSchema).parse([
  { team: 'Northgate United', played: 15, points: 34, goalsFor: 30, goalsAgainst: 12 },
  { team: 'Riverside Town', played: 15, points: 29, goalsFor: 26, goalsAgainst: 17 },
  { team: 'Harbour City', played: 15, points: 24, goalsFor: 22, goalsAgainst: 20 },
  { team: 'Eastfield Rovers', played: 15, points: 20, goalsFor: 18, goalsAgainst: 21 },
  { team: 'Westbrook Athletic', played: 15, points: 14, goalsFor: 15, goalsAgainst: 24 },
  { team: 'Man Dan FC', played: 15, points: 11, goalsFor: 10, goalsAgainst: 28 },
]);

export const initialReactions = z.array(ReactionSchema).parse([
  { id: 'r1', author: 'Linh', text: 'Another tough night, but the defence finally held its shape.' },
  { id: 'r2', author: 'Minh', text: 'We need a home win. Keep the faith!' },
]);