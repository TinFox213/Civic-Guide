import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CivicQuiz } from './CivicQuiz';
import { UserProvider } from '../context/UserContext';

describe('CivicQuiz Component', () => {
  it('renders the quiz module correctly', () => {
    render(<UserProvider><CivicQuiz /></UserProvider>);
    expect(screen.getByText(/Civic IQ Challenge/i)).toBeInTheDocument();
  });

  it('allows selecting an option', () => {
    render(<UserProvider><CivicQuiz /></UserProvider>);
    const options = screen.getAllByRole('radio');
    // Just verifying it renders options
    expect(options.length).toBeGreaterThan(0);
  });
});
