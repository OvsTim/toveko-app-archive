## Purpose

Keep iOS Firebase configuration deterministic between DEV and PROD variants, and keep FCM token registration reliable after authentication.

## Requirements

### Requirement: iOS Firebase plist in bundle matches active variant

The iOS application MUST bundle a `GoogleService-Info.plist` whose `BUNDLE_ID` matches `PRODUCT_BUNDLE_IDENTIFIER` for that build ( `dev.app.toweco` for DEV, `app.toweco` for PROD ). The build script MUST copy the selected plist to the app bundle resources path and MUST NOT rewrite a tracked repository plist file during normal builds.

#### Scenario: Developer switches scheme without clean

- **WHEN** a developer builds Toweco then TowecoDEV (or the reverse) without `Clean Build Folder`
- **THEN** the merged `Toweco/GoogleService-Info.plist` copied into the app MUST reflect the current variant’s Firebase iOS app (DEV vs PROD)

---

### Requirement: iOS FCM token registration after authentication

On iOS, when the user becomes authenticated and notification authorization is still not determined, the app MUST request notification permission so FCM can obtain a token and the existing device registration effect can run.

#### Scenario: User logs in before Channels requests permission

- **WHEN** the user is authenticated on iOS and authorization status is not determined
- **THEN** the app MUST call the same notification permission request path used elsewhere (e.g. Channels) so permission can move to authorized/denied and token resolution can proceed

---

### Requirement: Firebase APNs configuration for both iOS apps

For project `toweco-e0531`, Firebase MUST have valid APNs authentication (or certificates) associated with **each** registered iOS application: one for `dev.app.toweco` (DEV plist `GOOGLE_APP_ID`) and one for `app.toweco` (PROD). Missing APNs config on the DEV registration MUST be treated as an ops/configuration defect, not an app bug.

#### Scenario: DEV push from FCM

- **WHEN** operations send an FCM message targeting a token issued by the DEV iOS client
- **THEN** Firebase MUST be able to deliver to APNs for the `dev.app.toweco` registration
