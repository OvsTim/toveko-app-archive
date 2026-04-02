# Spec: Avatar text alignment

## ADDED Requirements

### Requirement: Avatar letter text centered horizontally and vertically
The Avatar component SHALL center its letter text (initials) both horizontally and vertically within the avatar container. All usages of Avatar across the app SHALL exhibit this alignment.

#### Scenario: Text centered in Avatar container
- **WHEN** an Avatar is rendered with letters (non-reporting variant)
- **THEN** the letter text SHALL be centered horizontally and vertically within the avatar circle or rounded rect

#### Scenario: Alignment consistent across sizes and screens
- **WHEN** Avatar is used at any size (e.g. header 100px, list row 40px, default 60px) on any screen
- **THEN** the letter text SHALL remain centered horizontally and vertically for that size
