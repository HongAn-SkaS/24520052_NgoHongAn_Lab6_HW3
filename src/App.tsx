import * as Sentry from '@sentry/react';
import { useMemo } from 'react';
import { MatchdaySimulator } from './components/MatchdaySimulator';
import { ReactionStories } from './components/ReactionStories';
import { StandingsTable } from './components/StandingsTable';
import { StreakCounter } from './components/StreakCounter';
import { liveFeed } from './data/mockFeed';
import { baseStandings, initialMatches, initialReactions, TEAM_NAME } from './data/seed';
import { computeLosingStreak } from './domain/streak';
import { applyTeamResults } from './domain/standings';
import { useLiveMatches } from './hooks/useLiveMatches';

const SEED_MATCH_IDS = new Set(initialMatches.map((match) => match.id));

function SentryTestButton() {
  if (!import.meta.env.DEV) return null;
  return (
    <button
      type="button"
      onClick={() => {
        Sentry.captureException(new Error('HW3 Sentry smoke test'));
      }}
    >
      Send Sentry test error
    </button>
  );
}

export default function App() {
  const { matches, ingest } = useLiveMatches(initialMatches, liveFeed);
  const streak = useMemo(() => computeLosingStreak(matches), [matches]);
  const liveResults = useMemo(
    () => matches.filter((match) => !SEED_MATCH_IDS.has(match.id)),
    [matches],
  );
  const standings = useMemo(
    () => applyTeamResults(baseStandings, TEAM_NAME, liveResults),
    [liveResults],
  );

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <header className="app-header">
        <h1>{TEAM_NAME} Streak Tracker</h1>
        <p className="muted">
          Live losing-streak counter and distance to the 2nd-from-bottom spot. Live feed is simulated.
        </p>
      </header>
      <main id="main">
        <StreakCounter streak={streak} />
        <StandingsTable rows={standings} highlightTeam={TEAM_NAME} />
        <ReactionStories initialReactions={initialReactions} />
        <MatchdaySimulator onSimulate={ingest} />
      </main>
      <footer className="app-footer">
        <SentryTestButton />
      </footer>
    </>
  );
}