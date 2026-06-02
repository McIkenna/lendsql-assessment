# LendSQL Assessment Dashboard

A React + TypeScript + Vite application that implements a user management dashboard with login, search, filtering, pagination, and detailed user views.

## Overview

This project is a dashboard application built for a lending platform assessment. It includes:

- A login screen
- A dashboard layout with sidebar navigation
- Search input and search button support in the header
- User statistics cards
- A user table with pagination and row actions
- A filter modal for user table columns
- A user detail page
- Sass-based styling with CSS modules and shared variables

## Key Features

- `Header` search input and search button callbacks
- `Sidebar` navigation with active item tracking
- `StatCard` summaries for dashboard metrics
- `UserTable` data table with paginated results and action menu
- `UserFilterModal` for filtering by organization, username, email, date, phone number, and status
- `UserDetail` view for a selected user

## Technology Stack

- React 19
- TypeScript
- Vite
- Sass / SCSS
- React Router v7
- React Icons
- Vitest + Testing Library
- ESLint

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open the URL shown in the terminal to view the app.

## Build

```bash
npm run build
```

## Preview

```bash
npm run preview
```

## Testing

Run the full test suite:

```bash
npm run test
```

Run tests in watch mode:

```bash
npm run test:watch
```

## Folder Structure

```
/src
  /assets
    dashboard_data.json
    navItems.json
    statsData.json
    images and icons
  /components
    Dashboard.tsx
    Login.tsx
    /subComponents
      Header.tsx
      Sidebar.tsx
      StatCard.tsx
      UserTable.tsx
      UserDetail.tsx
      UserFilterModal.tsx
      Types.tsx
  /css
    _variables.scss
    Dashboard.scss
    Login.scss
    Header.module.scss
    Sidebar.module.scss
    StatCard.module.scss
    UserTable.module.scss
    UserDetail.module.scss
    UserFilterModal.module.scss
    global.scss
  main.tsx
  App.tsx

/test
  component tests for Dashboard, Login, Header, Sidebar, StatCard, UserDetail, UserFilterModal, UserTable
```

## Application Flow

1. **Login Page**: users land on a login screen and sign in.
2. **Dashboard**: after login, users access the main dashboard layout.
3. **Header Search**: the header allows typing search text and clicking the search button.
4. **User Table**: dashboard displays users with pagination and row details.
5. **Filtering**: users can open the filter modal and apply filters across multiple fields.
6. **Detail Page**: selecting a user opens detailed profile information.

## Component Highlights

- `Dashboard.tsx` manages application state, user selection, search input, and filtered user results.
- `Header.tsx` exposes `onSearchChange` and `onSearchClicked` callbacks.
- `UserTable.tsx` renders paginated rows, supports status styling, and contains row action menus.
- `UserFilterModal.tsx` provides filter inputs and reset functionality.
- `UserDetail.tsx` shows a selected user's profile and allows returning to the user list.

## Notes

- Styles are organized into shared Sass variables and modular SCSS files.
- The application is designed for fast local development using Vite.
- Tests use Vitest and React Testing Library for component coverage.

## Scripts

- `npm run dev` — start local development server
- `npm run build` — compile TypeScript and build production bundle
- `npm run preview` — preview production build
- `npm run lint` — run ESLint
- `npm run test` — run unit tests
- `npm run test:watch` — run tests in watch mode

