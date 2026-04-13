## Context

Push-open routing currently resolves `channel_id` against the in-memory channels list and may navigate immediately when a match exists. This allows navigation to happen before the channel list is refreshed, which can surface stale unread state on the destination screen. The change targets the push-open flow and channel routing logic that determines whether to open `ChannelDetail` or `ReportsChannelDetail`.

## Goals / Non-Goals

**Goals:**
- Always fetch the latest channels list before final navigation from a push notification.
- Resolve channel existence and `channelType` using fresh data so unread state is consistent at entry time.
- Keep safe behavior for invalid payloads and channels that are still missing after fetch.

**Non-Goals:**
- Redesign unread counters or channel list API contracts.
- Change notification payload schema beyond existing `channel_id` usage.
- Introduce new UI loading screens specific to push-open flow.

## Decisions

1. **Force pre-navigation channels refresh for push-open**
   - Decision: Every push-open flow with a valid `channel_id` performs a channels list request before route resolution.
   - Rationale: This guarantees route decisions and unread state are based on current backend data, not stale cache.
   - Alternative considered: "Fetch only when channel is missing in cache." Rejected because cache hits can still contain stale unread state.

2. **Route after refresh using the same type-based branching**
   - Decision: Keep existing type-based routing semantics (review channels to `ChannelDetail`, reporting channels to `ReportsChannelDetail`) but run the decision after refresh.
   - Rationale: Behavior remains familiar while fixing data freshness issues.
   - Alternative considered: "Always open a single channel screen and let it redirect." Rejected as extra indirection with no product benefit.

3. **Single-attempt fetch with safe no-op fallback**
   - Decision: If refresh fails or target channel is not found in refreshed data, do not navigate.
   - Rationale: Prevents navigating into potentially inconsistent state and avoids false-positive routing.
   - Alternative considered: "Navigate using stale cache as fallback." Rejected because it reintroduces the original inconsistency.

4. **Apply same logic for both background-open and cold-start pending channel**
   - Decision: Use one resolve-and-route sequence after navigator readiness, regardless of app start mode.
   - Rationale: Reduces split behavior and edge-case drift between app lifecycle paths.
   - Alternative considered: Separate implementations per lifecycle path. Rejected due to higher maintenance risk.

## Risks / Trade-offs

- **[Longer time-to-open from notification]** -> Mitigation: keep request scope minimal (channels list only) and avoid extra chained calls.
- **[Network failure prevents navigation]** -> Mitigation: explicit no-op path and logging for diagnostics; user can still open channel manually from the channels screen.
- **[Concurrent push opens while app initializes]** -> Mitigation: reuse existing pending-channel queueing/guard logic and process latest valid request deterministically.

## Migration Plan

1. Update push-open routing flow to call channels refresh before route resolution.
2. Validate behavior in background-open and cold-start scenarios on iOS and Android.
3. Ship behind existing release process (no schema or storage migration required).

Rollback:
- Revert routing changes to previous cache-first behavior if critical regressions appear in push-open reliability.

## Open Questions

- Should we add a soft timeout for pre-navigation fetch to avoid excessive wait on poor networks?
- Do we need product-facing telemetry for "push opened but channel not found after refresh" outcomes?
