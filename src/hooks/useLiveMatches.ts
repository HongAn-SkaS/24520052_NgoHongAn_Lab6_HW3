import { useCallback, useEffect, useState } from 'react';
import { mergeMatch } from '../domain/mergeMatch';
import type { Match } from '../domain/schemas';

export type Unsubscribe = () => void;
export type FeedSubscribe = (onRaw: (raw: unknown) => void) => Unsubscribe;

export function useLiveMatches(initial: readonly Match[], subscribe?: FeedSubscribe) {
  const [matches, setMatches] = useState<readonly Match[]>(initial);

  const ingest = useCallback((raw: unknown) => {
    setMatches((prev) => mergeMatch(prev, raw));
  }, []);

  useEffect(() => {
    if (!subscribe) return undefined;
    return subscribe(ingest); // cleanup runs on unmount
  }, [subscribe, ingest]);

  return { matches, ingest };
}