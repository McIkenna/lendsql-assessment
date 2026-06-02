import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import { describe, expect, it } from 'vitest';
import Login from '../../components/Login';

const renderLogin = () =>
  render(
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Dashboard" element={<h1>Dashboard</h1>} />
      </Routes>
    </MemoryRouter>,
  );

describe('Login', () => {
  it('renders the login form and branding', () => {
    renderLogin();

    expect(screen.getByRole('heading', { name: /welcome/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /forgot password/i })).toHaveAttribute(
      'href',
      '/forgot-password',
    );
    expect(screen.getByAltText(/logo/i)).toBeInTheDocument();
    expect(screen.getByAltText(/sign in illustration/i)).toBeInTheDocument();
  });

  it('validates empty, invalid email, and short password states', async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.click(screen.getByRole('button', { name: /log in/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/fill in all fields/i);

    await user.type(screen.getByPlaceholderText(/email/i), 'bad-email');
    await user.type(screen.getByPlaceholderText(/password/i), 'secret1');
    await user.click(screen.getByRole('button', { name: /log in/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/valid email/i);

    await user.clear(screen.getByPlaceholderText(/email/i));
    await user.type(screen.getByPlaceholderText(/email/i), 'user@example.com');
    await user.clear(screen.getByPlaceholderText(/password/i));
    await user.type(screen.getByPlaceholderText(/password/i), '123');
    await user.click(screen.getByRole('button', { name: /log in/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/at least 6 characters/i);
  });

  it('toggles password visibility', async () => {
    const user = userEvent.setup();
    renderLogin();

    const password = screen.getByPlaceholderText(/password/i);
    expect(password).toHaveAttribute('type', 'password');

    await user.click(screen.getByRole('button', { name: /show password/i }));
    expect(password).toHaveAttribute('type', 'text');

    await user.click(screen.getByRole('button', { name: /hide password/i }));
    expect(password).toHaveAttribute('type', 'password');
  });

  it('navigates to the dashboard after a successful login', async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.type(screen.getByPlaceholderText(/email/i), 'user@example.com');
    await user.type(screen.getByPlaceholderText(/password/i), 'secret1');
    const loginButton = screen.getByRole('button', { name: /log in/i });
    await user.click(loginButton);

    expect(loginButton).toBeDisabled();
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /dashboard/i })).toBeInTheDocument();
    }, { timeout: 2000 });
  });
});
