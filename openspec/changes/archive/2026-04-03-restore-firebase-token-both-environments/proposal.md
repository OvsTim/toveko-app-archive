## Why

After introducing DEV/PROD build variants and separate Firebase configs, push token registration must reliably reach the backend for both builds. Device cleanup on logout and account deletion must remain correct so stale tokens are not targeted.

## What Changes

- Ensure FCM token sync to the API (`POST /device/save` or `PUT /device/:deviceID`) runs for **both** DEV and PROD app variants (no behavior that only registers in one environment).
- Fix or harden the app-side trigger so registration runs when the user becomes authenticated even if the FCM token was already available (not only when the token changes).
- Verify **DELETE /device/:deviceID** on logout and account deletion: correct URL, expected status handling, and clearing local `deviceID` after best-effort delete.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `device-id-persist-and-use`: Clarify cross-variant token registration and tighten scenarios for login-time sync and device delete verification.

## Impact

- **Code:** `App.tsx` (`FcmEffects` token-registration effect), possibly `src/api/devices.ts` if response/status handling for delete needs alignment with the backend.
- **Systems:** Backend device endpoints (save/update/delete) for both API bases used by DEV and PROD clients.
- **Dependencies:** None expected.
