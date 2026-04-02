## 1. Auth Failure Detection

- [x] 1.1 Update `src/api/client.ts` 500 auth-failure matcher to normalize `cause`/`error` values and support both `unathorized` and `unauthorized`.
- [x] 1.2 Keep existing refresh guards (`_isRefreshRequest`, missing refresh key) unchanged while applying the matcher update.

## 2. Regression Coverage

- [x] 2.1 Extend `src/api/refreshRequest.test.ts` with interceptor tests for 500 parse-failed + unauthorized variants that must trigger refresh.
- [x] 2.2 Add a negative test to confirm non-matching 500 bodies still do not trigger refresh.

## 3. Verification

- [x] 3.1 Run targeted tests for `refreshRequest.test.ts`.
- [x] 3.2 Mark tasks complete after green test run and quick manual code review.

## 4. Startup Auto-Refresh Coverage

- [x] 4.1 Add spec scenarios for app entry with expired access token and valid refresh key so startup protected requests must recover automatically.
- [x] 4.2 Add regression test for stale-header override on retry path to mirror startup request behavior.
