import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ReactionStories } from './ReactionStories';

const seed = [{ id: 'r1', author: 'Linh', text: 'Keep the faith!' }];

describe('ReactionStories', () => {
  it('toggles aria-pressed on the like button', async () => {
    const user = userEvent.setup();
    render(<ReactionStories initialReactions={seed} />);
    const like = screen.getByRole('button', { name: 'Like reaction from Linh' });
    expect(like).toHaveAttribute('aria-pressed', 'false');
    await user.click(like);
    expect(like).toHaveAttribute('aria-pressed', 'true');
  });

  it('rejects an empty submission with an accessible alert', async () => {
    const user = userEvent.setup();
    render(<ReactionStories initialReactions={seed} />);
    await user.click(screen.getByRole('button', { name: 'Post reaction' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Please enter your name');
  });

  it('prepends a valid reaction', async () => {
    const user = userEvent.setup();
    render(<ReactionStories initialReactions={seed} />);
    await user.type(screen.getByLabelText('Your name'), 'Hung');
    await user.type(screen.getByLabelText('Your reaction'), 'Proud of the lads');
    await user.click(screen.getByRole('button', { name: 'Post reaction' }));
    expect(screen.getByText('Proud of the lads')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});