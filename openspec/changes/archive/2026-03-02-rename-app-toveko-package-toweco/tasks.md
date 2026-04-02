# Tasks: Rename App to «Товеко» and Set Package to toweco.app

## 1. Display name

- [x] 1.1 Set `app_name` to `Товеко` in `android/app/src/main/res/values/strings.xml`
- [x] 1.2 Set `CFBundleDisplayName` to `Товеко` in `ios/tovecoApp/Info.plist`
- [x] 1.3 Set `displayName` to `Товеко` in `app.json`

## 2. Android package (app.toweco)

- [x] 2.1 In `android/app/build.gradle`, set `namespace "app.toweco"` and `applicationId "app.toweco"`
- [x] 2.2 Create directory `android/app/src/main/java/app/toweco/`
- [x] 2.3 Move `MainActivity.kt` and `MainApplication.kt` from `com/tovecoapp/` to `app/toweco/` and set `package app.toweco` in both files
- [x] 2.4 Remove the old package directory `android/app/src/main/java/com/tovecoapp/`
- [x] 2.5 Confirm AndroidManifest uses `.MainApplication` and `.MainActivity` (no change needed if already relative to namespace)

## 3. iOS bundle identifier

- [x] 3.1 In `ios/tovecoApp.xcodeproj/project.pbxproj`, set `PRODUCT_BUNDLE_IDENTIFIER = app.toweco` for Debug and Release (replace `org.reactjs.native.example.$(PRODUCT_NAME:rfc1034identifier)`)

## 4. Verification

- [ ] 4.1 Run Android build (`yarn android` or `./gradlew :app:assembleDebug`), install and launch; confirm app shows «Товеко» and loads
- [ ] 4.2 Run iOS build (`yarn ios` or Xcode), launch; confirm app shows «Товеко» and loads
- [x] 4.3 Confirm `MainActivity.getMainComponentName()` still matches `app.json` `name` (e.g. `tovecoApp`) so RN root component loads
