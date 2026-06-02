import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import UserTable from '../../../components/subComponents/UserTable';
import { createUser } from '../../testUtils';

const users = [
  createUser({
    id: '1',
    index: 1,
    organization: 'Lendsqr',
    username: 'ada',
    email: 'ada@lendsqr.com',
    phoneNumber: '(555) 111-2222',
    dateJoined: '2024-01-10',
    status: 'Active',
  }),
  createUser({
    id: '2',
    index: 2,
    organization: 'Irorun',
    username: 'bayo',
    email: 'bayo@irorun.com',
    phoneNumber: '(555) 333-4444',
    dateJoined: '2024-02-20',
    status: 'Pending',
  }),
  createUser({
    id: '3',
    index: 3,
    organization: 'Lendsqr',
    username: 'chi',
    email: 'chi@lendsqr.com',
    phoneNumber: '(555) 777-8888',
    dateJoined: '2024-03-30',
    status: 'Inactive',
  }),
];

describe('UserTable', () => {
  it('renders users and calls the row click handler', async () => {
    const user = userEvent.setup();
    const onUserClick = vi.fn();
    render(<UserTable users={users} onUserClick={onUserClick} />);

    expect(screen.getByText('ORGANIZATION')).toBeInTheDocument();
    expect(screen.getByText('ada')).toBeInTheDocument();
    expect(screen.getByText('bayo')).toBeInTheDocument();

    await user.click(screen.getByText('ada'));
    expect(onUserClick).toHaveBeenCalledWith(users[0]);
  });

  it('opens the action menu without selecting the row and views details from the menu', async () => {
    const user = userEvent.setup();
    const onUserClick = vi.fn();
    render(<UserTable users={users} onUserClick={onUserClick} />);

    const firstRow = screen.getByText('ada').closest('tr') as HTMLTableRowElement;
    const menuButton = within(firstRow).getByRole('button');

    await user.click(menuButton);
    expect(onUserClick).not.toHaveBeenCalled();
    expect(screen.getByText(/view details/i)).toBeInTheDocument();
    expect(screen.getByText(/blacklist user/i)).toBeInTheDocument();
    expect(screen.getByText(/activate user/i)).toBeInTheDocument();

    await user.click(screen.getByText(/view details/i));
    expect(onUserClick).toHaveBeenCalledWith(users[0]);
    expect(screen.queryByText(/view details/i)).not.toBeInTheDocument();
  });

  it('filters by organization, username, email, phone number, date, and status', async () => {
    const user = userEvent.setup();
    render(<UserTable users={users} onUserClick={vi.fn()} />);

    fireEvent.click(document.querySelector('svg') as SVGElement);
    await user.selectOptions(document.querySelector('select') as HTMLSelectElement, 'Irorun');
    await user.type(screen.getByPlaceholderText('User'), 'bay');
    await user.type(screen.getByPlaceholderText('Email'), 'irorun');
    await user.type(screen.getByPlaceholderText('Phone Number'), '333');
    await user.type(screen.getByPlaceholderText('Date'), '2024-02-20');
    await user.selectOptions(document.querySelectorAll('select')[1], 'Pending');
    await user.click(screen.getByRole('button', { name: /filter/i }));

    expect(screen.getByText('bayo')).toBeInTheDocument();
    expect(screen.queryByText('ada')).not.toBeInTheDocument();
    expect(screen.queryByText('chi')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /reset/i }));
    expect(screen.getByText('ada')).toBeInTheDocument();
    expect(screen.getByText('chi')).toBeInTheDocument();
  });

  it('changes page size and paginates records', async () => {
    const user = userEvent.setup();
    const manyUsers = Array.from({ length: 12 }, (_, index) =>
      createUser({
        id: `user-${index}`,
        index,
        username: `user-${index}`,
        email: `user-${index}@example.com`,
      }),
    );

    render(<UserTable users={manyUsers} onUserClick={vi.fn()} />);

    await user.selectOptions(screen.getByDisplayValue('100'), '10');
    expect(screen.getByText('user-0')).toBeInTheDocument();
    expect(screen.queryByText('user-10')).not.toBeInTheDocument();

    const nextButton = screen.getAllByRole('button').at(-1) as HTMLButtonElement;
    await user.click(nextButton);

    expect(screen.getByText('user-10')).toBeInTheDocument();
    expect(screen.getByText('user-11')).toBeInTheDocument();
    expect(screen.queryByText('user-0')).not.toBeInTheDocument();
  });
});
