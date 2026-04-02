## Context

The backend `POST /api/v1/app/refresh` endpoint appears to require an `Authorization: Bearer ...` header (as shown in `docs/API.md`). The mobile client currently refreshes tokens using only the refresh payload (`refreshKey`), which can lead to refresh failing with `403` and leaving the client unable to recover from auth failures.

This change is intentionally small and scoped to the API client refresh call and any shared header-building logic.

## Goals / Non-Goals

**Goals:**

- Always attach `Authorization: Bearer <old access token>` to the refresh request while keeping the existing `refreshKey` JSON payload unchanged.
- Define a consistent source of truth for the “old access token” used for refresh: the access token value that was active when the refresh flow begins.
- Keep existing refresh triggers (401, and the documented 500 “parse failed” / “unathorized” response) working the same way, just with the additional header on the refresh request.

**Non-Goals:**

- Changing backend behavior, endpoint paths, or refresh payload shape.
- Introducing new auth state management patterns or migrating token storage.
- Changing how the client behaves after refresh failures (e.g., logout flows). That stays as-is.

## Decisions

- **Send auth header on refresh**: The refresh call will be treated as an authenticated request and SHALL include `Authorization: Bearer <old access token>`.
  - **Rationale**: Aligns the client with the API documentation and matches observed `403` failures when the header is missing.
  - **Alternative considered**: No header on refresh. Rejected because it does not match documented usage and does not address the failure mode.

- **Capture the old access token at refresh start**: When the refresh flow starts, snapshot the currently stored access token and use that value for the refresh request headers (even if storage is updated concurrently later).
  - **Rationale**: Makes the request deterministic and avoids races if multiple calls trigger refresh around the same time.
  - **Alternative considered**: Always read the access token “live” from storage right before the refresh call. Rejected because it can produce inconsistent behavior under concurrent refresh/retry flows.

- **If access token is missing, do not fake it**: If there is no access token available at refresh start, the refresh call will proceed without `Authorization` (or with the existing behavior), and the failure will be handled by the existing error path.
  - **Rationale**: Avoids sending malformed `Authorization` headers and keeps behavior explicit; the spec will define what is required vs best-effort.

## Risks / Trade-offs

- **[Backend rejects expired access token]** → Mitigation: This change still sends the token (it may be expired but is the “old” token). If backend requires a non-expired token, refresh will still fail; we’ll capture that as a follow-up investigation if it happens.
- **[Increased coupling between refresh and auth header logic]** → Mitigation: Keep the change localized in the API client refresh request builder; do not duplicate header logic across call sites.
- **[Multiple refresh triggers in parallel]** → Mitigation: Use existing single-flight refresh logic if present; if not, implementation tasks will include ensuring refresh is single-flight to avoid races.
