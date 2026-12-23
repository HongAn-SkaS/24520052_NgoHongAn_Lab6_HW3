import { useId } from 'react';

interface StreakCounterProps {
  streak: number;
}

export function StreakCounter({ streak }: StreakCounterProps) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className="card">
      <h2 id={headingId}>Current losing streak</h2>
      <p className="streak" role="status">
        <span className="streak__value" data-testid="streak-value">
          {streak}
        </span>{' '}
        <span>{streak === 1 ? 'defeat' : 'defeats'} in a row</span>
      </p>
    </section>
  );
}