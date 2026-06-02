import { MemoryRouter, Route, Routes } from 'react-router';
import { render, type RenderOptions } from '@testing-library/react';
import type { ReactElement } from 'react';
import type { UserProps } from '../components/subComponents/Types';

export type DashboardDataUser = Omit<UserProps, 'id'> & { _id: string };

export const createUser = (overrides: Partial<UserProps> = {}): UserProps => ({
  id: 'user-1',
  index: 1,
  organization: 'Lendsqr',
  username: 'testuser',
  email: 'testuser@lendsqr.com',
  phoneNumber: '(555) 123-4567',
  dateJoined: '2024-03-14',
  status: 'Active',
  name: 'Test User',
  isActive: true,
  BVN: 1234567890,
  tier: 2,
  accountBalance: 250000,
  accountNumber: 1234567890,
  bankName: 'Access',
  age: 29,
  gender: 'Female',
  address: '1 Test Street',
  personal: {
    maritalStatus: 'Single',
    children: 'None',
    typeOfResidence: 'Apartment',
  },
  employment: {
    levelOfEducation: 'B.Sc',
    employmentStatus: 'Employed',
    sectorOfEmployment: 'Fintech',
    durationOfEmployment: 4,
    officeEmail: 'test.user@lendsqr.com',
    monthlyIncome: '100000 - 250000',
    loanRepayment: 25000,
  },
  socials: {
    twitter: '@testuser',
    facebook: 'Test User',
    instagram: '@test.user',
  },
  guarantors: [
    {
      fullName: 'Friendly Guarantor',
      phoneNumber: '(555) 987-6543',
      email: 'guarantor@example.com',
      relationship: 'Friend',
    },
  ],
  ...overrides,
});

export const createDashboardDataUser = (
  overrides: Partial<UserProps> = {},
): DashboardDataUser => {
  const { id, ...user } = createUser(overrides);

  return {
    _id: id,
    ...user,
  };
};

export const renderWithRouter = (
  ui: ReactElement,
  {
    initialEntries = ['/'],
    routeElement,
    ...renderOptions
  }: RenderOptions & { initialEntries?: string[]; routeElement?: ReactElement } = {},
) => {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      {routeElement ? (
        <Routes>
          <Route path="*" element={ui} />
          <Route path="/Dashboard" element={routeElement} />
          <Route path="/" element={<div>Login Route</div>} />
        </Routes>
      ) : (
        ui
      )}
    </MemoryRouter>,
    renderOptions,
  );
};
