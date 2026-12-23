import { MatchSchema, type Match } from './schemas';

/**
 * Validates an untrusted payload and merges it into the match list.
 * Invalid payloads and duplicate ids return the SAME array reference
 * so React can skip a re-render.
 */
export function mergeMatch(prev: readonly Match[], raw: unknown): readonly Match[] {
  const parsed = MatchSchema.safeParse(raw);
  if (!parsed.success) return prev;
  const incoming = parsed.data;
  if (prev.some((match) => match.id === incoming.id)) return prev;
  return [...prev, incoming];
}