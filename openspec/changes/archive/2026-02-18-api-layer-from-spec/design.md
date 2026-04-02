# Design: Toweco API Layer

## Context

- **Source of truth:** `docs/API.md` describes the Toweco backend: base URL `https://api-v5.toweco.ru`, prefix `/api/v1/app`, Bearer auth, and `X-Account-Id` for most endpoints. Domains: auth (token, login, refresh), devices, channels, user info, reviews.
- **Current state:** No shared HTTP client or API types. `AuthStore` (MobX + persist) holds `accessToken`, `firebaseToken`, `isAuthenticated`; no `refreshKey` or `accountId`. Login/refresh responses use `accessKey`/`refreshKey`; we will map `accessKey` → store `accessToken` for the Bearer header.
- **Constraints:** Use Zod for types, axios for HTTP, single global client, interceptors that read/write the persisted MobX auth store. Follow existing `src/` layout and path aliases (`@stores/*`, etc.).

## Goals / Non-Goals

**Goals:**

- One place for all API types (Zod schemas + inferred TS) and one axios instance with interceptors.
- Request interceptor: set `Authorization: Bearer <accessToken>` and `X-Account-Id` from store when present; no token on auth endpoints (token/login/refresh).
- Response interceptor: handle 401 with optional refresh (refreshKey → new tokens → retry once); normalize errors.
- Domain request modules that call the shared client and return typed data.
- Auth store extended so interceptors and refresh have what they need (refreshKey, accountId); keep persistence.

**Non-Goals:**

- Changing backend or API spec; building UI that uses this layer; replacing MobX with another store.

## Decisions

### 1. Directory layout

- **Choice:** `src/api/` with subfolders `types/`, `client/`, and domain modules at top level or under `src/api/`.
- **Structure:**
  - `src/api/types/` — Zod schemas and re-exports of inferred types (e.g. `auth.ts`, `device.ts`, `channel.ts`, `user.ts`, `review.ts`, plus `common.ts` or `errors.ts` if needed). Optionally a single `schemas.ts` or split by domain.
  - `src/api/client.ts` — Create and configure the axios instance, attach request/response interceptors. Export the instance (e.g. `apiClient`).
  - `src/api/auth.ts`, `devices.ts`, `channels.ts`, `user.ts`, `reviews.ts` — Functions per endpoint that use `apiClient` and return typed responses.
  - `src/api/index.ts` — Re-export client, domain modules, and public types so callers do `import { authApi, type LoginResponse } from '@api'` (add `@api` path alias).
- **Rationale:** Keeps types, transport, and domain calls separate; one import root for the rest of the app.

### 2. Zod schemas and TypeScript types

- **Choice:** Define Zod schemas for every request body and response body in the spec; export both schemas and `z.infer<typeof Schema>` types.
- **Alternatives:** Types only (no Zod) — weaker runtime validation. Zod only at boundaries — we do that by parsing in the client/domain layer before returning.
- **Rationale:** Single source of truth; runtime validation on responses catches API drift; inferred types stay in sync.

### 3. Axios instance and base config

- **Choice:** One default instance: `baseURL: 'https://api-v5.toweco.ru'`, path prefix `/api/v1/app` via `baseURL` (so full base is `https://api-v5.toweco.ru/api/v1/app`) or a request interceptor that prepends the prefix. All domain modules use this instance.
- **Rationale:** Single place for base URL and prefix; no duplicate config.

### 4. How interceptors get the store

- **Choice:** Client module imports the singleton `authStore` from `@stores` and reads/writes it in interceptors. No dependency injection for the first version.
- **Alternative:** Pass a getStore() or store ref into a factory (e.g. `createApiClient(store)`). Better for testing but more wiring.
- **Rationale:** Simplicity; tests can mock the store or the axios instance. We can refactor to a factory later if needed.

### 5. Request interceptor: when to attach auth

- **Choice:** Attach `Authorization: Bearer <accessToken>` and `X-Account-Id: <accountId>` only when the request is not one of the auth endpoints (`/token`, `/login`, `/refresh`). For those, do not send the user’s token; the spec shows a literal “Bearer Token” in examples — treat as optional or omit.
- **Implementation:** Check `config.url` or a custom config flag (e.g. `skipAuth: true`) so auth endpoints never get the stored access token. Always set `Content-Type: application/json` where appropriate.
- **Rationale:** Prevents sending expired or wrong token to login/refresh; keeps authenticated endpoints consistent.

### 6. Auth store extension

- **Choice:** Extend `AuthStore` with `refreshKey: string | null` and `accountId: number | null`. Persist both so they survive restarts. After login/refresh, set `accessToken := token.accessKey`, `refreshKey := token.refreshKey`, and optionally `accountId` from user info (or from a known source per product). Clear all on logout.
- **Naming:** Keep `accessToken` in the store; assign it from API’s `token.accessKey` so the interceptor keeps using `accessToken` for the Bearer header.
- **Rationale:** Refresh and `X-Account-Id` require these fields; persistence matches existing pattern.

### 7. Response interceptor: 401 and refresh

- **Choice:** On 401, if we have a `refreshKey`, call the refresh endpoint (directly or via a small helper that uses the same axios instance but with `skipAuth`), update store with new `accessKey`/`refreshKey`, then retry the original request once. If no refreshKey or refresh fails, reject and caller (or app) can redirect to login.
- **Detail:** Avoid infinite loop: refresh endpoint must not trigger the same 401 retry (e.g. mark refresh request with `skipAuth` and do not retry on 401 for that request).
- **Rationale:** Seamless token renewal without pushing logic into every screen.

### 8. Error shape and response parsing

- **Choice:** Response interceptor returns `response.data` as-is; domain functions parse with Zod and throw (or return Result) on parse failure. Optionally normalize HTTP errors (4xx/5xx) into a single `ApiError` type with status and message.
- **Rationale:** Typed responses and clear failure path; optional normalization simplifies UI error handling.

### 9. Path alias

- **Choice:** Add `@api` (and optionally `@api/*`) in `tsconfig.json` pointing at `src/api` so imports are `from '@api'` or `from '@api/types'`.
- **Rationale:** Matches existing `@stores`, `@screens` convention.

## Risks / Trade-offs

- **Store as singleton in interceptors** → Harder to test in isolation. Mitigation: keep interceptors thin; test domain functions with a mocked axios instance or mock store.
- **Refresh on 401** → If refresh is broken or backend returns 401 for refresh, all requests can fail. Mitigation: single retry; then reject and let app show login.
- **Zod parse on every response** → Small overhead. Mitigation: acceptable for mobile; we can strip parsing in production later if proven hot.
- **AuthStore extended** → More persisted fields. Mitigation: only add `refreshKey` and `accountId`; document in store.

## Migration Plan

- Add deps: `axios`, `zod`.
- Add `src/api/` and path alias; no removal of existing code until call sites are updated.
- Implement types → client + interceptors → auth store extension → domain modules. No big-bang cutover; screens can migrate to the new API layer incrementally.
- Rollback: revert API and store changes; restore any inlined requests if needed.

## Open Questions

- **AccountId source:** Confirm whether `accountId` is always available after login (e.g. from login response or from first GET /info). If not, we may need to allow passing it per-request until user info is loaded.
- **Refresh request auth:** Spec shows “Authorization: Bearer Token” for refresh — confirm with backend whether refresh must send a fixed string or no header; implement accordingly in the “skip auth” behavior.
