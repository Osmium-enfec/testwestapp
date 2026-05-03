# TestWest Mobile (Expo)

Frontend-only React Native app for TestWest K-12 assessment platform.

## Tech Stack
- Expo managed workflow + TypeScript
- Expo Router (file-based routes)
- Zustand + TanStack Query
- NativeWind semantic tokens
- FlashList, Victory Native, React Hook Form + Zod

## Setup
1. Install dependencies: `npm install`
2. Copy env template: `cp .env.example .env`
3. Run app: `npm run start`, `npm run ios`, `npm run android`

## Environment Variables
- `EXPO_PUBLIC_API_URL`: Backend base URL
- `EXPO_PUBLIC_USE_MOCKS`: `true` for deterministic local mocks
- `EXPO_PUBLIC_SENTRY_DSN`: Sentry DSN (optional)

## Scripts
- `npm run lint`
- `npm run typecheck`
- `npm run prebuild:check`

## EAS
- Preview: `eas build --platform ios --profile preview` and `eas build --platform android --profile preview`
- Production: `eas build --platform all --profile production`
