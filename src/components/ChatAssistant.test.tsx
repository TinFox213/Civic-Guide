import { render, screen, fireEvent, waitFor, waitForElementToBeRemoved } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ChatAssistant } from './ChatAssistant';
import { LanguageProvider } from '../context/LanguageContext';
import { UserProvider } from '../context/UserContext';
import * as geminiService from '../services/geminiService';

vi.mock('../services/geminiService', () => ({
  askCivicAssistant: vi.fn(),
}));

describe('ChatAssistant', () => {
  const renderComponent = () => {
    return render(
      <LanguageProvider>
        <UserProvider>
          <ChatAssistant />
        </UserProvider>
      </LanguageProvider>
    );
  };

  it('renders correctly and shows initial welcome message', () => {
    renderComponent();
    expect(screen.getByText('Quick Assistant')).toBeInTheDocument();
    expect(screen.getByText(/Hi there! 👋 I'm your Civic Assistant/)).toBeInTheDocument();
  });

  it('allows user to send a message and displays loading state then response', async () => {
    const mockResponse = 'This is a test response from AI';
    vi.mocked(geminiService.askCivicAssistant).mockResolvedValue(mockResponse);

    renderComponent();
    
    const input = screen.getByPlaceholderText('Type a question...');
    const sendButton = screen.getByLabelText('Send message');

    fireEvent.change(input, { target: { value: 'How do I vote?' } });
    fireEvent.click(sendButton);

    expect(screen.getByText('How do I vote?')).toBeInTheDocument();
    expect(screen.getByText('Thinking...')).toBeInTheDocument();
    expect(sendButton).toBeDisabled();

    await waitFor(() => {
      expect(screen.getByText(mockResponse)).toBeInTheDocument();
    });
    
    await waitForElementToBeRemoved(() => screen.queryByText('Thinking...'));
  });

  it('clears chat when clear button is clicked', async () => {
    renderComponent();
    const clearButton = screen.getByLabelText('Clear chat');
    
    fireEvent.click(clearButton);
    
    expect(screen.getByText(/Hi there! 👋 I'm your Civic Assistant/)).toBeInTheDocument();
    expect(screen.queryByText('How do I vote?')).not.toBeInTheDocument();
  });
});
