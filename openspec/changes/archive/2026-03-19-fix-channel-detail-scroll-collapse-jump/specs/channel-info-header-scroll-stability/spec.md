## ADDED Requirements

### Requirement: Channel info header collapse state MUST remain stable during smooth scroll
The system SHALL prevent transient backward scroll spikes from causing abrupt expand/collapse visual jumps while the user is scrolling within the channel detail flow.

#### Scenario: Small backward spike while scrolling down
- **WHEN** the user scrolls down and the list emits a backward offset delta smaller than the configured ignore threshold
- **THEN** the channel info header animation state MUST continue using the previous effective scroll position instead of the backward spike

#### Scenario: Normal forward scroll progression
- **WHEN** the user continues scrolling forward with offset values greater than or equal to the previous effective value minus the ignore threshold
- **THEN** the channel info header animation MUST update from the new offset and transition smoothly toward collapsed state

#### Scenario: Android-specific jitter tolerance
- **WHEN** the platform is Android and smooth scrolling produces frequent small reverse deltas in the list offset stream
- **THEN** the system MUST apply Android-tuned backward-spike filtering so the header does not visually jump between expanded and collapsed states

#### Scenario: Android re-expand only at true top
- **WHEN** the platform is Android and the list emits transient near-top offsets while the user is still scrolled down
- **THEN** the system MUST NOT schedule expanded transition unless the effective offset reaches the true top re-expand threshold

### Requirement: Channel info scroll stabilization MUST be deterministic
The system SHALL apply the same deterministic scroll sanitization rules on every onScroll event so repeated user gestures produce consistent header transitions.

#### Scenario: Identical scroll event sequence
- **WHEN** the same sequence of raw scroll offsets is emitted multiple times
- **THEN** the computed effective offsets used for channel info header animation MUST be identical across runs

#### Scenario: Focused tab receives scroll events
- **WHEN** the currently focused channel info tab emits scroll events
- **THEN** the shared `scrollY` value MUST only be updated from the stabilized effective offset sequence

### Requirement: Header expanded/collapsed discrete state MUST not repeatedly reschedule during one threshold crossing
The system SHALL schedule at most one pending state transition toward expanded or collapsed while the scroll stream remains on the same side of the hysteresis boundary.

#### Scenario: Slow scroll remains beyond collapse threshold
- **WHEN** slow scrolling stays beyond the collapse threshold and continues emitting onScroll events
- **THEN** the header state machine MUST keep a single pending transition to collapsed and MUST NOT restart the same transition timer on every event

#### Scenario: Pending transition becomes invalid
- **WHEN** a pending transition exists and the scroll stream moves back into the current-state side of the hysteresis band before commit
- **THEN** the pending transition MUST be cancelled and no discrete state change MUST be committed
