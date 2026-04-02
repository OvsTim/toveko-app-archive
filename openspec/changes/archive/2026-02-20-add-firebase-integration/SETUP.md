# Firebase push setup (prerequisites)

For FCM to deliver push notifications to the iOS app, complete the steps below. They do not affect build or Analytics/Crashlytics. Full design context: [design.md](./design.md).

## Apple Developer

1. In [Apple Developer](https://developer.apple.com/) → Certificates, Identifiers & Profiles → Identifiers, select the app’s identifier (e.g. `com.yourcompany.tovecoApp`) and enable **Push Notifications**.
2. Create an APNs key: Keys → Create a key, enable **Apple Push Notifications service (APNs)**, then download the `.p8` key and note the Key ID and Team ID. (Alternatively use an APNs certificate; key is recommended.)
3. In Xcode, open the project and ensure the app target has the **Push Notifications** capability enabled (signing & capabilities).

## Firebase Console

1. [Firebase Console](https://console.firebase.google.com/) → your project → Project settings (gear) → Cloud Messaging.
2. Under “Apple app configuration”, select the iOS app (or add it by bundle ID).
3. Upload the APNs key: provide the `.p8` file, Key ID, and Team ID (and Bundle ID if prompted). Save.

## Android

Ensure the Firebase project has the Android app registered with the same package name as in `android/app/build.gradle` and that `google-services.json` is the one downloaded for that app. No extra FCM-specific step usually needed for basic push.
