## 1. Token registration (both variants)

- [x] 1.1 In `App.tsx` `FcmEffects`, update the push token `useEffect` so it re-runs when `authStore.isAuthenticated` becomes true (e.g. include `authStore.isAuthenticated` in the dependency array; include `authStore.deviceId` if needed so branching save vs update stays correct after hydration).
- [x] 1.2 Confirm there is no `__DEV__` or flavor guard around `deviceSave` / `deviceUpdate`.
- [x] 1.3 Manual: DEV build — log in with notifications allowed; verify POST /device/save or PUT /device/:id hits the DEV API. Cold start with saved session; verify update path if applicable.
- [x] 1.4 Manual: PROD build — same as 1.3 against production API.

## 2. Device delete

- [x] 2.1 Trace `deviceDelete` (`src/api/devices.ts`): confirm path, method, and `validateStatus` match actual API behavior; adjust if the server returns e.g. 200 with empty body.
- [x] 2.2 Manual: with a registered device, log out from Profile — confirm DELETE is sent (proxy/log) and `deviceID` is cleared locally.
- [x] 2.3 Manual: delete account flow — confirm DELETE when `deviceId` present and logout still runs via `.finally`.

## 3. Hygiene

- [x] 3.1 Remove stray debug logging in `useFcm` if still present (e.g. `console.log('token', token)`), unless still required for the verification window.
