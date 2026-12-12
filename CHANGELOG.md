# Changelog

All notable changes to this template. Versions follow [Semantic Versioning](https://semver.org); the format follows
[Keep a Changelog](https://keepachangelog.com).

## [Unreleased]

### Added

- Expo SDK 58 / React Native 0.88 project with Expo Router, Continuous Native Generation and development builds.
- Theme contract (`AppTheme`) with light and dark themes from the same palettes, a WCAG 2.2 contrast test for every
  declared role pair, Unistyles 3 with adaptive themes and a user override.
- API client with one refresh queue, `ApiError` with codes, Zod checks on every response, user messages from codes.
- TanStack Query (retry policy, online and focus events) and Zustand stores for session and preferences.
- Tokens in `expo-secure-store`, cleared on the first launch after a reinstall.
- Build profiles and update channels `development`, `sit`, `uat`, `production`; environment chosen at run time from
  the update channel; fingerprint runtime version; remote build numbers.
- Jest (`jest-expo`) and React Native Testing Library tests, a Maestro flow on EAS Workflows, GitHub Actions checks.
- ESLint rules that block hex colours and palette imports outside `src/theme`.
