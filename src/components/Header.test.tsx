import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Header } from './Header';
import { LanguageProvider } from '../context/LanguageContext';
import { UserProvider } from '../context/UserContext';

describe('Header Component', () => {
  it('renders header text appropriately', () => {
    render(<UserProvider><LanguageProvider><Header /></LanguageProvider></UserProvider>);
    expect(screen.getByRole('heading', { name: /CivicGuide/i })).toBeInTheDocument();
  });
  
  it('has navigation links', () => {
    render(<UserProvider><LanguageProvider><Header /></LanguageProvider></UserProvider>);
    expect(screen.getByText(/Timeline/i)).toBeInTheDocument();
  });
});
