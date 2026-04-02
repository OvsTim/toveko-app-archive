# Proposal: Add Firebase (Core, Analytics, Crashlytics, Messaging)

## Why

The app needs Firebase for analytics, crash reporting, and push notifications. Adding the official React Native Firebase stack ([rnfirebase.io](https://rnfirebase.io/)) gives us event tracking, Crashlytics, and Cloud Messaging with a single, well-supported SDK. Doing it now establishes the foundation before building features that depend on push or crash visibility.

## What Changes

- **Native setup**: Wire React Native Firebase into the existing React Native CLI project. Firebase apps and config files (`google-services.json`, `GoogleService-Info.plist`) are already in place; we add Gradle/Podfile and AppDelegate bootstrap as required by the docs.
- **Packages**: Add `@react-native-firebase/app` (core), `@react-native-firebase/analytics`, `@react-native-firebase/crashlytics`, and `@react-native-firebase/messaging`. No Expo; follow React Native CLI installation only.
- **Analytics**: Integrate Firebase Analytics (log events, optional screen tracking). No new UI; usage from app code as needed.
- **Crashlytics**: Integrate Crashlytics so native and JS crashes are reported. No new UI; ensure initialization and optional non-fatal logging.
- **Cloud Messaging**: Integrate FCM for push. Provide a single custom hook that:
  - Handles **permissions** in a platform-aware way (iOS vs Android).
  - Exposes **FCM token** (request + receive) so the app can send it to the backend.
  - Handles **incoming notifications** in foreground, background, and quit (terminated) states so the app can react (e.g. navigate, refresh) where applicable.
- **Docs and prep**: Document any required Apple Developer / Firebase Console steps (e.g. APNs key, capabilities) so setup is reproducible.

**Non-goals:** Auth, Firestore, or other Firebase products; in-app notification UI design; server-side FCM send implementation (only client-side receive and token).

## Capabilities

### New Capabilities

- **firebase-core**: React Native Firebase app module and native configuration. Android: `google-services` plugin and `google-services.json` path. iOS: `use_frameworks! :linkage => :static`, `FirebaseApp.configure()` in AppDelegate. React Native CLI only; no Expo. Reference: [rnfirebase.io](https://rnfirebase.io/).
- **firebase-analytics**: Firebase Analytics integration—initialization and usage from app code (log events, optional screen tracking). No new screens; integration points and any app-level wiring.
- **firebase-crashlytics**: Firebase Crashlytics integration—initialization, native crash reporting, and optional non-fatal / JS error reporting. No new screens.
- **firebase-messaging**: Cloud Messaging (FCM) integration and a custom hook. Hook responsibilities: (1) platform-aware permission request and status, (2) FCM token retrieval and updates (expose token for backend), (3) handlers for incoming remote notifications in foreground, background, and quit (terminated) states. Spec defines hook API, subscription lifecycle, and platform differences (e.g. iOS vs Android permissions). Apple/Google console prerequisites (e.g. APNs, capabilities) are noted where they affect behavior.

### Modified Capabilities

- None.

## Impact

- **Dependencies:** Add `@react-native-firebase/app`, `@react-native-firebase/analytics`, `@react-native-firebase/crashlytics`, `@react-native-firebase/messaging`.
- **Native:** Android `build.gradle` (project + app) and iOS `Podfile` + AppDelegate (Swift or ObjC per current project). Config files already present at `android/app/google-services.json` and `ios/tovecoApp/GoogleService-Info.plist`.
- **Code:** New or updated app bootstrap to initialize Firebase; optional analytics/crashlytics call sites; new hook (e.g. `useFcm` or `useFirebaseMessaging`) and any small wiring in root component for token and notification listeners.
- **Prep:** Apple Developer (APNs key/certificate, push capability) and Firebase Console (e.g. APNs upload) steps documented so anyone can complete setup.
