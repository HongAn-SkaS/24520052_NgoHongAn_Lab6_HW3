import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { initialMatches } from '../data/seed';
import { useLiveMatches } from './useLiveMatches';

describe('useLiveMatches', () => {
  it('subscribes on mount and unsubscribes on unmount', () => {
    const unsubscribe = vi.fn();
    const subscribe = vi.fn(() => unsubscribe);
    const { unmount } = renderHook(() => useLiveMatches(initialMatches, subscribe));
    expect(subscribe).toHaveBeenCalledTimes(1);
    unmount();
    expect(unsubscribe).toHaveBeenCalledTimes(1);
  });

  it('ingests valid payloads and ignores duplicates and invalid ones', () => {
    const { result } = renderHook(() => useLiveMatches(initialMatches));
    const raw = {
      id: 'live-1',
      opponent: 'Guest FC',
      playedAt: '2026-12-12T15:00:00Z',
      goalsFor: 0,
      goalsAgainst: 1,
    };
    act(() => {
      result.current.ingest(raw);
      result.current.ingest(raw);
      result.current.ingest({ nope: true });
    });
    expect(result.current.matches).toHaveLength(initialMatches.length + 1);
  });
});