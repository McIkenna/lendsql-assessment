import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import UserFilterModal from '../../../components/subComponents/UserFilterModal';
import type { FilterValuesProps } from '../../../components/subComponents/Types';

const defaultFilters: FilterValuesProps = {
  organization: '',
  username: '',
  email: '',
  dateJoined: '',
  phoneNumber: '',
  status: '',
};

describe('UserFilterModal', () => {
  it('does not render when closed', () => {
    render(
      <UserFilterModal
        isOpen={false}
        onClose={vi.fn()}
        filters={defaultFilters}
        setFilters={vi.fn()}
        onApply={vi.fn()}
        organizations={['Lendsqr']}
        handleReset={vi.fn()}
      />,
    );

    expect(screen.queryByText(/organization/i)).not.toBeInTheDocument();
  });

  it('updates every filter field and runs modal actions', async () => {
    const user = userEvent.setup();
    const setFilters = vi.fn();
    const onClose = vi.fn();
    const onApply = vi.fn();
    const handleReset = vi.fn();

    const { container } = render(
      <UserFilterModal
        isOpen
        onClose={onClose}
        filters={defaultFilters}
        setFilters={setFilters}
        onApply={onApply}
        organizations={['Lendsqr', 'Irorun']}
        handleReset={handleReset}
      />,
    );

    const [organizationSelect, statusSelect] = container.querySelectorAll('select');
    fireEvent.change(organizationSelect, { target: { value: 'Lendsqr' } });
    fireEvent.change(screen.getByPlaceholderText('User'), { target: { value: 'ada' } });
    fireEvent.change(screen.getByPlaceholderText('Email'), {
      target: { value: 'ada@example.com' },
    });
    fireEvent.change(screen.getByPlaceholderText('Date'), { target: { value: '2024-01-01' } });
    fireEvent.change(screen.getByPlaceholderText('Phone Number'), { target: { value: '555' } });
    fireEvent.change(statusSelect, { target: { value: 'Active' } });

    expect(setFilters).toHaveBeenCalledTimes(6);
    for (const updater of setFilters.mock.calls.map(([call]) => call)) {
      expect(typeof updater).toBe('function');
    }

    const updatedFilters = setFilters.mock.calls.map(([updater]) => updater(defaultFilters));
    expect(updatedFilters).toContainEqual({ ...defaultFilters, organization: 'Lendsqr' });
    expect(updatedFilters).toContainEqual({ ...defaultFilters, username: 'ada' });
    expect(updatedFilters).toContainEqual({ ...defaultFilters, email: 'ada@example.com' });
    expect(updatedFilters).toContainEqual({ ...defaultFilters, dateJoined: '2024-01-01' });
    expect(updatedFilters).toContainEqual({ ...defaultFilters, phoneNumber: '555' });
    expect(updatedFilters).toContainEqual({ ...defaultFilters, status: 'Active' });

    await user.click(screen.getByRole('button', { name: /reset/i }));
    await user.click(screen.getByRole('button', { name: /filter/i }));
    await user.click(container.firstChild as HTMLElement);

    expect(handleReset).toHaveBeenCalledTimes(1);
    expect(onApply).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
