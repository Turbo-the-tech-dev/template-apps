# Web Application

Main web application built with React + Vite.

## Setup

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` - Start development server (port 3000)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run tests
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage

## Structure

```
web/
├── src/
│   ├── components/    # Reusable UI components
│   ├── pages/         # Page components
│   ├── hooks/         # Custom React hooks
│   ├── services/      # API services
│   ├── store/         # State management (Zustand)
│   ├── utils/         # Utility functions
│   ├── types/         # TypeScript types
│   ├── styles/        # Global styles
│   └── layouts/       # Layout components
├── public/            # Static assets
├── tests/             # Test files
├── __tests__/         # Integration tests
├── index.html         # HTML entry point
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Features

- React 18 with TypeScript
- Vite for fast builds
- React Query for data fetching
- Zustand for state management
- React Router for navigation
- ESLint for code quality
- Vitest for testing
