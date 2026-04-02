## 1. Environment & Dependencies

- [x] 1.1 Add `react-native-config` to `package.json`
- [x] 1.2 Create root `.env.prod` with `API_URL=https://app.toweco.ru/api/v1/app`
- [x] 1.3 Create root `.env.dev` with `API_URL=https://dev.app.toweco.ru/api/v1/app`
- [x] 1.4 Update `.gitignore` to exclude `.env.*` files from version control

## 2. JS API Client (switch by `API_URL`)

- [x] 2.1 Update `src/api/client.ts` to use `react-native-config` value `API_URL` for `baseURL`
- [x] 2.2 Add/adjust a focused unit test to verify API client baseURL comes from `Config.API_URL`

## 3. Android: DEV Build Variant + Firebase

- [x] 3.1 Modify `android/app/build.gradle` to add product flavors `prod` and `dev`
- [x] 3.2 Set `prod` applicationId to `app.toweco` and `dev` applicationId to `dev.app.toweco`
- [x] 3.3 Set Android app name per flavor so PROD shows `Товеко` and DEV shows `Товеко DEV`
- [x] 3.4 Configure `react-native-config` `envConfigFiles` mapping for `prod` / `dev` flavors
- [x] 3.5 Create Firebase folder structure for manual upload:
  - [x] 3.5.1 Create `android/app/src/prod/` and `android/app/src/dev/`
  - [x] 3.5.2 Move/copy existing `android/app/google-services.json` into `android/app/src/prod/google-services.json`
  - [x] 3.5.3 Leave a placeholder `android/app/src/dev/google-services.json` for manual DEV upload
- [x] 3.6 Run `./gradlew :app:assembleDevDebug` and `./gradlew :app:assembleProdDebug` to verify both variants build

## 4. iOS: DEV Build Variant + Firebase

- [x] 4.1 Update `ios/Toweco.xcodeproj` to add a DEV build configuration/scheme
- [x] 4.2 Set DEV `PRODUCT_BUNDLE_IDENTIFIER` to `dev.app.toweco`
- [x] 4.3 Set DEV app display name to `Товеко DEV` via Xcode build settings (e.g. `PRODUCT_NAME`)
- [x] 4.4 Update `ios/Toweco/Info.plist` so `CFBundleDisplayName` uses `$(PRODUCT_NAME)`
- [x] 4.5 Ensure Xcode scheme run environment sets `ENVFILE`:
  - `Toweco` scheme → `.env.prod`
  - `TowecoDEV` scheme → `.env.dev`
- [x] 4.6 Create Firebase folder structure for manual upload:
  - [x] 4.6.1 Create `ios/Toweco/Firebase/prod/` and `ios/Toweco/Firebase/dev/`
  - [x] 4.6.2 Keep current `ios/Toweco/GoogleService-Info.plist` as the PROD source initially
  - [x] 4.6.3 Leave a placeholder `ios/Toweco/Firebase/dev/GoogleService-Info.plist` for manual DEV upload
- [x] 4.7 Add an iOS build-phase script that copies the correct plist into `ios/Toweco/GoogleService-Info.plist` based on DEV vs PROD configuration
- [x] 4.8 Run an iOS DEV build (simulator) to verify bundle id + Firebase config copying
- [x] 4.9 Add project-level `TowecoDEV` configuration; map Bundle RN script and `Podfile` post_install for Metro + `RCT_DEV` (see design §8)
- [x] 4.10 Set `TowecoDEV` scheme **Archive** build configuration to `TowecoDEV` (not `Release`)

## 5. Package Scripts for DEV

- [x] 5.1 Add `android:dev` script to run DEV flavor with `ENVFILE=.env.dev`
- [x] 5.2 Add `android:dev:apk` script to build DEV release APK (e.g. `assembleDevRelease`)
- [x] 5.3 Add `android:dev:aab` script to build DEV release AAB (e.g. `bundleDevRelease`)
- [x] 5.4 Add `ios:dev` script to run DEV scheme/config with `ENVFILE=.env.dev`

## 6. Manual Verification Checklist

- [x] 6.1 Verify installed Android DEV app name is `Товеко DEV` and app id is `dev.app.toweco`
- [x] 6.2 Verify installed iOS DEV app name is `Товеко DEV` and bundle id is `dev.app.toweco`
- [x] 6.3 Verify DEV app calls `https://dev.app.toweco.ru/api/v1/app` (confirm via networking logs or temporary debug marker)
- [x] 6.4 Verify Firebase events use the DEV project (e.g. analytics/crash logs appear in DEV Firebase)
