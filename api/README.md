# API

REST API backend service.

## Setup

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run tests

## Structure

```
api/
├── src/
│   ├── controllers/   # Request handlers
│   ├── middleware/    # Express middleware
│   ├── routes/        # Route definitions
│   ├── services/      # Business logic
│   ├── models/        # Data models
│   ├── utils/         # Utility functions
│   └── types/         # TypeScript types
├── tests/             # Test files
└── scripts/           # Build/deployment scripts
```

## API Endpoints

Document your endpoints here.
