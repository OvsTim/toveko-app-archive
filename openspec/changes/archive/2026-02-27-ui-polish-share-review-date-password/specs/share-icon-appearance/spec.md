## ADDED Requirements

### Requirement: Share icon has correct visual weight
The share icon used in the review row SHALL be displayed so that it does not appear darker than intended. The implementation SHALL use styling (e.g. tintColor) or asset usage so the icon reads at the intended lightness on the screen.

#### Scenario: Share icon visible in review row
- **WHEN** the user views a channel detail screen with at least one review
- **THEN** the share control shows an icon that is not perceptibly too dark relative to the design

#### Scenario: Share action unchanged
- **WHEN** the user taps the share control
- **THEN** the share sheet (or equivalent) still opens and sharing behavior is unchanged
