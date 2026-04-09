## Context

The iOS target copies `Toweco/Firebase/dev/GoogleService-Info.plist` or `.../prod/...` into `Toweco/GoogleService-Info.plist` based on `PRODUCT_BUNDLE_IDENTIFIER` (`dev.app.toweco` vs `app.toweco`). That file is bundled and read by `FirebaseApp.configure()` in `AppDelegate.swift`. React Native Firebase messaging uses the modular JS API (`useFcm`, `FcmEffects`) to register the device and sync tokens to the backend.

## Investigation Summary

1. **Stale plist on scheme switch (likely)**  
   The copy script lists only the two source plists as inputs. Switching DEV ↔ PROD changes `PRODUCT_BUNDLE_IDENTIFIER` but not those files. Xcode’s dependency analysis can skip the phase, leaving the previous variant’s `GOOGLE_APP_ID` / options in the merged plist while the built app uses the other bundle id — FCM/APNs association breaks or tokens target the wrong Firebase iOS app.

2. **Permission vs login order**  
   `FcmEffects` registers the device only when `isAuthenticated && token`. iOS does not auto-call `requestPermission` on cold start; it was only triggered from `useChannelsController` when `permissionStatus === 'not-determined'`. Any path where the user is authenticated but Channels is not yet mounted can delay or skip prompting, leaving `token` null.

3. **Console / backend (cannot fix in repo)**  
   In Firebase Console, each iOS app registration must have valid APNs credentials. Adding the key only on the PROD app leaves the DEV app unable to deliver pushes through FCM.

## Decisions

### 1. Copy variant plist straight into app bundle

**Decision:** Keep DEV and PROD plist files in `Toweco/Firebase/dev` and `Toweco/Firebase/prod`, and copy the selected variant directly to `$(BUILT_PRODUCTS_DIR)/$(UNLOCALIZED_RESOURCES_FOLDER_PATH)/GoogleService-Info.plist` during build.

**Rationale:** Avoids mutating `Toweco/GoogleService-Info.plist` in the repository and guarantees each built app bundle gets the matching Firebase config for its bundle id.

**Alternatives:** Keep copying into `Toweco/GoogleService-Info.plist` and force `alwaysOutOfDate` (works but rewrites tracked files and creates noisy diffs); document “clean when switching schemes” only (error-prone).

### 2. Request permission on iOS when authenticated

**Decision:** In `FcmEffects`, when `Platform.OS === 'ios'`, `isAuthenticated`, and `permissionStatus === 'not-determined'`, call `requestPermission()` once (same underlying call as Channels).

**Rationale:** Aligns token availability with login and backend `deviceSave` without changing Android behavior.

### 3. Token retry after authorized (optional hardening)

**Decision:** In `useFcm`, if iOS permission is authorized/provisional/ephemeral but `token` is still null after the initial effect, run one async `getToken` and set state if non-null.

**Rationale:** Reduces flakiness if `registerDeviceForRemoteMessages` / APNs registration lags the first `getToken` call.

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| Script output path mismatch in unusual build layouts | Use Xcode-provided `BUILT_PRODUCTS_DIR` + `UNLOCALIZED_RESOURCES_FOLDER_PATH` and fail build on missing plist. |
| Double permission prompt | `not-determined` only; OS shows one sheet. |
| Repo cannot enforce Firebase Console | Checklist in `tasks.md` for QA. |

## Verification

- Build Toweco (PROD), install, confirm bundled plist `BUNDLE_ID` is `app.toweco` (inspect app bundle or log in Xcode).
- Build TowecoDEV, install **without** clean after PROD, confirm plist `BUNDLE_ID` is `dev.app.toweco`.
- On device: log in on DEV, accept notifications, confirm backend receives token; send test FCM to that token.
- Firebase Console: both iOS apps show APNs key configured.
