# Expo starter (React Native strategy)

A starting point for an iOS and Android app with Expo, built to the
[Cyber Crewz React Native app strategy](https://learn.cybercrewz.com/mobile/react-native): every folder and file
here follows one of its rules, and the comments say which.

Built and maintained by the Cyber Crewz team. Last checked against Expo SDK 58 / React Native 0.88 on 13 December 2026.

## What's inside

| Area         | What you get                                                                                                          | Strategy section                  |
| ------------ | --------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| Setup        | Expo SDK 58, Continuous Native Generation (`android/` and `ios/` are generated, not committed), development builds    | Toolchain and project setup       |
| Structure    | Routes in `src/app` (Expo Router), logic in `src/features`, one `@/*` alias                                           | Project structure                 |
| State        | TanStack Query for server data, small Zustand stores for client state                                                 | Architecture and state            |
| Theme        | Palettes → semantic roles (light and dark) → components; typed `AppTheme` contract; a WCAG contrast test; Unistyles 3 | Theme                             |
| Environments | `development`, `sit`, `uat`, `production` build profiles and update channels; fingerprint runtime version             | Environments and release channels |
| Networking   | One axios client, one `ApiError`, Zod checks on every response, user messages from error codes                        | Networking and errors             |
| Storage      | Tokens in `expo-secure-store`; a fresh install starts signed out                                                      | Local storage and secrets         |
| Testing      | Jest (`jest-expo`), React Native Testing Library, a Maestro flow on EAS Workflows                                     | Testing                           |
| CI           | GitHub Actions: typecheck, lint, format, tests, Expo Doctor                                                           | CI/CD and store release           |

## Start

You need Node.js 22.13 or later, an [Expo account](https://expo.dev) and the EAS CLI (`npm install -g eas-cli`).

1. Install and check:

   ```bash
   npm install
   npm run doctor
   ```

2. Make it yours. In `app.config.ts` set `APP_NAME`, `BASE_ID` (your bundle / package id) and `SCHEME`. In
   `src/lib/env.ts` set the API URL of each environment. In `src/theme/palettes/brand.ts` put your brand colours,
   then run `npm test`: the contrast test tells you if a role needs another shade.

3. Link the EAS project and paste the id into `EAS_PROJECT_ID` in `app.config.ts` (not a secret):

   ```bash
   eas init
   ```

4. For local development, copy `.env.example` to `.env` and set `EXPO_PUBLIC_API_URL` (on a phone, use your
   computer's network address, not `localhost`).

5. Build a development client once, install it, then start Metro:

   ```bash
   eas build --profile development --platform android
   npm start
   ```

   This app has custom native code (Unistyles), so it does not run in Expo Go.

## Everyday commands

| Command                      | What it does                                                              |
| ---------------------------- | ------------------------------------------------------------------------- |
| `npm start`                  | Metro for your development build                                          |
| `npm run check`              | Typecheck, lint, format check and tests (what CI runs, minus Expo Doctor) |
| `npm test`                   | Unit and component tests                                                  |
| `npm run doctor`             | Expo Doctor: config and dependency versions                               |
| `npx expo install <package>` | Add a package in the version that matches the SDK                         |
| `npx expo install --fix`     | Bring every package back in line after an SDK upgrade                     |

## Environments

| Git branch                     | Environment | Build profile | Update channel |
| ------------------------------ | ----------- | ------------- | -------------- |
| `feature/*`                    | local       | `development` | none           |
| `dev`                          | SIT         | `sit`         | `sit`          |
| `release/vX.Y.Z`               | UAT         | `uat`         | `uat`          |
| `main` or `production`, tagged | production  | `production`  | `production`   |

Each environment has its own app name, scheme and bundle id, so they install next to each other. The app chooses
its API from its update channel at run time (`src/lib/env.ts`), so the same over-the-air update can be tested on
`uat` and then published to `production`. Secrets never go in the app: anything with `EXPO_PUBLIC_` is readable in
the bundle; build-time secrets go in EAS environment variables with secret visibility.

How to ship a store release or an over-the-air fix: [docs/releasing.md](docs/releasing.md). How to use the theme:
[docs/theme.md](docs/theme.md).

## End-to-end tests

`.maestro/sign-in.yaml` signs in on the UAT API with a test account, checks the home screen and signs out. EAS
Workflows runs it on pull requests into `release/*` (`.eas/workflows/e2e-test-android.yml`). Give it a test
account through your CI secrets (`E2E_EMAIL`, `E2E_PASSWORD`), never a real user's.

## Backend contract

The screens expect `POST /auth/login` and `POST /auth/refresh` (both return `{ accessToken, refreshToken }`) and
`GET /me` (`{ id, name, email }`). Error bodies may carry `message` and `fields`. Change the schemas in
`src/features/*/api.ts` and `src/api/errors.ts` to match your API.

## Changelog and versions

Versions follow SemVer from the release tag; see [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, Copyright (c) 2026 Cyber Crewz E-Solution (Pvt) Ltd. The project scaffold generated by `create-expo-app`
keeps Expo's copyright notice. See [LICENSE](LICENSE).
