## 1. Refresh request contract update

- [ ] 1.1 Update `src/api/auth.ts` `refresh(refreshKey)` to send `{ refreshKey }` without `Authorization` and without `X-Account-Id`.
- [ ] 1.2 Update `src/api/client.ts` interceptor refresh-and-retry flow to call `POST /refresh` with `{ refreshKey }` and without `Authorization` and without `X-Account-Id`.

## 2. Verification

- [ ] 2.1 Add or update unit tests to assert refresh requests omit `Authorization` and `X-Account-Id` and include the correct JSON body key `refreshKey` for both refresh paths.
- [ ] 2.2 Run the test/lint/typecheck commands used by the repo to confirm the change does not break auth refresh retry behavior.

