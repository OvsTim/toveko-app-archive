# Proposal: Toweco API Layer from docs/API.md

## Why

The app needs a typed, centralized API layer that matches the Toweco backend contract (docs/API.md). Right now there is no shared client, no request/response types, and no standard way to attach auth or handle errors. Implementing this layer gives the rest of the app a single place to call the API with correct types, automatic auth injection, and consistent behavior.

## What Changes

- **Types**: All request/response shapes from the API spec declared as Zod schemas and inferred TypeScript types (auth, devices, channels, user, reviews).
- **HTTP client**: Add axios; introduce a single global API axios instance used by all API calls.
- **Interceptors**: Request interceptor attaches `Authorization: Bearer <accessToken>` and `X-Account-Id` (and any other required headers) from the persisted MobX auth store. Response interceptor handles errors (e.g. 401), and optionally refresh-token flow using stored refresh token.
- **Request layer**: One module (or grouped by domain) that exposes functions for each endpoint (e.g. `authApi.login`, `devicesApi.save`, `channelsApi.list`), all using the global axios instance.
- **Auth store alignment**: Use the existing persisted MobX store for tokens; extend it if the API’s token model (e.g. accessKey/refreshKey, accountId) requires extra persisted fields.

**Non-goals:** Backend implementation; API spec changes; UI screens that consume this layer (those can follow in later changes).

## Capabilities

### New Capabilities

- **api-types**: Zod schemas and inferred TS types for every request/response in the Toweco API (auth, devices, channels, user, reviews), plus shared types (tokens, errors). Single source of truth derived from docs/API.md.
- **api-client**: Global axios instance with base URL and path prefix, request interceptor (auth token and X-Account-Id from MobX persisted store), and response interceptor (error handling, optional refresh). No business logic; only transport and headers.
- **api-auth**: Auth-related requests (token, login, refresh) and typed responses; integration with persisted auth store so tokens are read from and written to it.
- **api-devices**: Device endpoints (save, get, update by id, delete by id) with typed requests/responses and use of global client.
- **api-channels**: Channel endpoints (list channels, channel accounts, channel places) with typed responses.
- **api-user**: User info endpoint with typed response.
- **api-reviews**: Reviews-by-channel endpoint with typed response.

### Modified Capabilities

- None (no existing API specs in openspec/specs/).

## Impact

- **Dependencies:** Add `axios` and `zod` (if not already direct deps).
- **Code:** New `src/api/` (or equivalent) tree: types/schemas, client instance + interceptors, and per-domain request functions. Possible small extension to `AuthStore` (e.g. refreshKey, accountId) and persist list if we align with API token model.
- **Consumption:** Screens and controllers will import API functions and types from this layer instead of ad-hoc fetch/axios calls.
