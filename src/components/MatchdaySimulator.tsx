import { useId } from 'react';

interface MatchdaySimulatorProps {
  onSimulate: (raw: unknown) => void;
}

export function MatchdaySimulator({ onSimulate }: MatchdaySimulatorProps) {
  const headingId = useId();

  const send = (goalsFor: number, goalsAgainst: number) => {
    onSimulate({
      id: crypto.randomUUID(),
      opponent: 'Simulated FC',
      playedAt: new Date().toISOString(),
      goalsFor,
      goalsAgainst,
    });
  };

  return (
    <section aria-labelledby={headingId} className="card">
      <h2 id={headingId}>Matchday simulator</h2>
      <p className="muted">Pushes a result through the same validated live pipeline as the feed.</p>
      <div className="actions">
        <button type="button" onClick={() => send(0, 1)}>Simulate defeat</button>
        <button type="button" onClick={() => send(1, 1)}>Simulate draw</button>
        <button type="button" onClick={() => send(2, 0)}>Simulate win</button>
      </div>
    </section>
  );
}