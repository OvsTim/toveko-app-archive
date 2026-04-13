## ADDED Requirements

### Requirement: First-load unread baseline recovers from stale metadata

On first Channel Detail open, unread baseline SHALL recover when early timing or stale channel metadata produces an initial transient zero state. Route `listUnreadCount` MAY be used as a fresher hint than stale channels-cache unread for the same channel id. When strict cursor-derived unread rows are positive, effective unread baseline SHALL use that positive cursor-derived value even if cached `channel.unreadCount` is temporarily zero. If reviews are loaded and unread metadata for the channel is missing or stale in channels cache, controller SHALL perform a one-shot channels hydration in the same visit and re-evaluate unread baseline without requiring screen re-entry.

#### Scenario: Cache unread is stale lower than route hint
- **GIVEN** Channel Detail opens with `listUnreadCount = N` (`N > 0`) and channels cache row exists with `unreadCount < N`
- **WHEN** unread baseline initializes for this visit
- **THEN** unread display initialization uses the higher unread baseline so the badge can appear on first open without re-entering the screen

#### Scenario: Cursor-derived unread is used when server unread is stale zero
- **GIVEN** Channel Detail has a resolved channel cursor and rendered reviews where strict cursor comparison yields unread rows, but cached `channel.unreadCount` is `0`
- **WHEN** unread baseline initializes
- **THEN** unread display baseline uses the positive cursor-derived unread result and does not remain stuck at zero on first open

#### Scenario: Baseline recovers from transient zero to positive within same visit
- **GIVEN** unread lifecycle has already been initialized with `displayUnreadCount = 0` during early first-load timing
- **WHEN** semantic baseline changes and `effectiveUnreadTotal` becomes positive in the same visit
- **THEN** reconciliation updates `displayUnreadCount` to that positive effective baseline

#### Scenario: One-shot channels hydration when unread metadata is stale
- **GIVEN** Channel Detail has loaded reviews, but channel unread metadata is missing/stale for this id in channels cache
- **WHEN** first-load unread baseline would otherwise remain zero
- **THEN** controller performs one-shot channels hydration in the same visit and re-evaluates unread baseline without requiring screen re-entry
