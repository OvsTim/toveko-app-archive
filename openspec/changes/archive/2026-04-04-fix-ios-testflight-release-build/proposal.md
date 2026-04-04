## Why

TestFlight builds show the correct env (e.g. `.env.dev` / `.env.prod`) but the shipped binary still behaves like a **debug** React Native build (e.g. dev-style JS bundle / tooling), while day-to-day Xcode or CLI runs should stay on the debug-oriented path. Distribution builds need **release** bundling and RN release semantics without touching which `.env` files are used.

## What Changes

- Adjust iOS “Bundle React Native code and images” (or equivalent) so **`TowecoDEV` archives** (and any other DEV distribution path to TestFlight) run `react-native-xcode.sh` in a **release** mode appropriate for App Store / TestFlight, while **local Run** (simulator/device with Metro) keeps treating `TowecoDEV` like Debug for Metro and dev workflow.
- Leave **env file selection** (`ENVFILE`, `.env.dev` / `.env.prod`) as implemented today; this change is only about **Debug vs Release** bundling and related RN behavior for archived builds.
- Update spec requirements that currently require **unconditional** `TowecoDEV` → `Debug` mapping for every invocation of the bundle phase.

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `dev-build-scripts`: Refine the “Bundle script treats TowecoDEV like Debug for Metro” requirement so it applies to **development runs**, not to **Archive / TestFlight** builds, and add (or extend) scenarios so archived DEV and PROD IPAs use **release** JS bundling while local debug runs stay unchanged.

## Impact

- `ios/Toweco.xcodeproj/project.pbxproj` (bundle phase shell that currently forces `CONFIGURATION=Debug` when `CONFIGURATION` is `TowecoDEV` — this runs on Archive too, which matches the TestFlight symptom).
- `openspec/specs/dev-build-scripts/spec.md` (delta under this change) once design picks the exact condition (e.g. archive vs run detection).

## Non-goals

- Changing which `.env` file is embedded for DEV vs PROD.
- Android build variants or Gradle tasks.
