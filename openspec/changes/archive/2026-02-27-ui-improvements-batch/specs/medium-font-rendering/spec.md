# Spec: Medium font rendering

## ADDED Requirements

### Requirement: Medium font weight displays visibly as medium
Where the design specifies medium font weight (500), the system SHALL render text using a medium-weight font (e.g. Inter-Medium) so that it is visually distinct from regular (400). The theme SHALL expose a reliable way to apply medium weight (e.g. explicit font family for medium) and key UI (headers, labels, titles) SHALL use it so medium does not render as regular.

#### Scenario: Medium weight visible in headers and labels
- **WHEN** the user views screens that use medium weight for headers, labels, or titles (e.g. Channel Info header, Channel Detail header, Text label variant)
- **THEN** the text SHALL render with visibly medium weight (not identical to regular)

#### Scenario: Theme supports medium weight
- **WHEN** the app uses typography tokens for medium weight (e.g. `typography.fontWeight.medium` or a dedicated medium font family)
- **THEN** the implementation SHALL ensure the correct font asset (e.g. Inter-Medium) is used on both iOS and Android so that 500 is not fallback-rendered as regular
