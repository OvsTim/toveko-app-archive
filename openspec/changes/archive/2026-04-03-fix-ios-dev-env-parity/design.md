## Context

`react-native-config` picks the env file from `ENVFILE` during the iOS native build. Android already maps Gradle variants to `.env.dev` / `.env.prod` in `android/app/build.gradle`.

On iOS, `TowecoDEV` sets `ENVFILE=.env.dev` only on **Run** (`LaunchAction`). **Archive** uses the `TowecoDEV` configuration but does not repeat those environment variables, so `xcodebuild archive` can bake in the wrong defaults (often production). That matches “works from terminal with `ios:dev`, wrong API on TestFlight.”

The main app reads `Config.API_URL` in `src/api/client.ts`. Testers can confirm the resolved base URL from device or Metro logs via a single gated `console.log`.

## Goals / Non-Goals

**Goals:**

1. Same effective `react-native-config` output for a given variant whether the app is run from CLI, Xcode Run, or produced by Archive (TestFlight/App Store flow).
2. A single gated **`console.log`** on startup with enough env detail to confirm DEV vs PROD (at least `API_URL`; optional `APP_ENV` in `.env.*`).
3. A short matrix in this doc: entry path → scheme → configuration → intended `.env`.

**Non-Goals:**

- Replacing `react-native-config` or introducing a new secrets system.
- Android changes unless implementation audit finds a real gap.
- Long-term production telemetry; this is QA-oriented visibility (may be gated, see Decisions).

## Decisions

### 1. Make Archive builds use the same env file as Run

**Decision:** Ensure `ENVFILE` (or an equivalent mechanism `react-native-config` honors during **archive** builds) selects `.env.dev` for all DEV distribution builds and `.env.prod` for PROD distribution builds.

**Rationale:** `LaunchAction` env is not automatically applied to Archive; the bug is fixed at the layer Archive actually uses (scheme Archive env if supported, **Pre-action**, **User-defined build settings** consumed by the RN bundle script, or an explicit `export ENVFILE=...` in the bundle phase / wrapper for the relevant `CONFIGURATION`).

**Alternatives considered:**

- Rely on documentation only (“always set ENVFILE in terminal before archive”) — rejected; error-prone for TestFlight.
- Duplicate env values in Info.plist — rejected; drifts from `react-native-config` source of truth.

### 2. Diagnostics: `console.log` on startup

**Decision:** On app launch, after React Native boots, emit one gated `console.log` with non-secret diagnostics: `Config.API_URL` and optional `Config.APP_ENV` from `.env.dev` / `.env.prod`.

**Rationale:** Confirms embedded env in Console.app / Metro without blocking UX; native `Alert` was deferred.

**Gating:** Log when `APP_ENV=development` or when `API_URL` includes the dev API host; skip when `APP_ENV=production`.

### 3. PROD scheme Archive and `ENVFILE`

**Decision:** Verify `Toweco` **Archive** (`Release`) also passes `.env.prod` into the RN config step. Today `LaunchAction` sets `ENVFILE` for Run; Archive has no variables — PROD TestFlight could theoretically drift; fix both schemes in one pass.

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| Log noise on PROD | Gate by `APP_ENV` and dev URL host; skip production label. |
| Secrets in logs | Log only `API_URL` and `APP_ENV`; never dump full `Config`. |
| Xcode version differs on env injection | Validate on the Xcode version the team uses for archives; document the chosen mechanism in `tasks.md`. |
| `ENVFILE` in scheme not applied to Archive | Implement build-setting or script-based `ENVFILE` as the reliable path; scheme vars are additive if they work. |

## Migration Plan

1. Land iOS build fix; run Archive locally, install build, confirm console shows expected `API_URL` when gated.
2. Upload DEV build to TestFlight; confirm log line and network target dev backend.
3. Repeat smoke for PROD chain after PROD Archive env fix.
4. Tighten or remove diagnostic logging once env parity is stable (optional follow-up).

## Open Questions

- Do we add `APP_ENV=development` / `production` to `.env.dev` / `.env.prod` for gating and display (recommended), or infer DEV only from URL host?
- Should the log repeat on every cold start or only once per process (current: once per process)?

## Env matrix (target state)

| Entry | Scheme | Archive / Run configuration | Env file | Bundle id |
|-------|--------|------------------------------|----------|-----------|
| `npm run ios:dev` | TowecoDEV | TowecoDEV | `.env.dev` | `dev.app.toweco` |
| Xcode Run DEV | TowecoDEV | TowecoDEV | `.env.dev` | `dev.app.toweco` |
| Xcode Archive DEV → TestFlight | TowecoDEV | TowecoDEV | `.env.dev` | `dev.app.toweco` |
| `npm run ios` / Xcode PROD | Toweco | Debug / Release per scheme | `.env.prod` for prod builds | `app.toweco` |
| Xcode Archive PROD | Toweco | Release (typical) | `.env.prod` | `app.toweco` |
