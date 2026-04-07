## Why

FCM remote notifications on iOS for the DEV variant (`dev.app.toweco`) are unreliable or broken while PROD may appear fine. The app uses two Firebase iOS client configs (DEV and PROD plists) merged at build time into `Toweco/GoogleService-Info.plist`. Investigation showed two high-impact risks: (1) Xcode can reuse a stale merged plist when switching Toweco ↔ TowecoDEV without a clean build because the copy script’s inputs do not encode `PRODUCT_BUNDLE_IDENTIFIER`; (2) iOS notification permission and token acquisition can lag behind login if the user does not hit the Channels flow first.

## What Changes

- Force the “Copy Firebase config (DEV/PROD)” Run Script phase to run on every build so the merged `GoogleService-Info.plist` always matches the active bundle identifier.
- After the user becomes authenticated on iOS, trigger the standard permission request when authorization is still not determined (same behavior as Channels, but not gated on that screen), so `deviceSave` / `deviceUpdate` sees an FCM token sooner.
- Optionally retry `getToken` once iOS reports authorized/provisional/ephemeral state but the first token resolve returned null (covers ordering/timing edge cases).
- Document Firebase Console checks: APNs key (or certs) must be configured for **both** Firebase iOS apps (`dev.app.toweco` and `app.toweco`), not only one.

## Capabilities

### New Capabilities

- `fcm-ios-variant-reliability`: Build-time Firebase plist selection must stay consistent with bundle id; client must obtain permission and token on iOS for both DEV and PROD.

### Modified Capabilities

- None (extends existing variant setup from `openspec/changes/archive/2026-04-02-add-dev-build-variant/`).

## Impact

- **Native:** `ios/Toweco.xcodeproj/project.pbxproj` (Run Script phase attributes).
- **JS:** `App.tsx`, possibly `src/hooks/useFcm.ts`.
- **Operational:** Firebase project `toweco-e0531` — verify APNs credentials for each registered iOS app.
