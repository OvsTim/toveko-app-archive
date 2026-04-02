## Context

`ChannelInfo` header collapse is driven by shared scroll state in `ChannelInfoScrollContext` and short-list fallback logic in `useChannelInfoListScroll`. Current behavior is unstable when list content is short: first collapse can succeed, but repeated collapse in the same session may fail, and multi-channel low-data tabs may remain expanded. The issue is most visible when momentum events are not emitted, because parts of guard reset logic are currently tied to momentum lifecycle callbacks.

Constraints:
- Keep existing Reanimated-based header interpolation model (`scrollY` drives expanded/collapsed styles).
- Avoid API/data model changes; scope is UI scroll behavior only.
- Keep parity across participants, places, and single-tab channel modes.

## Goals / Non-Goals

**Goals:**
- Make header collapse repeatable in the same session for short-list tabs.
- Use viewport-fit detection for short-list handling (not only item count).
- Apply `collapse-on-any-positive-scroll` behavior for short-list cases.
- Reset forced-collapse guard deterministically when list/header returns to expanded-at-top state.
- Cover regressions in participants, places, and single-tab mode.

**Non-Goals:**
- Redesign header animation visuals or timing curves.
- Change tab architecture or navigation structure.
- Introduce new dependencies or backend changes.

## Decisions

### 1) Use viewport-fit as the short-list trigger
- Decision: treat tab as short-list when rendered content height does not exceed available viewport enough to allow reliable natural collapse interaction.
- Rationale: item-count thresholds are brittle (same count can produce different heights depending on row sizes, insets, and device height).
- Alternative considered: keep `items.length <= N`; rejected because it misses real “few-content” cases reported by QA.

### 2) Keep collapse policy simple for short-list tabs
- Decision: any positive scroll offset (`offset > 0`) in short-list mode can trigger collapse target.
- Rationale: aligns with requested UX and removes edge cases where small drags never cross a threshold.
- Alternative considered: half-height threshold snap for all modes; rejected for short-list because users may not be able to reach threshold consistently.

### 3) Decouple guard reset from momentum-only callbacks
- Decision: reset one-time forced-collapse guard when either:
  - offset returns to top (`offset <= 0`), or
  - header is considered expanded again.
- Rationale: on short lists, momentum callbacks are not guaranteed. Reset must happen in deterministic states that always occur.
- Alternative considered: reset after every drag end; rejected because it can cause repeated force-collapse in the same gesture sequence and reduce control.

### 4) Keep shared header state, but normalize tab re-entry
- Decision: on tab focus/re-entry, synchronize list offset and guard state with current shared `scrollY`/expanded state so stale lock does not carry over.
- Rationale: preserves cross-tab shared header while preventing stale “already forced” guard from blocking next interaction.
- Alternative considered: isolate header state per tab; rejected as unnecessary scope increase and behavior drift from current model.

## Risks / Trade-offs

- [Viewport-fit detection may vary by device/insets] -> Mitigation: calculate with measured layout + safe-area aware viewport and validate on iOS/Android with different screen sizes.
- [More reset points can introduce flicker if badly timed] -> Mitigation: reset only on stable states (`offset<=0` or confirmed expanded), avoid writing scroll target during reset.
- [Single-tab mode path differs from two-tab mode] -> Mitigation: include explicit regression checks for single-tab participants-only channels.
- [Existing snap behavior may feel different after deterministic resets] -> Mitigation: keep existing snap animation mechanics, change only eligibility and reset conditions.

## Migration Plan

1. Update short-list detection and guard-reset logic in `useChannelInfoListScroll`.
2. Wire viewport-fit signals from tab screens (`ParticipantsTabScreen`, `PlacesTabScreen`) to scroll hook.
3. Verify behavior manually in three contexts: participants tab, places tab, single-tab mode.
4. If regressions appear, rollback by reverting hook changes only (no schema/API migrations involved).

## Open Questions

- Do we need an explicit tolerance epsilon for “top” checks (`offset <= 0` vs `offset <= 1`) to account for platform float noise?
- Should we log one development-only metric for guard reset cause (`top`, `expanded`, `focus`) to speed up QA verification?
