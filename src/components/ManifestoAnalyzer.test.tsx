import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ManifestoAnalyzer } from './ManifestoAnalyzer';
import { LanguageProvider } from '../context/LanguageContext';
import { UserProvider } from '../context/UserContext';

describe('ManifestoAnalyzer Component', () => {
  it('renders the analyzer UI', () => {
    render(<UserProvider><LanguageProvider><ManifestoAnalyzer /></LanguageProvider></UserProvider>);
    expect(screen.getByText(/Manifesto & Speech Analyzer/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Extract Insights/i })).toBeInTheDocument();
  });
});
