# Tasks: Add Firebase (Core, Analytics, Crashlytics, Messaging)

## 1. Dependencies

- [x] 1.1 Add `@react-native-firebase/app` then `@react-native-firebase/analytics`, `@react-native-firebase/crashlytics`, `@react-native-firebase/messaging` to package.json and run install (design §1)
- [x] 1.2 Confirm no peer dependency or install errors; ensure app and analytics/crashlytics/messaging are present (firebase-core, firebase-analytics, firebase-crashlytics, firebase-messaging specs)

## 2. Android native configuration

- [x] 2.1 In `android/build.gradle`, add `classpath 'com.google.gms:google-services:4.4.4'` (or current version per rnfirebase.io) in buildscript.dependencies (design §2; firebase-core spec)
- [x] 2.2 In `android/app/build.gradle`, add `apply plugin: 'com.google.gms.google-services'` after existing apply plugin lines (design §2)
- [x] 2.3 Rebuild Android (`npx react-native run-android`); confirm app runs and Firebase is configured from `android/app/google-services.json` (firebase-core spec)

## 3. iOS native configuration

- [x] 3.1 In `ios/Podfile`, inside target `tovecoApp`, add `use_frameworks! :linkage => :static` and `$RNFirebaseAsStaticFramework = true` before `use_native_modules!` (design §3; firebase-core spec)
- [x] 3.2 In `ios/tovecoApp/AppDelegate.swift`, add `import Firebase` at top and `FirebaseApp.configure()` at start of `application(_:didFinishLaunchingWithOptions:)` before React Native/window setup (design §3)
- [x] 3.3 Run `cd ios && pod install && cd ..`, rebuild iOS (`npx react-native run-ios`); confirm app runs (firebase-core spec). Add Push Notifications capability in Xcode if not present (for FCM later)

## 4. FCM hook – permissions and token

- [x] 4.1 Create `src/hooks/useFcm.ts` (create `src/hooks` if needed). Return shape: `token: string | null`, `permissionStatus`, `requestPermission`; implement platform-aware permission request and status (design §6; firebase-messaging spec – permission and token requirements)
- [x] 4.2 In useFcm: request FCM token when permissions allow; subscribe to `messaging().onTokenRefresh`; hold token in state and expose it; remove listener on unmount (firebase-messaging spec – token and lifecycle)

## 5. FCM hook – notification handlers

- [x] 5.1 In useFcm: subscribe to `messaging().onMessage` (foreground); expose a way to set foreground handler (e.g. `setForegroundHandler(cb)` using ref so handler can be updated); cleanup on unmount (firebase-messaging spec – foreground)
- [x] 5.2 In useFcm: subscribe to `messaging().onNotificationOpenedApp` for background/opened; call `messaging().getInitialNotification()` once on mount and invoke same opened handler when present; expose `setNotificationOpenedHandler(cb)`; cleanup on unmount (firebase-messaging spec – background and quit)

## 6. Wire FCM in app root

- [x] 6.1 In App (or root component inside NavigationContainer), call `useFcm()` and set notification-opened handler (e.g. no-op or placeholder that can later navigate); set optional foreground handler if needed (design §7)
- [x] 6.2 Ensure FCM token is available from the hook for backend registration (e.g. auth or device API); document in code or README that app should send token to backend when it changes (design §8; firebase-messaging spec)

## 7. Analytics and Crashlytics integration

- [x] 7.1 Add at least one Firebase Analytics call (e.g. `firebase().analytics().logEvent('app_open')` or equivalent on app mount) to verify analytics works; no new UI (firebase-analytics spec; design §5)
- [x] 7.2 Ensure Crashlytics is usable: add optional `firebase().crashlytics().recordError(error)` in a global error boundary or in one catch block so non-fatal/JS errors can be recorded (firebase-crashlytics spec; design §5)

## 8. Documentation

- [x] 8.1 Ensure Apple Developer and Firebase Console prerequisites for push (APNs key, capability, Firebase upload) are documented and discoverable – either keep in design.md or add a short SETUP.md under `openspec/changes/add-firebase-integration/` that references or copies the “Prerequisites” section from design (firebase-messaging spec; design §9)
