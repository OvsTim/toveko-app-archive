## 1. Channels one-shot 500 fallback

- [x] 1.1 Add request-level opt-in flags to `ApiRequestConfig` for one-shot refresh fallback on `500`.
- [x] 1.2 Update `src/api/client.ts` interceptor: for opted-in requests, first `500` triggers one refresh-and-retry attempt.
- [x] 1.3 Add loop guard so the same request cannot refresh repeatedly on repeated `500`s.
- [x] 1.4 Opt in channels list request (`src/api/channels.ts`) to this one-shot fallback.
- [x] 1.2 Keep existing 401 path and existing refresh success/retry behavior unchanged.
- [x] 1.3 Keep negative protection: unrelated 500 bodies must not trigger refresh.

## 2. Regression coverage

- [x] 2.1 Extend `src/api/refreshRequest.test.ts` with opted-in first-500 fallback test.
- [x] 2.2 Add test that second 500 on same opted-in request does not re-trigger refresh.
- [x] 2.3 Keep existing tests for `unathorized`/`unauthorized` and non-matching 500 bodies green.

## 3. Verification

- [ ] 3.1 Manual: launch app with expired access token and valid refresh key; confirm channels load after auto refresh.
- [ ] 3.2 Manual: capture real backend auth-failure payload for expired token and add it to matcher test fixtures.
