import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import StatCard from '../../../components/subComponents/StatCard';
import { createUser } from '../../testUtils';

describe('StatCard', () => {
  it('renders totals for all stat categories', () => {
    render(
      <StatCard
        users={[
          createUser({ id: '1', status: 'Active' }),
          createUser({ id: '2', status: 'Pending' }),
          createUser({ id: '3', status: 'Inactive' }),
          createUser({ id: '4', status: 'Blacklisted' }),
        ]}
      />,
    );

    expect(screen.getByText('USERS')).toBeInTheDocument();
    expect(screen.getByText('ACTIVE USERS')).toBeInTheDocument();
    expect(screen.getByText('USERS WITH LOANS')).toBeInTheDocument();
    expect(screen.getByText('USERS WITH SAVINGS')).toBeInTheDocument();
    expect(screen.getByAltText('USERS')).toBeInTheDocument();
    expect(screen.getByText('4')).toBeInTheDocument();
    expect(screen.getAllByText('1')).toHaveLength(3);
  });
});
