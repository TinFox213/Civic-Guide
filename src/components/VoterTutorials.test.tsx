import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { VoterTutorials } from './VoterTutorials';
import * as UserContext from '../context/UserContext';

vi.mock('motion/react', () => ({
  motion: {
    section: ({ children, className }: any) => <section className={className}>{children}</section>,
  }
}));

describe('VoterTutorials', () => {
  it('does not render if persona is not First-Time Voter', () => {
    vi.spyOn(UserContext, 'useUser').mockReturnValue({ persona: 'General' } as any);
    render(<VoterTutorials />);
    expect(screen.queryByText('Video Tutorials for First-Time Voters')).toBeNull();
  });

  it('renders tutorials if persona is First-Time Voter', () => {
    vi.spyOn(UserContext, 'useUser').mockReturnValue({ persona: 'First-Time Voter' } as any);
    render(<VoterTutorials />);
    expect(screen.getByText('Video Tutorials for First-Time Voters')).toBeInTheDocument();
  });
});
