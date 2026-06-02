import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import Dashboard from '../../components/Dashboard';

vi.mock('../../assets/dashboard_data.json', async () => {
  const { createDashboardDataUser } = await import('../testUtils');

  return {
    default: [
      createDashboardDataUser({
        id: 'mock-user-1',
        organization: 'MockOrg',
        username: 'mockuser',
        name: 'Mock User',
      }),
    ],
  };
});

describe('Dashboard', () => {
  it('renders dashboard shell, opens a user detail page, and returns to users', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: /^users$/i })).toBeInTheDocument();
    expect(screen.getByText('mockuser')).toBeInTheDocument();

    await user.click(screen.getByText('mockuser'));
    expect(screen.getByRole('heading', { name: /user details/i })).toBeInTheDocument();
    expect(screen.getAllByText('Mock User').length).toBeGreaterThan(0);

    await user.click(screen.getByRole('button', { name: /back to users/i }));
    expect(screen.getByRole('heading', { name: /^users$/i })).toBeInTheDocument();
  });
});
