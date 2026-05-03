import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { FactChecker } from './FactChecker';
import { LanguageProvider } from '../context/LanguageContext';
import { UserProvider } from '../context/UserContext';

describe('FactChecker Component', () => {
  it('renders the fact checker form', () => {
    render(<UserProvider><LanguageProvider><FactChecker /></LanguageProvider></UserProvider>);
    expect(screen.getByPlaceholderText(/e.g.,/i)).toBeInTheDocument();
    expect(screen.getByText(/Awaiting Input/i)).toBeInTheDocument();
  });

  it('renders the verify button', () => {
    render(<UserProvider><LanguageProvider><FactChecker /></LanguageProvider></UserProvider>);
    expect(screen.getByRole('button', { name: /Analyze Claim/i })).toBeInTheDocument();
  });
});
