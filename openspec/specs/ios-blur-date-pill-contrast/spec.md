## Purpose

Define and formalize requirements for `ios-blur-date-pill-contrast` behavior in the mobile application.

## Requirements
### Requirement: Date pill has visible contrast against background on iOS
On iOS, the date separator pill's `BlurView` overlay SHALL use a minimum opacity that makes the pill visually distinct from the white list background. The overlay color SHALL be `#00000026` (approximately 15% black) on iOS.

#### Scenario: Date pill is distinguishable on iOS
- **WHEN** the channel detail screen is rendered on an iOS device
- **THEN** the date pill background SHALL appear noticeably darker than the surrounding list background

#### Scenario: Sticky date pill matches section footer pill
- **WHEN** both the sticky header pill and the section-footer date pill are visible simultaneously on iOS
- **THEN** both pills SHALL use the same `overlayColor` value and appear visually consistent

### Requirement: Android date pill overlay is unchanged
The `overlayColor` on Android SHALL remain `#0000000A`, preserving the existing Android appearance.

#### Scenario: Date pill appearance on Android is unaffected
- **WHEN** the channel detail screen is rendered on an Android device
- **THEN** the date pill overlay color SHALL remain `#0000000A`
