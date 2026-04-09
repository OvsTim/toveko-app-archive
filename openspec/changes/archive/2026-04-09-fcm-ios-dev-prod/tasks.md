## 1. OpenSpec & investigation

- [x] 1.1 Record investigation (stale plist script, permission timing, Firebase APNs per app) in `design.md`
- [x] 1.2 Add delta spec `specs/fcm-ios-variant-reliability/spec.md`

## 2. iOS build reliability

- [x] 2.1 Update Run Script “Copy Firebase config (DEV/PROD)” to copy DEV/PROD plist directly into `$(BUILT_PRODUCTS_DIR)/$(UNLOCALIZED_RESOURCES_FOLDER_PATH)/GoogleService-Info.plist` (no rewrite of `Toweco/GoogleService-Info.plist`)
- [x] 2.2 Manual: build PROD then DEV without clean; confirm bundled `GoogleService-Info.plist` `BUNDLE_ID` matches installed app (Xcode Devices / container inspection or temporary log)

## 3. Client behavior

- [x] 3.1 `App.tsx` `FcmEffects`: iOS + authenticated + `not-determined` → `requestPermission()`
- [x] 3.2 `src/hooks/useFcm.ts`: iOS authorized/provisional/ephemeral but `token` null → one `getToken` retry via effect

## 4. Firebase Console / backend (manual)

- [ ] 4.1 Confirm APNs key (or certs) is attached to **both** Firebase iOS apps (`dev.app.toweco`, `app.toweco`)
- [ ] 4.2 Send test notification to a DEV-issued FCM token and confirm delivery on device
