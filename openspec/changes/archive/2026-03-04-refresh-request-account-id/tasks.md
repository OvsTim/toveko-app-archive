# Tasks: Refresh request account ID

## 1. API client interceptor

- [x] 1.1 In `src/api/client.ts`, when the response interceptor calls `apiClient.post('/refresh', { refreshKey }, config)`, set `config.headers['X-Account-Id'] = String(authStore.accountId)` when `authStore.accountId != null` (create or merge headers so the header is sent).

## 2. Auth refresh function

- [x] 2.1 In `src/api/auth.ts`, when calling `apiClient.post` for `/refresh`, pass headers so that `X-Account-Id` is set to `String(authStore.accountId)` when `authStore.accountId != null`.
