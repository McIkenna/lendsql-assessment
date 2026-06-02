import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import UserDetail from '../../../components/subComponents/UserDetail';
import { createUser } from '../../testUtils';

describe('UserDetail', () => {
  it('renders profile summary and general details with formatted money fields', () => {
    const user = createUser();
    render(<UserDetail user={user} onBack={vi.fn()} />);

    expect(screen.getByRole('button', { name: /back to users/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /user details/i })).toBeInTheDocument();
    expect(screen.getAllByText(user.name as string).length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText(user.id)).toBeInTheDocument();
    expect(screen.getAllByText(/250,000.00/).length).toBeGreaterThan(0);
    expect(
      screen.getByText((_, element) =>
        element?.textContent === `${user.accountNumber}/${user.bankName} Bank`,
      ),
    ).toBeInTheDocument();
    expect(screen.getByText(/personal information/i)).toBeInTheDocument();
    expect(screen.getByText(user.email)).toBeInTheDocument();
    expect(screen.getByText(user.employment.officeEmail)).toBeInTheDocument();
    expect(screen.getByText(/100,000.00 - .*250,000.00/)).toBeInTheDocument();
    expect(screen.getByText(user.guarantors[0].fullName)).toBeInTheDocument();
  });

  it('calls back, switches tabs, and preserves invalid income values', async () => {
    const user = userEvent.setup();
    const onBack = vi.fn();
    render(
      <UserDetail
        user={createUser({ employment: { ...createUser().employment, monthlyIncome: 'not available' } })}
        onBack={onBack}
      />,
    );

    await user.click(screen.getByRole('button', { name: /back to users/i }));
    expect(onBack).toHaveBeenCalledTimes(1);

    expect(screen.getByText('not available')).toBeInTheDocument();

    await user.click(screen.getByText('Documents'));
    expect(screen.getByText(/documents content coming soon/i)).toBeInTheDocument();

    await user.click(screen.getByText('General Details'));
    expect(screen.getByText(/personal information/i)).toBeInTheDocument();
  });
});
