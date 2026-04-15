## Context

The current token refresh flow retries protected requests when refresh succeeds, but refresh failures can leave runtime auth state partially active. This creates repeated failing requests and inconsistent navigation state for users who are no longer recoverably authenticated.

This change introduces one deterministic terminal path for refresh failure: clear session state and transition the app to the authorization screen. It must be applied in the shared refresh interceptor path so behavior is uniform for startup and in-app requests.

## Goals / Non-Goals

**Goals:**
- Define a single hard-reset flow when refresh fails for any terminal reason.
- Ensure navigation returns to the authorization screen immediately after reset.
- Prevent additional side effects in this path (no extra revalidation, no device unsubscribe).
- Keep successful refresh and retry behavior unchanged.

**Non-Goals:**
- Redesign login/logout UX beyond the forced authorization transition.
- Change refresh endpoint contract or backend logic.
- Introduce new analytics, push lifecycle, or device management behavior in this flow.

## Decisions

1. **Refresh failure is terminal for current session**
   - Any non-recoverable refresh failure (refresh 401/403, malformed refresh response, network failure after configured retry policy, missing required refreshed credentials) triggers immediate session hard reset.
   - Rationale: avoids ambiguous partially authenticated state and removes retry loops with stale credentials.
   - Alternative considered: keep user in place and surface recoverable errors. Rejected because it leaves app state inconsistent and requires per-screen handling.

2. **Use one global hard-reset action**
   - Refresh interceptor dispatches a single shared auth reset action that clears auth session state and dependent in-memory auth context used by request headers/auth guards.
   - Rationale: one action is easier to test and prevents partial cleanup across modules.
   - Alternative considered: piecemeal store updates in interceptor. Rejected due to higher regression risk and duplicated logic.

3. **Route transition is immediate and minimal**
   - After reset, app auth gate/root navigator resolves to unauthenticated stack (authorization screen) without additional validation or transitional flows.
   - Rationale: predictable UX and direct recovery path.
   - Alternative considered: intermediate loading/revalidation screen. Rejected by scope and product requirement.

4. **No extra side effects on this path**
   - Refresh-failure reset path does not trigger query invalidation sweeps, device unsubscribe calls, or additional identity checks.
   - Rationale: explicit requirement to keep terminal handling minimal and avoid unintended backend/device side effects.

## Risks / Trade-offs

- **[Risk] Over-triggering logout on transient failures** -> **Mitigation:** classify terminal failures explicitly in interceptor and keep existing retry policy boundaries clear.
- **[Risk] Race conditions with concurrent requests during refresh failure** -> **Mitigation:** guard hard-reset action to be idempotent and execute once per failure window.
- **[Risk] Navigation flicker or double redirects** -> **Mitigation:** rely on root auth-gate state as single source of truth instead of manual multi-step navigation calls.
- **[Risk] Hidden coupling with legacy logout side effects** -> **Mitigation:** isolate this path from full logout workflow and verify no unsubscribe/revalidation hooks are invoked.

## Migration Plan

1. Implement hard-reset handling in refresh failure branch of shared API auth interceptor.
2. Wire reset action to existing auth gate so app resolves to authorization screen.
3. Add/adjust tests for terminal refresh failure, idempotent reset, and no extra side effects.
4. Roll out with normal release flow; monitor auth-failure session transitions in QA.

Rollback: revert interceptor reset branch and restore previous refresh-failure behavior if blocking regressions are discovered.

## Open Questions

- Should all network failures during refresh be terminal immediately, or only after current retry policy is exhausted?
- Do we need a dedicated user-facing message on the authorization screen for session expiration in this change, or keep it silent?
