## Context

The app performs automatic token refresh in two places:

- The API client response interceptor (`src/api/client.ts`) triggers a refresh-and-retry flow after auth failures.
- The auth module exposes an explicit `refresh(refreshKey)` function (`src/api/auth.ts`).

Your provided `curl` shows the expected refresh request contract for `POST /api/v1/app/refresh`:

- `Content-Type: application/json`
- JSON body: `{ "refreshKey": "<refreshKey>" }`
- No `Authorization` header

Currently, both call sites build refresh request headers that include `Authorization: Bearer ...` and `X-Account-Id` (when available), which can cause refresh to diverge from the working contract.

## Goals / Non-Goals

**Goals:**

- Make refresh requests match the request shape from the provided `curl`.
- Ensure the same contract is used in both the interceptor-driven refresh flow and the explicit `refresh()` call.

**Non-Goals:**

- Changing refresh triggers (401 and 500 parse-failed/unathorized behavior).
- Changing refresh response parsing and the token update flow.
- Introducing a new auth/state architecture.

## Decisions

1. **Minimal targeted change (no new shared helper module)**
   - Implementation will directly remove `Authorization` and `X-Account-Id` from the refresh request configuration in both call sites.
   - Rationale: this is a small, localized contract change and keeps the delta risk low.
   - Alternative considered: create a shared helper for refresh request config to prevent divergence. Deferred because it would require new module structure and potential import/circular dependency risk between `src/api/auth.ts` and `src/api/client.ts`.

2. **Keep refresh payload schema unchanged**
   - The JSON request body remains `{ refreshKey }` and continues to be validated with the existing zod schema.
   - Rationale: reduces blast radius and aligns with your `curl`.

## Risks / Trade-offs

- [Risk] Backend may still require `X-Account-Id` or `Authorization` in some environments.
  - [Mitigation] If refresh starts failing in those environments, revert header removal or introduce environment-based behavior behind a single toggle.
- [Risk] Divergence between call sites could reappear if refresh logic is modified later.
  - [Mitigation] Update any tests that assert refresh request headers and add coverage for both refresh paths.

