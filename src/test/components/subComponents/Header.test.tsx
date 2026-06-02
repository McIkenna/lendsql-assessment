import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Header from '../../../components/subComponents/Header';

describe('Header', () => {
  it('renders logo, search, docs link, and user profile', () => {
    const mockChange = vi.fn();
    const mockClick = vi.fn();

    render(<Header onSearchChange={mockChange} onSearchClicked={mockClick} />);

    expect(screen.getByAltText(/lendsqr logo/i)).toBeInTheDocument();
    expect(screen.getByText(/lendsqr/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/search for anything/i)).toBeInTheDocument();
    expect(screen.getByRole('button')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /docs/i })).toHaveAttribute('href', '#docs');
    expect(screen.getByText('AD')).toBeInTheDocument();
    expect(screen.getByText(/adedeji/i)).toBeInTheDocument();
  });

  it('calls callbacks when typing in the search input and clicking the search button', async () => {
    const user = userEvent.setup();
    const mockChange = vi.fn();
    const mockClick = vi.fn();

    render(<Header onSearchChange={mockChange} onSearchClicked={mockClick} />);

    const searchInput = screen.getByPlaceholderText(/search for anything/i);
    const searchButton = screen.getByRole('button');

    await user.type(searchInput, 'test query');
    expect(mockChange).toHaveBeenCalled();
    expect(mockChange.mock.calls[mockChange.mock.calls.length - 1][0].target.value).toBe('test query');

    await user.click(searchButton);
    expect(mockClick).toHaveBeenCalledTimes(1);
  });
});
