## Context

`apiClient` triggers refresh on `401` and on a special `500` payload check. Today the `500` path requires exact equality for `cause === "parse failed"` and `error === "unathorized"`. Backend responses can vary (`unauthorized`, different casing, small formatting changes), so semantically identical auth failures do not enter refresh flow and bubble up as channel list `500`.

## Goals / Non-Goals

**Goals:**
- Make `500` auth-failure detection tolerant to known backend string variants while still scoped to auth-related parse failures.
- Preserve current refresh endpoint, payload, retry flow, and in-flight deduplication.
- Add automated tests that lock this behavior.
- Cover cold-start behavior so expired access token is recovered automatically on the first protected app requests.

**Non-Goals:**
- No changes to server API contract.
- No changes to query invalidation policy or screen-level error UX.
- No broad "refresh on every 500" behavior.

## Decisions

- Normalize `cause` and `error` values before matching (`trim` + `toLowerCase`) and accept both `unathorized` and `unauthorized` for auth error text.
- Keep `cause` constrained to `parse failed` to avoid triggering refresh for unrelated `500`s.
- Add unit tests that run interceptor `onRejected` with representative `500` payload variants and assert refresh call is made.
- Add tests for startup-style retry where the original request already carries stale auth headers and must be overwritten with refreshed credentials.

Alternative considered: trigger refresh on any `500` from protected endpoints. Rejected because it risks retry storms and masks real server faults.

## Risks / Trade-offs

- [Risk] Looser matching might catch an unintended response that happens to include similar strings.  
  → Mitigation: keep dual-condition match (`cause` + `error`) and retain refresh guards (`_isRefreshRequest`, no refresh key).
- [Risk] Backend may introduce a new shape not covered by current fields.  
  → Mitigation: tests document supported variants; future variants can be added centrally in one matcher.
