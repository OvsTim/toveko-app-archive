## Why

The DEV iOS build still talks to the production API in some workflows. That breaks backend separation and makes TestFlight verification unreliable. We need visible confirmation of which env is embedded and we need iOS build paths (CLI, Xcode Run, Archive/TestFlight) to consistently apply the same `.env` files that Android variants already do.

## What Changes

- Add **runtime diagnostics**: one **`console.log`** at startup with `react-native-config` values (e.g. `API_URL`, optional `APP_ENV`) for DEV-oriented builds so testers can verify the bundle in device logs without a native modal.
- **Fix iOS env injection** wherever `ENVFILE` is missing or wrong:
  - Ensure **Archive** (and thus TestFlight) for the DEV scheme uses `.env.dev`, matching Run — today `ENVFILE` may only be set on **Launch**, so archives can fall back to production.
  - Re-check **CLI** (`npm run ios:dev`): `ENVFILE` and scheme stay aligned with `.env.dev`.
  - Re-check **Xcode Run** for `TowecoDEV` vs `Toweco` so scheme and configurations cannot drift from the intended file.
- Document the matrix (command + scheme + configuration → `.env`) in the change design so future scheme edits keep parity.

**Non-goals**

- Redesigning secrets management or moving off `react-native-config`.
- Changing Android variant behavior unless a concrete gap is found during audit.

## Capabilities

### New Capabilities

- `runtime-env-diagnostics`: App emits a gated startup log line with the effective env (at least `API_URL` / optional `APP_ENV` from `react-native-config`) so QA can confirm DEV vs PROD from console output.

### Modified Capabilities

- `dev-build-scripts`: Extend requirements so **Archive** and distribution (e.g. TestFlight) for the DEV iOS scheme embed the same `react-native-config` inputs as local Run (`.env.dev`), and PROD archives embed `.env.prod`; CLI and Xcode Run remain explicitly covered.

## Impact

- **JS**: Small startup hook for the diagnostic `console.log`; typings for `react-native-config` if new keys are exposed.
- **iOS**: Xcode schemes / build phases / `ENVFILE` for **Archive** and any scripts that read env at build time; possible `xcscheme` edits for `TowecoDEV` (and verify `Toweco` PROD path).
- **Docs / OpenSpec**: Delta under `openspec/changes/fix-ios-dev-env-parity/specs/dev-build-scripts/spec.md` and new `specs/runtime-env-diagnostics/spec.md`.
- **QA**: TestFlight DEV builds should log dev `API_URL` when gating allows; production chain unchanged except where mis-embedded env is corrected.
