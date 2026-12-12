# Releasing

Two ways to reach users: a **store build** (anything, including native changes and new features) and an
**over-the-air (OTA) update** (JavaScript and asset fixes only).

## Version numbers

| Number                        | Set by                                              | Example                           |
| ----------------------------- | --------------------------------------------------- | --------------------------------- |
| `version` (the store version) | The release tag, in `app.config.ts`                 | `1.2.0`                           |
| Build number                  | EAS (`appVersionSource: "remote"`, `autoIncrement`) | `57`                              |
| Runtime version               | The fingerprint of the native code                  | a hash                            |
| OTA update                    | The git tag, in the update message                  | `v1.2.1` on store version `1.2.0` |

The Settings screen shows version, build number, environment and update id.

## A store release

1. Merge the release as the branching strategy says, and tag it (`v1.2.0`). Set `version` to `1.2.0` first.
2. Build from the tag: `eas build --profile production --platform all`
3. Send the builds to TestFlight and Play internal testing: `eas submit --profile production --platform all`
4. Smoke test on real devices (the Maestro flow and a manual pass, including VoiceOver and TalkBack).
5. Release the same builds gradually: Play's staged rollout and Apple's phased release. Nothing is rebuilt.

There is no store rollback: a bad native change needs a new build and a new review.

## An OTA fix

Only when the change is JavaScript or assets and fixes something users already have. Apple guideline 2.5.2 doesn't
allow downloaded code that introduces or changes features; new features go through a store build.

1. Fix it on `hotfix/*` from the live release (live production branching strategy).
2. Publish to UAT and let QA check it: `eas update --branch uat --message "v1.2.1"`
3. Tag `v1.2.1` and merge as the branching strategy says.
4. Publish the same commit to production for some users:
   `eas update --branch production --message "v1.2.1" --rollout-percentage=10`
5. Watch crash reports for that update id, then raise the rollout to 100 % with `eas update:edit`.
6. If it goes wrong: `eas update:rollback`.

An update only reaches builds with the same fingerprint. If the fingerprint changed (a native dependency, the SDK,
a config plugin), ship a store build instead.

## Before every release (store rules as of 13 December 2026)

- Apple: built with Xcode 26 and the iOS 26 SDK; privacy manifest reasons for the listed APIs; in-app account
  deletion if the app creates accounts; a demo account for review if the app has a sign-in; new age-rating questions
  answered (from 12 January 2027).
- Google Play: target API 36; account deletion in the app and through a web link; 16 KB memory page support (updates
  without it can't be released from 1 February 2027); new personal developer accounts run a closed test with 12
  testers for 14 days before production.

Store rules change: check the Apple and Google Play pages again before each release.
