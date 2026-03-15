# Mobile App

React Native mobile application built with Expo.

## Setup

```bash
npm install
npm start
```

## Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS simulator
- `npm run web` - Run in web browser
- `npm run lint` - Run ESLint
- `npm run test` - Run tests

## Structure

```
mobile/
├── src/
│   ├── components/    # Reusable UI components
│   ├── screens/       # Screen components
│   ├── hooks/         # Custom React hooks
│   ├── services/      # API services
│   ├── store/         # State management
│   ├── utils/         # Utility functions
│   ├── types/         # TypeScript types
│   └── navigation/    # Navigation configuration
├── assets/
│   ├── images/        # Image assets
│   └── fonts/         # Font files
├── tests/             # Test files
├── app.json           # Expo configuration
└── package.json
```

## Requirements

- Node.js 18+
- Expo CLI
- iOS: Xcode 14+ (macOS only)
- Android: Android Studio
