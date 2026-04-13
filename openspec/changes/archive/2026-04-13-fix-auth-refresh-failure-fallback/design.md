## Context

Current interceptor behavior in `src/api/client.ts`:

1. Protected request fails with auth-like error.
2. Client attempts refresh.
3. If refresh succeeds, tokens are updated and original request is retried.
4. If matcher does not classify the response as auth-like, refresh is skipped and original error is returned.

User reports are tied specifically to expired access tokens at app entry. Current matcher is narrow for 500 cases: it requires `cause = parse failed` and `error` equal to `unathorized`/`unauthorized`. If backend returns a different auth-shaped 500 body, refresh is skipped and raw `500` leaks to Channels.

## Goals / Non-Goals

**Goals:**
- Reduce user-visible channels `500` on startup by adding a safe one-shot refresh fallback.
- Keep current successful refresh behavior unchanged.
- Avoid broad "refresh on every 500" behavior.

**Non-Goals:**
- Broad "refresh on any 500" behavior.
- Query invalidation policy changes.
- Session teardown / forced logout behavior changes.

## Decisions

1. **Add one-shot channels 500 fallback**
   - Introduce per-request opt-in config for protected calls that may hit backend auth-shaped 500.
   - Channels list request opts in.
   - If response is `500`, request is opted in, and fallback not yet used for that request, run refresh-and-retry once.

2. **Keep refresh flow unchanged after match**
   - Endpoint, payload, token store updates, and retry behavior remain exactly as now.
   - No query invalidation additions.

3. **Add explicit regression coverage**
   - Add test that opted-in first `500` triggers refresh-and-retry.
   - Add test that second `500` on same request does not trigger another refresh (loop guard).
   - Keep non-opted request behavior unchanged.
   - Keep existing success-path retry assertions.

## Risks / Trade-offs

- **Risk:** fallback might refresh on a true non-auth channels 500.
  - **Mitigation:** scope to channels opt-in and one-shot per request only.

- **Risk:** backend may introduce new auth text variants again.
  - **Mitigation:** one-shot fallback reduces dependence on exact message text.
