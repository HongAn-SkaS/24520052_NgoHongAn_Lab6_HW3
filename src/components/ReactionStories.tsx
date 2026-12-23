import { useId, useState, type FormEvent } from 'react';
import { ReactionSchema, type Reaction } from '../domain/schemas';

interface ReactionStoriesProps {
  initialReactions: readonly Reaction[];
}

export function ReactionStories({ initialReactions }: ReactionStoriesProps) {
  const headingId = useId();
  const authorId = useId();
  const textId = useId();
  const errorId = useId();
  const [reactions, setReactions] = useState<readonly Reaction[]>(initialReactions);
  const [liked, setLiked] = useState<ReadonlySet<string>>(new Set());
  const [error, setError] = useState<string | null>(null);

  const toggleLike = (id: string) => {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const parsed = ReactionSchema.safeParse({
      id: crypto.randomUUID(),
      author: data.get('author'),
      text: data.get('text'),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Invalid reaction');
      return;
    }
    setReactions((prev) => [parsed.data, ...prev]);
    setError(null);
    form.reset();
  };

  return (
    <section aria-labelledby={headingId} className="card">
      <h2 id={headingId}>Post-match fan reactions</h2>

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor={authorId}>Your name</label>
        <input
          id={authorId}
          name="author"
          type="text"
          autoComplete="name"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
        />
        <label htmlFor={textId}>Your reaction</label>
        <textarea
          id={textId}
          name="text"
          rows={3}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
        />
        {error && (
          <p id={errorId} role="alert" className="error">
            {error}
          </p>
        )}
        <button type="submit">Post reaction</button>
      </form>

      <ul className="stories">
        {reactions.map((reaction) => (
          <li key={reaction.id} className="story">
            <blockquote>
              <p>{reaction.text}</p>
              <p className="muted">— {reaction.author}</p>
            </blockquote>
            <button
              type="button"
              aria-pressed={liked.has(reaction.id)}
              aria-label={`Like reaction from ${reaction.author}`}
              onClick={() => toggleLike(reaction.id)}
            >
              Like
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}