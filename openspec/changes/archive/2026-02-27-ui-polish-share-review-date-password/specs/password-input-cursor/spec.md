## ADDED Requirements

### Requirement: Password field cursor has stable height
The password input (Input with secureTextEntry) SHALL keep the text cursor at a stable vertical position and height while the user types, so that the cursor does not appear jumpy.

#### Scenario: Cursor stable while typing password
- **WHEN** the user focuses the password field and types characters
- **THEN** the caret/cursor height and vertical alignment remain stable and do not jump

#### Scenario: Visibility toggle does not worsen cursor
- **WHEN** the user toggles password visibility (show/hide) while the field has focus and text
- **THEN** the cursor remains at a consistent position and height (no new jumpiness introduced)
