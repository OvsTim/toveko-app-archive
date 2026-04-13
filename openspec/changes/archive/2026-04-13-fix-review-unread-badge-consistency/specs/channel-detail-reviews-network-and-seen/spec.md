## MODIFIED Requirements

### Requirement: Seen is batched and throttled

The controller SHALL limit `seen` traffic:

- **Short list** (loaded review count <= small-unread threshold, same integer as the small-batch unread constant, currently 5): at most **one** `seen` per visit, sent after unread progression reaches the last unread in that short set, using the cursor for the **maximum** `reviewID` among consumed server-unread rows; channels cache patch sets unread to **zero** for that channel row after success.
- **Long list**: merge row-level consumption into **debounced** sends (~250 ms) with a **minimum interval** (~900 ms) between network `seen` calls; each payload uses the **highest** `reviewID` in the merged window; the channels cache subtracts the merged count from `unreadCount` after success.
- **Scroll-to-latest** control: sends `seen` for the newest list row, cancels pending merge timers, and respects the same minimum interval.
- **Low-tail finalization**: when unread progression transitions into a remaining unread window of `<=2`, the controller SHALL trigger one final authoritative unread synchronization pass for that transition so UI counter state converges without manual refresh.

Unread counter presentation in Channel Detail SHALL decrement one review at a time as unread reviews are consumed in view order, even if network `seen` payloads are merged.
Local unread consumption SHALL NOT start during programmatic initial unread positioning; before initial alignment settles, the unread counter keeps entry baseline and starts decrementing only after alignment is complete.

#### Scenario: Small channel does not send one seen per visible row

- **GIVEN** at most five reviews loaded and unreads present
- **WHEN** multiple unread rows become viewable at once
- **THEN** the app issues at most one `seen` request from the short-list path for that visit (not one per row)

#### Scenario: Counter decrements by one on gradual scroll

- **GIVEN** multiple unread reviews are visible over time while user scrolls
- **WHEN** each next unread review is consumed
- **THEN** the unread counter in the top-right decreases by exactly one per consumed review
- **AND** it does not jump by 3-4 items in a single visual update for that same progression

#### Scenario: Batched request does not force batched UI decrement

- **GIVEN** long-list path merges several consumed unread reviews into one `seen` request
- **WHEN** that merged request is sent or acknowledged
- **THEN** UI unread progression remains per-review (one-by-one), while transport remains batched

#### Scenario: First visible unread can be seen without pre-scroll gate

- **GIVEN** Channel Detail opened with unread reviews
- **WHEN** the first unread review is visible on screen
- **THEN** the app can consume it for seen progression without waiting for an initial manual scroll

#### Scenario: Initial programmatic scroll does not consume unread

- **GIVEN** Channel Detail opens with unread reviews
- **WHEN** the screen performs programmatic initial scroll to the first unread item
- **THEN** visible-row callbacks during that positioning do not decrement unread counter
- **AND** unread decrement starts only after initial positioning completes

#### Scenario: Low-tail finalization resets stale remainder

- **GIVEN** unread progression reaches one or two remaining unread reviews
- **WHEN** the controller performs low-tail finalization sync
- **THEN** the unread counter resolves to the authoritative value without requiring manual refresh

#### Scenario: Finalized unread state is committed on detail exit

- **GIVEN** unread progression and finalization have completed in channel detail
- **WHEN** the user leaves channel detail and returns to channel list
- **THEN** the finalized unread state is published to canonical list badge state without requiring scroll-to-latest interaction

### Requirement: Initial detail unread count is sourced through reconciliation

On entering channel detail, the initial unread value SHALL be resolved through the shared reconciliation utility using available list metadata, detail payload data, and pending local deltas. For notification/deep-link entry, the unread badge visibility SHALL be gated by this entry reconciliation so intermediate unreconciled badge states are not rendered as stable UI.

#### Scenario: Detail opens with conflicting sources

- **WHEN** list unread count and detail unread rows disagree at screen entry
- **THEN** channel detail displays the reconciled canonical unread count and records mismatch diagnostics in development mode

#### Scenario: Notification entry does not flash transient badge

- **WHEN** channel detail is opened from a push notification on iOS and reconciliation settles unread to zero
- **THEN** the unread badge is not shown transiently before being hidden
