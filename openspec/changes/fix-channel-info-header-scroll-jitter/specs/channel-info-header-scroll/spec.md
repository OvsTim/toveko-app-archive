## MODIFIED Requirements

### Requirement: Short-list gesture collapse remains stable without rebound flicker
When the active Channel Info tab is treated as a very short list (insufficient native scroll range), the implementation SHALL prevent native bounce/overscroll rebound from immediately resetting the header after a collapse gesture.

#### Scenario: iOS short list does not collapse then instantly expand
- **GIVEN** the Participants tab has a very short list (for example, 2 items)
- **WHEN** the user performs a small upward gesture intended to collapse the header
- **THEN** the header does not visually flicker as collapse -> immediate expand due to top rebound in the same interaction

#### Scenario: Touch fallback still controls short-list collapse and expand
- **GIVEN** the active tab is in short-list mode
- **WHEN** the user performs directional touch gestures used by the fallback path
- **THEN** the header can still collapse and expand intentionally, without requiring native bounce behavior

#### Scenario: Normal lists keep native scroll feel
- **GIVEN** the active tab has enough content to scroll normally
- **WHEN** the user scrolls the list
- **THEN** native bounce/overscroll behavior remains enabled and header behavior is unchanged from current interpolation/snap flow
