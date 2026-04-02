# Design: Add Firebase (Core, Analytics, Crashlytics, Messaging)

## Context

- **Current state:** React Native CLI project (no Expo). No Firebase packages. Config files are already in place: `android/app/google-services.json`, `ios/tovecoApp/GoogleService-Info.plist`. App entry: `index.js` → `App`; iOS uses `AppDelegate.swift` (React Native 0.83 style with `RCTReactNativeFactory`).
- **Constraints:** Follow [React Native Firebase](https://rnfirebase.io/) installation for React Native CLI only. No Expo config plugins. Existing structure: `src/` with components, screens, navigation, services, utils, types; path aliases (e.g. `@components/`, `@screens/`).
- **Stakeholders:** Anyone setting up a new environment or enabling push must be able to complete Apple/Google and Firebase Console steps from documentation.

## Goals / Non-Goals

**Goals:**

- Firebase Core, Analytics, Crashlytics, and Messaging integrated and usable from app code.
- Native configuration correct for Android (Gradle + google-services) and iOS (static frameworks + `FirebaseApp.configure()` in AppDelegate).
- One FCM hook that handles permissions (platform-aware), FCM token (get + refresh), and notification handling in foreground, background, and quit.
- Documented Apple Developer and Firebase Console steps for push (APNs, capabilities) so setup is reproducible.

**Non-Goals:**

- Firebase Auth, Firestore, or other products; in-app notification UI design; server-side FCM send implementation; Expo or web Firebase setup.

## Decisions

### 1. Package install order and location

- **Choice:** Install `@react-native-firebase/app` first, then `@react-native-firebase/analytics`, `@react-native-firebase/crashlytics`, `@react-native-firebase/messaging`. All as production dependencies. No separate “firebase” wrapper package; app code imports from `@react-native-firebase/*` or from our own hook/service where we abstract.
- **Rationale:** RN Firebase docs require app module before any other; keeping direct deps keeps versions explicit and avoids an extra abstraction layer for the SDK itself.

### 2. Android native changes

- **Choice:** In root `android/build.gradle`: add `classpath 'com.google.gms:google-services:4.4.4'` (or current recommended version per rnfirebase.io) inside `buildscript.dependencies`. In `android/app/build.gradle`: add `apply plugin: 'com.google.gms.google-services'` after the existing apply plugin lines. Leave `google-services.json` at `android/app/google-services.json`.
- **Rationale:** Standard RN Firebase Android setup; config file path is already correct.

### 3. iOS native changes

- **Choice:** In `ios/Podfile`: inside the `target 'tovecoApp'` block, add `use_frameworks! :linkage => :static` and `$RNFirebaseAsStaticFramework = true` before `use_native_modules!` (or before `use_react_native!` per current RN Firebase iOS docs). Run `pod install`. In `ios/tovecoApp/AppDelegate.swift`: at top add `import Firebase`; at the start of `application(_:didFinishLaunchingWithOptions:)` add `FirebaseApp.configure()` before any React Native or window setup.
- **Alternative:** Conditional `use_frameworks!` only when Firebase is present — adds complexity; we commit to Firebase for this app.
- **Rationale:** firebase-ios-sdk v9+ requires static frameworks; AppDelegate bootstrap is required so the default app is initialized before any JS Firebase usage.

### 4. JS-side “initialization”

- **Choice:** No explicit `initializeApp()` in JS for native. Rely on native config (google-services.json / GoogleService-Info.plist) and `FirebaseApp.configure()` in AppDelegate. In JS, only import and use `firebase().analytics()`, `crashlytics()`, `messaging()` etc. Optionally ensure first touch to Firebase happens after app mount (e.g. from root component or a small bootstrap effect) so ordering is clear.
- **Rationale:** Matches firebase-core spec: native config only on Android/iOS; no dynamic config object for default app.

### 5. Where Analytics and Crashlytics are used

- **Choice:** No central “Firebase init” module in JS. Analytics: call `firebase().analytics().logEvent(...)` (and optional `logScreenView`) from wherever makes sense (e.g. navigation listener, controller hooks, services). Crashlytics: ensure module is linked (no extra init call required); use `firebase().crashlytics().recordError(error)` (or equivalent) from a global error handler or in catch blocks. No new screens or dedicated “analytics/crashlytics” files beyond thin helpers if we want (e.g. `logScreenView(screenName)`).
- **Rationale:** Specs say no UI for analytics/crashlytics; integration-only. Keeping calls at call sites keeps ownership clear; we can add a small `src/services/analytics.ts` later if we want a single API surface.

### 6. FCM hook: name, location, and API shape

- **Choice:** One hook: `useFcm` (or `useFirebaseMessaging`). Location: `src/hooks/useFcm.ts` (or under `src/services/` if we treat it as a service; hooks folder is better for a hook). Return shape (conceptual): `{ token: string | null, permissionStatus, requestPermission, setForegroundHandler, setNotificationOpenedHandler }` plus handling of initial notification. Token updated via `messaging().onTokenRefresh`; permission status via platform APIs (iOS: `requestPermission` + local state; Android: `requestPermission` and/or check). Foreground: `messaging().onMessage`; background/opened: `messaging().onNotificationOpenedApp` and `messaging().getInitialNotification()` on app start. Hook subscribes in `useEffect` and cleans up on unmount (remove listeners).
- **Alternatives:** Two hooks (e.g. `useFcmToken` + `useFcmNotifications`) — splits token vs notifications but forces consumers to coordinate; one hook keeps a single place for all FCM concerns. Handler passed as options vs. setter functions — setter functions allow updating handler without re-running the whole effect and avoid stale closures if we store handler in a ref.
- **Rationale:** Single entry point for FCM (per spec); lifecycle and platform differences stay inside the hook; callers get token + permission + ability to set handlers.

### 7. Who subscribes to FCM and sets handlers

- **Choice:** Root component (e.g. `App.tsx`) or a single “FCM provider” component mounts and calls `useFcm()`. That component (or a child that has access to navigation) sets the foreground and notification-opened handlers (e.g. navigate to a screen, refresh). Initial notification is read once on mount (e.g. in the same hook or in root) and handled (e.g. same handler as “opened”). Token is exposed from the hook so another part of the app (e.g. auth flow or settings) can send it to the backend.
- **Rationale:** Notification handling often needs navigation; root has (or can get) access to navigation. Token registration with backend can stay in auth/settings and just read token from hook or from a store the hook updates.

### 8. FCM hook and token persistence

- **Choice:** Hook exposes current token in state; optionally the app (e.g. auth store or a dedicated effect) persists token to backend when it changes. We do not require the hook to persist token to AsyncStorage or to call the backend — only to expose token and refresh. Backend registration is app responsibility.
- **Rationale:** Keeps hook focused on FCM SDK concerns; backend contract (when/how to register token) can vary.

### 9. Apple Developer and Firebase Console documentation

- **Choice:** Add a “Prerequisites” or “Setup” section in this change (e.g. in design or in a README under `openspec/changes/add-firebase-integration/` or in project docs) that lists step-by-step: (1) Apple Developer: enable Push Notifications capability for the app, create APNs key (or certificate) in Certificates, Identifiers & Profiles. (2) Firebase Console: Project → Project settings → Cloud Messaging → iOS app → Upload APNs key (or certificate). (3) Android: if needed, ensure Firebase project has the Android app added and `google-services.json` matches. No automation of these steps; documentation only.
- **Rationale:** firebase-messaging spec requires console prerequisites to be documented; design is the right place for the “how” so tasks can reference it.

## Prerequisites: Apple and Firebase Console (for push)

These steps are required for FCM to deliver push notifications to the iOS app. They do not affect build or Analytics/Crashlytics.

**Apple Developer**

1. In [Apple Developer](https://developer.apple.com/) → Certificates, Identifiers & Profiles → Identifiers, select the app’s identifier (e.g. `com.yourcompany.tovecoApp`) and enable **Push Notifications**.
2. Create an APNs key: Keys → Create a key, enable **Apple Push Notifications service (APNs)**, then download the `.p8` key and note the Key ID and Team ID. (Alternatively use an APNs certificate; key is recommended.)
3. In Xcode, open the project and ensure the app target has the **Push Notifications** capability enabled (signing & capabilities).

**Firebase Console**

1. [Firebase Console](https://console.firebase.google.com/) → your project → Project settings (gear) → Cloud Messaging.
2. Under “Apple app configuration”, select the iOS app (or add it by bundle ID).
3. Upload the APNs key: provide the `.p8` file, Key ID, and Team ID (and Bundle ID if prompted). Save.

**Android**

- Ensure the Firebase project has the Android app registered with the same package name as in `android/app/build.gradle` and that `google-services.json` is the one downloaded for that app. No extra FCM-specific step usually needed for basic push.

## Risks / Trade-offs

- **Static frameworks on iOS** → Can conflict with other native modules that assume dynamic linking. Mitigation: follow RN Firebase docs; if a conflict appears, document the other module and consider version or build tweaks.
- **FCM handler in root** → Root component must have (or get) navigation ref to route from notification. Mitigation: pass navigation ref or use a global navigator ref / event bus if we don’t want to pass ref down; keep handler logic minimal (e.g. emit event that a screen listens to).
- **Token refresh** → If app doesn’t re-register token with backend on refresh, server might send to an old token. Mitigation: hook exposes token and onTokenRefresh; app (or a single effect in root) sends updated token to backend when it changes.
- **Background/quit handling** → Behavior differs by OS and user action (tap vs. receive). Mitigation: use `onNotificationOpenedApp` and `getInitialNotification()` per RN Firebase docs; document in hook or design that “opened” is the main case for navigation.

## Migration Plan

1. **Dependencies:** Add the four `@react-native-firebase/*` packages; no removal of existing deps.
2. **Android:** Edit root and app `build.gradle`; keep existing `google-services.json` in place. Rebuild.
3. **iOS:** Edit Podfile and AppDelegate; run `pod install`; rebuild. Ensure Push Notifications capability is added in Xcode if not already.
4. **JS:** Add FCM hook under `src/hooks/useFcm.ts` (or chosen path). Wire hook in root component; add optional analytics/crashlytics call sites as needed. No breaking changes to existing screens until they opt in (e.g. to send token or handle notification).
5. **Docs:** Add or link Apple/Firebase Console steps (e.g. from this design or a short SETUP.md in the change or project).
6. **Rollback:** Revert native edits and package.json; remove hook and any Firebase imports; rebuild. Config files can stay.

## Open Questions

- **Navigator ref for notification routing:** Prefer passing `navigationRef` into the hook/root, or a global ref / event emitter? To be decided when implementing the root handler.
- **Analytics screen naming:** Whether to log screen views from React Navigation’s state or from each screen; and naming convention (e.g. screen name vs. route name). Can be decided at first analytics integration.
- **Crashlytics JS errors:** Whether to attach a global ErrorHandler that calls `recordError` for unhandled JS errors, or only in selected catch blocks. Spec allows both; implementation can choose.
