## Context

Current unread lifecycle logic initializes the badge state before channel cursor metadata is available (`channel == null`). That early pass marks the lifecycle as initialized with `0`, and later semantic baseline updates are forced to stay at `0` because of monotonic guards. As a result:

- bottom floating unread badge does not appear even when unread exists;
- unread consume path exits early (`unreadDisplayCount <= 0`);
- `seen` progression and channel-list counter updates become inconsistent.

## Goals / Non-Goals

### Goals

- Prevent premature unread lifecycle initialization when semantic unread baseline is not yet available.
- Keep monotonic unread behavior within one visit after real initialization.
- Restore normal consume/seen flow so channels list counters update again.
- Cover this regression with focused unit tests.

### Non-Goals

- No redesign of unread UX rules (badge visibility, strip behavior, thresholds).
- No transport changes for `POST /seen`.
- No changes to channels list item visuals.

## Design Decisions

### 1) Semantic-baseline gate for unread initialization

Unread baseline reconciliation is extracted into a pure helper that receives:

- previous count,
- effective unread total,
- lifecycle initialized flag,
- semantic-baseline availability flag (`channel != null`).

If semantic baseline is unavailable, reconciliation returns previous state unchanged and does not mark lifecycle initialized.

### 2) First valid baseline initializes, later updates stay monotonic

When semantic baseline becomes available for the first time, unread display count initializes to effective unread total.
After initialization, updates remain monotonic (`min(prev, effective)`, clamped at zero).

### 3) Keep existing seen and cache patch flow

No protocol change: existing consume → seen batching/throttling → `queryKeys.channels.all` cache patch remains intact. Fixing initialization unblocks this path naturally.

## Risks and Mitigations

- **Risk:** counter could re-increase unexpectedly.
  - **Mitigation:** preserve monotonic guard after initialization and add unit test.
- **Risk:** regression only fixed for one render path.
  - **Mitigation:** explicitly test both pre-baseline and post-baseline transitions through helper-level tests.

## Validation Plan

- Run targeted tests for unread lifecycle helper.
- Run lints for changed files.
- Manual sanity check: open channel with unread, verify bottom badge is visible off newest edge and channels list unread decreases after consuming/marking seen.
