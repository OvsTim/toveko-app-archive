## Purpose

To define the global styling for text input selection and cursors, improving visibility and visual consistency across the app.

## Requirements

### Requirement: Global Text Input Selection Color
The application SHALL use a consistent light gray color for text selection and cursors across all text input fields to ensure proper visibility across different themes and backgrounds.

#### Scenario: User focuses and selects text in an input
- **WHEN** a user focuses on a `TextInput` component (e.g., shared `Input`, or a standalone text input like the search bar)
- **THEN** the blinking cursor color MUST be light gray (`#A0A0A0`)
- **AND** the highlight selection color MUST be light gray (`#A0A0A0`)