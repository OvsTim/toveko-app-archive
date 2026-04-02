## Context

The app currently targets only one production-like environment:

- Android: `android/app/build.gradle` sets `applicationId "app.toweco"` and uses only `debug` / `release` build types (no product flavors).
- iOS: `ios/Toweco.xcodeproj` sets `PRODUCT_BUNDLE_IDENTIFIER = app.toweco` for both Debug and Release, and `ios/Toweco/Info.plist` uses a static `CFBundleDisplayName` value (`Товеко`).
- Network: `src/api/client.ts` hardcodes the base URL `https://app.toweco.ru/api/v1/app`.
- Firebase: native config is single-environment today:
  - Android `android/app/google-services.json`
  - iOS `ios/Toweco/GoogleService-Info.plist`

The DEV variant must be able to:

- Co-install with PROD on the same device (different app/bundle id).
- Point API calls to a DEV backend.
- Use the correct Firebase project config for DEV.

## Goals / Non-Goals

**Goals:**

1. Add a `DEV` build variant for both Android and iOS with:
   - App id: `dev.app.toweco`
   - App name: `Товеко DEV`
2. Use `react-native-config` and `.env.dev` / `.env.prod` to supply `API_URL` to JS.
3. Ensure Firebase uses DEV native configuration when building DEV (and PROD when building PROD).
4. Add `package.json` scripts for running/building DEV on both platforms.

**Non-Goals:**

- Add additional environments beyond PROD/DEV (e.g. staging).
- Change authentication or network request behavior besides selecting the correct base URL.
- Automate uploading Firebase credentials into Firebase Console; only native file selection/build integration is in scope.

## Decisions

### 1. API base URL source of truth (`react-native-config`)

Decision: replace the hardcoded URL in `src/api/client.ts` with an env var read from `react-native-config` (JS reads `Config.API_URL`).

Why: build-time switching should not require code changes when switching environments; it should be driven by build variant + `.env.*` files.

Alternative considered: keeping multiple hardcoded base URLs and selecting via build-time constants in code.
Rejected because it couples code changes with environment switching and makes it harder to test/manage.

### 2. Android: product flavors for DEV vs PROD

Decision: implement Android product flavors:

- Use a flavor dimension `env`.
- Create flavors:
  - `prod` → `applicationId "app.toweco"`, app_name `Товеко`
  - `dev` → `applicationId "dev.app.toweco"`, app_name `Товеко DEV`

Also keep the Kotlin package namespace as-is (`namespace "app.toweco"`) to avoid moving native source files.

Why: the requirement is a specific DEV app id (`dev.app.toweco`); product flavors allow this while preserving existing native source layout.

Alternative considered: using `applicationIdSuffix ".dev"` while keeping `app.toweco` as base.
Rejected because the resulting application id would not match the requested `dev.app.toweco`.

### 3. Android: `react-native-config` env file selection per flavor

Decision: set `project.ext.envConfigFiles` to map flavor names to env files:

- `prod` → `.env.prod`
- `dev` → `.env.dev`

And apply `dotenv.gradle` from `react-native-config`.

Why: it makes `Config.API_URL` deterministic for each flavor without relying on external command env vars.

Alternative considered: only rely on `ENVFILE` environment variable in scripts.
Rejected because it is easier to forget and causes “it builds but points to the wrong backend” failures.

### 4. Android: Firebase native config selection

Decision: store Firebase config files per flavor using Android source sets:

- `android/app/src/prod/google-services.json`
- `android/app/src/dev/google-services.json`

And move (or copy) the existing `android/app/google-services.json` into `src/prod/` so PROD remains functional.

Why: `com.google.gms.google-services` automatically picks the correct file based on the active flavor’s source set.

### 5. iOS: separate DEV identity via Xcode build configuration/scheme

Decision: add a DEV build configuration/scheme in `ios/Toweco.xcodeproj` such that:

- DEV `PRODUCT_BUNDLE_IDENTIFIER` becomes `dev.app.toweco`
- DEV `PRODUCT_NAME` becomes `Товеко DEV`

To make the app display name follow the build variant reliably, update `ios/Toweco/Info.plist`:

- Change `CFBundleDisplayName` from a static string (`Товеко`) to `$(PRODUCT_NAME)`

Why: the current iOS display name is static in `Info.plist`; this would otherwise require duplicate Info.plist files or manual editing.

Alternative considered: keep Info.plist static and swap it during build with a script.
Rejected because it creates more moving parts than aligning with Xcode build variables.

### 6. iOS: `react-native-config` env file selection

Decision: use `.env.dev` / `.env.prod` and ensure the DEV run/build scripts pass `ENVFILE=.env.dev` (and PROD passes `.env.prod` or leaves default).

Why: `react-native-config` uses env-file selection for iOS; scripts provide a repeatable mechanism to choose the correct `.env` at build time.

Additional detail: when running directly from Xcode (without `package.json` scripts), the `Toweco` / `TowecoDEV` schemes SHALL set `ENVFILE` in the Run environment so `Config.API_URL` is deterministic.

