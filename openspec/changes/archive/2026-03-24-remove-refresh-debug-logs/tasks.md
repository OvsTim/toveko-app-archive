## 1. Refresh Logging Cleanup

- [x] 1.1 Remove `console.warn` refresh debug statements from `src/api/client.ts` request/response interceptors.
- [x] 1.2 Verify no auth/refresh control-flow logic changed while removing logs.

## 2. Verification

- [x] 2.1 Run targeted tests in `src/api/refreshRequest.test.ts`.
- [x] 2.2 Mark tasks complete after confirming tests pass.
