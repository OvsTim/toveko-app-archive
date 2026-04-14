## MODIFIED Requirements

### Requirement: Programmatic scroll intent gates newest-edge seen

Newest-edge finalization that sends `POST /reviews/:channelID/seen` for the loaded latest review on programmatic scroll completion SHALL apply only to navigation intended to reach the **latest edge** (e.g. scroll-to-latest). Programmatic scroll to the **first unread** row SHALL NOT trigger that finalization from the programmatic scroll completion handler.

The controller SHALL treat first-unread entry positioning as a single bounded flow and SHALL NOT trigger additional programmatic realignment scrolls from notification stabilization, unread-strip disappearance, or equivalent post-entry lifecycle transitions when the original unread target semantics are unchanged.

#### Scenario: First-unread programmatic completion does not send newest-edge seen

- **WHEN** the list finishes a programmatic scroll to the first unread row
- **THEN** the newest-edge finalize+seen path is not invoked for that completion as if the user had reached the latest edge

#### Scenario: Stabilization transition does not enqueue re-scroll
- **GIVEN** initial first-unread positioning has completed and scroll intent is no longer `to-latest`
- **WHEN** notification/hydration stabilization updates unread-strip or badge visibility
- **THEN** controller lifecycle logic does not enqueue a second programmatic positioning scroll