Additional detail: the shared `TowecoDEV` scheme’s **Archive** action SHALL use the `TowecoDEV` build configuration. If it uses `Release`, archives keep the PROD bundle identifier (`app.toweco`) even though the scheme name suggests DEV.

### 7. iOS: Firebase native config selection (manual upload friendly)

Decision: create a folder structure for Firebase plists so you can paste files manually:

- `ios/Toweco/Firebase/prod/GoogleService-Info.plist`
- `ios/Toweco/Firebase/dev/GoogleService-Info.plist`

Then add a small Xcode build phase “Copy Firebase config for build variant” that:

- Detects whether the current build is DEV (based on configuration/scheme name or a custom build setting).
- Copies the matching plist into the existing path already referenced by the project:
  - `ios/Toweco/GoogleService-Info.plist`

Why: the Xcode project currently references `Toweco/GoogleService-Info.plist`. Copying to that path avoids large PBX project rewiring.

### 8. iOS: custom configuration name vs React Native / CocoaPods scripts

`react-native-xcode.sh` keys off `CONFIGURATION` containing `Debug` to skip simulator bundling and to write Metro host hints for devices. CocoaPods generates a separate `Pods-Toweco.towecodev.xcconfig` for `TowecoDEV`, often with `-DNDEBUG`, which makes React Native compile with `RCT_DEV=0` (no dev menu) while Metro still serves JS.

Decision:

- Add a **project-level** `TowecoDEV` configuration mirroring project `Debug` so workspace builds stay coherent with the app target’s `TowecoDEV` and Pods.
- In the “Bundle React Native code and images” phase, temporarily map `TowecoDEV` → `Debug` **only for** invoking `react-native-xcode.sh`, leaving Xcode’s real `CONFIGURATION_BUILD_DIR` unchanged.
- In `Podfile` `post_install`, rewrite `Pods-Toweco.towecodev.xcconfig` after generation: append `DEBUG=1` to `GCC_PREPROCESSOR_DEFINITIONS` and strip ` -DNDEBUG` from compiler flags so `RCTDefines.h` enables dev tooling for that configuration.

## Risks / Trade-offs

1. [Risk] iOS Xcode project modifications are verbose and may cause merge conflicts.
   → Mitigation: keep changes minimal (add only DEV configuration/scheme + Info.plist variable substitution + one build script).

2. [Risk] Changing iOS `CFBundleDisplayName` to `$(PRODUCT_NAME)` depends on correct `PRODUCT_NAME` in both PROD and DEV.
   → Mitigation: update PROD `PRODUCT_NAME` to `Товеко` to preserve current display name.

3. [Risk] Android flavor changes may affect install/build task names.
   → Mitigation: verify task names for DEV release in gradle during implementation and mirror them in `package.json` scripts.

4. [Risk] Firebase mis-selection leads to runtime failures (analytics/messaging not behaving as expected).
   → Mitigation: add a quick manual verification step in tasks (confirm correct bundle id + confirm Firebase config file copied/picked).

5. [Risk] Environment selection might not work if `react-native-config` env mapping or scheme ENVFILE is wrong.
   → Mitigation: after implementation, verify `Config.API_URL` in DEV builds via a temporary debug log or a deterministic runtime screen value.

## Migration Plan

1. Add `react-native-config` dependency and initial integration scaffolding.
2. Create root env files:
   - `.env.prod` with `API_URL=https://app.toweco.ru/api/v1/app`
   - `.env.dev` with `API_URL=https://dev.app.toweco.ru/api/v1/app`
3. Android:
   - Add flavors `prod` and `dev` and wire `react-native-config` env file mapping.
   - Add per-flavor Firebase file locations and move existing PROD file into `src/prod/`.
4. iOS:
   - Add DEV Xcode configuration/scheme with `PRODUCT_BUNDLE_IDENTIFIER=dev.app.toweco` and `PRODUCT_NAME=Товеко DEV`.
   - Update `Info.plist` to use `$(PRODUCT_NAME)` for `CFBundleDisplayName`.
   - Add build-phase script to copy DEV vs PROD `GoogleService-Info.plist` into `ios/Toweco/GoogleService-Info.plist`.
5. JS:
   - Update `src/api/client.ts` to use `Config.API_URL`.
6. Add/update `package.json` scripts for `android:dev`, `android:dev:apk`, `android:dev:aab`, `ios:dev`.

Rollback:
Revert the OpenSpec change (flavor/scheme additions, env config integration, and native Firebase selection scripts). PROD builds should remain unchanged when the PROD mapping is correctly wired.

## Open Questions

1. What exact Xcode scheme name do you want for DEV (e.g. `TowecoDEV`, `Toweco - DEV`, etc.)? This impacts `package.json` `ios:dev` script flags.
2. For Firebase iOS copying: should the build script detect DEV via `$CONFIGURATION`, `$SCHEME_NAME`, or a custom `DEV` build setting? (We can use whichever is easiest once we implement.)
3. Confirm whether your `.env.prod` / `.env.dev` should include only `API_URL` or additional variables (if more env vars are planned later, we can extend mapping now).

