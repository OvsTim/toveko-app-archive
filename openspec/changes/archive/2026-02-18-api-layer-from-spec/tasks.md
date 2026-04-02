# Tasks: API Layer from spec

## 1. Setup

- [x] 1.1 Add `axios` and `zod` as direct dependencies in package.json
- [x] 1.2 Add `@api` and `@api/*` path aliases in tsconfig.json pointing to src/api
- [x] 1.3 Create src/api directory and subfolders: types/, and placeholder files for client.ts, auth.ts, devices.ts, channels.ts, user.ts, reviews.ts, index.ts

## 2. Auth store extension

- [x] 2.1 Add `refreshKey: string | null` and `accountId: number | null` to AuthStore with actions to set/clear them
- [x] 2.2 Add refreshKey and accountId to PERSIST_PROPERTIES and clear them in logout()
- [x] 2.3 Export extended AuthStore so client interceptors can read/write tokens and accountId

## 3. API types (Zod schemas)

- [x] 3.1 Add auth schemas in src/api/types/auth.ts: token request/response, login request/response (token object), refresh request/response; export schemas and z.infer types
- [x] 3.2 Add device schemas in src/api/types/device.ts: save/update body, device response (id, accountID, platform, pushToken, createdAt, updatedAt); export schemas and types
- [x] 3.3 Add channel schemas in src/api/types/channel.ts: channel list item, channel accounts item, channel places item and result wrappers; export schemas and types
- [x] 3.4 Add user schema in src/api/types/user.ts: user info object per docs/API.md; export schema and type
- [x] 3.5 Add review schema in src/api/types/review.ts: review item and reviews response; export schema and type
- [x] 3.6 Add src/api/types/index.ts re-exporting all schemas and types for api-types capability

## 4. API client (axios instance and interceptors)

- [x] 4.1 Create axios instance in src/api/client.ts with baseURL https://api-v5.toweco.ru and path /api/v1/app (or equivalent)
- [x] 4.2 Add request interceptor: attach Authorization Bearer and X-Account-Id from authStore when present; skip auth for URLs containing /token, /login, /refresh
- [x] 4.3 Add response interceptor: on 401, if authStore has refreshKey, call refresh endpoint with skipAuth, update store with new token, retry original request once; mark refresh request so it does not trigger 401 retry
- [x] 4.4 Export apiClient from client.ts for use by domain modules

## 5. Auth API

- [x] 5.1 Implement postToken(username, password) calling POST /token, parse response with auth schema, return typed accessToken response
- [x] 5.2 Implement login(login, password) calling POST /login, parse response with token schema; on success update authStore (accessToken from token.accessKey, refreshKey from token.refreshKey)
- [x] 5.3 Implement refresh(refreshKey) calling POST /refresh (with skipAuth), parse response, update authStore with new tokens, return typed token
- [x] 5.4 Export auth API functions from src/api/auth.ts

## 6. Devices API

- [x] 6.1 Implement deviceSave(platform, pushToken) POST /device/save, resolve on 204
- [x] 6.2 Implement deviceGet(deviceID) GET /device/:deviceID, parse and return typed device
- [x] 6.3 Implement deviceUpdate(deviceID, platform, pushToken) PUT /device/:deviceID, resolve on 204
- [x] 6.4 Implement deviceDelete(deviceID) DELETE /device/:deviceID, resolve on 204
- [x] 6.5 Export device API functions from src/api/devices.ts

## 7. Channels API

- [x] 7.1 Implement channelsList() GET /channels, parse result array and return typed channel list
- [x] 7.2 Implement channelAccounts(channelID) GET /channel/:channelID/accounts, parse and return typed result array
- [x] 7.3 Implement channelPlaces(channelID) GET /channel/:channelID/places, parse and return typed result array
- [x] 7.4 Export channel API functions from src/api/channels.ts

## 8. User API

- [x] 8.1 Implement userInfo() GET /info, parse user object with user schema, return typed user
- [x] 8.2 Export user API from src/api/user.ts

## 9. Reviews API

- [x] 9.1 Implement reviewsByChannel(channelID) GET /reviews/:channelID, parse reviews array with review schema, return typed reviews
- [x] 9.2 Export reviews API from src/api/reviews.ts

## 10. Public API and wiring

- [x] 10.1 Implement src/api/index.ts: re-export apiClient, auth, devices, channels, user, reviews and public types so callers can import from @api
- [x] 10.2 Ensure response interceptor uses refresh helper that updates store and retries; ensure auth endpoints use skipAuth (or equivalent) so stored token is not sent
