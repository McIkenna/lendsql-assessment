import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import Sidebar from '../../../components/subComponents/Sidebar';

describe('Sidebar', () => {
  it('renders navigation sections and reports item selection', async () => {
    const user = userEvent.setup();
    const onItemClick = vi.fn();

    render(
      <MemoryRouter>
        <Sidebar activeItem="Users" onItemClick={onItemClick} />
      </MemoryRouter>,
    );

    expect(screen.getByText(/switch organization/i)).toBeInTheDocument();
    expect(screen.getByText(/customers/i)).toBeInTheDocument();
    expect(screen.getByText(/businesses/i)).toBeInTheDocument();
    expect(screen.getByText(/settings/i)).toBeInTheDocument();

    await user.click(screen.getByText('Dashboard'));
    await user.click(screen.getByText('Loans'));

    expect(onItemClick).toHaveBeenCalledWith('Dashboard');
    expect(onItemClick).toHaveBeenCalledWith('Loans');
  });

  it('navigates back to login when logging out', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/Dashboard']}>
        <Routes>
          <Route path="/Dashboard" element={<Sidebar activeItem="Users" onItemClick={vi.fn()} />} />
          <Route path="/" element={<h1>Login Route</h1>} />
        </Routes>
      </MemoryRouter>,
    );

    await user.click(screen.getByText(/logout/i));

    expect(screen.getByRole('heading', { name: /login route/i })).toBeInTheDocument();
  });
});
