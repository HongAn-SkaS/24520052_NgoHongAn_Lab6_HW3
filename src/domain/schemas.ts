import { z } from 'zod';

export const MatchSchema = z.object({
  id: z.string().min(1),
  opponent: z.string().min(1),
  playedAt: z.string().datetime(),
  goalsFor: z.number().int().min(0),
  goalsAgainst: z.number().int().min(0),
});
export type Match = z.infer<typeof MatchSchema>;

export const StandingRowSchema = z.object({
  team: z.string().min(1),
  played: z.number().int().min(0),
  points: z.number().int().min(0),
  goalsFor: z.number().int().min(0),
  goalsAgainst: z.number().int().min(0),
});
export type StandingRow = z.infer<typeof StandingRowSchema>;

export const ReactionSchema = z.object({
  id: z.string().min(1),
  author: z
    .string()
    .trim()
    .min(1, 'Please enter your name')
    .max(30, 'Name must be 30 characters or fewer'),
  text: z
    .string()
    .trim()
    .min(1, 'Please write a reaction')
    .max(140, 'Reaction must be 140 characters or fewer'),
});
export type Reaction = z.infer<typeof ReactionSchema>;